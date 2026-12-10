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

  // Body text. In Czech, a one-letter word (v, s, k, o, u, a, i, z) must not end a line.
  function tx(c, str) {
    var out = esc(str);
    if (c.meta.lang === "cs") {
      var re = /(^|[\s(])([vVsSzZkKoOuUaAiI])\s+(?=\S)/g;
      out = out.replace(re, "$1$2\u00a0").replace(re, "$1$2\u00a0");
    }
    // keep "e-mail", "e-shop", "e-commerce" and their Czech forms on one line
    return out.replace(/(^|[\s(])(e-[\w\u00C0-\u017F]+)/gi, '$1<span class="nb">$2</span>');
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
      '<p class="intro">' + c.hero.intro.map(function (t) { return tx(c, t); }).join(" ") + "</p>" +
      "</div>" +
      '<div class="tile tile-looking">' +
      '<h2 id="looking-h" class="label tile-label"><span class="eyebrow-dot" aria-hidden="true"></span>' + esc(c.ui.sec.looking) + "</h2>" +
      "<p>" + tx(c, c.hero.looking) + "</p></div>" +
      "</div>" +
      '<div class="bento-right">' +
      '<div class="tile tile-photo">' +
      '<img src="assets/photo.jpg" width="800" height="1000" alt="' + esc(c.ui.hero.photoAlt) + '" fetchpriority="high" decoding="async" onerror="this.remove()">' +
      "</div>" +
      '<div class="tile-stack">' +
      '<a class="tile tile-link tile-cta-main" href="mailto:' + esc(p.email) + '" title="' + esc(p.email) + '">' + ICON_MAIL +
      '<span class="tile-value">' + esc(c.ui.contact.email) + '<span class="sr-only">: ' + esc(p.email) + "</span></span>" +
      '<span class="tile-arrow" aria-hidden="true">↗</span></a>' +
      '<a class="tile tile-link tile-cta-alt" href="' + esc(p.linkedin) + '" target="_blank" rel="noopener">' + ICON_LINKEDIN +
      '<span class="tile-value">' + esc(c.ui.contact.linkedin) + '<span class="sr-only"> (' + esc(c.ui.newTab) + ")</span></span>" +
      '<span class="tile-arrow" aria-hidden="true">↗</span></a>' +
      "</div>" +
      "</div>" +
      "</div></section>"
    );
  }

  function resultList(c, l) {
    var metrics = l.items.filter(function (x) { return typeof x === "object"; });
    var rest = l.items.filter(function (x) { return typeof x === "string"; });
    var m = metrics.length
      ? '<ul class="metrics">' +
        metrics.map(function (x) {
          return '<li class="metric"><span class="metric-num">' + arrows(c, esc(x.metric)) + '</span><span class="metric-text">' + tx(c, x.text) + "</span></li>";
        }).join("") + "</ul>"
      : "";
    var r = rest.length
      ? '<ul class="plist-items' + (metrics.length ? " plist-rest" : "") + '">' + rest.map(function (x) { return "<li>" + tx(c, x) + "</li>"; }).join("") + "</ul>"
      : "";
    return m + r;
  }

  function project(c, w) {
    var lists = (w.lists || [])
      .map(function (l, i) {
        var isResults = i === 1;
        var body = isResults
          ? resultList(c, l)
          : '<ul class="plist-items">' + l.items.map(function (x) { return "<li>" + tx(c, typeof x === "string" ? x : x.text) + "</li>"; }).join("") + "</ul>";
        return '<div class="plist' + (isResults ? " plist-results" : "") + '"><h4 class="label">' + esc(l.label) + "</h4>" + body + "</div>";
      })
      .join("");
    var subs = (w.subs || []).length
      ? '<div class="subs">' +
        w.subs.map(function (x) { return '<div class="sub"><h4 class="sub-title">' + esc(x.title) + "</h4><p>" + tx(c, x.text) + "</p></div>"; }).join("") +
        "</div>"
      : "";
    var links = (w.links || []).length
      ? '<ul class="case-links" aria-label="' + esc(c.ui.links) + '">' +
        w.links.map(function (l) { return "<li>" + ext(c, l.url, l.label) + verify(l) + "</li>"; }).join("") +
        "</ul>"
      : "";
    var figure = w.figure
      ? '<figure class="project-figure"><a href="' + esc(w.figure.src) + '" target="_blank" rel="noopener">' +
        '<img src="' + esc(w.figure.src) + '" width="' + w.figure.width + '" height="' + w.figure.height + '" alt="' + esc(w.figure.alt) + '" loading="lazy" decoding="async">' +
        "</a></figure>"
      : "";
    return (
      '<article class="project reveal' + (w.featured ? " project--featured" : "") + '" id="case-' + esc(w.id) + '">' + verify(w) +
      '<div class="project-main">' +
      '<p class="label project-name"><span class="eyebrow-dot" aria-hidden="true"></span>' + esc(w.name) + "</p>" +
      '<h3 class="project-headline">' + esc(w.headline) + "</h3>" +
      '<p class="project-tags">' + esc(w.tags) + "</p>" +
      w.paragraphs.map(function (t) { return '<p class="project-p">' + tx(c, t) + "</p>"; }).join("") +
      subs + links +
      "</div>" +
      (lists ? '<div class="project-side">' + lists + "</div>" : "") +
      figure +
      "</article>"
    );
  }

  function work(c) {
    var nav =
      '<nav class="work-nav" aria-label="' + esc(c.ui.sec.work) + '"><ol class="work-nav-list">' +
      c.work
        .map(function (w, i) {
          return (
            '<li><a href="#case-' + esc(w.id) + '"><span class="work-nav-n" aria-hidden="true">0' + (i + 1) + "</span>" +
            '<span class="work-nav-label">' + esc(w.name) + "</span></a></li>"
          );
        })
        .join("") +
      "</ol></nav>";
    return (
      '<section id="work" class="section" aria-labelledby="work-h"><div class="wrap">' +
      heading("work-h", c.ui.sec.work, "h-band") +
      '<div class="work-layout">' + nav +
      '<div class="projects">' + c.work.map(function (w) { return project(c, w); }).join("") + "</div>" +
      "</div></div></section>"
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
            '<ul class="tl-lines">' + e.lines.map(function (l) { return "<li>" + tx(c, l) + "</li>"; }).join("") + "</ul>" +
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
            '<p class="case-desc">' + tx(c, t.text) + "</p>" +
            "</li>"
          );
        })
        .join("") +
      "</ul></div></section>"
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
      '<li><a class="btn btn-ghost" href="mailto:' + esc(p.email) + '">' + esc(c.ui.contact.email) + "</a></li>" +
      "</ul></div></div></section>"
    );
  }

  function renderMain(c) {
    return [hero, work, experience, talks, toolbox, contact]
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
    doc.querySelectorAll("[data-lang]").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === c.meta.lang));
    });
  }

  /* project navigation: highlight the project currently in view */
  var spy = null;
  function initSpy() {
    if (spy) { spy.disconnect(); spy = null; }
    var links = [].slice.call(main.querySelectorAll(".work-nav a"));
    if (!links.length || !("IntersectionObserver" in root)) return;
    var projects = links.map(function (l) { return doc.getElementById(l.getAttribute("href").slice(1)); });
    var inView = {};
    function paint() {
      var active = -1;
      for (var i = 0; i < projects.length; i++) { if (inView[projects[i].id]) { active = i; break; } }
      if (active < 0 && projects[0].getBoundingClientRect().top > root.innerHeight * 0.4) { /* above the first project: none active */ }
      else if (active < 0) return; // between two projects: keep the current one
      links.forEach(function (l, i) {
        var on = i === active;
        l.classList.toggle("is-active", on);
        if (on) l.setAttribute("aria-current", "true"); else l.removeAttribute("aria-current");
      });
    }
    spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { inView[e.target.id] = e.isIntersecting; });
      paint();
    }, { rootMargin: "-25% 0px -60% 0px" });
    projects.forEach(function (p) { spy.observe(p); });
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
    initSpy();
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
