/* Renders the pages from js/content.js and wires up behaviour. Layout only: no copy lives here. */
(function () {
  var C = window.CONTENT;
  var body = document.body;
  var isHome = body.dataset.page === "home";
  var root = document.documentElement;

  /* ---------- helpers ---------- */
  function esc(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function fmt(s) {
    return esc(s).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>").replace(/`(.+?)`/g, "<code>$1</code>");
  }
  function map(list, fn) { return (list || []).map(fn).join(""); }
  function ext(href) { return /^https?:/.test(href) ? ' target="_blank" rel="noopener"' : ""; }

  var ICON = {
    out: '<svg class="i" viewBox="0 0 16 16" aria-hidden="true"><path d="M5 11 11 5M6 5h5v5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    next: '<svg class="i" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    back: '<svg class="i" viewBox="0 0 16 16" aria-hidden="true"><path d="M13 8H3M7 4 3 8l4 4" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" fill="currentColor"/></svg>',
    chev: '<svg class="chev" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    theme: '<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="7" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M10 3a7 7 0 0 1 0 14z" fill="currentColor"/></svg>'
  };

  /* ---------- shared pieces ---------- */
  function stats(list, cls) {
    return '<div class="stats ' + (cls || "") + '">' + map(list, function (s) {
      return '<div class="stat"><div class="n">' + esc(s.n) + "</div>" +
        (s.k ? '<div class="k">' + esc(s.k) + "</div>" : "") +
        (s.d ? '<p class="d">' + fmt(s.d) + "</p>" : "") + "</div>";
    }) + "</div>";
  }
  function tiles(list, cls, tag) {
    tag = tag || "h4";
    return '<div class="tiles ' + (cls || "") + '">' + map(list, function (t) {
      return '<div class="tile"><' + tag + ">" + fmt(t.t) + "</" + tag + "><p>" + fmt(t.d) + "</p></div>";
    }) + "</div>";
  }
  function rows(list) {
    return '<dl class="rows">' + map(list, function (r) {
      var t = r.t || r[0], d = r.d || r[1];
      return "<div><dt>" + esc(t) + "</dt><dd>" + fmt(d) + "</dd></div>";
    }) + "</dl>";
  }
  function chips(list) {
    return '<ul class="chips">' + map(list, function (t) { return "<li>" + esc(t) + "</li>"; }) + "</ul>";
  }
  function table(t) {
    return '<div class="table-wrap"><table><thead><tr>' + map(t.cols, function (c) { return '<th scope="col">' + esc(c) + "</th>"; }) + "</tr></thead><tbody>" +
      map(t.rows, function (r) {
        return '<tr class="' + (r.warn ? "warn " : "") + (r.key ? "key" : "") + '">' + map(r.cells, function (c, i) {
          var tag = i === 0 ? 'th scope="row"' : "td";
          return "<" + tag + ' data-label="' + esc(t.cols[i]) + '"' + (c === "" ? ' class="empty"' : "") + ">" + (c === "" ? '<span aria-hidden="true">–</span>' : fmt(c)) + "</" + tag.split(" ")[0] + ">";
        }) + "</tr>";
      }) + "</tbody></table></div>";
  }
  function callout(title, list, tag) {
    tag = tag || "h4";
    return '<aside class="callout"><' + tag + ">" + esc(title) + "</" + tag + "><ul>" + map(list, function (c) { return "<li>" + fmt(c) + "</li>"; }) + "</ul></aside>";
  }
  function figure(d, mode) {
    return '<figure class="fig">' + window.renderDiagram(d.id, mode) + (d.caption ? "<figcaption>" + fmt(d.caption) + "</figcaption>" : "") + "</figure>";
  }
  function video(v) {
    return '<div class="video"><button type="button" class="video-poster" data-src="' + esc(v.src) + '" aria-label="' + esc(v.label) + '">' +
      '<img src="' + esc(v.poster) + '" alt="" width="1280" height="720" loading="lazy" decoding="async">' +
      '<span class="play">' + ICON.play + "</span></button></div>";
  }
  function accordion(list) {
    return '<div class="accordion">' + map(list, function (d) {
      return "<details><summary><span class=\"a-title\">" + fmt(d.t) + "</span>" +
        (d.result ? '<span class="a-result">' + esc(d.result) + "</span>" : "") + ICON.chev + "</summary>" +
        '<div class="a-body">' + rows(d.rows) + "</div></details>";
    }) + "</div>";
  }

  /* ---------- header + footer ---------- */
  function header() {
    var prefix = isHome ? "" : "index.html";
    return '<a class="skip" href="#main">Skip to content</a>' +
      '<header class="site-header"><div class="container bar">' +
      '<a class="brand" href="' + (isHome ? "#top" : "index.html") + '">' + esc(C.site.name) + "</a>" +
      '<nav id="nav" aria-label="Sections"><ul>' + map(C.nav, function (n) {
        return '<li><a href="' + prefix + n.href + '">' + esc(n.label) + "</a></li>";
      }) + "</ul></nav>" +
      '<button type="button" class="icon-btn theme-toggle" aria-label="Switch colour theme">' + ICON.theme + "</button>" +
      '<button type="button" class="menu-toggle" aria-expanded="false" aria-controls="nav">Menu</button>' +
      "</div></header>";
  }
  function footer() {
    return '<footer class="site-footer"><div class="container"><span>' + esc(C.footer) + "</span>" +
      '<span><a href="' + C.site.github + '"' + ext(C.site.github) + ">GitHub</a><a href=\"" + C.site.linkedin + '"' + ext(C.site.linkedin) + '>LinkedIn</a><a href="mailto:' + C.site.email + '">Email</a></span></div></footer>';
  }
  function secHead(title, intro) {
    return '<div class="sec-head rv"><h2>' + esc(title) + "</h2>" + (intro ? "<p>" + fmt(intro) + "</p>" : "") + "</div>";
  }

  /* ---------- home ---------- */
  function hero() {
    var h = C.hero, s = C.site;
    return '<section class="hero" id="top"><div class="container">' +
      '<div class="byline"><img src="' + s.photo + '" alt="Portrait of ' + esc(s.name) + '" width="56" height="56">' +
      '<div><p class="name">' + esc(s.name) + '</p><p class="role">' + esc(h.role) + "</p></div></div>" +
      "<h1>" + esc(h.headline) + " <em>" + esc(h.headlineAccent) + "</em></h1>" +
      stats(h.stats, "stats-hero") +
      '<div class="links"><a class="btn primary" href="' + s.resume + '">Resume (PDF)</a>' +
      '<a href="' + s.github + '"' + ext(s.github) + ">GitHub</a>" +
      '<a href="' + s.linkedin + '"' + ext(s.linkedin) + ">LinkedIn</a>" +
      '<a href="mailto:' + s.email + '">Email</a></div>' +
      "</div></section>";
  }

  function marlin(p) {
    var h = p.how;
    return '<div class="feature">' +
      '<p class="kicker">' + esc(p.name) + "</p>" +
      '<h4 class="feature-title">' + esc(p.title) + "</h4>" +
      '<p class="lead">' + fmt(p.oneLiner) + "</p>" +
      '<p class="pull">' + fmt(p.problem) + "</p>" +
      stats(p.stats) +
      rows(p.highlights) +
      '<details class="how"><summary><span>' + esc(h.label) + "</span>" + ICON.chev + "</summary><div class=\"how-body\">" +
      map(h.diagrams, function (d) { return figure(d, "auto"); }) +
      '<h5 class="sub-h">' + esc(h.principlesTitle) + "</h5>" + tiles(h.principles, "tiles-4", "h6") +
      '<h5 class="sub-h">' + esc(h.benchmark.title) + "</h5>" +
      '<p class="note">' + fmt(h.benchmark.caption) + "</p>" + table(h.benchmark) + callout(h.benchmark.notesTitle, h.benchmark.notes, "h6") +
      '<div class="pair"><div><h5 class="sub-h">' + esc(h.scaleTitle) + "</h5>" + chips(h.scale) + "</div>" +
      '<div><h5 class="sub-h">' + esc(h.stackTitle) + "</h5>" + chips(h.stack) + "</div></div>" +
      '<h5 class="sub-h">' + esc(h.nextTitle) + '</h5><ul class="list">' + map(h.next, function (n) { return "<li>" + fmt(n) + "</li>"; }) + "</ul>" +
      '<p class="note">' + esc(h.note) + "</p>" +
      "</div></details></div>";
  }

  function experience() {
    var e = C.experience;
    return '<section class="section" id="experience"><div class="container">' + secHead(e.title, e.intro) +
      '<div class="timeline">' + map(e.items, function (x) {
        return '<article class="xp rv' + (x.featured ? " featured" : "") + '">' +
          '<div class="xp-meta"><span class="dates">' + esc(x.dates) + '</span><span class="place">' + esc(x.place) + "</span></div>" +
          '<div class="xp-body"><h3>' + esc(x.role) + "</h3>" +
          '<p class="xp-org"><a href="' + x.orgUrl + '"' + ext(x.orgUrl) + ">" + esc(x.org) + "</a>" +
          (x.team ? ' <span aria-hidden="true">·</span> <a href="' + x.teamUrl + '"' + ext(x.teamUrl) + ">" + esc(x.team) + "</a>" : "") + "</p>" +
          (x.project ? marlin(x.project) : rows(x.bullets) + chips(x.tags)) +
          "</div></article>";
      }) + "</div></div></section>";
  }

  function work() {
    var w = C.work;
    return '<section class="section" id="work"><div class="container">' + secHead(w.title, w.intro) +
      map(C.projects, function (p, i) {
        return '<article class="work-card rv' + (i % 2 ? " flip" : "") + '">' +
          '<div class="work-media">' + (p.video ? video(p.video) : figure(p.diagram, "narrow")) + "</div>" +
          '<div class="work-text"><p class="kicker">' + esc(p.kicker) + "</p>" +
          '<h3><a href="' + p.page + '">' + esc(p.name) + "</a></h3>" +
          "<p>" + fmt(p.oneLiner) + "</p>" +
          '<dl class="kv">' + map(p.cardStats, function (s) { return "<div><dt>" + esc(s.n) + "</dt><dd>" + fmt(s.d) + "</dd></div>"; }) + "</dl>" +
          '<p class="tags">' + map(p.cardTags, function (t, j) { return (j ? " · " : "") + esc(t); }) + "</p>" +
          '<div class="card-links"><a class="more" href="' + p.page + '">Case study ' + ICON.next + "</a>" +
          map(p.links, function (l) { return '<a href="' + l.href + '"' + ext(l.href) + ">" + esc(l.label) + " " + ICON.out + "</a>"; }) +
          "</div></div></article>";
      }) + "</div></section>";
  }

  function publication() {
    var p = C.publication;
    return '<section class="section" id="publication"><div class="container">' + secHead(p.title) +
      '<article class="pub rv"><div class="pub-text">' +
      '<p class="kicker">' + esc(p.venue + " · " + p.type + " · " + p.year) + "</p>" +
      "<h3>" + esc(p.paperTitle) + "</h3>" +
      "<p>" + fmt(p.summary) + "</p>" +
      '<p class="note">In <em>' + esc(p.book) + "</em>. " + esc(p.note) + "</p>" +
      '<a class="btn" href="' + p.href + '"' + ext(p.href) + ">" + esc(p.linkLabel) + " " + ICON.out + "</a></div>" +
      '<dl class="pub-stats">' + map(p.stats, function (s) { return "<div><dt>" + esc(s.n) + "</dt><dd>" + esc(s.d) + "</dd></div>"; }) + "</dl>" +
      "</article></div></section>";
  }

  function about() {
    var a = C.about;
    return '<section class="section" id="about"><div class="container">' + secHead(a.title) +
      '<div class="about-grid rv"><div class="bio">' + map(a.bio, function (b) { return "<p>" + fmt(b) + "</p>"; }) + "</div>" +
      '<div><h3 class="sub-h">' + esc(a.educationTitle) + '</h3><ul class="edu">' + map(a.education, function (e) {
        return "<li><strong>" + esc(e.degree) + "</strong><span>" + esc(e.school) + '</span><span class="mono">' + esc(e.dates) + (e.note ? " · " + esc(e.note) : "") + "</span></li>";
      }) + "</ul></div></div>" +
      '<div class="skills rv"><h3 class="sub-h">' + esc(a.skillsTitle) + '</h3><dl class="rows skills-rows">' + map(a.skills, function (s) {
        return "<div><dt>" + esc(s.group) + "</dt><dd>" + chips(s.items) + "</dd></div>";
      }) + "</dl></div>" +
      '<div class="beyond rv"><h3>' + esc(a.beyondTitle) + "</h3><p class=\"note\">" + esc(a.beyondIntro) + "</p>" + tiles(a.beyond, "tiles-3") + "</div>" +
      "</div></section>";
  }

  function contact() {
    var c = C.contact, s = C.site;
    return '<section class="section contact" id="contact"><div class="container rv">' +
      "<h2>" + esc(c.title) + " <em>" + esc(c.accent) + "</em></h2>" +
      '<div class="links"><a class="btn primary" href="mailto:' + s.email + '">' + esc(s.email) + "</a>" +
      '<a href="' + s.linkedin + '"' + ext(s.linkedin) + ">LinkedIn</a>" +
      '<a href="' + s.github + '"' + ext(s.github) + ">GitHub</a>" +
      '<a href="' + s.resume + '">Resume (PDF)</a></div>' +
      "</div></section>";
  }

  /* ---------- project page ---------- */
  function project(slug) {
    var idx = -1;
    C.projects.forEach(function (p, i) { if (p.slug === slug) idx = i; });
    var p = C.projects[idx], nextP = C.projects[(idx + 1) % C.projects.length];
    var sections = [["problem", "Problem"], ["built", "What I built"], ["architecture", "Architecture"], ["evidence", "How I know it works"], ["next", "What I'd do next"]];

    function sec(id, title, inner) {
      return '<section class="p-section" id="' + id + '"><div class="container"><h2 class="rv">' + esc(title) + "</h2>" + inner + "</div></section>";
    }
    var story = p.story ? '<div class="story rv"><div class="story-num"><s>' + esc(p.story.before) + "</s><span>" + esc(p.story.after) + "</span></div>" +
      '<div><p class="kicker">' + esc(p.story.kicker) + "</p><h3>" + esc(p.story.title) + '</h3><ul class="list">' +
      map(p.story.points, function (x) { return "<li>" + fmt(x) + "</li>"; }) + "</ul></div></div>" : "";
    var protocol = p.protocol ? '<div class="protocol rv"><h3 class="sub-h">' + esc(p.protocol.title) + '</h3><ol class="steps">' +
      map(p.protocol.steps, function (s) { return "<li><span>" + esc(s.k) + "</span><strong>" + esc(s.v) + "</strong></li>"; }) +
      '</ol><p class="note">' + esc(p.protocol.note) + "</p></div>" : "";

    return '<article><header class="p-hero"><div class="container">' +
      '<a class="back" href="index.html#work">' + ICON.back + " All work</a>" +
      '<p class="kicker">' + esc(p.kicker) + "</p><h1>" + esc(p.name) + "</h1>" +
      '<p class="lead">' + fmt(p.oneLiner) + "</p>" +
      '<div class="links">' + map(p.links, function (l, i) {
        return '<a class="btn' + (i === 0 ? " primary" : "") + '" href="' + l.href + '"' + ext(l.href) + ">" + esc(l.label) + " " + ICON.out + "</a>";
      }) + "</div>" +
      stats(p.stats, "stats-4") +
      (p.video ? '<div id="video" class="rv">' + video(p.video) + "</div>" : "") +
      '<nav class="p-nav" aria-label="On this page"><ul>' + map(sections, function (s) { return '<li><a href="#' + s[0] + '">' + s[1] + "</a></li>"; }) + "</ul></nav>" +
      "</div></header>" +
      sec("problem", "Problem", '<div class="rv">' + tiles(p.problem, "tiles-2", "h3") + "</div>" + story) +
      sec("built", "What I built", '<div class="rv">' + tiles(p.built, p.built.length > 4 ? "tiles-3" : "tiles-2", "h3") + "</div>" +
        (p.decisions ? '<div class="rv"><h3 class="sub-h">' + esc(p.decisionsTitle) + "</h3>" + accordion(p.decisions) + "</div>" : "") +
        (p.engineering ? '<div class="rv"><h3 class="sub-h">' + esc(p.engineeringTitle) + "</h3>" + rows(p.engineering) + "</div>" : "")) +
      sec("architecture", "Architecture", '<div class="rv">' + figure(p.diagram, "auto") + "</div>") +
      sec("evidence", "How I know it works", protocol + '<div class="rv">' + tiles(p.method, "tiles-3", "h3") + "</div>" +
        '<div class="rv">' + table(p.results) + "</div>" + '<div class="rv">' + callout(p.caveatsTitle, p.caveats, "h3") + "</div>") +
      sec("next", "What I'd do next", '<ul class="list big rv">' + map(p.next, function (n) { return "<li>" + fmt(n) + "</li>"; }) + "</ul>" +
        '<div class="rv"><h3 class="sub-h">Stack</h3>' + chips(p.stack) + "</div>") +
      '<nav class="p-next" aria-label="More work"><div class="container"><a href="' + nextP.page + '"><span>Next</span><strong>' + esc(nextP.shortName || nextP.name) + " " + ICON.next + "</strong></a></div></nav>" +
      "</article>";
  }

  /* ---------- render ---------- */
  var main = isHome ? hero() + experience() + work() + publication() + about() + contact() : project(body.dataset.project);
  body.insertAdjacentHTML("afterbegin", header() + '<main id="main">' + main + "</main>" + footer());

  /* ---------- behaviour ---------- */
  // Theme: system default, toggle remembered.
  var themeBtn = document.querySelector(".theme-toggle");
  function currentTheme() { return root.dataset.theme || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"); }
  function labelTheme() { themeBtn.setAttribute("aria-label", "Switch to " + (currentTheme() === "dark" ? "light" : "dark") + " theme"); }
  labelTheme();
  themeBtn.addEventListener("click", function () {
    var next = currentTheme() === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch (e) {}
    labelTheme();
  });

  // Mobile menu
  var menuBtn = document.querySelector(".menu-toggle"), nav = document.getElementById("nav");
  function setMenu(open) { menuBtn.setAttribute("aria-expanded", String(open)); nav.classList.toggle("open", open); }
  menuBtn.addEventListener("click", function () { setMenu(menuBtn.getAttribute("aria-expanded") !== "true"); });
  nav.addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") setMenu(false); });

  // Header hairline once the page scrolls
  var head = document.querySelector(".site-header");
  function onScroll() { head.classList.toggle("scrolled", window.scrollY > 8); }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  // Videos load only when asked for
  document.addEventListener("click", function (e) {
    var b = e.target.closest(".video-poster");
    if (!b) return;
    var v = document.createElement("video");
    v.src = b.dataset.src;
    v.poster = b.querySelector("img").getAttribute("src");
    v.controls = true; v.muted = true; v.playsInline = true; v.autoplay = true;
    v.setAttribute("aria-label", b.getAttribute("aria-label").replace(/^Play the /, ""));
    b.replaceWith(v);
    v.focus();
  });

  if (!("IntersectionObserver" in window)) return;

  // Highlight the section in view
  var links = {};
  document.querySelectorAll("#nav a, .p-nav a").forEach(function (a) {
    var id = a.getAttribute("href").split("#")[1];
    if (id && document.getElementById(id)) links[id] = a;
  });
  var spy = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (!en.isIntersecting) return;
      Object.keys(links).forEach(function (k) { links[k].removeAttribute("aria-current"); });
      links[en.target.id].setAttribute("aria-current", "true");
    });
  }, { rootMargin: "-30% 0px -65% 0px" });
  Object.keys(links).forEach(function (id) { spy.observe(document.getElementById(id)); });

  // Gentle reveal on scroll
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  root.classList.add("motion");
  var rv = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) { en.target.classList.add("in"); rv.unobserve(en.target); }
    });
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });
  document.querySelectorAll(".rv").forEach(function (el) { rv.observe(el); });
})();
