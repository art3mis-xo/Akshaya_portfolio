/*
  Architecture diagrams, drawn as inline SVG in the site's own style.
  Each diagram is a list of layers; each layer is a list of nodes [id, title, subtitle, key?].
  The same spec is laid out twice: left-to-right for wide screens, top-to-bottom for phones.
*/
(function () {
  var SPECS = {
    pitwall: {
      alt: "PitWall architecture. FastF1 and Jolpica data feed past-only features, which feed a LightGBM ranker with TreeSHAP explanations. FastAPI serves the React dashboard and a LangGraph agent that answers by calling the same prediction tools.",
      layers: [
        [["data", "FastF1 + Jolpica", "results, qualifying, grid"]],
        [["feat", "Past-only features", "rolling windows, shift(1)"]],
        [["rank", "LightGBM ranker", "lambdarank, 1 group/race", true], ["shap", "TreeSHAP", "per-driver factors"]],
        [["api", "FastAPI", "17 routes, rate limits"]],
        [["ui", "React dashboard", "predictions + charts"], ["agent", "LangGraph agent", "3-round tool budget"]]
      ],
      edges: [["data", "feat"], ["feat", "rank"], ["rank", "shap"], ["rank", "api"], ["shap", "api"], ["api", "ui", 2], ["api", "agent", 2]]
    },
    study: {
      alt: "Study Sanctuary architecture. Uploaded notes go to hybrid retrieval; each chat message goes to a router that picks the teacher, quiz generator or evaluator. The teacher receives retrieved passages as a tool result and its output passes through a guard while streaming.",
      layers: [
        [["notes", "Student notes", "PDF, DOCX, PPTX…"], ["msg", "Chat message", "/chat/stream"]],
        [["ret", "Hybrid retrieval", "BM25 + vectors, RRF", true], ["router", "Router", "learn / quiz / grade"]],
        [["teach", "Teacher", "from your notes"], ["quiz", "Quiz generator", "exam-style"], ["eval", "Evaluator", "grades 0–10"]],
        [["guard", "Output guard", "line by line, streamed"]]
      ],
      edges: [["notes", "ret"], ["msg", "router"], ["ret", "teach"], ["router", "teach"], ["router", "quiz"], ["router", "eval"], ["teach", "guard"]]
    },
    hdb: {
      alt: "HDB pipeline. Resale transactions and amenity locations become geospatial features and encodings, which feed a HistGradientBoosting model checked by cross-validation, a temporal holdout and explainability tools.",
      layers: [
        [["tx", "Resale transactions", "129,971 training rows"], ["amen", "Amenity locations", "MRT, malls, schools…"]],
        [["geo", "Geospatial features", "distances, ring counts"], ["enc", "Encodings", "target + cyclic month"]],
        [["model", "HistGradientBoosting", "3,200 trees, 33 features", true]],
        [["val", "Validation", "5-fold CV + time holdout"], ["exp", "Explainability", "SHAP + permutation"]]
      ],
      edges: [["tx", "geo"], ["tx", "enc"], ["amen", "geo"], ["geo", "model"], ["enc", "model"], ["model", "val"], ["model", "exp"]]
    },
    "marlin-offline": {
      alt: "MARLIN offline pipeline. Manuals are parsed, an LLM extracts typed facts with line citations, code grounds each number on its cited line while a coverage loop checks every numeric line, two models resolve facts blind, and disagreements go to human review.",
      layers: [
        [["man", "Instrument manuals", "559 pages, 11 documents"]],
        [["ext", "Extraction", "typed facts + line cites"]],
        [["ground", "Code grounding", "number on cited line?", true], ["cov", "Coverage loop", "every numeric line"]],
        [["res", "Two-model resolver", "blind, both must agree"]],
        [["rev", "Human review", "disagreements only"]]
      ],
      edges: [["man", "ext"], ["ext", "ground"], ["ground", "cov", 2], ["ground", "res"], ["res", "rev"]]
    },
    "marlin-live": {
      alt: "MARLIN live agent. A plain-English request goes to a LangGraph agent that can act only through 9 deterministic tools. Tools pass every plan through a safety gate that reads the layered knowledge, and approval is bound to a digest of the plan.",
      layers: [
        [["req", "Request", "plain English"]],
        [["agent", "LangGraph agent", "agent ↔ tools loop"]],
        [["tools", "9 deterministic tools", "only way to touch state"]],
        [["gate", "Safety gate", "units, limits, fail-closed", true], ["know", "Layered knowledge", "JSON + agent + human"]],
        [["ok", "Approval", "bound to plan digest"]]
      ],
      edges: [["req", "agent"], ["agent", "tools", 2], ["tools", "gate"], ["know", "gate"], ["gate", "ok"]]
    }
  };

  var uid = 0;
  var BH = 54;

  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;"); }

  // mode: "wide" (layers left to right), "grid" (layers top to bottom), "stack" (one node per row, for phones)
  function layout(spec, mode) {
    var pos = {}, W, H;
    if (mode === "wide") {
      var BW = 184, cg = 44, rg = 28;
      var maxN = Math.max.apply(null, spec.layers.map(function (l) { return l.length; }));
      H = maxN * BH + (maxN - 1) * rg;
      W = spec.layers.length * BW + (spec.layers.length - 1) * cg;
      spec.layers.forEach(function (layer, i) {
        var colH = layer.length * BH + (layer.length - 1) * rg;
        layer.forEach(function (n, j) {
          pos[n[0]] = { x: i * (BW + cg), y: (H - colH) / 2 + j * (BH + rg), w: BW, layer: i, idx: j, n: n };
        });
      });
    } else if (mode === "grid") {
      W = 420;
      var gap = 20, vg = 34;
      H = spec.layers.length * BH + (spec.layers.length - 1) * vg;
      spec.layers.forEach(function (layer, i) {
        var w = (W - (layer.length - 1) * gap) / layer.length;
        layer.forEach(function (n, j) {
          pos[n[0]] = { x: j * (w + gap), y: i * (BH + vg), w: w, layer: i, idx: j, n: n };
        });
      });
    } else {
      W = 280;
      var y = 0;
      spec.layers.forEach(function (layer, i) {
        layer.forEach(function (n, j) {
          pos[n[0]] = { x: 0, y: y, w: W, layer: i, idx: j, n: n };
          y += BH + (j < layer.length - 1 ? 8 : 30);
        });
      });
      H = y - 30;
    }
    return { pos: pos, W: W, H: H };
  }

  function path(a, b, wide) {
    var ax = a.x + a.w / 2, ay = a.y + BH / 2, bx = b.x + b.w / 2, by = b.y + BH / 2;
    if (a.layer === b.layer) {
      if (wide) return a.y < b.y ? "M" + ax + " " + (a.y + BH) + "V" + b.y : "M" + ax + " " + a.y + "V" + (b.y + BH);
      return a.x < b.x ? "M" + (a.x + a.w) + " " + ay + "H" + b.x : "M" + a.x + " " + ay + "H" + (b.x + b.w);
    }
    if (wide) {
      var sx = a.x + a.w, ex = b.x, mx = sx + (ex - sx) / 2;
      return ay === by ? "M" + sx + " " + ay + "H" + ex : "M" + sx + " " + ay + "H" + mx + "V" + by + "H" + ex;
    }
    var sy = a.y + BH, ey = b.y, my = sy + (ey - sy) / 2;
    return ax === bx ? "M" + ax + " " + sy + "V" + ey : "M" + ax + " " + sy + "V" + my + "H" + bx + "V" + ey;
  }

  function svg(spec, mode) {
    var wide = mode === "wide";
    var L = layout(spec, mode), id = "ah" + (++uid), out = [];
    var maxW = { wide: L.W, grid: 460, stack: 340 }[mode];
    out.push('<svg class="diagram" viewBox="-1 -1 ' + (L.W + 2) + " " + (L.H + 2) + '" style="max-width:' + maxW + 'px" role="img" aria-label="' + esc(spec.alt).replace(/"/g, "&quot;") + '">');
    out.push('<defs><marker id="' + id + '" viewBox="0 0 8 8" refX="7.5" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="head" d="M0 0 8 4 0 8z"/></marker></defs>');
    if (mode === "stack") {
      // one arrow between consecutive stages
      spec.layers.forEach(function (layer, i) {
        if (i === spec.layers.length - 1) return;
        var a = L.pos[layer[layer.length - 1][0]], b = L.pos[spec.layers[i + 1][0][0]];
        var both = spec.edges.some(function (e) { return e[2] === 2 && L.pos[e[0]].layer !== L.pos[e[1]].layer && Math.min(L.pos[e[0]].layer, L.pos[e[1]].layer) === i; });
        out.push('<path class="wire" d="M' + L.W / 2 + " " + (a.y + BH) + "V" + b.y + '" marker-end="url(#' + id + ')"' + (both ? ' marker-start="url(#' + id + ')"' : "") + "/>");
      });
    } else {
      spec.edges.forEach(function (e) {
        out.push('<path class="wire" d="' + path(L.pos[e[0]], L.pos[e[1]], wide) + '" marker-end="url(#' + id + ')"' + (e[2] === 2 ? ' marker-start="url(#' + id + ')"' : "") + "/>");
      });
    }
    Object.keys(L.pos).forEach(function (k) {
      var p = L.pos[k], cx = p.x + p.w / 2;
      out.push('<rect class="box' + (p.n[3] ? " key" : "") + '" x="' + p.x + '" y="' + p.y + '" width="' + p.w + '" height="' + BH + '" rx="6"/>');
      out.push('<text x="' + cx + '" y="' + (p.y + 23) + '" text-anchor="middle">' + esc(p.n[1]) + "</text>");
      out.push('<text class="sub" x="' + cx + '" y="' + (p.y + 40) + '" text-anchor="middle">' + esc(p.n[2]) + "</text>");
    });
    out.push("</svg>");
    return out.join("");
  }

  // mode "narrow" leaves out the wide layout (used inside cards). CSS container queries pick which layout shows.
  window.renderDiagram = function (name, mode) {
    var spec = SPECS[name];
    if (!spec) return "";
    return '<div class="dia' + (mode === "narrow" ? " dia-narrow" : "") + '">' +
      (mode === "narrow" ? "" : '<div class="dia-wide">' + svg(spec, "wide") + "</div>") +
      '<div class="dia-grid">' + svg(spec, "grid") + '</div><div class="dia-stack">' + svg(spec, "stack") + "</div></div>";
  };
})();
