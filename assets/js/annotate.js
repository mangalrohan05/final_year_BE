/* ==========================================================================
   SITE-WIDE PAGE ANNOTATION OVERLAY (Pen, Highlighter, Eraser + RGBA Colors)
   Zero dependencies; works offline (file://) and on static hosting (Vercel).
   Anchors vector strokes to content blocks so drawings follow sidebar collapse,
   accordion toggles, PYQ filters, and responsive layout shifts cleanly.
   ========================================================================== */
(function () {
  "use strict";

  if (typeof window === "undefined" || typeof document === "undefined") return;
  if (window.__STUDY_ANNOT_INIT__) return;
  window.__STUDY_ANNOT_INIT__ = true;

  var PRESETS = [
    { name: "Black", rgb: [0, 0, 0], swatch: "#000000" },
    { name: "Green", rgb: [22, 163, 74], swatch: "#16a34a" },
    { name: "Blue", rgb: [29, 78, 216], swatch: "#1d4ed8" },
    { name: "Red", rgb: [220, 38, 38], swatch: "#dc2626" }
  ];

  var ANCHOR_SELECTOR = [
    "article.topic h1", "article.topic h2", "article.topic h3", "article.topic h4",
    "article.topic p", "article.topic li", "article.topic tr", "article.topic pre",
    "article.topic .diagram", "article.topic .diagram-wrap", "article.topic .metric-block",
    "article.topic .exam-notes", "article.topic .solved-box", "article.topic .solved-card",
    "article.topic .recall-card", "article.topic details.qa-card",
    ".quiz-card .q-block", ".unit-super-heading", ".hero", ".card", "article.topic", "section.quiz-card"
  ].join(",");

  function getPageKey() {
    var p = (window.location.pathname || "").replace(/\\/g, "/");
    var m = p.match(/(subjects\/[^/]+\/[^/]+|interview\/[^/]+|index\.html)$/);
    return "cns_annot_v1::" + (m ? m[1] : p.replace(/^\/+/, "") || "root");
  }

  var PAGE_KEY = getPageKey();
  var state = {
    editMode: false,
    visible: true,
    tool: "pen",
    penWidth: 3,
    hlWidth: 18,
    rgb: [22, 163, 74],
    penAlpha: 1,
    hlAlpha: 0.35,
    customAlpha: null,
    strokes: [],
    undoStack: [],
    redoStack: [],
    clearArmed: false
  };

  function loadStrokes() {
    try {
      var raw = localStorage.getItem(PAGE_KEY);
      if (!raw) return;
      var parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) state.strokes = parsed;
    } catch (_) {}
  }

  function saveStrokes() {
    try {
      if (state.strokes.length === 0) localStorage.removeItem(PAGE_KEY);
      else localStorage.setItem(PAGE_KEY, JSON.stringify(state.strokes));
    } catch (_) {}
  }

  function activeAlpha() {
    if (state.customAlpha !== null) return state.customAlpha;
    return state.tool === "highlighter" ? state.hlAlpha : state.penAlpha;
  }

  function activeRgba() {
    var a = Math.round(activeAlpha() * 100) / 100;
    return "rgba(" + state.rgb[0] + ", " + state.rgb[1] + ", " + state.rgb[2] + ", " + a + ")";
  }

  function rgbToHex(rgb) {
    return "#" + rgb.map(function (c) {
      var h = Math.max(0, Math.min(255, Math.round(c))).toString(16);
      return h.length < 2 ? "0" + h : h;
    }).join("");
  }

  function parseCssColor(str) {
    var s = String(str || "").trim();
    var m = s.match(/^rgba?\(\s*(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})(?:\s*,\s*([0-9]*\.?[0-9]+))?\s*\)$/i);
    if (m) {
      return {
        rgb: [Math.min(255, +m[1]), Math.min(255, +m[2]), Math.min(255, +m[3])],
        alpha: m[4] !== undefined ? Math.max(0.05, Math.min(1, parseFloat(m[4]))) : null
      };
    }
    var hx = s.match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i);
    if (hx) {
      var hex = hx[1];
      if (hex.length === 3) hex = hex[0] + hex[0] + hex[1] + hex[1] + hex[2] + hex[2];
      return {
        rgb: [parseInt(hex.slice(0, 2), 16), parseInt(hex.slice(2, 4), 16), parseInt(hex.slice(4, 6), 16)],
        alpha: null
      };
    }
    return null;
  }

  function getAnchorList() {
    return Array.from(document.querySelectorAll(ANCHOR_SELECTOR));
  }

  function resolveAnchorElement(anchorRef) {
    if (!anchorRef) return document.body;
    if (anchorRef.id) {
      var byId = document.getElementById(anchorRef.id);
      if (byId) return byId;
    }
    var list = getAnchorList();
    if (typeof anchorRef.idx === "number" && list[anchorRef.idx]) return list[anchorRef.idx];
    return document.body;
  }

  function pickAnchorForPoint(clientX, clientY) {
    var list = getAnchorList();
    var hitEl = null;
    if (typeof document.elementsFromPoint === "function") {
      var hits = document.elementsFromPoint(clientX, clientY) || [];
      for (var i = 0; i < hits.length; i++) {
        if (hits[i] && typeof hits[i].matches === "function" && hits[i].matches(ANCHOR_SELECTOR)) {
          hitEl = hits[i];
          break;
        }
      }
    }
    if (!hitEl) {
      var best = null;
      var bestArea = Infinity;
      for (var j = 0; j < list.length; j++) {
        var r = list[j].getBoundingClientRect();
        if (r.width <= 0 || r.height <= 0) continue;
        if (clientX >= r.left - 24 && clientX <= r.right + 24 && clientY >= r.top - 14 && clientY <= r.bottom + 14) {
          var area = r.width * r.height;
          if (area < bestArea) {
            bestArea = area;
            best = list[j];
          }
        }
      }
      hitEl = best;
    }
    if (!hitEl) {
      var br = document.body.getBoundingClientRect();
      return { ref: { id: null, idx: -1 }, rect: br };
    }
    var idx = list.indexOf(hitEl);
    var ref = { id: hitEl.id || null, idx: idx };
    return { ref: ref, rect: hitEl.getBoundingClientRect() };
  }

  function normPoint(clientX, clientY, rect) {
    var w = Math.max(rect.width || 1, 1);
    var h = Math.max(rect.height || 1, 1);
    return {
      rx: Math.round(((clientX - rect.left) / w) * 10000) / 10000,
      ry: Math.round(((clientY - rect.top) / h) * 10000) / 10000
    };
  }

  function strokeToScreenPoints(stroke, rectCache) {
    var key = stroke.anchor && (stroke.anchor.id || ("i" + stroke.anchor.idx));
    var rect = rectCache[key];
    if (rect === undefined) {
      var el = resolveAnchorElement(stroke.anchor);
      var r = el ? el.getBoundingClientRect() : null;
      rect = (r && r.width > 0 && r.height > 0) ? r : null;
      rectCache[key] = rect;
    }
    if (!rect) return null;
    var pts = [];
    for (var i = 0; i < stroke.points.length; i++) {
      var p = stroke.points[i];
      pts.push({
        x: rect.left + p.rx * rect.width,
        y: rect.top + p.ry * rect.height
      });
    }
    return pts;
  }

  function distToSegmentSq(px, py, ax, ay, bx, by) {
    var vx = bx - ax;
    var vy = by - ay;
    var lenSq = vx * vx + vy * vy;
    if (lenSq === 0) return (px - ax) * (px - ax) + (py - ay) * (py - ay);
    var t = ((px - ax) * vx + (py - ay) * vy) / lenSq;
    if (t < 0) t = 0;
    else if (t > 1) t = 1;
    var dx = px - (ax + t * vx);
    var dy = py - (ay + t * vy);
    return dx * dx + dy * dy;
  }

  function strokeHitsPoint(stroke, clientX, clientY, rectCache) {
    var pts = strokeToScreenPoints(stroke, rectCache);
    if (!pts || pts.length === 0) return false;
    var rad = Math.max(12, (stroke.width || 3) * 0.55 + 7);
    var radSq = rad * rad;
    if (pts.length === 1) {
      var dx = clientX - pts[0].x;
      var dy = clientY - pts[0].y;
      return dx * dx + dy * dy <= radSq;
    }
    for (var i = 0; i < pts.length - 1; i++) {
      if (distToSegmentSq(clientX, clientY, pts[i].x, pts[i].y, pts[i + 1].x, pts[i + 1].y) <= radSq) {
        return true;
      }
    }
    return false;
  }

  function init() {
    if (!document.body) return;
    loadStrokes();

    /* 1. Compositor-Locked Document SVG Layer + Fixed Edit-Mode Hit Glass */
    var SVG_NS = "http://www.w3.org/2000/svg";
    function makeSvgNode(tag) {
      return typeof document.createElementNS === "function"
        ? document.createElementNS(SVG_NS, tag)
        : document.createElement(tag);
    }

    var wrap = document.createElement("div");
    wrap.id = "studyAnnotWrap";
    wrap.setAttribute("aria-hidden", "true");
    var svgEl = makeSvgNode("svg");
    svgEl.id = "studyAnnotSvg";
    svgEl.setAttribute("aria-hidden", "true");
    var committedGroup = makeSvgNode("g");
    committedGroup.id = "studyAnnotCommitted";
    var draftEl = makeSvgNode("path");
    draftEl.id = "studyAnnotDraft";
    draftEl.setAttribute("fill", "none");
    draftEl.setAttribute("stroke-linecap", "round");
    draftEl.setAttribute("stroke-linejoin", "round");
    svgEl.appendChild(committedGroup);
    svgEl.appendChild(draftEl);
    wrap.appendChild(svgEl);
    document.body.appendChild(wrap);

    var canvas = document.createElement("div");
    canvas.id = "studyAnnotCanvas";
    canvas.setAttribute("aria-hidden", "true");
    document.body.appendChild(canvas);

    /* 2. Topbar Annotate Button */
    var toggleBtn = document.createElement("button");
    toggleBtn.id = "annotToggleBtn";
    toggleBtn.type = "button";
    toggleBtn.className = "btn";
    toggleBtn.textContent = "Annotate";
    toggleBtn.setAttribute("aria-pressed", "false");
    toggleBtn.setAttribute("title", "Toggle Pen, Highlighter, and Eraser drawing mode (Alt + A)");

    var topActions = document.querySelector(".top-actions");
    var themeBtn = document.getElementById("themeBtn");
    if (topActions) {
      var firstChild = topActions.firstElementChild;
      if (firstChild) topActions.insertBefore(toggleBtn, firstChild);
      else topActions.appendChild(toggleBtn);
    } else if (themeBtn && themeBtn.parentNode) {
      themeBtn.parentNode.style.display = "flex";
      themeBtn.parentNode.style.alignItems = "center";
      themeBtn.parentNode.style.gap = "0.5rem";
      themeBtn.parentNode.insertBefore(toggleBtn, themeBtn);
    } else {
      toggleBtn.style.cssText = "position:fixed; top:0.75rem; right:1.25rem; z-index:55;";
      document.body.appendChild(toggleBtn);
    }

    /* 3. Floating Palette Toolbar (Strictly Limited: Pen, Highlighter, Eraser + Undo/Redo/Clear/Done) */
    var bar = document.createElement("div");
    bar.id = "studyAnnotBar";
    bar.setAttribute("role", "toolbar");
    bar.setAttribute("aria-label", "Page Annotation Tools");

    var swatchHtml = PRESETS.map(function (c, i) {
      return '<button type="button" class="annot-swatch' + (c.name === "Green" ? " is-active" : "") + '" data-preset-idx="' + i + '" title="' + c.name + '" aria-label="Color ' + c.name + '" style="background:' + c.swatch + ';"></button>';
    }).join("");

    var iconGrip = '<svg class="annot-grip" width="12" height="14" viewBox="0 0 12 14" fill="currentColor" aria-hidden="true"><circle cx="3" cy="3" r="1.2"/><circle cx="9" cy="3" r="1.2"/><circle cx="3" cy="7" r="1.2"/><circle cx="9" cy="7" r="1.2"/><circle cx="3" cy="11" r="1.2"/><circle cx="9" cy="11" r="1.2"/></svg>';
    var iconPen = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>';
    var iconHl = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="m9 11-6 6v3h9l3-3"/><path d="m22 12-4.6 4.6a2 2 0 0 1-2.8 0l-5.2-5.2a2 2 0 0 1 0-2.8L14 4"/></svg>';
    var iconEr = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="m7 21-4.3-4.3c-1-1-1-2.5 0-3.4l9.6-9.6c1-1 2.5-1 3.4 0l5.6 5.6c1 1 1 2.5 0 3.4L13 21"/><path d="M22 21H7"/><path d="m5 11 9 9"/></svg>';

    bar.innerHTML = [
      '<div class="annot-hdr" id="annotDragHdr" title="Drag to move palette (double-click to reset)">',
        '<span class="annot-hdr-left">' + iconGrip + '<span class="annot-ink-dot" id="annotInkDot"></span><span class="annot-hdr-label">Annotate</span></span>',
        '<span class="annot-hdr-actions">',
          '<button type="button" class="annot-btn annot-min-btn" id="annotMinBtn" title="Minimize palette" aria-label="Minimize annotation controls" aria-expanded="true">&minus;</button>',
          '<button type="button" class="annot-btn is-active" id="annotDoneBtn" style="padding:0.24rem 0.62rem; font-size:0.72rem;">Done</button>',
        '</span>',
      '</div>',
      '<div class="annot-tools-grid">',
        '<button type="button" class="annot-tool-btn is-active" data-annot-tool="pen" title="Pen (P)">' + iconPen + '<span>Pen</span></button>',
        '<button type="button" class="annot-tool-btn" data-annot-tool="highlighter" title="Highlighter (H)">' + iconHl + '<span>Highlight</span></button>',
        '<button type="button" class="annot-tool-btn" data-annot-tool="eraser" title="Eraser (E)">' + iconEr + '<span>Erase</span></button>',
      '</div>',
      '<div class="annot-colors-row">',
        swatchHtml,
        '<input type="color" id="annotColorPick" class="annot-color-pick" value="#16a34a" aria-label="Custom RGB color picker" title="Pick custom color" />',
      '</div>',
      '<div class="annot-sliders">',
        '<label class="annot-slider-row"><span>Opacity</span><input type="range" id="annotAlphaRange" min="0.1" max="1" step="0.05" value="1" /><span class="annot-val" id="annotAlphaVal">100%</span></label>',
        '<label class="annot-slider-row"><span>Size</span><input type="range" id="annotSizeRange" min="1" max="12" step="1" value="3" /><span class="annot-val" id="annotSizeVal">3px</span></label>',
      '</div>',
      '<div class="annot-actions-grid">',
        '<button type="button" class="annot-btn" id="annotUndoBtn" disabled>Undo</button>',
        '<button type="button" class="annot-btn" id="annotRedoBtn" disabled>Redo</button>',
        '<button type="button" class="annot-btn" id="annotVisBtn">Hide Marks</button>',
        '<button type="button" class="annot-btn annot-btn-danger" id="annotClearBtn">Clear</button>',
      '</div>',
      '<div class="annot-hint" title="Alt+A Dock | P/H/E Tools | Shift+Drag Straight Line | LMB/RMB Draw/Erase">Alt+A &bull; P/H/E &bull; Shift=Line &bull; LMB/RMB</div>'
    ].join("");
    document.body.appendChild(bar);

    var inkDot = document.getElementById("annotInkDot");
    var colorPick = document.getElementById("annotColorPick");
    var alphaRange = document.getElementById("annotAlphaRange");
    var alphaVal = document.getElementById("annotAlphaVal");
    var sizeRange = document.getElementById("annotSizeRange");
    var sizeVal = document.getElementById("annotSizeVal");
    var undoBtn = document.getElementById("annotUndoBtn");
    var redoBtn = document.getElementById("annotRedoBtn");
    var visBtn = document.getElementById("annotVisBtn");
    var clearBtn = document.getElementById("annotClearBtn");
    var minBtn = document.getElementById("annotMinBtn");
    var doneBtn = document.getElementById("annotDoneBtn");
    var toolBtns = Array.from(bar.querySelectorAll("[data-annot-tool]"));
    var swatchBtns = Array.from(bar.querySelectorAll("[data-preset-idx]"));

    var draftStroke = null;
    var activePointerId = null;
    var activeAction = null;
    var eraserBatch = null;
    var rafPending = false;
    var lastCursorKey = "";
    var cursorStyleEl = null;

    function buildCursorUrl(svg) {
      return 'url("data:image/svg+xml,' + encodeURIComponent(svg) + '")';
    }

    function updateCursorStyles() {
      if (!document.head) return;
      var hex = rgbToHex(state.rgb);
      var rgba = activeRgba();
      var key = hex + "|" + rgba;
      if (key === lastCursorKey && cursorStyleEl) return;
      lastCursorKey = key;

      if (!cursorStyleEl) {
        cursorStyleEl = document.getElementById("studyAnnotCursorStyle");
        if (!cursorStyleEl) {
          cursorStyleEl = document.createElement("style");
          cursorStyleEl.id = "studyAnnotCursorStyle";
          document.head.appendChild(cursorStyleEl);
        }
      }

      var penSvg = '<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 28 28">' +
        '<path d="M2 26 L6 17 L21 2 L26 7 L11 22 Z" fill="none" stroke="#ffffff" stroke-width="2.8" stroke-linejoin="round"/>' +
        '<path d="M6 17 L21 2 L26 7 L11 22 Z" fill="#f8fafc" stroke="#0f172a" stroke-width="1.3" stroke-linejoin="round"/>' +
        '<path d="M18.5 4.5 L21 2 L26 7 L23.5 9.5 Z" fill="' + hex + '" stroke="#0f172a" stroke-width="1.2" stroke-linejoin="round"/>' +
        '<path d="M2 26 L6 17 L11 22 Z" fill="' + hex + '" stroke="#0f172a" stroke-width="1.2" stroke-linejoin="round"/>' +
        '<circle cx="2" cy="26" r="1.4" fill="#ffffff" stroke="' + hex + '" stroke-width="1"/>' +
        '</svg>';

      var hlSvg = '<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 28 28">' +
        '<circle cx="5" cy="23.5" r="4.2" fill="' + rgba + '"/>' +
        '<path d="M2 25.5 L6 18.5 L19.5 5 L25 10.5 L11.5 24 Z" fill="none" stroke="#ffffff" stroke-width="2.8" stroke-linejoin="round"/>' +
        '<path d="M6 18.5 L19.5 5 L25 10.5 L11.5 24 Z" fill="#ffffff" stroke="#0f172a" stroke-width="1.3" stroke-linejoin="round"/>' +
        '<path d="M16 8.5 L19.5 5 L25 10.5 L21.5 14 Z" fill="' + hex + '" stroke="#0f172a" stroke-width="1.2" stroke-linejoin="round"/>' +
        '<path d="M2 25.5 L6 18.5 L11.5 24 L4.5 26 Z" fill="' + hex + '" stroke="#0f172a" stroke-width="1.2" stroke-linejoin="round"/>' +
        '</svg>';

      var erSvg = '<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 28 28">' +
        '<path d="M4 19 L16 7 L24 15 L12 27 L5 27 Z" fill="none" stroke="#ffffff" stroke-width="2.8" stroke-linejoin="round"/>' +
        '<path d="M10 13 L16 7 L24 15 L18 21 Z" fill="#f8fafc" stroke="#0f172a" stroke-width="1.3" stroke-linejoin="round"/>' +
        '<path d="M4 19 L10 13 L18 21 L12 27 L5 27 L3 24 Z" fill="#fda4af" stroke="#0f172a" stroke-width="1.3" stroke-linejoin="round"/>' +
        '<circle cx="6" cy="24" r="2.1" fill="none" stroke="#dc2626" stroke-width="1.3"/>' +
        '</svg>';

      cursorStyleEl.textContent = [
        "body.annot-editing.annot-tool-pen #studyAnnotCanvas { cursor: " + buildCursorUrl(penSvg) + " 2 26, crosshair; }",
        "body.annot-editing.annot-tool-highlighter #studyAnnotCanvas { cursor: " + buildCursorUrl(hlSvg) + " 3 25, crosshair; }",
        "body.annot-editing.annot-tool-eraser #studyAnnotCanvas,",
        "body.annot-editing.annot-rmb-erase #studyAnnotCanvas { cursor: " + buildCursorUrl(erSvg) + " 6 24, cell; }"
      ].join("\n");
    }

    function buildPathD(pts, ox, oy) {
      if (!pts || pts.length === 0) return "";
      var x0 = (pts[0].x - ox).toFixed(1);
      var y0 = (pts[0].y - oy).toFixed(1);
      if (pts.length === 1) {
        return "M " + x0 + " " + y0 + " L " + (Number(x0) + 0.01).toFixed(2) + " " + y0;
      }
      var parts = ["M " + x0 + " " + y0];
      for (var i = 1; i < pts.length - 1; i++) {
        var xi = pts[i].x - ox;
        var yi = pts[i].y - oy;
        var mx = (xi + (pts[i + 1].x - ox)) * 0.5;
        var my = (yi + (pts[i + 1].y - oy)) * 0.5;
        parts.push("Q " + xi.toFixed(1) + " " + yi.toFixed(1) + " " + mx.toFixed(1) + " " + my.toFixed(1));
      }
      var last = pts[pts.length - 1];
      parts.push("L " + (last.x - ox).toFixed(1) + " " + (last.y - oy).toFixed(1));
      return parts.join(" ");
    }

    function createStrokeNode(stroke, rectCache, ox, oy) {
      if (!stroke || !stroke.points || stroke.points.length === 0) return null;
      var pts = strokeToScreenPoints(stroke, rectCache);
      if (!pts || pts.length === 0) return null;

      var w = stroke.width || 3;
      if (pts.length === 1) {
        var dot = makeSvgNode("circle");
        dot.setAttribute("cx", (pts[0].x - ox).toFixed(1));
        dot.setAttribute("cy", (pts[0].y - oy).toFixed(1));
        dot.setAttribute("r", String(w / 2));
        dot.setAttribute("fill", stroke.color);
        return dot;
      }

      var path = makeSvgNode("path");
      path.setAttribute("d", buildPathD(pts, ox, oy));
      path.setAttribute("fill", "none");
      path.setAttribute("stroke", stroke.color);
      path.setAttribute("stroke-width", String(w));
      path.setAttribute("stroke-linecap", "round");
      path.setAttribute("stroke-linejoin", "round");
      return path;
    }

    function getWrapOrigin() {
      var r = wrap.getBoundingClientRect ? wrap.getBoundingClientRect() : null;
      return r ? { left: r.left || 0, top: r.top || 0 } : { left: 0, top: 0 };
    }

    function renderDraftOnly() {
      if (!state.visible || !draftStroke || !draftStroke.points || draftStroke.points.length === 0) {
        draftEl.setAttribute("d", "");
        return;
      }
      var origin = getWrapOrigin();
      var rectCache = {};
      var pts = strokeToScreenPoints(draftStroke, rectCache);
      if (!pts || pts.length === 0) {
        draftEl.setAttribute("d", "");
        return;
      }
      draftEl.setAttribute("stroke", draftStroke.color);
      draftEl.setAttribute("stroke-width", String(draftStroke.width || 3));
      draftEl.setAttribute("d", buildPathD(pts, origin.left, origin.top));
    }

    function renderAll() {
      rafPending = false;
      svgEl.style.display = state.visible ? "" : "none";
      if (!state.visible) {
        draftEl.setAttribute("d", "");
        return;
      }

      var origin = getWrapOrigin();
      var rectCache = {};
      committedGroup.textContent = "";
      for (var i = 0; i < state.strokes.length; i++) {
        var node = createStrokeNode(state.strokes[i], rectCache, origin.left, origin.top);
        if (node) committedGroup.appendChild(node);
      }
      renderDraftOnly();
    }

    function scheduleRender() {
      if (rafPending) return;
      rafPending = true;
      if (typeof window.requestAnimationFrame === "function") {
        window.requestAnimationFrame(renderAll);
      } else {
        renderAll();
      }
    }

    function syncControls() {
      document.body.classList.toggle("annot-editing", state.editMode);
      document.body.classList.remove("annot-tool-pen", "annot-tool-highlighter", "annot-tool-eraser");
      if (state.editMode) document.body.classList.add("annot-tool-" + state.tool);

      bar.classList.toggle("is-open", state.editMode);
      if (state.editMode) applyBarPosition();
      updateCursorStyles();
      toggleBtn.classList.toggle("btn-primary", state.editMode);
      toggleBtn.setAttribute("aria-pressed", String(state.editMode));
      toggleBtn.textContent = state.editMode ? "Editing Marks" : "Annotate" + (state.strokes.length ? " (" + state.strokes.length + ")" : "");

      toolBtns.forEach(function (b) {
        b.classList.toggle("is-active", b.dataset.annotTool === state.tool);
      });

      swatchBtns.forEach(function (sw) {
        var pr = PRESETS[+sw.dataset.presetIdx];
        var match = pr && pr.rgb[0] === state.rgb[0] && pr.rgb[1] === state.rgb[1] && pr.rgb[2] === state.rgb[2];
        sw.classList.toggle("is-active", Boolean(match));
      });

      if (inkDot) inkDot.style.background = activeRgba();
      if (colorPick) colorPick.value = rgbToHex(state.rgb);
      var a = activeAlpha();
      if (alphaRange) alphaRange.value = String(Math.round(a * 100) / 100);
      if (alphaVal) alphaVal.textContent = Math.round(a * 100) + "%";

      if (sizeRange) {
        if (state.tool === "highlighter") {
          sizeRange.min = "8";
          sizeRange.max = "36";
          sizeRange.value = String(state.hlWidth);
          sizeRange.disabled = false;
        } else if (state.tool === "pen") {
          sizeRange.min = "1";
          sizeRange.max = "12";
          sizeRange.value = String(state.penWidth);
          sizeRange.disabled = false;
        } else {
          sizeRange.disabled = true;
        }
      }
      if (sizeVal) {
        sizeVal.textContent = state.tool === "eraser" ? "Auto" : (state.tool === "highlighter" ? state.hlWidth : state.penWidth) + "px";
      }

      if (undoBtn) undoBtn.disabled = state.undoStack.length === 0;
      if (redoBtn) redoBtn.disabled = state.redoStack.length === 0;
      if (visBtn) visBtn.textContent = state.visible ? "Hide Marks" : "Show Marks";
      if (clearBtn) {
        clearBtn.disabled = state.strokes.length === 0;
        clearBtn.classList.toggle("is-armed", state.clearArmed);
        clearBtn.textContent = state.clearArmed ? "Confirm Clear" : "Clear";
      }
    }

    function pushHistorySnapshot() {
      state.undoStack.push(JSON.parse(JSON.stringify(state.strokes)));
      if (state.undoStack.length > 40) state.undoStack.shift();
      state.redoStack = [];
    }

    function performUndo() {
      if (state.undoStack.length === 0) return;
      state.redoStack.push(JSON.parse(JSON.stringify(state.strokes)));
      state.strokes = state.undoStack.pop();
      state.clearArmed = false;
      saveStrokes();
      syncControls();
      scheduleRender();
    }

    function performRedo() {
      if (state.redoStack.length === 0) return;
      state.undoStack.push(JSON.parse(JSON.stringify(state.strokes)));
      state.strokes = state.redoStack.pop();
      state.clearArmed = false;
      saveStrokes();
      syncControls();
      scheduleRender();
    }

    /* 4. Toolbar Event Bindings */
    toggleBtn.addEventListener("click", function () {
      state.editMode = !state.editMode;
      state.clearArmed = false;
      if (state.editMode && !state.visible) state.visible = true;
      syncControls();
      scheduleRender();
    });

    if (doneBtn) {
      doneBtn.addEventListener("click", function () {
        state.editMode = false;
        state.clearArmed = false;
        syncControls();
      });
    }

    toolBtns.forEach(function (b) {
      b.addEventListener("click", function () {
        state.tool = b.dataset.annotTool;
        state.customAlpha = null;
        state.clearArmed = false;
        syncControls();
      });
    });

    swatchBtns.forEach(function (sw) {
      sw.addEventListener("click", function () {
        var pr = PRESETS[+sw.dataset.presetIdx];
        if (!pr) return;
        state.rgb = pr.rgb.slice();
        state.customAlpha = null;
        if (state.tool === "eraser") state.tool = "pen";
        syncControls();
      });
    });

    if (colorPick) {
      colorPick.addEventListener("input", function () {
        var parsed = parseCssColor(colorPick.value);
        if (parsed) {
          state.rgb = parsed.rgb;
          if (state.tool === "eraser") state.tool = "pen";
          syncControls();
        }
      });
    }

    if (alphaRange) {
      alphaRange.addEventListener("input", function () {
        var a = parseFloat(alphaRange.value);
        if (!isNaN(a)) {
          state.customAlpha = Math.max(0.05, Math.min(1, a));
          if (state.tool === "highlighter") state.hlAlpha = state.customAlpha;
          else if (state.tool === "pen") state.penAlpha = state.customAlpha;
          syncControls();
        }
      });
    }

    if (sizeRange) {
      sizeRange.addEventListener("input", function () {
        var sz = parseInt(sizeRange.value, 10);
        if (!isNaN(sz)) {
          if (state.tool === "highlighter") state.hlWidth = sz;
          else if (state.tool === "pen") state.penWidth = sz;
          if (sizeVal) sizeVal.textContent = sz + "px";
        }
      });
    }

    if (visBtn) {
      visBtn.addEventListener("click", function () {
        state.visible = !state.visible;
        syncControls();
        scheduleRender();
      });
    }

    if (undoBtn) undoBtn.addEventListener("click", performUndo);
    if (redoBtn) redoBtn.addEventListener("click", performRedo);

    if (clearBtn) {
      clearBtn.addEventListener("click", function () {
        if (state.strokes.length === 0) return;
        if (!state.clearArmed) {
          state.clearArmed = true;
          syncControls();
          setTimeout(function () {
            if (state.clearArmed) {
              state.clearArmed = false;
              syncControls();
            }
          }, 3000);
          return;
        }
        pushHistorySnapshot();
        state.strokes = [];
        state.clearArmed = false;
        saveStrokes();
        syncControls();
        scheduleRender();
      });
    }

    /* 5. Pointer Drawing & Stroke Eraser Engine */
    function eraseAt(clientX, clientY) {
      var rectCache = {};
      var remaining = [];
      var erased = false;
      for (var i = 0; i < state.strokes.length; i++) {
        if (strokeHitsPoint(state.strokes[i], clientX, clientY, rectCache)) {
          erased = true;
        } else {
          remaining.push(state.strokes[i]);
        }
      }
      if (erased) {
        if (!eraserBatch) {
          pushHistorySnapshot();
          eraserBatch = true;
        }
        state.strokes = remaining;
        saveStrokes();
        syncControls();
        scheduleRender();
      }
    }

    canvas.addEventListener("contextmenu", function (e) {
      if (state.editMode) e.preventDefault();
    });

    canvas.addEventListener("pointerdown", function (e) {
      if (!state.editMode || !state.visible) return;
      var isMouse = !e.pointerType || e.pointerType === "mouse";
      if (isMouse && e.button !== 0 && e.button !== 2) return;

      var isRightClick = isMouse && e.button === 2;
      if (isRightClick && typeof e.preventDefault === "function") e.preventDefault();

      state.clearArmed = false;
      activePointerId = e.pointerId;
      activeAction = (isRightClick || state.tool === "eraser") ? "erase" : "draw";

      if (typeof canvas.setPointerCapture === "function") {
        try { canvas.setPointerCapture(e.pointerId); } catch (_) {}
      }

      if (activeAction === "erase") {
        if (isRightClick) document.body.classList.add("annot-rmb-erase");
        eraserBatch = false;
        eraseAt(e.clientX, e.clientY);
        return;
      }

      var anchorInfo = pickAnchorForPoint(e.clientX, e.clientY);
      var pt = normPoint(e.clientX, e.clientY, anchorInfo.rect);
      draftStroke = {
        tool: state.tool,
        color: activeRgba(),
        width: state.tool === "highlighter" ? state.hlWidth : state.penWidth,
        anchor: anchorInfo.ref,
        points: [pt]
      };
      draftStroke._rect = anchorInfo.rect;
      draftStroke._originScreen = { x: e.clientX, y: e.clientY };
      draftStroke._originNorm = pt;
      draftStroke._lastScreen = { x: e.clientX, y: e.clientY };
      renderDraftOnly();
    });

    canvas.addEventListener("pointermove", function (e) {
      if (activePointerId !== e.pointerId) return;
      if (activeAction === "erase") {
        eraseAt(e.clientX, e.clientY);
        return;
      }
      if (activeAction !== "draw" || !draftStroke) return;

      if (e.shiftKey && draftStroke._originScreen) {
        var orig = draftStroke._originScreen;
        var sdx = e.clientX - orig.x;
        var sdy = e.clientY - orig.y;
        var sx = e.clientX;
        var sy = e.clientY;
        if (Math.abs(sdy) <= Math.abs(sdx) * 0.14) sy = orig.y;
        else if (Math.abs(sdx) <= Math.abs(sdy) * 0.14) sx = orig.x;
        draftStroke.points = [draftStroke._originNorm, normPoint(sx, sy, draftStroke._rect)];
        draftStroke._lastScreen = { x: sx, y: sy };
        renderDraftOnly();
        return;
      }

      var last = draftStroke._lastScreen;
      var dx = e.clientX - last.x;
      var dy = e.clientY - last.y;
      if (dx * dx + dy * dy < 2.25) return;

      var pt = normPoint(e.clientX, e.clientY, draftStroke._rect);
      draftStroke.points.push(pt);
      draftStroke._lastScreen = { x: e.clientX, y: e.clientY };
      renderDraftOnly();
    });

    function finishPointer(e) {
      if (activePointerId !== e.pointerId) return;
      activePointerId = null;
      activeAction = null;
      eraserBatch = null;
      document.body.classList.remove("annot-rmb-erase");
      if (!draftStroke) return;

      var finalized = {
        tool: draftStroke.tool,
        color: draftStroke.color,
        width: draftStroke.width,
        anchor: draftStroke.anchor,
        points: draftStroke.points
      };
      draftStroke = null;

      pushHistorySnapshot();
      state.strokes.push(finalized);
      saveStrokes();
      syncControls();
      scheduleRender();
    }

    canvas.addEventListener("pointerup", finishPointer);
    canvas.addEventListener("pointercancel", finishPointer);

    /* 6. Viewport, Scroll, Accordion, Filter & Sidebar Re-Sync */
    var BAR_POS_KEY = "cns_annot_bar_pos_v1";
    var BAR_MIN_KEY = "cns_annot_bar_min_v1";
    var barPos = null;
    var isMinimized = false;
    try {
      var savedPos = JSON.parse(localStorage.getItem(BAR_POS_KEY) || "null");
      if (savedPos && typeof savedPos.x === "number" && typeof savedPos.y === "number") barPos = savedPos;
      isMinimized = localStorage.getItem(BAR_MIN_KEY) === "1";
    } catch (_) {}

    function applyBarPosition() {
      if (!barPos) {
        bar.style.left = "";
        bar.style.top = "";
        bar.style.right = "";
        bar.style.bottom = "";
        bar.style.transform = "";
        return;
      }
      var defW = isMinimized ? 210 : 236;
      var defH = isMinimized ? 120 : 290;
      var r = bar.getBoundingClientRect ? bar.getBoundingClientRect() : { width: defW, height: defH };
      var bw = r.width > 0 ? r.width : defW;
      var bh = r.height > 0 ? r.height : defH;
      var maxX = Math.max(8, (window.innerWidth || 1200) - bw - 8);
      var maxY = Math.max(8, (window.innerHeight || 800) - bh - 8);
      barPos.x = Math.max(8, Math.min(maxX, Math.round(barPos.x)));
      barPos.y = Math.max(8, Math.min(maxY, Math.round(barPos.y)));
      bar.style.right = "auto";
      bar.style.bottom = "auto";
      bar.style.transform = "none";
      bar.style.left = barPos.x + "px";
      bar.style.top = barPos.y + "px";
    }

    function syncBarMinimized() {
      bar.classList.toggle("is-minimized", isMinimized);
      if (minBtn) {
        minBtn.innerHTML = isMinimized ? "+" : "&minus;";
        minBtn.title = isMinimized ? "Expand annotation controls" : "Minimize palette";
        minBtn.setAttribute("aria-label", isMinimized ? "Expand annotation controls" : "Minimize annotation controls");
        minBtn.setAttribute("aria-expanded", String(!isMinimized));
      }
      if (state.editMode) applyBarPosition();
    }

    var dragHdr = document.getElementById("annotDragHdr");
    var barDragState = null;

    if (minBtn) {
      minBtn.addEventListener("click", function () {
        isMinimized = !isMinimized;
        try { localStorage.setItem(BAR_MIN_KEY, isMinimized ? "1" : "0"); } catch (_) {}
        syncBarMinimized();
      });
    }

    bar.addEventListener("pointerdown", function (e) {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      if (e.target && e.target.closest && e.target.closest("button, input, label, select, textarea, a")) return;
      if (e.target && (e.target.id === "annotDoneBtn" || e.target.id === "annotMinBtn")) return;

      var defW = isMinimized ? 210 : 236;
      var defH = isMinimized ? 120 : 290;
      var r = bar.getBoundingClientRect ? bar.getBoundingClientRect() : { left: 900, top: 240, width: defW, height: defH };
      barDragState = {
        pointerId: e.pointerId,
        startX: e.clientX,
        startY: e.clientY,
        origLeft: r.left,
        origTop: r.top
      };
      bar.classList.add("is-dragging");
      if (typeof bar.setPointerCapture === "function") {
        try { bar.setPointerCapture(e.pointerId); } catch (_) {}
      }
    });

    bar.addEventListener("pointermove", function (e) {
      if (!barDragState || barDragState.pointerId !== e.pointerId) return;
      barPos = {
        x: barDragState.origLeft + (e.clientX - barDragState.startX),
        y: barDragState.origTop + (e.clientY - barDragState.startY)
      };
      applyBarPosition();
    });

    function endBarDrag(e) {
      if (!barDragState || barDragState.pointerId !== e.pointerId) return;
      barDragState = null;
      bar.classList.remove("is-dragging");
      if (barPos) {
        applyBarPosition();
        try { localStorage.setItem(BAR_POS_KEY, JSON.stringify(barPos)); } catch (_) {}
      }
    }

    bar.addEventListener("pointerup", endBarDrag);
    bar.addEventListener("pointercancel", endBarDrag);

    if (dragHdr) {
      dragHdr.addEventListener("dblclick", function (e) {
        if (e.target && e.target.closest && e.target.closest("#annotDoneBtn, #annotMinBtn")) return;
        barPos = null;
        applyBarPosition();
        try { localStorage.removeItem(BAR_POS_KEY); } catch (_) {}
      });
    }

    syncBarMinimized();

    /* No window.scroll handler needed: #studyAnnotWrap is document-anchored and scrolls cleanly on compositor thread */
    window.addEventListener("resize", function () {
      applyBarPosition();
      scheduleRender();
    });
    document.addEventListener("toggle", scheduleRender, true);
    document.addEventListener("click", function (e) {
      if (e.target && e.target.closest && e.target.closest("[data-unit-filter], #menuBtn, #startQuizBtn, #resetQuizBtn, #retryWrongBtn")) {
        setTimeout(scheduleRender, 240);
      }
    });

    if (typeof ResizeObserver === "function") {
      var rObs = new ResizeObserver(function () {
        if (state.strokes.length > 0) scheduleRender();
      });
      rObs.observe(document.body);
    }

    if (typeof MutationObserver === "function") {
      var wasCollapsed = document.body.classList.contains("sidebar-collapsed");
      var obs = new MutationObserver(function () {
        var nowCollapsed = document.body.classList.contains("sidebar-collapsed");
        if (nowCollapsed !== wasCollapsed) {
          wasCollapsed = nowCollapsed;
          scheduleRender();
          setTimeout(scheduleRender, 230);
        }
      });
      obs.observe(document.body, { attributes: true, attributeFilter: ["class"] });
    }

    if (document.fonts && document.fonts.ready && typeof document.fonts.ready.then === "function") {
      document.fonts.ready.then(scheduleRender).catch(function () {});
    }
    window.addEventListener("load", scheduleRender);

    function isTypingTarget(el) {
      if (!el || !el.tagName) return false;
      var tag = el.tagName.toUpperCase();
      if (tag === "TEXTAREA" || tag === "SELECT" || el.isContentEditable) return true;
      if (tag === "INPUT") {
        var t = (el.type || "text").toLowerCase();
        return t !== "range" && t !== "color" && t !== "checkbox" && t !== "radio" && t !== "button";
      }
      return false;
    }

    document.addEventListener("keydown", function (e) {
      if (isTypingTarget(e.target)) return;
      var keyLower = e.key ? e.key.toLowerCase() : "";

      /* Alt + A (or Mac Option + A via KeyA) toggles Annotation Edit Mode */
      if (e.altKey && !e.ctrlKey && !e.metaKey && (keyLower === "a" || e.code === "KeyA")) {
        if (typeof e.preventDefault === "function") e.preventDefault();
        state.editMode = !state.editMode;
        state.clearArmed = false;
        if (state.editMode && !state.visible) state.visible = true;
        syncControls();
        scheduleRender();
        return;
      }

      if (!state.editMode) return;

      if (e.key === "Escape") {
        state.editMode = false;
        state.clearArmed = false;
        syncControls();
        return;
      }

      if (!e.ctrlKey && !e.metaKey && !e.altKey) {
        if (keyLower === "p") { state.tool = "pen"; state.customAlpha = null; state.clearArmed = false; syncControls(); return; }
        if (keyLower === "h") { state.tool = "highlighter"; state.customAlpha = null; state.clearArmed = false; syncControls(); return; }
        if (keyLower === "e") { state.tool = "eraser"; state.customAlpha = null; state.clearArmed = false; syncControls(); return; }
      }

      if ((e.ctrlKey || e.metaKey) && !e.altKey) {
        if (keyLower === "z" && !e.shiftKey) { e.preventDefault(); performUndo(); }
        else if (keyLower === "y" || (keyLower === "z" && e.shiftKey)) { e.preventDefault(); performRedo(); }
      }
    });

    syncControls();
    scheduleRender();
  }

  if (document.body) {
    init();
  } else {
    document.addEventListener("DOMContentLoaded", init);
  }
})();
