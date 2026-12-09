/*
 * Renders the page from window.CONTENT and wires up the small interactions.
 *
 * The render functions are pure (data in, HTML string out), so
 * tools/prerender.mjs can reuse them in Node to write the static English
 * markup into index.html. The browser part runs only when `document` exists.
 */
(function (root) {
  "use strict";

  var LANGS = ["en", "cs"];
  var DEFAULT_LANG = "en";

  /* ---------- helpers ---------- */

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function get(obj, path) {
    return path.split(".").reduce(function (o, k) {
      return o == null ? undefined : o[k];
    }, obj);
  }

  function verify(item) {
    return item && item.verify ? "<!-- VERIFY -->" : "";
  }

  function num(c, n) {
    return new Intl.NumberFormat(c.meta.locale).format(n);
  }

  // 28% in English, 28 % in Czech (Intl handles the non-breaking space).
  function pct(c, n) {
    return new Intl.NumberFormat(c.meta.locale, { style: "percent", maximumFractionDigits: 0 }).format(n / 100);
  }

  function formatValue(c, v) {
    if (v.to != null) return num(c, v.from) + " → " + num(c, v.to);
    if (v.of != null) return num(c, v.n) + " / " + num(c, v.of);
    return (v.sign || "") + (v.pct ? pct(c, v.n) : num(c, v.n));
  }

  function years(c, d) {
    if (!d) return "";
    return d.from + "–" + (d.to == null ? c.ui.exp.now : d.to);
  }

  function monthYear(c, ym) {
    var p = ym.split("-");
    return new Intl.DateTimeFormat(c.meta.locale, { month: "long", year: "numeric" }).format(
      new Date(Date.UTC(+p[0], +p[1] - 1, 15))
    );
  }

  function ext(c, url, label, cls) {
    return (
      '<a href="' + esc(url) + '" target="_blank" rel="noopener"' + (cls ? ' class="' + cls + '"' : "") + ">" +
      esc(label) +
      '<span class="ext" aria-hidden="true">↗</span><span class="sr-only"> (' + esc(c.ui.newTab) + ")</span></a>"
    );
  }

  // None of the brand fonts has an arrow glyph, so size the fallback to match
  // and give screen readers a word instead of "right arrow".
  function arrows(c, html) {
    return html.replace(/[\s\u00a0]?→[\s\u00a0]?/g, '<span class="arr" aria-hidden="true">→</span><span class="sr-only"> ' + esc(c.ui.to) + " </span>");
  }

  function heading(id, text, extra) {
    return '<h2 id="' + id + '" class="h-section' + (extra ? " " + extra : "") + '">' + esc(text) + "</h2>";
  }

  /* ---------- sections ---------- */

  function hero(c) {
    var p = c.person;
    return (
      '<section class="hero" aria-labelledby="hero-name"><div class="wrap hero-grid">' +
      '<div class="hero-text">' +
      '<p class="status"><span class="status-dot" aria-hidden="true"></span>' + esc(p.status) + "</p>" +
      '<h1 id="hero-name" class="name">' + esc(p.name) + "</h1>" +
      '<p class="role-line"><span class="pill">' + esc(p.role) + '</span> <span class="focus">' + esc(p.focus) + "</span></p>" +
      '<p class="intro">' + c.hero.intro.map(esc).join(" ") + "</p>" +
      '<p class="meta-line"><span class="label">' + esc(p.location) + "</span></p>" +
      '<div class="actions">' +
      '<a class="btn btn-primary" data-cv href="' + esc(c.meta.cv) + '" type="application/pdf">' + esc(c.ui.cv.download) + "</a>" +
      '<a class="btn btn-ghost" href="#contact">' + esc(c.ui.hero.contact) + "</a>" +
      "</div></div>" +
      '<div class="hero-photo"><div class="photo-frame">' +
      '<span class="photo-fallback" aria-hidden="true">JR</span>' +
      '<img src="assets/photo.jpg" width="720" height="720" alt="' + esc(c.ui.hero.photoAlt) + '" fetchpriority="high" decoding="async" onerror="this.remove()">' +
      "</div></div>" +
      "</div></section>"
    );
  }

  function glance(c) {
    return (
      '<section class="glance reveal" aria-labelledby="glance-h"><div class="wrap">' +
      '<h2 id="glance-h" class="sr-only">' + esc(c.ui.sec.glance) + "</h2>" +
      '<ul class="glance-list">' +
      c.glance
        .map(function (g) {
          return '<li><span class="num">' + arrows(c, esc(formatValue(c, g.value))) + '</span><span class="num-label">' + esc(g.label) + "</span></li>";
        })
        .join("") +
      "</ul></div></section>"
    );
  }

  function about(c) {
    return (
      '<section id="about" class="section reveal" aria-labelledby="about-h"><div class="wrap grid-2">' +
      "<div>" + heading("about-h", c.about.heading) + '<p class="lead">' + esc(c.about.text) + "</p></div>" +
      '<div class="panel">' +
      '<h3 class="h-sub">' + esc(c.ui.sec.looking) + "</h3><p>" + esc(c.about.looking) + "</p></div>" +
      "</div></section>"
    );
  }

  function workCard(c, w) {
    var parts = ["context", "did", "result"]
      .filter(function (k) { return w.body[k]; })
      .map(function (k) {
        return '<div class="case-part"><h4 class="label">' + esc(c.ui.card[k]) + "</h4><p>" + esc(w.body[k]) + "</p></div>";
      })
      .join("");
    if (w.note) parts += '<p class="case-note">' + esc(w.note.text) + verify(w.note) + "</p>";
    var links = w.links.length
      ? '<ul class="case-links" aria-label="' + esc(c.ui.card.links) + '">' +
        w.links.map(function (l) { return "<li>" + ext(c, l.url, l.label) + verify(l) + "</li>"; }).join("") +
        "</ul>"
      : "";
    return (
      '<li class="case" id="case-' + esc(w.id) + '">' + verify(w) +
      '<h3 class="case-title">' + esc(w.title) + "</h3>" +
      '<p class="case-context">' + esc(w.context) + "</p>" +
      '<p class="chip-result">' + arrows(c, esc(w.chip)) + "</p>" +
      '<details class="case-details"><summary>' +
      '<span class="more">' + esc(c.ui.card.more) + '</span><span class="less">' + esc(c.ui.card.less) + "</span>" +
      '<span class="sr-only">: ' + esc(w.title) + "</span>" +
      '<svg class="chev" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>' +
      "</summary>" +
      '<div class="case-body">' + parts + "</div></details>" +
      links +
      "</li>"
    );
  }

  function work(c) {
    return (
      '<section id="work" class="section reveal" aria-labelledby="work-h"><div class="wrap">' +
      heading("work-h", c.ui.sec.work) +
      '<ul class="cases">' + c.work.map(function (w) { return workCard(c, w); }).join("") + "</ul>" +
      "</div></section>"
    );
  }

  function experience(c) {
    return (
      '<section id="experience" class="section reveal" aria-labelledby="exp-h"><div class="wrap">' +
      heading("exp-h", c.ui.nav.experience) +
      '<ol class="timeline">' +
      c.experience
        .map(function (e) {
          var roles = e.roles
            .map(function (r) {
              return '<p class="tl-role">' + esc(r.title) + (r.dates ? ' <span class="label">' + esc(years(c, r.dates)) + "</span>" : "") + "</p>";
            })
            .join("");
          return (
            '<li class="tl-item">' +
            '<p class="tl-years label">' + esc(years(c, e.dates)) + "</p>" +
            '<div class="tl-body">' +
            '<h3 class="tl-org">' + esc(e.org) + (e.orgNote ? ' <span class="tl-note">' + esc(e.orgNote) + "</span>" : "") + "</h3>" +
            roles +
            '<ul class="tl-lines">' + e.lines.map(function (l) { return "<li>" + esc(l) + "</li>"; }).join("") + "</ul>" +
            "</div></li>"
          );
        })
        .join("") +
      "</ol></div></section>"
    );
  }

  function how(c) {
    return (
      '<section id="how" class="section reveal" aria-labelledby="how-h"><div class="wrap grid-2">' +
      "<div>" + heading("how-h", c.ui.sec.how) + '<p class="lead">' + esc(c.how.text) + "</p></div>" +
      '<div class="panel"><ul class="chips">' +
      c.how.chips.map(function (x) { return '<li class="chip">' + esc(x) + "</li>"; }).join("") +
      "</ul></div></div></section>"
    );
  }

  function toolbox(c) {
    return (
      '<section id="toolbox" class="section reveal" aria-labelledby="tools-h"><div class="wrap">' +
      heading("tools-h", c.ui.sec.toolbox) +
      '<dl class="tools">' +
      c.toolbox
        .map(function (t) {
          return '<div class="tool-group"><dt class="label">' + esc(t.group) + "</dt><dd>" + t.tools.map(esc).join('<span class="sep" aria-hidden="true"> · </span>') + "</dd></div>";
        })
        .join("") +
      "</dl></div></section>"
    );
  }

  function talks(c) {
    return (
      '<section id="talks" class="section reveal" aria-labelledby="talks-h"><div class="wrap">' +
      heading("talks-h", c.ui.sec.talks) +
      '<ul class="talks">' +
      c.talks
        .map(function (t) {
          return (
            '<li class="talk">' +
            '<p class="label talk-date">' + esc(t.date) + "</p>" +
            '<div><h3 class="talk-title">' + esc(t.title) + "</h3>" +
            '<p class="talk-meta"><strong>' + esc(t.event) + "</strong> · " + esc(t.venue) + (t.note ? ". " + esc(t.note) : "") + "</p>" +
            '<p class="talk-link">' + ext(c, t.url, t.event) + verify(t) + "</p></div>" +
            "</li>"
          );
        })
        .join("") +
      "</ul></div></section>"
    );
  }

  function education(c) {
    return (
      '<section id="education" class="section reveal" aria-labelledby="edu-h"><div class="wrap">' +
      heading("edu-h", c.ui.sec.education) +
      '<ul class="timeline timeline-plain">' +
      c.education
        .map(function (e) {
          return (
            '<li class="tl-item"><p class="tl-years label">' + esc(years(c, e.dates)) + "</p>" +
            '<div class="tl-body"><h3 class="tl-org">' + esc(e.school) + "</h3>" +
            '<p class="tl-role">' + esc(e.degree) + "</p>" +
            '<p class="tl-thesis"><span class="label">' + esc(c.ui.exp.thesis) + "</span> " + esc(e.thesis) + "</p>" +
            "</div></li>"
          );
        })
        .join("") +
      "</ul></div></section>"
    );
  }

  function langs(c) {
    return (
      '<section id="languages" class="section reveal" aria-labelledby="lang-h int-h"><div class="wrap grid-2 small-cols">' +
      "<div>" + heading("lang-h", c.ui.sec.languages) +
      '<ul class="plain">' + c.languages.map(function (l) { return "<li><strong>" + esc(l.name) + "</strong>, " + esc(l.level) + "</li>"; }).join("") + "</ul></div>" +
      "<div>" + heading("int-h", c.ui.sec.interests) +
      '<ul class="plain">' + c.interests.map(function (i) { return "<li>" + esc(i) + "</li>"; }).join("") + "</ul></div>" +
      "</div></section>"
    );
  }

  function contact(c) {
    var p = c.person;
    return (
      '<section id="contact" class="contact reveal" aria-labelledby="contact-h"><div class="wrap">' +
      '<div class="contact-card">' +
      heading("contact-h", c.contact.heading, "h-display") +
      '<p class="contact-text">' + esc(c.contact.text) + "</p>" +
      '<dl class="contact-list">' +
      '<div><dt class="label">' + esc(c.ui.contact.email) + "</dt>" +
      '<dd><a class="contact-link" href="mailto:' + esc(p.email) + '">' + esc(p.email) + "</a>" +
      ' <button type="button" class="btn btn-small" data-copy="' + esc(p.email) + '">' + esc(c.ui.contact.copy) + "</button>" +
      ' <span class="copy-status" role="status" aria-live="polite"></span></dd></div>' +
      '<div><dt class="label">' + esc(c.ui.contact.linkedin) + "</dt>" +
      "<dd>" + ext(c, p.linkedin, "linkedin.com/in/riedl-jakub", "contact-link") + "</dd></div>" +
      "</dl></div></div></section>"
    );
  }

  function renderMain(c) {
    return [hero, glance, about, work, experience, how, toolbox, talks, education, langs, contact]
      .map(function (fn) { return fn(c); })
      .join("\n");
  }

  var api = {
    LANGS: LANGS,
    renderMain: renderMain,
    monthYear: monthYear,
    get: get,
    esc: esc
  };
  root.Site = api;

  /* ---------- browser ---------- */

  if (typeof document === "undefined") return;

  var doc = document;
  var html = doc.documentElement;
  var main = doc.getElementById("main");
  var currentLang = DEFAULT_LANG;
  var reduceMotion = root.matchMedia && root.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function storage(fn) {
    try { return fn(root.localStorage); } catch (e) { return null; }
  }

  function initialLang() {
    var q = null;
    try { q = new URLSearchParams(root.location.search).get("lang"); } catch (e) {}
    if (q === "cz") q = "cs";
    if (LANGS.indexOf(q) > -1) return q;
    var saved = storage(function (s) { return s.getItem("lang"); });
    if (LANGS.indexOf(saved) > -1) return saved;
    return DEFAULT_LANG; // never guess from the browser language
  }

  function setMeta(selector, attr, value) {
    var el = doc.querySelector(selector);
    if (el) el.setAttribute(attr, value);
  }

  function absolute(path) {
    try { return new URL(path, doc.baseURI).href; } catch (e) { return path; }
  }

  function applyChrome(c) {
    html.lang = c.meta.lang;
    doc.title = c.meta.title;
    setMeta('meta[name="description"]', "content", c.meta.description);
    setMeta('meta[property="og:title"]', "content", c.meta.title);
    setMeta('meta[property="og:description"]', "content", c.meta.description);
    setMeta('meta[property="og:locale"]', "content", c.meta.ogLocale);
    setMeta('meta[property="og:image"]', "content", absolute(c.meta.ogImage));
    setMeta('meta[name="twitter:title"]', "content", c.meta.title);
    setMeta('meta[name="twitter:description"]', "content", c.meta.description);
    setMeta('meta[name="twitter:image"]', "content", absolute(c.meta.ogImage));

    doc.querySelectorAll("[data-i18n]").forEach(function (el) {
      var v = get(c, el.getAttribute("data-i18n"));
      if (v != null) el.textContent = v;
    });
    doc.querySelectorAll("[data-i18n-attr]").forEach(function (el) {
      el.getAttribute("data-i18n-attr").split(";").forEach(function (pair) {
        var kv = pair.split(":");
        var v = get(c, kv[1]);
        if (v != null) el.setAttribute(kv[0], v);
      });
    });
    doc.querySelectorAll("[data-updated]").forEach(function (el) {
      el.textContent = monthYear(c, c.meta.updated);
    });
    doc.querySelectorAll("[data-cv]").forEach(function (el) {
      el.setAttribute("href", c.meta.cv);
    });
    doc.querySelectorAll("[data-lang]").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === c.meta.lang));
    });
  }

  function render(lang, opts) {
    var c = root.CONTENT[lang];
    currentLang = lang;
    main.innerHTML = renderMain(c);
    applyChrome(c);
    if (opts && opts.instant) {
      main.querySelectorAll(".reveal").forEach(function (el) { el.classList.add("is-in"); });
    } else {
      observeReveals();
    }
  }

  function switchLang(lang) {
    if (lang === currentLang) return;
    var y = root.scrollY;
    render(lang, { instant: true });
    root.scrollTo(0, y);
    storage(function (s) { s.setItem("lang", lang); });
    try {
      var url = new URL(root.location.href);
      if (lang === DEFAULT_LANG) url.searchParams.delete("lang");
      else url.searchParams.set("lang", lang);
      root.history.replaceState(null, "", url.pathname + url.search + url.hash);
    } catch (e) {}
  }

  /* reveal on scroll */
  var io = null;
  function observeReveals() {
    var els = main.querySelectorAll(".reveal");
    if (reduceMotion || !("IntersectionObserver" in root)) {
      els.forEach(function (el) { el.classList.add("is-in"); });
      return;
    }
    html.classList.add("reveal-ready");
    if (!io) {
      io = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (e) {
            if (e.isIntersecting) {
              e.target.classList.add("is-in");
              io.unobserve(e.target);
            }
          });
        },
        { rootMargin: "0px 0px -8% 0px", threshold: 0.05 }
      );
    }
    els.forEach(function (el) { io.observe(el); });
  }

  /* mobile menu */
  var menuBtn = doc.getElementById("menu-btn");
  var menu = doc.getElementById("nav-menu");
  function setMenu(open) {
    menuBtn.setAttribute("aria-expanded", String(open));
    html.classList.toggle("menu-open", open);
    menuBtn.querySelector("[data-i18n]").setAttribute("data-i18n", open ? "ui.nav.close" : "ui.nav.menu");
    menuBtn.querySelector("[data-i18n]").textContent = get(root.CONTENT[currentLang], open ? "ui.nav.close" : "ui.nav.menu");
  }
  if (menuBtn && menu) {
    menuBtn.addEventListener("click", function () {
      setMenu(menuBtn.getAttribute("aria-expanded") !== "true");
    });
    menu.addEventListener("click", function (e) {
      if (e.target.closest("a")) setMenu(false);
    });
    doc.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && menuBtn.getAttribute("aria-expanded") === "true") {
        setMenu(false);
        menuBtn.focus();
      }
    });
    root.matchMedia("(min-width: 768px)").addEventListener("change", function (m) {
      if (m.matches) setMenu(false);
    });
  }

  /* clicks: language toggle and copy e-mail */
  doc.addEventListener("click", function (e) {
    var langBtn = e.target.closest("[data-lang]");
    if (langBtn) {
      switchLang(langBtn.getAttribute("data-lang"));
      return;
    }
    var copyBtn = e.target.closest("[data-copy]");
    if (copyBtn) {
      var status = copyBtn.parentNode.querySelector(".copy-status");
      var ui = root.CONTENT[currentLang].ui.contact;
      var done = function (ok) {
        status.textContent = ok ? ui.copied : ui.copyFailed;
        clearTimeout(copyBtn._t);
        copyBtn._t = setTimeout(function () { status.textContent = ""; }, 2500);
      };
      var text = copyBtn.getAttribute("data-copy");
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(fallbackCopy(text)); });
      } else {
        done(fallbackCopy(text));
      }
    }
  });

  function fallbackCopy(text) {
    var ta = doc.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    doc.body.appendChild(ta);
    ta.select();
    var ok = false;
    try { ok = doc.execCommand("copy"); } catch (e) {}
    doc.body.removeChild(ta);
    return ok;
  }

  /* print: open every case study so the printout is complete */
  var reopened = [];
  root.addEventListener("beforeprint", function () {
    reopened = [].filter.call(main.querySelectorAll("details"), function (d) { return !d.open; });
    reopened.forEach(function (d) { d.open = true; });
  });
  root.addEventListener("afterprint", function () {
    reopened.forEach(function (d) { d.open = false; });
    reopened = [];
  });

  render(initialLang());
  html.classList.remove("lang-pending");
})(typeof window !== "undefined" ? window : globalThis);
