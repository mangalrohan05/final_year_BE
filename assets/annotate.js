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

  function injectStyles() {
    if (document.getElementById("studyAnnotStyles")) return;
    var st = document.createElement("style");
    st.id = "studyAnnotStyles";
    st.textContent = [
      "#studyAnnotCanvas {",
      "  position: fixed; inset: 0; width: 100vw; height: 100vh;",
      "  z-index: 44; pointer-events: none; background: transparent;",
      "}",
      "body.annot-editing #studyAnnotCanvas { pointer-events: auto; touch-action: none; }",
      ".annot-hint { font-size: 0.72rem; color: var(--muted, #64748b); white-space: nowrap; }",
      "#studyAnnotBar {",
      "  position: fixed; bottom: 1rem; left: 50%; transform: translateX(-50%);",
      "  z-index: 60; display: none; flex-wrap: wrap; align-items: center; gap: 0.42rem;",
      "  background: var(--surface, #ffffff); color: var(--text, #0f172a);",
      "  border: 1px solid var(--border-strong, #cbd5e1);",
      "  border-radius: 12px; padding: 0.5rem 0.72rem;",
      "  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.25); max-width: calc(100vw - 1.4rem);",
      "  font-family: var(--sans, system-ui, sans-serif); font-size: 0.8rem;",
      "}",
      "#studyAnnotBar.is-open { display: flex; }",
      ".annot-sep { width: 1px; height: 22px; background: var(--border-strong, #cbd5e1); margin: 0 0.12rem; }",
      ".annot-btn {",
      "  font-family: inherit; font-size: 0.78rem; font-weight: 700; line-height: 1.2;",
      "  padding: 0.34rem 0.62rem; border-radius: 6px;",
      "  border: 1px solid var(--border-strong, #cbd5e1);",
      "  background: var(--subtle, #f1f5f9); color: var(--text, #0f172a); cursor: pointer;",
      "  display: inline-flex; align-items: center; gap: 0.28rem;",
      "}",
      ".annot-btn:hover { border-color: var(--accent, #1d4ed8); }",
      ".annot-btn.is-active { background: var(--accent, #1d4ed8); color: #ffffff; border-color: var(--accent, #1d4ed8); }",
      "[data-theme='dark'] .annot-btn.is-active { color: #0b1120; }",
      ".annot-btn:disabled { opacity: 0.45; cursor: not-allowed; }",
      ".annot-btn-danger.is-armed { background: #dc2626; color: #ffffff; border-color: #dc2626; }",
      ".annot-swatch {",
      "  width: 22px; height: 22px; border-radius: 999px; cursor: pointer;",
      "  border: 2px solid var(--border-strong, #cbd5e1); padding: 0; position: relative;",
      "}",
      ".annot-swatch.is-active { outline: 2px solid var(--accent, #1d4ed8); outline-offset: 2px; }",
      ".annot-ctrl { display: inline-flex; align-items: center; gap: 0.28rem; font-size: 0.75rem; font-weight: 600; color: var(--text-soft, #334155); }",
      ".annot-ctrl input[type='range'] { width: 64px; accent-color: var(--accent, #1d4ed8); cursor: pointer; }",
      ".annot-rgba-input {",
      "  width: 148px; font-family: var(--mono, monospace); font-size: 0.73rem;",
      "  padding: 0.24rem 0.42rem; border-radius: 5px;",
      "  border: 1px solid var(--border-strong, #cbd5e1);",
      "  background: var(--bg, #f8fafc); color: var(--text, #0f172a);",
      "}",
      ".annot-color-pick { width: 26px; height: 24px; padding: 0; border: 1px solid var(--border-strong, #cbd5e1); border-radius: 5px; background: transparent; cursor: pointer; }",
      "@media print { #studyAnnotBar, #annotToggleBtn { display: none !important; } }"
    ].join("\n");
    document.head.appendChild(st);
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
    injectStyles();

    /* 1. Canvas Setup */
    var canvas = document.createElement("canvas");
    canvas.id = "studyAnnotCanvas";
    canvas.setAttribute("aria-hidden", "true");
    document.body.appendChild(canvas);
    var ctx = canvas.getContext ? canvas.getContext("2d") : null;

    /* 2. Topbar Annotate Button */
    var toggleBtn = document.createElement("button");
    toggleBtn.id = "annotToggleBtn";
    toggleBtn.type = "button";
    toggleBtn.className = "btn";
    toggleBtn.textContent = "Annotate";
    toggleBtn.setAttribute("aria-pressed", "false");
    toggleBtn.setAttribute("title", "Toggle Pen, Highlighter, and Eraser drawing mode");

    var topActions = document.querySelector(".top-actions");
    var themeBtn = document.getElementById("themeBtn");
    if (topActions) {
      if (themeBtn && themeBtn.parentNode === topActions) topActions.insertBefore(toggleBtn, themeBtn);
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

    bar.innerHTML = [
      '<button type="button" class="annot-btn is-active" data-annot-tool="pen">Pen</button>',
      '<button type="button" class="annot-btn" data-annot-tool="highlighter">Highlighter</button>',
      '<button type="button" class="annot-btn" data-annot-tool="eraser">Eraser</button>',
      '<span class="annot-sep"></span>',
      swatchHtml,
      '<input type="color" id="annotColorPick" class="annot-color-pick" value="#16a34a" aria-label="Custom RGB color picker" title="Pick custom RGB color" />',
      '<label class="annot-ctrl">Alpha <input type="range" id="annotAlphaRange" min="0.1" max="1" step="0.05" value="1" /></label>',
      '<input type="text" id="annotRgbaInput" class="annot-rgba-input" value="rgba(22, 163, 74, 1)" aria-label="Manual RGBA color" title="Enter manual rgba(r, g, b, a)" />',
      '<label class="annot-ctrl">Size <input type="range" id="annotSizeRange" min="2" max="12" step="1" value="3" /></label>',
      '<span class="annot-sep"></span>',
      '<button type="button" class="annot-btn" id="annotUndoBtn" disabled>Undo</button>',
      '<button type="button" class="annot-btn" id="annotRedoBtn" disabled>Redo</button>',
      '<button type="button" class="annot-btn" id="annotVisBtn">Hide Marks</button>',
      '<button type="button" class="annot-btn annot-btn-danger" id="annotClearBtn">Clear</button>',
      '<span class="annot-hint" title="Left-click hold draws with active tool; right-click hold erases immediately">LMB Draw &bull; RMB Erase</span>',
      '<button type="button" class="annot-btn is-active" id="annotDoneBtn">Done</button>'
    ].join("");
    document.body.appendChild(bar);

    var colorPick = document.getElementById("annotColorPick");
    var alphaRange = document.getElementById("annotAlphaRange");
    var rgbaInput = document.getElementById("annotRgbaInput");
    var sizeRange = document.getElementById("annotSizeRange");
    var undoBtn = document.getElementById("annotUndoBtn");
    var redoBtn = document.getElementById("annotRedoBtn");
    var visBtn = document.getElementById("annotVisBtn");
    var clearBtn = document.getElementById("annotClearBtn");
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

    function resizeCanvas() {
      if (!ctx) return;
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      var w = Math.max(window.innerWidth || 0, 1);
      var h = Math.max(window.innerHeight || 0, 1);
      if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function drawSingleStroke(stroke, rectCache) {
      if (!ctx || !stroke || !stroke.points || stroke.points.length === 0) return;
      var pts = strokeToScreenPoints(stroke, rectCache);
      if (!pts || pts.length === 0) return;

      /* Quick viewport vertical cull before stroking */
      var vh = window.innerHeight || 1000;
      var pad = (stroke.width || 10) + 40;
      var inView = false;
      for (var k = 0; k < pts.length; k++) {
        if (pts[k].y >= -pad && pts[k].y <= vh + pad) {
          inView = true;
          break;
        }
      }
      if (!inView) return;

      ctx.save();
      ctx.strokeStyle = stroke.color;
      ctx.fillStyle = stroke.color;
      ctx.lineWidth = stroke.width || 3;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      if (pts.length === 1) {
        ctx.beginPath();
        ctx.arc(pts[0].x, pts[0].y, (stroke.width || 3) / 2, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
        return;
      }

      ctx.beginPath();
      ctx.moveTo(pts[0].x, pts[0].y);
      for (var i = 1; i < pts.length - 1; i++) {
        var mx = (pts[i].x + pts[i + 1].x) * 0.5;
        var my = (pts[i].y + pts[i + 1].y) * 0.5;
        ctx.quadraticCurveTo(pts[i].x, pts[i].y, mx, my);
      }
      var last = pts[pts.length - 1];
      ctx.lineTo(last.x, last.y);
      ctx.stroke();
      ctx.restore();
    }

    function renderAll() {
      rafPending = false;
      if (!ctx) return;
      resizeCanvas();
      ctx.clearRect(0, 0, window.innerWidth || 0, window.innerHeight || 0);
      if (!state.visible) return;

      var rectCache = {};
      for (var i = 0; i < state.strokes.length; i++) {
        drawSingleStroke(state.strokes[i], rectCache);
      }
      if (draftStroke) drawSingleStroke(draftStroke, rectCache);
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

      if (colorPick) colorPick.value = rgbToHex(state.rgb);
      var a = activeAlpha();
      if (alphaRange) alphaRange.value = String(Math.round(a * 100) / 100);
      if (rgbaInput && document.activeElement !== rgbaInput) rgbaInput.value = activeRgba();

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

    if (rgbaInput) {
      rgbaInput.addEventListener("input", function () {
        var parsed = parseCssColor(rgbaInput.value);
        if (!parsed) return;
        state.rgb = parsed.rgb;
        if (parsed.alpha !== null) state.customAlpha = parsed.alpha;
        if (state.tool === "eraser") state.tool = "pen";
        syncControls();
      });
      rgbaInput.addEventListener("blur", function () {
        syncControls();
      });
    }

    if (sizeRange) {
      sizeRange.addEventListener("input", function () {
        var sz = parseInt(sizeRange.value, 10);
        if (!isNaN(sz)) {
          if (state.tool === "highlighter") state.hlWidth = sz;
          else if (state.tool === "pen") state.penWidth = sz;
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
      draftStroke._lastScreen = { x: e.clientX, y: e.clientY };
      scheduleRender();
    });

    canvas.addEventListener("pointermove", function (e) {
      if (activePointerId !== e.pointerId) return;
      if (activeAction === "erase") {
        eraseAt(e.clientX, e.clientY);
        return;
      }
      if (activeAction !== "draw" || !draftStroke) return;
      var last = draftStroke._lastScreen;
      var dx = e.clientX - last.x;
      var dy = e.clientY - last.y;
      if (dx * dx + dy * dy < 2.25) return;

      var pt = normPoint(e.clientX, e.clientY, draftStroke._rect);
      draftStroke.points.push(pt);
      draftStroke._lastScreen = { x: e.clientX, y: e.clientY };
      scheduleRender();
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
    window.addEventListener("scroll", scheduleRender, { passive: true });
    window.addEventListener("resize", scheduleRender);
    document.addEventListener("toggle", scheduleRender, true);
    document.addEventListener("click", function (e) {
      if (e.target && e.target.closest && e.target.closest("[data-unit-filter], #menuBtn, #startQuizBtn, #resetQuizBtn, #retryWrongBtn")) {
        setTimeout(scheduleRender, 240);
      }
    });

    if (typeof MutationObserver === "function") {
      var obs = new MutationObserver(function () {
        scheduleRender();
        setTimeout(scheduleRender, 230);
      });
      obs.observe(document.body, { attributes: true, attributeFilter: ["class"] });
    }

    document.addEventListener("keydown", function (e) {
      if (!state.editMode) return;
      if (e.key === "Escape") {
        state.editMode = false;
        state.clearArmed = false;
        syncControls();
        return;
      }
      if ((e.ctrlKey || e.metaKey) && !e.altKey) {
        var k = e.key.toLowerCase();
        if (k === "z" && !e.shiftKey) { e.preventDefault(); performUndo(); }
        else if (k === "y" || (k === "z" && e.shiftKey)) { e.preventDefault(); performRedo(); }
      }
    });

    resizeCanvas();
    syncControls();
    scheduleRender();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
