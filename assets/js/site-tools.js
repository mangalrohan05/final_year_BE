/* ==========================================================================
   SITE-WIDE STUDY UTILITIES
   #1 Global Search Palette (Ctrl+K / /)
   #5 In-Page Quiz Enhancer (Timed, Shuffle & Mistake Vault tracking)
   #6 Quick Formula & Cheat-Sheet Drawer (Alt+F)
   #9 Offline PWA Registration + Compact Pomodoro Study Timer Pill
   ========================================================================== */
(function () {
  "use strict";

  if (typeof window === "undefined" || typeof document === "undefined") return;
  if (window.__SITE_TOOLS_INIT__) return;
  window.__SITE_TOOLS_INIT__ = true;

  function detectRootPrefix() {
    var scripts = document.getElementsByTagName("script");
    for (var i = scripts.length - 1; i >= 0; i--) {
      var s = scripts[i].getAttribute("src") || "";
      var m = s.match(/^(.*?)assets\/(?:js\/)?site-tools\.js/);
      if (m) return m[1];
    }
    var p = (window.location.pathname || "").replace(/\\/g, "/");
    if (p.indexOf("/subjects/") !== -1) return "../../";
    if (p.indexOf("/interview/") !== -1) return "../";
    return "";
  }

  var ROOT = detectRootPrefix();
  var MISTAKE_KEY = "cns_mistake_vault_v1";
  var POMO_KEY = "cns_pomo_v1";

  function getBranchSuffix() {
    try {
      var q = new URLSearchParams(window.location.search || "");
      var b = (q.get("branch") || "").toLowerCase();
      if (b === "it" || b === "aids" || b === "cse") return "branch=" + b;
    } catch (_) {}
    return "";
  }

  function resolveSiteUrl(relTarget) {
    var parts = relTarget.split("#");
    var base = ROOT + parts[0];
    var branch = getBranchSuffix();
    if (branch && /^subjects\//.test(parts[0])) {
      base += (base.indexOf("?") === -1 ? "?" : "&") + branch;
    }
    return base + (parts[1] ? "#" + parts[1] : "");
  }

  function escHtml(s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function isTyping(el) {
    if (!el || !el.tagName) return false;
    var tag = el.tagName.toUpperCase();
    if (tag === "TEXTAREA" || tag === "SELECT" || el.isContentEditable) return true;
    if (tag === "INPUT") {
      var tp = (el.type || "text").toLowerCase();
      return tp !== "range" && tp !== "color" && tp !== "checkbox" && tp !== "radio" && tp !== "button";
    }
    return false;
  }

  function loadMistakes() {
    try {
      var raw = JSON.parse(localStorage.getItem(MISTAKE_KEY) || "[]");
      return Array.isArray(raw) ? raw : [];
    } catch (_) {
      return [];
    }
  }

  function saveMistakes(list) {
    try { localStorage.setItem(MISTAKE_KEY, JSON.stringify(list)); } catch (_) {}
  }

  function init() {
    if (!document.body) return;

    /* Register Service Worker cleanly on http/https only (#9) */
    if (/^https?:$/.test(window.location.protocol) && navigator.serviceWorker && navigator.serviceWorker.register) {
      navigator.serviceWorker.register(ROOT + "sw.js").catch(function () {});
    }

    /* Inject Compact Topbar Buttons (Search, Formulas, Pomodoro Timer) */
    var searchBtn = document.createElement("button");
    searchBtn.id = "stSearchBtn";
    searchBtn.type = "button";
    searchBtn.className = "btn";
    searchBtn.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg><span>Search</span>';
    searchBtn.setAttribute("title", "Global Search across all units, PYQs & interview guides (Ctrl+K or /)");

    var formulaBtn = document.createElement("button");
    formulaBtn.id = "stFormulaBtn";
    formulaBtn.type = "button";
    formulaBtn.className = "btn";
    formulaBtn.textContent = "Formulas";
    formulaBtn.setAttribute("title", "Open Formula & Cheat-Sheet Drawer (Alt+F)");

    var syllabusBtn = document.createElement("button");
    syllabusBtn.id = "stSyllabusBtn";
    syllabusBtn.type = "button";
    syllabusBtn.className = "btn";
    syllabusBtn.textContent = "Syllabus";
    syllabusBtn.setAttribute("title", "View exact verbatim syllabus without leaving page (Alt+S)");

    var pomoBtn = document.createElement("button");
    pomoBtn.id = "stPomoBtn";
    pomoBtn.type = "button";
    pomoBtn.className = "btn st-pill-timer";
    pomoBtn.textContent = "25:00";
    pomoBtn.setAttribute("title", "Pomodoro Focus Timer & Quick Mock Exam link");

    var topActions = document.querySelector(".top-actions");
    var themeBtn = document.getElementById("themeBtn");
    var anchorBefore = topActions ? (topActions.firstElementChild || themeBtn) : themeBtn;

    if (topActions) {
      if (anchorBefore && anchorBefore.parentNode === topActions) {
        topActions.insertBefore(searchBtn, anchorBefore);
        topActions.insertBefore(formulaBtn, anchorBefore);
        topActions.insertBefore(syllabusBtn, anchorBefore);
        topActions.insertBefore(pomoBtn, anchorBefore);
      } else {
        topActions.appendChild(searchBtn);
        topActions.appendChild(formulaBtn);
        topActions.appendChild(syllabusBtn);
        topActions.appendChild(pomoBtn);
      }
    } else if (themeBtn && themeBtn.parentNode) {
      themeBtn.parentNode.style.display = "flex";
      themeBtn.parentNode.style.alignItems = "center";
      themeBtn.parentNode.style.gap = "0.45rem";
      themeBtn.parentNode.style.flexWrap = "wrap";
      themeBtn.parentNode.insertBefore(searchBtn, anchorBefore);
      themeBtn.parentNode.insertBefore(formulaBtn, anchorBefore);
      themeBtn.parentNode.insertBefore(syllabusBtn, anchorBefore);
      themeBtn.parentNode.insertBefore(pomoBtn, anchorBefore);
    }

    /* ---- #1 Global Search Modal ---- */
    var modal = document.createElement("div");
    modal.id = "stSearchModal";
    modal.className = "st-modal-backdrop";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute("aria-label", "Global Site Search");
    modal.innerHTML = [
      '<div class="st-palette">',
        '<div class="st-search-head">',
          '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>',
          '<input type="text" id="stSearchInput" class="st-search-input" placeholder="Search concepts, formulas, PYQs, SQL queries (e.g. LoRaWAN, RSA, HAVING)..." autocomplete="off" />',
          '<button type="button" class="btn" id="stSearchClose" style="padding:0.2rem 0.52rem; font-size:0.76rem;">Esc</button>',
        '</div>',
        '<div class="st-quick-links">',
          '<a class="btn" style="padding:0.22rem 0.55rem; font-size:0.75rem;" href="' + escHtml(ROOT + "mock-exam.html") + '">Timed Mock Exam</a>',
          '<a class="btn" style="padding:0.22rem 0.55rem; font-size:0.75rem;" href="' + escHtml(ROOT + "mock-exam.html?mode=mistakes") + '">Mistake Vault (<span id="stMistakeCount">0</span>)</a>',
          '<a class="btn" style="padding:0.22rem 0.55rem; font-size:0.75rem;" href="' + escHtml(ROOT + "interview/sql-dbms.html#sql-playground") + '">Live SQL Lab</a>',
          '<a class="btn" style="padding:0.22rem 0.55rem; font-size:0.75rem;" href="' + escHtml(resolveSiteUrl("subjects/iot/pyq.html")) + '">IoT PYQs (13)</a>',
          '<a class="btn" style="padding:0.22rem 0.55rem; font-size:0.75rem;" href="' + escHtml(resolveSiteUrl("subjects/iot/syllabus.html")) + '">IoT Syllabus</a>',
        '</div>',
        '<div class="st-results" id="stSearchResults"></div>',
      '</div>'
    ].join("");
    document.body.appendChild(modal);

    var searchInput = document.getElementById("stSearchInput");
    var searchResults = document.getElementById("stSearchResults");
    var searchClose = document.getElementById("stSearchClose");
    var selectedIdx = 0;
    var currentMatches = [];

    function renderSearch(query) {
      var list = Array.isArray(window.SITE_SEARCH_INDEX) ? window.SITE_SEARCH_INDEX : [];
      var q = String(query || "").trim().toLowerCase();
      var words = q ? q.split(/\s+/).filter(Boolean) : [];

      if (words.length === 0) {
        currentMatches = list.slice(0, 14);
      } else {
        var scored = [];
        for (var i = 0; i < list.length; i++) {
          var item = list[i];
          var tl = (item.t || "").toLowerCase();
          var kl = (item.k || "").toLowerCase();
          var cl = (item.c || "").toLowerCase();
          var ok = true;
          var score = 0;
          for (var w = 0; w < words.length; w++) {
            var wd = words[w];
            if (tl.indexOf(wd) !== -1) score += 5;
            else if (cl.indexOf(wd) !== -1) score += 3;
            else if (kl.indexOf(wd) !== -1) score += 1;
            else { ok = false; break; }
          }
          if (ok) scored.push({ item: item, score: score });
        }
        scored.sort(function (a, b) { return b.score - a.score; });
        currentMatches = scored.slice(0, 16).map(function (x) { return x.item; });
      }

      selectedIdx = 0;
      if (currentMatches.length === 0) {
        searchResults.innerHTML = '<div style="padding:1.25rem; text-align:center; color:var(--muted); font-size:0.86rem;">No matching topics or PYQs found. Try another keyword!</div>';
        return;
      }

      searchResults.innerHTML = currentMatches.map(function (it, idx) {
        return '<a class="st-res-item' + (idx === 0 ? " is-selected" : "") + '" href="' + escHtml(resolveSiteUrl(it.u)) + '">' +
          '<span class="st-res-title">' + escHtml(it.t) + '</span>' +
          '<span class="st-res-cat">' + escHtml(it.c) + '</span>' +
          '</a>';
      }).join("");
    }

    function openSearch() {
      var mc = document.getElementById("stMistakeCount");
      if (mc) mc.textContent = String(loadMistakes().length);
      modal.classList.add("is-open");
      renderSearch(searchInput ? searchInput.value : "");
      setTimeout(function () { if (searchInput && searchInput.focus) searchInput.focus(); }, 10);
    }

    function closeSearch() {
      modal.classList.remove("is-open");
    }

    searchBtn.addEventListener("click", openSearch);
    if (searchClose) searchClose.addEventListener("click", closeSearch);
    modal.addEventListener("click", function (e) { if (e.target === modal) closeSearch(); });

    if (searchInput) {
      searchInput.addEventListener("input", function () { renderSearch(searchInput.value); });
      searchInput.addEventListener("keydown", function (e) {
        var links = Array.from(searchResults.querySelectorAll(".st-res-item"));
        if (e.key === "ArrowDown" && links.length) {
          e.preventDefault();
          selectedIdx = (selectedIdx + 1) % links.length;
        } else if (e.key === "ArrowUp" && links.length) {
          e.preventDefault();
          selectedIdx = (selectedIdx - 1 + links.length) % links.length;
        } else if (e.key === "Enter" && links[selectedIdx]) {
          e.preventDefault();
          window.location.href = links[selectedIdx].getAttribute("href");
          closeSearch();
          return;
        } else if (e.key === "Escape") {
          e.preventDefault();
          closeSearch();
          return;
        } else {
          return;
        }
        links.forEach(function (el, i) { el.classList.toggle("is-selected", i === selectedIdx); });
      });
    }

    /* ---- #6 Formula & Cheat-Sheet Drawer (Alt+F) ---- */
    var drawer = document.createElement("div");
    drawer.id = "stFormulaDrawer";
    drawer.className = "st-drawer-backdrop";
    drawer.setAttribute("role", "dialog");
    drawer.setAttribute("aria-label", "Quick Formula & Cheat-Sheet Drawer");
    drawer.innerHTML = [
      '<div class="st-drawer">',
        '<div class="st-drawer-head">',
          '<strong>Quick Formula &amp; Cheat Sheet (Alt+F)</strong>',
          '<button type="button" class="btn" id="stFormulaClose" style="padding:0.22rem 0.6rem;">Close</button>',
        '</div>',
        '<div class="st-drawer-tabs">',
          '<button type="button" class="btn btn-primary" data-ftab="page">Current Page</button>',
          '<button type="button" class="btn" data-ftab="iot">IoT Equations</button>',
          '<button type="button" class="btn" data-ftab="cns">CNS &amp; Crypto</button>',
          '<button type="button" class="btn" data-ftab="irbd">IRBD</button>',
          '<button type="button" class="btn" data-ftab="web_sql">Web &amp; SQL</button>',
        '</div>',
        '<div class="st-drawer-body" id="stFormulaBody"></div>',
      '</div>'
    ].join("");
    document.body.appendChild(drawer);

    var formulaBody = document.getElementById("stFormulaBody");
    var formulaTabs = Array.from(drawer.querySelectorAll("[data-ftab]"));
    var formulaClose = document.getElementById("stFormulaClose");

    function renderFormulas(tabKey) {
      formulaTabs.forEach(function (b) { b.classList.toggle("btn-primary", b.dataset.ftab === tabKey); });
      if (tabKey === "page") {
        var blocks = Array.from(document.querySelectorAll("main .metric-block, main .calc-card, main .formula, main .formula-mini"));
        if (blocks.length === 0) {
          formulaBody.innerHTML = '<p style="color:var(--muted);">No inline formula blocks detected on this page &mdash; use the IoT, CNS &amp; Crypto, or Web &amp; SQL tabs above cleanly!</p>';
          return;
        }
        formulaBody.innerHTML = blocks.slice(0, 24).map(function (blk, idx) {
          var h = blk.querySelector("h4");
          var title = h ? h.textContent : ("Page Block #" + (idx + 1));
          var txt = (blk.innerText || blk.textContent || "").trim();
          return '<div class="st-formula-card"><strong>' + escHtml(title) + '</strong>' + escHtml(txt) + '</div>';
        }).join("");
        return;
      }
      var sheets = window.SITE_FORMULA_SHEETS || {};
      var list = sheets[tabKey] || [];
      formulaBody.innerHTML = list.map(function (c) {
        return '<div class="st-formula-card"><strong>' + escHtml(c.t) + '</strong>' + escHtml(c.b) + '</div>';
      }).join("");
    }

    function openFormulas() {
      closeSyllabus();
      var hasPageBlocks = document.querySelectorAll("main .metric-block, main .calc-card, main .formula, main .formula-mini").length > 0;
      renderFormulas(hasPageBlocks ? "page" : "iot");
      drawer.classList.add("is-open");
    }

    function closeFormulas() { drawer.classList.remove("is-open"); }

    formulaBtn.addEventListener("click", openFormulas);
    if (formulaClose) formulaClose.addEventListener("click", closeFormulas);
    drawer.addEventListener("click", function (e) { if (e.target === drawer) closeFormulas(); });
    formulaTabs.forEach(function (t) {
      t.addEventListener("click", function () { renderFormulas(t.dataset.ftab); });
    });

    /* ---- In-Page Verbatim Syllabus Drawer (Alt+S) ---- */
    var sylDrawer = document.createElement("div");
    sylDrawer.id = "stSyllabusDrawer";
    sylDrawer.className = "st-drawer-backdrop";
    sylDrawer.setAttribute("role", "dialog");
    sylDrawer.setAttribute("aria-label", "In-Page Verbatim Syllabus Viewer");
    sylDrawer.innerHTML = [
      '<div class="st-drawer st-syl-panel">',
        '<div class="st-syl-head">',
          '<div class="st-syl-head-main">',
            '<span class="st-syl-icon" aria-hidden="true">',
              '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>',
            '</span>',
            '<div class="st-syl-title-wrap">',
              '<div class="st-syl-title-row">',
                '<strong class="st-syl-title">Official Syllabus</strong>',
                '<span class="st-syl-verbatim-pill">Verbatim</span>',
              '</div>',
              '<div class="st-syl-sub" id="stSylSub">Loading syllabus...</div>',
            '</div>',
          '</div>',
          '<div class="st-syl-head-right">',
            '<kbd class="st-syl-kbd" title="Toggle Syllabus">Alt+S</kbd>',
            '<button type="button" class="st-syl-close" id="stSylClose" aria-label="Close syllabus panel" title="Close (Esc)">',
              '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>',
            '</button>',
          '</div>',
        '</div>',
        '<div class="st-syl-tabs-wrap">',
          '<div class="st-syl-tabs" role="tablist" aria-label="Subjects">',
            '<button type="button" class="st-syl-tab is-active btn-primary" role="tab" data-stab="iot"><span class="st-syl-dot" data-sub="iot"></span>IoT</button>',
            '<button type="button" class="st-syl-tab" role="tab" data-stab="cc"><span class="st-syl-dot" data-sub="cc"></span>Cloud</button>',
            '<button type="button" class="st-syl-tab" role="tab" data-stab="dsa"><span class="st-syl-dot" data-sub="dsa"></span>DSA</button>',
            '<button type="button" class="st-syl-tab" role="tab" data-stab="cns"><span class="st-syl-dot" data-sub="cns"></span>CNS</button>',
            '<button type="button" class="st-syl-tab" role="tab" data-stab="irbd"><span class="st-syl-dot" data-sub="irbd"></span>IRBD</button>',
          '</div>',
        '</div>',
        '<div class="st-syl-toolbar">',
          '<div class="st-syl-search-box">',
            '<svg class="st-syl-search-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>',
            '<input type="text" id="stSylFilter" class="st-syl-filter" placeholder="Search topics (e.g. MQTT, RPi, AES)..." autocomplete="off" />',
            '<button type="button" class="st-syl-clear" id="stSylClear" aria-label="Clear search" hidden>&times;</button>',
          '</div>',
          '<div class="st-syl-actions">',
            '<button type="button" class="st-syl-act-btn" id="stSylCopyBtn">',
              '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>',
              '<span id="stSylCopyLabel">Copy All</span>',
            '</button>',
            '<a class="st-syl-act-btn st-syl-act-primary" id="stSylFullLink" style="display:none;" href="#">Full Page &#8599;</a>',
          '</div>',
        '</div>',
        '<div class="st-drawer-body st-syl-body" id="stSylBody"></div>',
        '<div class="st-syl-foot">',
          '<span class="st-syl-count" id="stSylCount">Word-for-word university syllabus</span>',
          '<span class="st-syl-foot-hints">Alt+S Toggle &middot; Esc Close</span>',
        '</div>',
      '</div>'
    ].join("");
    document.body.appendChild(sylDrawer);

    var sylBody = document.getElementById("stSylBody");
    var sylTabs = Array.from(sylDrawer.querySelectorAll("[data-stab]"));
    var sylClose = document.getElementById("stSylClose");
    var sylFilter = document.getElementById("stSylFilter");
    var sylClear = document.getElementById("stSylClear");
    var sylCopyBtn = document.getElementById("stSylCopyBtn");
    var sylCopyLabel = document.getElementById("stSylCopyLabel");
    var sylFullLink = document.getElementById("stSylFullLink");
    var sylSubEl = document.getElementById("stSylSub");
    var sylCountEl = document.getElementById("stSylCount");
    var activeSylSub = "iot";

    function highlightVerbatim(rawText, rawQuery) {
      var text = String(rawText || "");
      var needle = String(rawQuery || "").trim();
      if (!needle) return escHtml(text);
      var lowerText = text.toLowerCase();
      var lowerNeedle = needle.toLowerCase();
      var out = [];
      var pos = 0;
      var idx = lowerText.indexOf(lowerNeedle, pos);
      while (idx !== -1) {
        if (idx > pos) out.push(escHtml(text.slice(pos, idx)));
        out.push('<mark class="st-syl-mark">' + escHtml(text.slice(idx, idx + needle.length)) + '</mark>');
        pos = idx + needle.length;
        idx = lowerText.indexOf(lowerNeedle, pos);
      }
      if (pos < text.length) out.push(escHtml(text.slice(pos)));
      return out.join("");
    }

    function detectPageContext() {
      var p = (window.location.pathname || "").replace(/\\/g, "/");
      var subMatch = p.match(/\/subjects\/(iot|cc|dsa|cns|irbd)\//i);
      var unitMatch = p.match(/unit-(\d+)\.html/i);
      return {
        sub: subMatch ? subMatch[1].toLowerCase() : "iot",
        unitId: unitMatch ? ("u" + unitMatch[1]) : ""
      };
    }

    function renderSyllabus(subKey, query) {
      var data = window.SITE_SYLLABUS_DATA || {};
      if (!data[subKey]) subKey = Object.keys(data)[0] || "iot";
      activeSylSub = subKey;
      sylTabs.forEach(function (b) {
        var on = b.dataset.stab === subKey;
        b.classList.toggle("is-active", on);
        b.classList.toggle("btn-primary", on);
        b.setAttribute("aria-selected", on ? "true" : "false");
      });

      var rawQuery = String(query || "");
      if (sylClear) sylClear.hidden = rawQuery.trim().length === 0;

      var entry = data[subKey];
      if (!entry || !Array.isArray(entry.units)) {
        if (sylSubEl) sylSubEl.textContent = "Syllabus data unavailable";
        if (sylCountEl) sylCountEl.textContent = "No syllabus data loaded";
        if (sylBody) sylBody.innerHTML = '<div class="st-syl-empty"><strong>Syllabus data not loaded</strong>Check page scripts or open a subject unit page.</div>';
        return;
      }

      if (sylSubEl) sylSubEl.textContent = entry.title + " \u2022 " + entry.units.length + " Units";

      if (sylFullLink) {
        if (entry.fullPage) {
          sylFullLink.setAttribute("href", resolveSiteUrl(entry.fullPage));
          sylFullLink.style.display = "inline-flex";
        } else {
          sylFullLink.style.display = "none";
        }
      }

      var ctxInfo = detectPageContext();
      var q = rawQuery.trim().toLowerCase();
      var filtered = entry.units.filter(function (u) {
        return !q || (u.text || "").toLowerCase().indexOf(q) !== -1 || (u.code || "").toLowerCase().indexOf(q) !== -1;
      });

      if (sylCountEl) {
        sylCountEl.textContent = q
          ? ("Showing " + filtered.length + " of " + entry.units.length + " matching units")
          : ("Showing all " + entry.units.length + " verbatim units");
      }

      if (filtered.length === 0) {
        sylBody.innerHTML =
          '<div class="st-syl-empty">' +
            '<strong>No syllabus units match &ldquo;' + escHtml(rawQuery.trim()) + '&rdquo;</strong>' +
            'Try another keyword, module acronym, or switch subject tabs.' +
            '<div><button type="button" class="st-syl-reset-btn" id="stSylResetBtn">Clear Search Filter</button></div>' +
          '</div>';
        var resetBtn = document.getElementById("stSylResetBtn");
        if (resetBtn) {
          resetBtn.addEventListener("click", function () {
            if (sylFilter) {
              sylFilter.value = "";
              sylFilter.focus();
            }
            renderSyllabus(activeSylSub, "");
          });
        }
        return;
      }

      sylBody.innerHTML = filtered.map(function (u) {
        var isCur = ctxInfo.sub === subKey && ctxInfo.unitId === u.id;
        return '<div class="st-syl-card' + (isCur ? " is-current" : "") + '"' + (isCur ? ' data-syl-current="1"' : "") + '>' +
          '<div class="st-syl-card-head">' +
            '<div class="st-syl-card-title">' +
              '<span class="st-syl-code">' + escHtml(u.code) + '</span>' +
              '<span class="st-syl-badge">' + escHtml(entry.title) + '</span>' +
              (isCur ? '<span class="st-syl-cur-pill"><span class="st-syl-cur-dot"></span>This Page</span>' : '') +
            '</div>' +
            '<a class="st-syl-open-link" href="' + escHtml(resolveSiteUrl(u.url)) + '">Open ' + escHtml(u.code) + ' &rarr;</a>' +
          '</div>' +
          '<div class="st-syl-text">' + highlightVerbatim(u.text, rawQuery) + '</div>' +
        '</div>';
      }).join("");

      if (!q && sylBody.querySelector) {
        var curCard = sylBody.querySelector('[data-syl-current="1"]');
        if (curCard && typeof curCard.scrollIntoView === "function") {
          setTimeout(function () {
            try { curCard.scrollIntoView({ block: "nearest" }); } catch (_) {}
          }, 20);
        }
      }
    }

    function openSyllabus() {
      closeFormulas();
      var ctxInfo = detectPageContext();
      if (sylFilter) sylFilter.value = "";
      renderSyllabus(ctxInfo.sub, "");
      sylDrawer.classList.add("is-open");
    }

    function closeSyllabus() { sylDrawer.classList.remove("is-open"); }

    syllabusBtn.addEventListener("click", openSyllabus);
    if (sylClose) sylClose.addEventListener("click", closeSyllabus);
    sylDrawer.addEventListener("click", function (e) { if (e.target === sylDrawer) closeSyllabus(); });
    sylTabs.forEach(function (t) {
      t.addEventListener("click", function () {
        renderSyllabus(t.dataset.stab, sylFilter ? sylFilter.value : "");
      });
    });
    if (sylFilter) {
      sylFilter.addEventListener("input", function () { renderSyllabus(activeSylSub, sylFilter.value); });
    }
    if (sylClear) {
      sylClear.addEventListener("click", function () {
        if (sylFilter) {
          sylFilter.value = "";
          sylFilter.focus();
        }
        renderSyllabus(activeSylSub, "");
      });
    }
    if (sylCopyBtn) {
      sylCopyBtn.addEventListener("click", function () {
        var data = window.SITE_SYLLABUS_DATA || {};
        var entry = data[activeSylSub];
        if (!entry || !entry.units) return;
        var fullText = entry.units.map(function (u) { return u.text; }).join("\n\n");
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(fullText).then(function () {
            if (sylCopyLabel) sylCopyLabel.textContent = "Copied \u2713";
            sylCopyBtn.classList.add("is-copied");
            setTimeout(function () {
              if (sylCopyLabel) sylCopyLabel.textContent = "Copy All";
              sylCopyBtn.classList.remove("is-copied");
            }, 1400);
          }).catch(function () {});
        }
      });
    }

    /* ---- #9 Pomodoro Study Timer Pill ---- */
    var pomoPop = document.createElement("div");
    pomoPop.id = "stPomoPop";
    pomoPop.className = "st-pomo-pop";
    pomoPop.innerHTML = [
      '<div style="display:flex; justify-content:space-between; align-items:center; font-weight:800; font-size:0.84rem;">',
        '<span id="stPomoMode">Focus Session</span>',
        '<span id="stPomoBig" class="st-pill-timer" style="color:var(--accent);">25:00</span>',
      '</div>',
      '<div style="display:grid; grid-template-columns:1fr 1fr; gap:0.38rem;">',
        '<button type="button" class="btn btn-primary" id="stPomoStart">Start / Pause</button>',
        '<button type="button" class="btn" id="stPomoReset">Reset 25m</button>',
        '<button type="button" class="btn" id="stPomoBreak">5m Break</button>',
        '<a class="btn" href="' + escHtml(ROOT + "mock-exam.html") + '">Mock Exam</a>',
      '</div>'
    ].join("");
    document.body.appendChild(pomoPop);

    var pomoState = { running: false, remSec: 1500, endAt: 0, mode: "focus" };
    try {
      var sp = JSON.parse(localStorage.getItem(POMO_KEY) || "null");
      if (sp && typeof sp.remSec === "number") pomoState = sp;
    } catch (_) {}

    function savePomo() {
      try { localStorage.setItem(POMO_KEY, JSON.stringify(pomoState)); } catch (_) {}
    }

    function playChime() {
      try {
        var AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return;
        var ctx = new AC();
        var osc = ctx.createOscillator();
        var g = ctx.createGain();
        osc.type = "sine";
        osc.frequency.value = 660;
        g.gain.setValueAtTime(0.08, ctx.currentTime);
        g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.45);
        osc.connect(g); g.connect(ctx.destination);
        osc.start(); osc.stop(ctx.currentTime + 0.46);
      } catch (_) {}
    }

    function fmtClock(sec) {
      var s = Math.max(0, Math.round(sec));
      var mm = String(Math.floor(s / 60));
      var ss = String(s % 60);
      return (mm.length < 2 ? "0" + mm : mm) + ":" + (ss.length < 2 ? "0" + ss : ss);
    }

    function syncPomo() {
      var rem = pomoState.remSec;
      if (pomoState.running && pomoState.endAt > 0) {
        rem = Math.max(0, Math.ceil((pomoState.endAt - Date.now()) / 1000));
        if (rem <= 0) {
          pomoState.running = false;
          pomoState.remSec = pomoState.mode === "focus" ? 300 : 1500;
          pomoState.mode = pomoState.mode === "focus" ? "break" : "focus";
          savePomo();
          playChime();
          rem = pomoState.remSec;
        }
      }
      var str = fmtClock(rem);
      pomoBtn.textContent = (pomoState.mode === "break" ? "Break " : "") + str;
      pomoBtn.classList.toggle("btn-primary", pomoState.running);
      var big = document.getElementById("stPomoBig");
      var md = document.getElementById("stPomoMode");
      if (big) big.textContent = str;
      if (md) md.textContent = pomoState.mode === "break" ? "Break Time" : "Focus Session";
    }

    pomoBtn.addEventListener("click", function () { pomoPop.classList.toggle("is-open"); });
    document.addEventListener("click", function (e) {
      if (pomoPop.classList.contains("is-open") && e.target !== pomoBtn && !pomoPop.contains(e.target)) {
        pomoPop.classList.remove("is-open");
      }
    });

    var pStart = document.getElementById("stPomoStart");
    var pReset = document.getElementById("stPomoReset");
    var pBreak = document.getElementById("stPomoBreak");
    if (pStart) {
      pStart.addEventListener("click", function () {
        if (pomoState.running) {
          pomoState.remSec = Math.max(1, Math.ceil((pomoState.endAt - Date.now()) / 1000));
          pomoState.running = false;
          pomoState.endAt = 0;
        } else {
          pomoState.running = true;
          pomoState.endAt = Date.now() + pomoState.remSec * 1000;
        }
        savePomo();
        syncPomo();
      });
    }
    if (pReset) {
      pReset.addEventListener("click", function () {
        pomoState = { running: false, remSec: 1500, endAt: 0, mode: "focus" };
        savePomo();
        syncPomo();
      });
    }
    if (pBreak) {
      pBreak.addEventListener("click", function () {
        pomoState = { running: true, remSec: 300, endAt: Date.now() + 300000, mode: "break" };
        savePomo();
        syncPomo();
      });
    }
    syncPomo();
    if (typeof window.setInterval === "function") {
      window.setInterval(function () { if (pomoState.running) syncPomo(); }, 1000);
    }

    /* ---- #5 In-Page Quiz Enhancer (Timed, Shuffle & Mistake Vault) ---- */
    var startPanel = document.getElementById("quizStartPanel");
    var startQuizBtn = document.getElementById("startQuizBtn");
    var quizMount = document.getElementById("quizMount");
    if (startPanel && startQuizBtn && quizMount) {
      var optsRow = document.createElement("div");
      optsRow.className = "st-quiz-opts";
      var vaultN = loadMistakes().length;
      optsRow.innerHTML = [
        '<label><input type="checkbox" id="stQuizTimedChk" /> Timed (20m)</label>',
        '<label><input type="checkbox" id="stQuizShuffleChk" /> Shuffle Qs</label>',
        '<a class="btn" style="padding:0.2rem 0.56rem; font-size:0.78rem;" href="' + escHtml(ROOT + "mock-exam.html?mode=mistakes") + '">Mistake Vault (' + vaultN + ')</a>'
      ].join("");
      startPanel.appendChild(optsRow);

      var quizInterval = null;
      startQuizBtn.addEventListener("click", function () {
        setTimeout(function () {
          var shuffleChk = document.getElementById("stQuizShuffleChk");
          var timedChk = document.getElementById("stQuizTimedChk");
          var actions = quizMount.querySelector(".quiz-actions");
          if (shuffleChk && shuffleChk.checked && actions) {
            var qBlocks = Array.from(quizMount.querySelectorAll(".q-block"));
            for (var i = qBlocks.length - 1; i > 0; i--) {
              var j = Math.floor(Math.random() * (i + 1));
              var tmp = qBlocks[i]; qBlocks[i] = qBlocks[j]; qBlocks[j] = tmp;
            }
            qBlocks.forEach(function (b) { quizMount.insertBefore(b, actions); });
          }
          if (quizInterval) { clearInterval(quizInterval); quizInterval = null; }
          var oldClk = document.getElementById("stQuizClock");
          if (oldClk && oldClk.parentNode) oldClk.parentNode.removeChild(oldClk);
          if (timedChk && timedChk.checked) {
            var qTop = document.querySelector(".quiz-top div:last-child") || quizMount;
            var clk = document.createElement("span");
            clk.id = "stQuizClock";
            clk.className = "st-quiz-clock";
            var rem = 1200;
            clk.textContent = "Timer 20:00";
            qTop.appendChild(clk);
            quizInterval = setInterval(function () {
              rem--;
              clk.textContent = "Timer " + fmtClock(rem);
              if (rem <= 0) {
                clearInterval(quizInterval);
                quizInterval = null;
                var gb = document.getElementById("gradeQuizBtn") || document.getElementById("checkQuizBtn");
                if (gb) gb.click();
              }
            }, 1000);
          }
        }, 15);
      });

      quizMount.addEventListener("click", function (e) {
        var btn = e.target && e.target.closest && e.target.closest("#gradeQuizBtn, #checkQuizBtn");
        if (!btn) return;
        setTimeout(function () {
          if (quizInterval) { clearInterval(quizInterval); quizInterval = null; }
          var pagePath = (window.location.pathname || "").replace(/\\/g, "/");
          var mPath = pagePath.match(/(subjects\/[^/]+\/[^/]+|interview\/[^/]+)/);
          var tag = mPath ? mPath[1] : pagePath;
          var vault = loadMistakes();
          var map = {};
          vault.forEach(function (v) { map[v.key] = v; });

          quizMount.querySelectorAll(".q-block").forEach(function (blk) {
            var txtEl = blk.querySelector(".q-text");
            var qText = txtEl ? txtEl.textContent.trim().replace(/^\d+\.\s*/, "") : "";
            if (!qText) return;
            var key = tag + "::" + qText.slice(0, 72);
            if (blk.classList.contains("is-wrong")) {
              map[key] = { key: key, q: qText, url: tag, addedAt: Date.now() };
            } else if (blk.classList.contains("is-right")) {
              delete map[key];
            }
          });
          saveMistakes(Object.keys(map).map(function (k) { return map[k]; }));
        }, 35);
      });
    }

    /* ---- Global Keyboard Shortcuts ---- */
    document.addEventListener("keydown", function (e) {
      var keyLower = e.key ? e.key.toLowerCase() : "";

      if ((e.ctrlKey || e.metaKey) && !e.altKey && (keyLower === "k" || e.code === "KeyK")) {
        if (typeof e.preventDefault === "function") e.preventDefault();
        if (modal.classList.contains("is-open")) closeSearch();
        else openSearch();
        return;
      }

      if (isTyping(e.target)) return;

      if (e.key === "/" && !e.ctrlKey && !e.metaKey && !e.altKey && !document.body.classList.contains("annot-editing")) {
        if (typeof e.preventDefault === "function") e.preventDefault();
        openSearch();
        return;
      }

      if (e.altKey && !e.ctrlKey && !e.metaKey && (keyLower === "f" || e.code === "KeyF")) {
        if (typeof e.preventDefault === "function") e.preventDefault();
        closeSyllabus();
        if (drawer.classList.contains("is-open")) closeFormulas();
        else openFormulas();
        return;
      }

      if (e.altKey && !e.ctrlKey && !e.metaKey && (keyLower === "s" || e.code === "KeyS")) {
        if (typeof e.preventDefault === "function") e.preventDefault();
        if (sylDrawer.classList.contains("is-open")) closeSyllabus();
        else openSyllabus();
        return;
      }

      if (e.key === "Escape") {
        if (modal.classList.contains("is-open")) closeSearch();
        if (drawer.classList.contains("is-open")) closeFormulas();
        if (sylDrawer.classList.contains("is-open")) closeSyllabus();
        if (pomoPop.classList.contains("is-open")) pomoPop.classList.remove("is-open");
      }
    });
  }

  if (document.body) {
    init();
  } else {
    document.addEventListener("DOMContentLoaded", init);
  }
})();
