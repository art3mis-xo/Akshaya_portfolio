/*
  Small animated illustrations for "When I'm Not Building".
  Each is an inline SVG using SMIL animation, so it can be paused and resumed from JS:
  they play only while the section is on screen, and hold a still frame for reduced motion.
*/
(function () {
  var W = 220, H = 110;
  function open(label) { return '<svg class="art" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="' + label + '">'; }

  var TRACK = "M58 22 H162 A33 33 0 0 1 162 88 H58 A33 33 0 0 1 58 22 Z";

  function f1() {
    return open("A car lapping a small race circuit") +
      '<path class="trk" d="' + TRACK + '"/>' +
      '<path class="trk-line" d="' + TRACK + '"/>' +
      '<g class="flag" transform="translate(104 12)">' +
      map([0, 1, 2], function (r) { return map([0, 1, 2], function (c) { return (r + c) % 2 ? "" : '<rect x="' + c * 4 + '" y="' + r * 4 + '" width="4" height="4"/>'; }); }) +
      "</g>" +
      '<g class="car"><rect x="-9" y="-4.5" width="18" height="9" rx="3"/><rect class="car-nose" x="5" y="-2.5" width="5" height="5" rx="1"/>' +
      '<animateMotion dur="2.8s" repeatCount="indefinite" rotate="auto" path="' + TRACK + '"/></g>' +
      "</svg>";
  }

  function chess() {
    var s = 20, x0 = 70, y0 = 15, cells = "";
    for (var r = 0; r < 4; r++) for (var c = 0; c < 4; c++) {
      cells += '<rect class="' + ((r + c) % 2 ? "sq-d" : "sq-l") + '" x="' + (x0 + c * s) + '" y="' + (y0 + r * s) + '" width="' + s + '" height="' + s + '"/>';
    }
    // knight starts at column 0, row 3 and hops two right, one up (an L), then back
    return open("A chess knight making its L-shaped move") + cells +
      '<rect class="target" x="' + (x0 + 2 * s) + '" y="' + (y0 + 2 * s) + '" width="' + s + '" height="' + s + '">' +
      '<animate attributeName="opacity" values="0;0;.9;.9;0" keyTimes="0;.25;.4;.8;1" dur="3s" repeatCount="indefinite"/></rect>' +
      '<text class="piece" x="' + (x0 + s / 2) + '" y="' + (y0 + 3 * s + 15) + '" text-anchor="middle">♞' +
      '<animateTransform attributeName="transform" type="translate" values="0 0;0 0;40 -20;40 -20;0 0" keyTimes="0;.3;.45;.85;1" calcMode="spline" keySplines="0 0 1 1;.3 0 .2 1;0 0 1 1;.3 0 .2 1" dur="3s" repeatCount="indefinite"/></text>' +
      "</svg>";
  }

  function sudoku() {
    var s = 26, x0 = 71, y0 = 16, out = open("Digits filling into a small sudoku grid");
    var given = { 0: 5, 4: 7, 8: 2 }, fill = [[1, 3], [2, 9], [3, 8], [5, 1], [6, 4], [7, 6]];
    for (var i = 0; i < 9; i++) out += '<rect class="cell" x="' + (x0 + (i % 3) * s) + '" y="' + (y0 + Math.floor(i / 3) * s) + '" width="' + s + '" height="' + s + '"/>';
    out += '<rect class="grid-frame" x="' + x0 + '" y="' + y0 + '" width="' + 3 * s + '" height="' + 3 * s + '"/>';
    Object.keys(given).forEach(function (k) {
      out += '<text class="given" x="' + (x0 + (k % 3) * s + s / 2) + '" y="' + (y0 + Math.floor(k / 3) * s + 18) + '" text-anchor="middle">' + given[k] + "</text>";
    });
    fill.forEach(function (f, n) {
      var a = 0.08 + n * 0.1;
      out += '<text class="filled" x="' + (x0 + (f[0] % 3) * s + s / 2) + '" y="' + (y0 + Math.floor(f[0] / 3) * s + 18) + '" text-anchor="middle" opacity="0">' + f[1] +
        '<animate attributeName="opacity" values="0;0;1;1;0" keyTimes="0;' + a.toFixed(2) + ";" + (a + 0.04).toFixed(2) + ';.9;1" dur="5s" repeatCount="indefinite"/></text>';
    });
    return out + "</svg>";
  }

  function spanish() {
    var levels = ["A1", "A2", "B1", "B2", "C1", "C2"], seg = 26, gap = 4, x0 = 22, y0 = 76, out = open("A ¡Hola! speech bubble above a language level bar with A1 filling in");
    out += '<g class="bubble"><path d="M70 12 H150 A10 10 0 0 1 160 22 V44 A10 10 0 0 1 150 54 H104 L94 63 L94 54 H70 A10 10 0 0 1 60 44 V22 A10 10 0 0 1 70 12 Z"/>' +
      '<text x="110" y="40" text-anchor="middle">¡Hola!</text>' +
      '<animateTransform attributeName="transform" type="translate" values="0 2;0 -2;0 2" dur="2.4s" repeatCount="indefinite" calcMode="spline" keySplines=".4 0 .6 1;.4 0 .6 1"/></g>';
    levels.forEach(function (l, i) {
      var x = x0 + i * (seg + gap);
      out += '<rect class="lvl" x="' + x + '" y="' + y0 + '" width="' + seg + '" height="8" rx="4"/>';
      out += '<text class="lvl-t' + (i === 0 ? " on" : "") + '" x="' + (x + seg / 2) + '" y="' + (y0 + 24) + '" text-anchor="middle">' + l + "</text>";
    });
    out += '<rect class="lvl-fill" x="' + x0 + '" y="' + y0 + '" width="0" height="8" rx="4">' +
      '<animate attributeName="width" values="0;' + seg + ";" + seg + ';0" keyTimes="0;.45;.9;1" dur="3.2s" repeatCount="indefinite" calcMode="spline" keySplines=".3 0 .2 1;0 0 1 1;0 0 1 1"/></rect>';
    return out + "</svg>";
  }

  function japanese() {
    var chars = ["こ", "ん", "に", "ち", "は"], out = open("The word konnichiwa appearing in Japanese, one character at a time");
    chars.forEach(function (c, i) {
      var a = 0.05 + i * 0.1;
      out += '<text class="kana" x="' + (50 + i * 30) + '" y="62" text-anchor="middle" opacity="0">' + c +
        '<animate attributeName="opacity" values="0;0;1;1;0" keyTimes="0;' + a.toFixed(2) + ";" + (a + 0.06).toFixed(2) + ';.88;1" dur="4.5s" repeatCount="indefinite"/></text>';
    });
    out += '<text class="romaji" x="110" y="90" text-anchor="middle">konnichiwa</text>';
    return out + "</svg>";
  }

  function anime() {
    return open("An episode counter climbing past one thousand") +
      '<text class="ep-label" x="110" y="30" text-anchor="middle">EPISODE</text>' +
      '<text class="ep-num" x="110" y="66" text-anchor="middle" data-count="1000">1000+</text>' +
      '<rect class="ep-track" x="40" y="84" width="140" height="6" rx="3"/>' +
      '<rect class="ep-fill" x="40" y="84" width="140" height="6" rx="3"/>' +
      "</svg>";
  }

  function map(list, fn) { return list.map(fn).join(""); }

  var ART = { f1: f1, chess: chess, sudoku: sudoku, spanish: spanish, japanese: japanese, anime: anime };
  window.renderHobbyArt = function (key) { return ART[key] ? '<div class="hobby-art" aria-hidden="false">' + ART[key]() + "</div>" : ""; };

  // Play only while visible; hold a still frame for reduced motion.
  window.initHobbyArt = function (section, reduceMotion) {
    if (!section) return;
    var svgs = [].slice.call(section.querySelectorAll("svg.art"));
    var counter = section.querySelector(".ep-num");
    if (reduceMotion || !("IntersectionObserver" in window)) {
      // Replace each animation with its finished state, so every card shows a complete still frame.
      svgs.forEach(function (s) {
        [].slice.call(s.querySelectorAll("animate, animateTransform, animateMotion")).forEach(function (a) {
          var el = a.parentNode, name = a.getAttribute("attributeName");
          if (a.tagName === "animateMotion") el.setAttribute("transform", "translate(110 22)");
          else if (name === "opacity" || name === "width") {
            var vals = a.getAttribute("values").split(";").map(parseFloat);
            el.setAttribute(name, Math.max.apply(null, vals));
          }
          el.removeChild(a);
        });
      });
      section.classList.add("still");
      return;
    }
    svgs.forEach(function (s) { if (s.pauseAnimations) s.pauseAnimations(); });

    var counted = false;
    function count() {
      if (!counter || counted) return;
      counted = true;
      var end = +counter.dataset.count, start = performance.now(), dur = 1800;
      section.classList.add("counting");
      (function tick(now) {
        var t = Math.min(1, (now - start) / dur), e = 1 - Math.pow(1 - t, 3);
        counter.textContent = t < 1 ? String(Math.max(1, Math.round(e * end))) : end + "+";
        if (t < 1) requestAnimationFrame(tick);
      })(start);
    }
    new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        section.classList.toggle("live", en.isIntersecting);
        svgs.forEach(function (s) { if (s.pauseAnimations) en.isIntersecting ? s.unpauseAnimations() : s.pauseAnimations(); });
        if (en.isIntersecting) count();
      });
    }, { threshold: 0.2 }).observe(section);

    // replay the counter on hover of the anime card
    var card = counter && counter.closest(".tile");
    if (card) card.addEventListener("mouseenter", function () { counted = false; section.classList.remove("counting"); void section.offsetWidth; count(); });
  };
})();
