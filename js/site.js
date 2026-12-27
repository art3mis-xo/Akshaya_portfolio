/* Renders the pages from js/content.js and wires up behaviour. Layout only: no copy lives here. */
(function () {
  var C = window.CONTENT;
  var body = document.body;
  var isHome = body.dataset.page === "home";
  var root = document.documentElement;
  var reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- helpers ---------- */
  function esc(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function fmt(s) {
    return esc(s).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>").replace(/`(.+?)`/g, "<code>$1</code>");
  }
  function map(list, fn) { return (list || []).map(fn).join(""); }
  function ext(href) { return /^https?:/.test(href) ? ' target="_blank" rel="noopener"' : ""; }

  function svg(d, cls) { return '<svg class="' + (cls || "i") + '" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' + d + "</svg>"; }
  var ICON = {
    out: svg('<path d="M7 17 17 7M8 7h9v9"/>'),
    next: svg('<path d="M4 12h16M14 6l6 6-6 6"/>'),
    back: svg('<path d="M20 12H4M10 6l-6 6 6 6"/>'),
    check: svg('<path d="m5 12.5 4.5 4.5L19 7.5"/>', "check"),
    chev: svg('<path d="m6 9 6 6 6-6"/>', "chev"),
    pin: svg('<path d="M12 21s-6-5.6-6-11a6 6 0 0 1 12 0c0 5.4-6 11-6 11z"/><circle cx="12" cy="10" r="2.2"/>'),
    download: svg('<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>'),
    mail: svg('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>'),
    theme: svg('<circle cx="12" cy="12" r="8"/><path d="M12 4a8 8 0 0 1 0 16z" fill="currentColor"/>'),
    github: '<svg class="i" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.08.63-1.33-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.6 9.6 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2z"/></svg>',
    linkedin: '<svg class="i" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.75h4v11H3zm6.5 0h3.8v1.5h.06c.53-1 1.83-2.06 3.77-2.06 4.03 0 4.77 2.65 4.77 6.1v5.46h-4v-4.84c0-1.16-.02-2.64-1.61-2.64-1.61 0-1.86 1.26-1.86 2.56v4.92h-4z"/></svg>',
    play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" fill="currentColor"/></svg>',
    ml: svg('<rect x="7" y="7" width="10" height="10" rx="2"/><path d="M10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4"/>', "ico"),
    llm: svg('<path d="M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z"/><path d="M18.5 15.5l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z"/>', "ico"),
    server: svg('<rect x="4" y="4" width="16" height="7" rx="2"/><rect x="4" y="13" width="16" height="7" rx="2"/><path d="M8 7.5h.01M8 16.5h.01"/>', "ico"),
    tools: svg('<path d="M12 3 3 8l9 5 9-5z"/><path d="m3 12 9 5 9-5M3 16l9 5 9-5"/>', "ico")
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
      return '<div class="tile">' + (t.t ? "<" + tag + ">" + fmt(t.t) + "</" + tag + ">" : "") + "<p>" + fmt(t.d) + "</p></div>";
    }) + "</div>";
  }
  function rows(list) {
    return '<dl class="rows">' + map(list, function (r) {
      return "<div><dt>" + esc(r.t || r[0]) + "</dt><dd>" + fmt(r.d || r[1]) + "</dd></div>";
    }) + "</dl>";
  }
  function chips(list) {
    return '<ul class="chips">' + map(list, function (t) { return "<li>" + esc(t) + "</li>"; }) + "</ul>";
  }
  function checks(list, cls) {
    return '<ul class="checks ' + (cls || "") + '">' + map(list, function (c) {
      return "<li>" + ICON.check + "<span>" + (typeof c === "string" ? fmt(c) : "<strong>" + esc(c.t) + ":</strong> " + fmt(c.d)) + "</span></li>";
    }) + "</ul>";
  }
  function table(t) {
    return '<div class="table-wrap"><table><thead><tr>' + map(t.cols, function (c) { return '<th scope="col">' + esc(c) + "</th>"; }) + "</tr></thead><tbody>" +
      map(t.rows, function (r) {
        return '<tr class="' + (r.warn ? "warn " : "") + (r.key ? "key" : "") + '">' + map(r.cells, function (c, i) {
          var open = i === 0 ? 'th scope="row"' : "td", close = i === 0 ? "th" : "td";
          return "<" + open + ' data-label="' + esc(t.cols[i]) + '"' + (c === "" ? ' class="empty"' : "") + ">" + (c === "" ? '<span aria-hidden="true">–</span>' : fmt(c)) + "</" + close + ">";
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
  function video(v, id) {
    return '<div class="video"' + (id ? ' id="' + id + '"' : "") + '><button type="button" class="video-poster" data-src="' + esc(v.src) + '" aria-label="' + esc(v.label) + '">' +
      '<img src="' + esc(v.poster) + '" alt="" width="1280" height="720" loading="lazy" decoding="async">' +
      '<span class="play">' + ICON.play + "</span></button></div>";
  }
  function accordion(list) {
    return '<div class="accordion">' + map(list, function (d) {
      return '<details><summary><span class="a-title">' + fmt(d.t) + "</span>" +
        (d.result ? '<span class="a-result">' + esc(d.result) + "</span>" : "") + ICON.chev + "</summary>" +
        '<div class="a-body">' + rows(d.rows) + "</div></details>";
    }) + "</div>";
  }
  function secHead(kicker, title, intro, id) {
    return '<header class="sec-head rv">' + (kicker ? '<p class="pill">' + esc(kicker) + "</p>" : "") +
      "<h2" + (id ? ' id="' + id + '"' : "") + ">" + esc(title) + "</h2>" + (intro ? "<p>" + fmt(intro) + "</p>" : "") + "</header>";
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
  function socials() {
    var s = C.site;
    return '<div class="socials">' +
      '<a class="icon-btn" href="' + s.github + '"' + ext(s.github) + ' aria-label="GitHub">' + ICON.github + "</a>" +
      '<a class="icon-btn" href="' + s.linkedin + '"' + ext(s.linkedin) + ' aria-label="LinkedIn">' + ICON.linkedin + "</a>" +
      '<a class="icon-btn" href="mailto:' + s.email + '" aria-label="Email">' + ICON.mail + "</a></div>";
  }
  function footer() {
    return '<footer class="site-footer"><div class="container"><span>' + esc(C.footer) + "</span>" + socials() + "</div></footer>";
  }

  /* ---------- home ---------- */
  function hero() {
    var h = C.hero, s = C.site;
    return '<section class="hero" id="top"><div class="container">' +
      '<p class="greeting">' + esc(h.greeting) + "</p>" +
      '<h1><span class="lead-line">' + esc(h.lead) + "</span>" +
      '<span class="rotator" aria-hidden="true">' + map(h.rotate, function (r, i) { return '<span class="rot' + (i === 0 ? " on" : "") + '">' + esc(r) + "</span>"; }) + "</span>" +
      '<span class="sr-only"> ' + esc(h.rotate.join(", ")) + "</span></h1>" +
      '<p class="hero-desc">' + fmt(h.description) + "</p>" +
      '<div class="hero-cta"><a class="btn primary" href="' + h.primary.href + '">' + esc(h.primary.label) + " " + ICON.next + "</a>" +
      "</div>" +
      socials() +
      "</div></section>";
  }

  function about() {
    var a = C.about;
    return '<section class="section" id="about" aria-labelledby="about-h"><div class="container about-grid">' +
      '<div class="about-photo rv"><img src="' + a.photo + '" alt="Portrait of ' + esc(C.site.name) + '" width="800" height="1000" loading="lazy" decoding="async"></div>' +
      '<div class="about-text rv"><h2 id="about-h">' + esc(a.title) + "</h2>" +
      map(a.paragraphs, function (p) { return "<p>" + fmt(p) + "</p>"; }) +
      '<a class="btn" href="' + C.site.resume + '">' + ICON.download + " Download CV</a></div>" +
      "</div></section>";
  }

  function skills() {
    var k = C.skills;
    return '<section class="section alt" id="skills" aria-labelledby="skills-h"><div class="container">' + secHead(k.kicker, k.title, k.intro, "skills-h") +
      '<div class="skill-grid">' + map(k.groups, function (g) {
        return '<article class="skill-card rv"><span class="ico-wrap">' + (ICON[g.icon] || "") + "</span><h3>" + esc(g.title) + "</h3>" + chips(g.items) + "</article>";
      }) + "</div></div></section>";
  }

  function work() {
    var w = C.work;
    return '<section class="section" id="projects" aria-labelledby="projects-h"><div class="container">' + secHead(w.kicker, w.title, w.intro, "projects-h") +
      '<div class="showcase">' + map(C.projects, function (p, i) {
        var vid = p.video ? "vid-" + p.slug : "";
        var links = map(p.links, function (l) { return '<a href="' + l.href + '"' + ext(l.href) + ">" + esc(l.label === "Live" ? "Live Demo" : l.label) + " " + ICON.out + "</a>"; }) +
          (p.video ? '<button type="button" class="linkish" data-play="' + vid + '">Demo Video ' + ICON.play.replace("<svg", '<svg class="i"') + "</button>" : "") +
          '<a class="more" href="' + p.page + '">Case Study ' + ICON.next + "</a>";
        return '<article class="show-row rv' + (i % 2 ? " flip" : "") + '">' +
          '<div class="show-media">' + (p.video ? video(p.video, vid) : p.image ? '<div class="video poster-only"><img src="' + esc(p.image) + '" alt="' + esc(p.imageAlt || "") + '" width="1920" height="1080" loading="lazy" decoding="async"></div>' : figure(p.diagram, "narrow")) + "</div>" +
          '<div class="show-text"><p class="kicker">' + esc(p.category) + "</p>" +
          '<h3><a href="' + p.page + '">' + esc(p.cardName || p.name) + "</a></h3>" +
          '<p class="tagline">' + fmt(p.tagline) + "</p>" +
          '<p class="explain">' + fmt(p.explanation) + "</p>" +
          checks(p.highlights) +
          '<p class="stackline">' + map(p.techStack, function (t, j) { return (j ? '<span aria-hidden="true"> · </span>' : "") + esc(t); }) + "</p>" +
          '<div class="card-links">' + links + "</div></div></article>";
      }) + "</div></div></section>";
  }

  function experience() {
    var e = C.experience;
    return '<section class="section alt" id="experience" aria-labelledby="exp-h"><div class="container">' + secHead(e.kicker, e.title, e.intro, "exp-h") +
      '<ol class="journey">' + map(e.items, function (x, i) {
        return '<li class="j-item rv' + (i % 2 ? " right" : " left") + '"><span class="j-dot" aria-hidden="true"></span><div class="j-card">' +
          '<p class="j-dates">' + esc(x.dates) + "</p>" +
          '<h3><a href="' + x.orgUrl + '"' + ext(x.orgUrl) + ">" + esc(x.org) + "</a></h3>" +
          '<p class="j-role">' + esc(x.role) + "</p>" +
          (x.team ? '<p class="j-team"><a href="' + x.teamUrl + '"' + ext(x.teamUrl) + ">" + esc(x.team) + "</a></p>" : "") +
          '<p class="j-place">' + ICON.pin + esc(x.place) + "</p>" +
          (x.headline ? '<p class="j-headline">' + esc(x.headline) + "</p>" : "") +
          checks(x.bullets) +
          (x.more ? '<a class="j-more" href="' + x.more.href + '">' + esc(x.more.label) + " " + ICON.next + "</a>" : "") +
          "</div></li>";
      }) + "</ol></div></section>";
  }

  function education() {
    var e = C.education;
    return '<section class="section" id="education" aria-labelledby="edu-h"><div class="container">' + secHead(e.kicker, e.title, "", "edu-h") +
      '<div class="edu-grid">' + map(e.items, function (x) {
        return '<article class="edu-card rv"><p class="j-dates">' + esc(x.dates) + "</p><h3>" + esc(x.school) + "</h3>" +
          '<p class="edu-degree">' + esc(x.degree) + "</p>" +
          '<p class="edu-meta"><span>' + esc(x.place) + '</span><span class="grade">' + esc(x.grade) + "</span></p></article>";
      }) + "</div></div></section>";
  }

  function publication() {
    var p = C.publication;
    return '<section class="section alt" id="publication" aria-labelledby="pub-h"><div class="container">' + secHead("Research", p.title, "", "pub-h") +
      '<article class="pub rv"><div class="pub-text">' +
      '<p class="kicker">' + esc(p.venue + " · " + p.type + " · " + p.year) + "</p>" +
      "<h3>" + esc(p.paperTitle) + "</h3>" +
      "<p>" + fmt(p.summary) + "</p>" +
      '<p class="note">In <em>' + esc(p.book) + "</em>. " + esc(p.note) + "</p>" +
      '<a class="btn" href="' + p.href + '"' + ext(p.href) + ">" + esc(p.linkLabel) + " " + ICON.out + "</a></div>" +
      '<dl class="pub-stats">' + map(p.stats, function (s) { return "<div><dt>" + esc(s.n) + "</dt><dd>" + esc(s.d) + "</dd></div>"; }) + "</dl>" +
      "</article></div></section>";
  }

  function beyond() {
    var b = C.beyond;
    return '<section class="section" id="beyond" aria-labelledby="beyond-h"><div class="container">' + secHead("Off the clock", b.title, b.intro, "beyond-h") +
      '<div class="tiles tiles-3 hobbies">' + map(b.items, function (t, i) {
        return '<div class="tile hobby rv" style="--i:' + i + '">' + (window.renderHobbyArt ? window.renderHobbyArt(t.art) : "") +
          "<h3>" + fmt(t.t) + "</h3><p>" + fmt(t.d) + "</p></div>";
      }) + "</div></div></section>";
  }

  function contact() {
    var c = C.contact, s = C.site;
    return '<section class="section alt contact" id="contact" aria-labelledby="contact-h"><div class="container narrow rv">' +
      '<h2 id="contact-h">' + esc(c.title) + "</h2>" +
      '<p class="contact-text">' + fmt(c.text) + "</p>" +
      '<a class="btn primary big" href="mailto:' + s.email + '">' + ICON.mail + " " + esc(s.email) + "</a>" +
      '<hr aria-hidden="true">' + socials() +
      "</div></section>";
  }

  /* ---------- case-study page ---------- */
  function caseStudy(slug) {
    var idx = -1;
    C.projects.forEach(function (p, i) { if (p.slug === slug) idx = i; });
    var p = idx >= 0 ? C.projects[idx] : C[slug];
    var nextP = C.projects[(idx + 1) % C.projects.length];
    var sections = p.sections ? p.sections.map(function (s) { return [s.id, esc(s.nav)]; }) : [["problem", "Problem"], ["built", "What I built"], ["architecture", "Architecture"], ["evidence", "How I know it works"], ["next", "What I'd do next"]];

    function sec(id, title, inner) {
      return '<section class="p-section" id="' + id + '"><div class="container"><h2 class="rv">' + esc(title) + "</h2>" + inner + "</div></section>";
    }
    var story = p.story ? '<div class="story rv"><div class="story-num"><s>' + esc(p.story.before) + "</s><span>" + esc(p.story.after) + "</span></div>" +
      '<div><p class="kicker">' + esc(p.story.kicker) + "</p><h3>" + esc(p.story.title) + '</h3><ul class="list">' +
      map(p.story.points, function (x) { return "<li>" + fmt(x) + "</li>"; }) + "</ul></div></div>" : "";
    var protocol = p.protocol ? '<div class="protocol rv"><h3 class="sub-h">' + esc(p.protocol.title) + '</h3><ol class="steps">' +
      map(p.protocol.steps, function (s) { return "<li><span>" + esc(s.k) + "</span><strong>" + esc(s.v) + "</strong></li>"; }) +
      '</ol><p class="note">' + esc(p.protocol.note) + "</p></div>" : "";

    // One block of a page that defines its own sections (see marlin in js/content.js)
    function block(b) {
      var inner = b.text ? '<p class="lead">' + fmt(b.text) + "</p>" :
        b.tiles ? tiles(b.tiles, b.cols || "tiles-2", "h3") :
        b.list ? '<ul class="list big">' + map(b.list, function (x) { return "<li>" + fmt(x) + "</li>"; }) + "</ul>" :
        b.note ? '<p class="note">' + fmt(b.note) + "</p>" :
        b.chips ? chips(b.chips) :
        '<div class="story"><div class="story-num">' + (b.story.before ? "<s>" + esc(b.story.before) + "</s>" : "") + "<span>" + esc(b.story.after) + '</span></div><div class="story-text">' +
          map(b.story.text, function (x) { return "<p>" + fmt(x) + "</p>"; }) + "</div></div>";
      return '<div class="rv">' + (b.title ? '<h3 class="sub-h">' + esc(b.title) + "</h3>" : "") + inner + "</div>";
    }
    function standard() {
      return sec("problem", "Problem", '<div class="rv">' + tiles(p.problem, "tiles-2", "h3") + "</div>" + story) +
      sec("built", "What I built", '<div class="rv">' + tiles(p.built, p.built.length > 4 ? "tiles-3" : "tiles-2", "h3") + "</div>" +
        (p.decisions ? '<div class="rv"><h3 class="sub-h">' + esc(p.decisionsTitle) + "</h3>" + accordion(p.decisions) + "</div>" : "") +
        (p.engineering ? '<div class="rv"><h3 class="sub-h">' + esc(p.engineeringTitle) + "</h3>" + rows(p.engineering) + "</div>" : "")) +
      sec("architecture", "Architecture", '<div class="rv">' + figure(p.diagram, "auto") + "</div>") +
      sec("evidence", "How I know it works", protocol + '<div class="rv">' + tiles(p.method, "tiles-3", "h3") + "</div>" +
        '<div class="rv">' + table(p.results) + "</div>" + '<div class="rv">' + callout(p.caveatsTitle, p.caveats, "h3") + "</div>") +
      sec("next", "What I'd do next", '<ul class="list big rv">' + map(p.next, function (n) { return "<li>" + fmt(n) + "</li>"; }) + "</ul>" +
        '<div class="rv"><h3 class="sub-h">Stack</h3>' + chips(p.stack) + "</div>");
    }

    return '<article><header class="p-hero"><div class="container">' +
      '<a class="back" href="' + (p.backHref || "index.html#projects") + '">' + ICON.back + " " + esc(p.backLabel || "All projects") + "</a>" +
      '<p class="kicker">' + esc(p.kicker) + "</p><h1>" + esc(p.name) + "</h1>" +
      '<p class="lead">' + fmt(p.oneLiner) + "</p>" +
      (p.links.length ? '<div class="links">' + map(p.links, function (l, i) {
        return '<a class="btn' + (i === 0 ? " primary" : "") + '" href="' + l.href + '"' + ext(l.href) + ">" + esc(l.label) + " " + ICON.out + "</a>";
      }) + "</div>" : "") +
      (p.note ? '<p class="note p-note">' + esc(p.note) + "</p>" : "") +
      stats(p.stats, p.stats.length === 4 ? "stats-4" : "") +
      (p.video ? '<div id="video" class="rv">' + video(p.video) + "</div>" : "") +
      '<nav class="p-nav" aria-label="On this page"><ul>' + map(sections, function (s) { return '<li><a href="#' + s[0] + '">' + s[1] + "</a></li>"; }) + "</ul></nav>" +
      "</div></header>" +
      (p.sections ? map(p.sections, function (s) { return sec(s.id, s.title, map(s.blocks, block)); }) : standard()) +
      '<nav class="p-next" aria-label="More work"><div class="container"><a href="' + nextP.page + '"><span>' + (idx >= 0 ? "Next project" : "Selected work") + "</span><strong>" + esc(nextP.shortName || nextP.name) + " " + ICON.next + "</strong></a></div></nav>" +
      "</article>";
  }

  /* ---------- render ---------- */
  var main = isHome ? hero() + about() + skills() + work() + experience() + education() + publication() + beyond() + contact() : caseStudy(body.dataset.project);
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

  if (window.initHobbyArt) window.initHobbyArt(document.getElementById("beyond"), reduceMotion);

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

  // Rotating phrase in the hero (cross-fade, not typing)
  var rots = document.querySelectorAll(".rot");
  if (rots.length > 1 && !reduceMotion) {
    var r = 0;
    setInterval(function () {
      if (document.hidden) return;
      rots[r].classList.remove("on");
      r = (r + 1) % rots.length;
      rots[r].classList.add("on");
    }, 2600);
  }

  // Videos load only when asked for
  function playVideo(b) {
    var v = document.createElement("video");
    v.src = b.dataset.src;
    v.poster = b.querySelector("img").getAttribute("src");
    v.controls = true; v.muted = true; v.playsInline = true; v.autoplay = true;
    v.setAttribute("aria-label", b.getAttribute("aria-label").replace(/^Play the /, ""));
    b.replaceWith(v);
    v.focus({ preventScroll: true });
  }
  document.addEventListener("click", function (e) {
    var b = e.target.closest(".video-poster");
    if (b) { playVideo(b); return; }
    var l = e.target.closest("[data-play]");
    if (!l) return;
    var box = document.getElementById(l.dataset.play);
    if (!box) return;
    box.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
    var poster = box.querySelector(".video-poster");
    if (poster) playVideo(poster);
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
  if (reduceMotion) return;
  root.classList.add("motion");
  var rv = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) { en.target.classList.add("in"); rv.unobserve(en.target); }
    });
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });
  document.querySelectorAll(".rv").forEach(function (el) { rv.observe(el); });
})();
