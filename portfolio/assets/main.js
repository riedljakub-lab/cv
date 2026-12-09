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

  var ICON_MAIL = '<svg class="tile-icon" viewBox="0 0 24 24" width="28" height="28" aria-hidden="true" focusable="false"><rect x="3" y="5" width="18" height="14" rx="3" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M4 7.5l8 5.8 8-5.8" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var ICON_LINKEDIN = '<svg class="tile-icon" viewBox="0 0 24 24" width="28" height="28" aria-hidden="true" focusable="false"><rect x="3" y="3" width="18" height="18" rx="4" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M8 10.5V16M8 7.8v.2M11.5 16v-5.5M11.5 13c0-1.6 1-2.5 2.3-2.5s2.2.9 2.2 2.5v3" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  function hero(c) {
    var p = c.person;
    var name = p.name.split(" ").map(function (w) { return "<span>" + esc(w) + "</span>"; }).join(" ");
    return (
      '<section class="hero" aria-labelledby="hero-name"><div class="wrap bento">' +
      '<div class="bento-left">' +
      '<div class="tile tile-intro">' +
      '<p class="eyebrow label"><span class="eyebrow-dot" aria-hidden="true"></span>' + esc(p.location) + "</p>" +
      '<h1 id="hero-name" class="name">' + name + "</h1>" +
      '<p class="tagline">' + esc(c.hero.tagline) + "</p>" +
      '<p class="intro">' + c.hero.intro.map(esc).join(" ") + "</p>" +
      '<div class="actions">' +
      '<a class="btn btn-primary" data-cv href="' + esc(c.meta.cv) + '" type="application/pdf">' + esc(c.ui.cv.download) + "</a>" +
      '<a class="btn btn-ghost" href="mailto:' + esc(p.email) + '">' + esc(c.ui.hero.contact) + "</a>" +
      "</div></div>" +
      '<div class="tile tile-looking">' +
      '<h2 id="looking-h" class="label tile-label"><span class="eyebrow-dot" aria-hidden="true"></span>' + esc(c.ui.sec.looking) + "</h2>" +
      "<p>" + esc(c.hero.looking) + "</p></div>" +
      "</div>" +
      '<div class="bento-right">' +
      '<div class="tile tile-photo">' +
      '<img src="assets/photo.jpg" width="800" height="1000" alt="' + esc(c.ui.hero.photoAlt) + '" fetchpriority="high" decoding="async" onerror="this.remove()">' +
      "</div>" +
      '<div class="tile-stack">' +
      '<a class="tile tile-link" href="mailto:' + esc(p.email) + '" title="' + esc(p.email) + '">' + ICON_MAIL +
      '<span class="tile-value">' + esc(c.ui.contact.email) + '<span class="sr-only">: ' + esc(p.email) + "</span></span>" +
      '<span class="tile-arrow" aria-hidden="true">↗</span></a>' +
      '<a class="tile tile-link" href="' + esc(p.linkedin) + '" target="_blank" rel="noopener">' + ICON_LINKEDIN +
      '<span class="tile-value">' + esc(c.ui.contact.linkedin) + '<span class="sr-only"> (' + esc(c.ui.newTab) + ")</span></span>" +
      '<span class="tile-arrow" aria-hidden="true">↗</span></a>' +
      "</div>" +
      "</div>" +
      "</div></section>"
    );
  }

  function results(c) {
    return (
      '<section id="results" class="section reveal" aria-labelledby="results-h"><div class="wrap">' +
      heading("results-h", c.ui.sec.results) +
      '<ul class="results">' +
      c.results
        .map(function (r) {
          return (
            '<li class="result"><span class="result-num">' + arrows(c, esc(r.num)) + "</span>" +
            '<h3 class="result-title">' + esc(r.title) + "</h3><p>" + esc(r.text) + "</p></li>"
          );
        })
        .join("") +
      "</ul></div></section>"
    );
  }

  function project(c, w) {
    var lists = (w.lists || [])
      .map(function (l, i) {
        return (
          '<div class="plist' + (i === 1 ? " plist-results" : "") + '"><h4 class="label">' + esc(l.label) + "</h4><ul>" +
          l.items.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") +
          "</ul></div>"
        );
      })
      .join("");
    var subs = (w.subs || []).length
      ? '<div class="subs">' +
        w.subs.map(function (x) { return '<div class="sub"><h4 class="sub-title">' + esc(x.title) + "</h4><p>" + esc(x.text) + "</p></div>"; }).join("") +
        "</div>"
      : "";
    var links = (w.links || []).length
      ? '<ul class="case-links" aria-label="' + esc(c.ui.links) + '">' +
        w.links.map(function (l) { return "<li>" + ext(c, l.url, l.label) + verify(l) + "</li>"; }).join("") +
        "</ul>"
      : "";
    return (
      '<article class="project reveal" id="case-' + esc(w.id) + '">' + verify(w) +
      '<div class="project-main">' +
      '<p class="label project-name"><span class="eyebrow-dot" aria-hidden="true"></span>' + esc(w.name) + "</p>" +
      '<h3 class="project-headline">' + esc(w.headline) + "</h3>" +
      '<p class="project-tags">' + esc(w.tags) + "</p>" +
      w.paragraphs.map(function (t) { return "<p>" + esc(t) + "</p>"; }).join("") +
      subs + links +
      "</div>" +
      (lists ? '<div class="project-side">' + lists + "</div>" : "") +
      "</article>"
    );
  }

  function work(c) {
    return (
      '<section id="work" class="section" aria-labelledby="work-h"><div class="wrap">' +
      heading("work-h", c.ui.sec.work) +
      '<div class="projects">' + c.work.map(function (w) { return project(c, w); }).join("") + "</div>" +
      "</div></section>"
    );
  }

  function how(c) {
    return (
      '<section id="how" class="section reveal" aria-labelledby="how-h"><div class="wrap">' +
      heading("how-h", c.ui.sec.how) +
      '<ol class="how">' +
      c.how
        .map(function (h, i) {
          return (
            '<li class="how-item"><span class="how-n label" aria-hidden="true">0' + (i + 1) + "</span>" +
            '<h3 class="how-title">' + esc(h.title) + "</h3><p>" + esc(h.text) + "</p></li>"
          );
        })
        .join("") +
      "</ol></div></section>"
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
      '<ul class="cases">' +
      c.talks
        .map(function (t) {
          return (
            '<li class="case">' +
            '<p class="chip-result">' + esc(t.date) + "</p>" +
            '<h3 class="case-title">' + esc(t.title) + "</h3>" +
            '<p class="case-context"><strong>' + esc(t.event) + "</strong> · " + esc(t.venue) + "</p>" +
            '<p class="case-desc">' + esc(t.text) + "</p>" +
            "</li>"
          );
        })
        .join("") +
      "</ul></div></section>"
    );
  }

  function about(c) {
    return (
      '<section id="about" class="section reveal" aria-labelledby="about-h"><div class="wrap about">' +
      heading("about-h", c.ui.sec.about) +
      '<div class="about-text">' + c.about.map(function (t) { return "<p>" + esc(t) + "</p>"; }).join("") + "</div>" +
      "</div></section>"
    );
  }

  function contact(c) {
    var p = c.person;
    return (
      '<section id="contact" class="contact reveal" aria-labelledby="contact-h"><div class="wrap"><div class="contact-card">' +
      heading("contact-h", c.contact.heading, "h-display") +
      '<p class="contact-text">' + esc(c.contact.text) + "</p>" +
      '<p class="label contact-place">' + esc(c.contact.location) + "</p>" +
      '<ul class="contact-links">' +
      "<li>" + ext(c, p.linkedin, c.ui.contact.linkedin, "btn btn-ghost") + "</li>" +
      "<li>" + ext(c, c.contact.github, c.ui.contact.github, "btn btn-ghost") + "<!-- VERIFY --></li>" +
      '<li><a class="btn btn-ghost" href="mailto:' + esc(p.email) + '">' + esc(c.ui.contact.email) + "</a></li>" +
      '<li><a class="btn btn-primary" data-cv href="' + esc(c.meta.cv) + '" type="application/pdf">' + esc(c.ui.cv.download) + "</a></li>" +
      "</ul></div></div></section>"
    );
  }

  function renderMain(c) {
    return [hero, results, work, how, experience, talks, about, toolbox, contact]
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

  /* clicks: language toggle */
  doc.addEventListener("click", function (e) {
    var langBtn = e.target.closest("[data-lang]");
    if (langBtn) {
      switchLang(langBtn.getAttribute("data-lang"));
      return;
    }
  });

  render(initialLang());
  html.classList.remove("lang-pending");
})(typeof window !== "undefined" ? window : globalThis);
