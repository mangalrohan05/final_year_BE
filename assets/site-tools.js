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
      var m = s.match(/^(.*?)assets\/site-tools\.js/);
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

  function injectStyles() {
    if (document.getElementById("siteToolsStyles")) return;
    var st = document.createElement("style");
    st.id = "siteToolsStyles";
    st.textContent = [
      ".st-pill-timer { font-family: var(--mono, monospace); font-variant-numeric: tabular-nums; }",
      ".st-modal-backdrop { position: fixed; inset: 0; background: rgba(2, 6, 23, 0.62); z-index: 80; display: none; align-items: flex-start; justify-content: center; padding: 8vh 1rem 1rem; backdrop-filter: blur(4px); }",
      ".st-modal-backdrop.is-open { display: flex; }",
      ".st-palette { width: min(680px, 100%); background: var(--surface, #fff); color: var(--text, #0f172a); border: 1px solid var(--border-strong, #cbd5e1); border-radius: 14px; overflow: hidden; box-shadow: 0 24px 60px rgba(0, 0, 0, 0.38); }",
      ".st-search-head { display: flex; align-items: center; gap: 0.6rem; padding: 0.78rem 1rem; border-bottom: 1px solid var(--border, #e2e8f0); background: var(--surface, #fff); }",
      ".st-search-input { flex: 1; font-family: inherit; font-size: 0.98rem; border: none; outline: none; background: transparent; color: var(--text, #0f172a); }",
      ".st-quick-links { display: flex; flex-wrap: wrap; gap: 0.4rem; padding: 0.52rem 0.95rem; background: var(--subtle, #f1f5f9); border-bottom: 1px solid var(--border, #e2e8f0); font-size: 0.77rem; }",
      ".st-results { max-height: min(56vh, 440px); overflow-y: auto; padding: 0.4rem; }",
      ".st-res-item { display: flex; align-items: center; justify-content: space-between; gap: 0.75rem; padding: 0.56rem 0.75rem; border-radius: 8px; text-decoration: none; color: var(--text, #0f172a); border: 1px solid transparent; }",
      ".st-res-item:hover, .st-res-item.is-selected { background: var(--accent-bg, rgba(29, 78, 216, 0.08)); border-color: var(--accent-border, rgba(29, 78, 216, 0.3)); }",
      ".st-res-title { font-weight: 700; font-size: 0.88rem; line-height: 1.35; }",
      ".st-res-cat { font-family: var(--mono, monospace); font-size: 0.72rem; font-weight: 700; color: var(--accent, #1d4ed8); background: var(--subtle, #f1f5f9); border: 1px solid var(--border-strong, #cbd5e1); padding: 0.14rem 0.46rem; border-radius: 999px; white-space: nowrap; flex-shrink: 0; }",
      ".st-drawer-backdrop { position: fixed; inset: 0; background: rgba(2, 6, 23, 0.5); z-index: 80; display: none; justify-content: flex-end; }",
      ".st-drawer-backdrop.is-open { display: flex; }",
      ".st-drawer { width: min(520px, 100vw); height: 100%; background: var(--surface, #fff); color: var(--text, #0f172a); border-left: 1px solid var(--border-strong, #cbd5e1); display: flex; flex-direction: column; box-shadow: -12px 0 36px rgba(0, 0, 0, 0.28); }",
      ".st-drawer-head { display: flex; align-items: center; justify-content: space-between; gap: 0.5rem; padding: 0.9rem 1.15rem; border-bottom: 1px solid var(--border, #e2e8f0); }",
      ".st-drawer-tabs { display: flex; flex-wrap: wrap; gap: 0.38rem; padding: 0.65rem 1.15rem; background: var(--subtle, #f1f5f9); border-bottom: 1px solid var(--border, #e2e8f0); }",
      ".st-drawer-body { flex: 1; overflow-y: auto; padding: 1rem 1.15rem 2rem; font-size: 0.88rem; }",
      ".st-formula-card { background: var(--bg, #f8fafc); border: 1px solid var(--border-strong, #cbd5e1); border-left: 3px solid var(--accent, #1d4ed8); border-radius: 8px; padding: 0.68rem 0.88rem; margin-bottom: 0.75rem; font-family: var(--mono, monospace); font-size: 0.82rem; line-height: 1.62; white-space: pre-wrap; word-break: break-word; }",
      ".st-formula-card strong { font-family: var(--sans, system-ui, sans-serif); color: var(--accent, #1d4ed8); display: block; margin-bottom: 0.2rem; font-size: 0.84rem; }",
      ".st-pomo-pop { position: fixed; top: 62px; right: 1rem; z-index: 75; width: 244px; background: var(--surface, #fff); border: 1px solid var(--border-strong, #cbd5e1); border-radius: 12px; padding: 0.75rem; box-shadow: 0 12px 32px rgba(0, 0, 0, 0.26); display: none; flex-direction: column; gap: 0.5rem; }",
      ".st-pomo-pop.is-open { display: flex; }",
      ".st-quiz-opts { display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 0.8rem; margin: 0.75rem auto 0; font-size: 0.84rem; color: var(--text-soft, #334155); }",
      ".st-quiz-opts label { display: inline-flex; align-items: center; gap: 0.35rem; cursor: pointer; font-weight: 600; }",
      ".st-quiz-opts input { accent-color: var(--accent, #1d4ed8); }",
      ".st-quiz-clock { font-family: var(--mono, monospace); font-weight: 800; font-size: 0.84rem; color: var(--accent, #1d4ed8); background: var(--accent-bg, rgba(29, 78, 216, 0.08)); border: 1px solid var(--accent-border, rgba(29, 78, 216, 0.25)); padding: 0.2rem 0.6rem; border-radius: 999px; }",
      "@media print { .st-modal-backdrop, .st-drawer-backdrop, .st-pomo-pop, #stSearchBtn, #stFormulaBtn, #stPomoBtn, .st-quiz-opts, #stQuizClock { display: none !important; } }"
    ].join("\n");
    document.head.appendChild(st);
  }

  /* ---- Master Static Formula Sheets (#6) ---- */
  var MASTER_FORMULAS = {
    iot: [
      { t: "Battery Duty Cycle & Endurance (Unit 1 & 5)", b: "I_avg = (T_on * I_on + T_sleep * I_sleep) / T_cyc\nBattery_Life (h) = (Cap_mAh * Efficiency) / I_avg" },
      { t: "ADC Quantization, Ultrasonic & Stepper (Units 1–2)", b: "ADC_Step = V_ref / 2^n  |  V_in = Raw * ADC_Step\nUltrasonic Distance (cm) = (0.034 * RTT_us) / 2\nStepper Pulses = Angle / (Step_Deg / Microstep)" },
      { t: "Protocols & LoRaWAN Duty Cycle (Unit 3)", b: "Header_Savings% = ((Orig - Comp) / Orig) * 100\nLoRa EU868 1% Limit = 36,000 ms/hr -> Max Pkts = 36,000 / ToA_ms" },
      { t: "Arduino / RPi Electrical Safety (Unit 4)", b: "LED Resistor R_min = (Vs - Vf) / If\nRPi 3.3V Divider: V_out = V_in * R2 / (R1 + R2)\nPWM Duty% = (analogWrite_val / 255) * 100" },
      { t: "Industry 4.0 OEE, PDR & ROI Payback (Unit 5)", b: "OEE = Availability * Performance * Quality\nPDR% = 100 - Loss%  |  Payback (mo) = CapEx / Monthly_Net_Savings" }
    ],
    cns: [
      { t: "Modular & Classical Ciphers (Unit 1)", b: "Affine: C = (a*P + b) mod 26 [gcd(a, 26) = 1]\nHill Determinant: gcd(det(K), 26) = 1\nEuler Totient phi(p*q) = (p - 1)(q - 1)\nFermat: a^(p-1) = 1 (mod p)" },
      { t: "DES & AES Specs (Units 1–2)", b: "DES: 64-bit block, 56-bit key, 16 rounds, 48-bit subkeys\nAES-128 / 192 / 256: 128-bit block, 10 / 12 / 14 rounds" },
      { t: "RSA, Diffie-Hellman & ElGamal (Unit 2)", b: "RSA: e*d = 1 mod phi(n) | C = M^e mod n | M = C^d mod n\nDiffie-Hellman: K = (g^a mod p)^b mod p = g^(ab) mod p\nPairwise Keys without KDC = N*(N - 1) / 2" },
      { t: "Hashing, Birthday Bound & Signatures (Unit 3)", b: "Birthday Collision Work ~ 2^(n/2)\nDSA Sign: s = k^-1 * (H(M) + x*r) mod q\nDSA Verify: v = ((g^u1 * y^u2) mod p) mod q == r" },
      { t: "Authentication & OTP (Unit 5)", b: "HOTP(K, C) = Truncate(HMAC-SHA1(K, C)) mod 10^d\nTOTP Counter T = floor((UnixTime - T0) / 30)" }
    ],
    web_sql: [
      { t: "SQL Execution Order (Strict Engine Pipeline)", b: "1. FROM / JOIN (ON)  ->  2. WHERE  ->  3. GROUP BY  ->  4. HAVING\n5. WINDOW FUNCTIONS  ->  6. SELECT  ->  7. DISTINCT  ->  8. ORDER BY  ->  9. LIMIT" },
      { t: "Ranking Ties: 100, 90, 90, 80", b: "ROW_NUMBER() = 1, 2, 3, 4 (unique sequence)\nRANK()       = 1, 2, 2, 4 (skips rank 3)\nDENSE_RANK() = 1, 2, 2, 3 (zero gaps -> use for Nth Highest!)" },
      { t: "HTTP Status Codes & Caching Rules", b: "200 OK | 201 Created | 304 Not Modified (ETag valid)\n401 Unauthenticated | 403 Forbidden (No Role) | 409 Conflict\n429 Rate Limited | 502 Bad Gateway | 504 Gateway Timeout\nno-cache = local copy + server ETag check | no-store = ZERO caching" },
      { t: "Web Security & React Essentials", b: "IDOR Fix: WHERE id = @id AND owner_id = @tokenUserId\nXSS Defense: Escape output + HttpOnly Cookies + CSP\nReact Race Fix: useEffect cleanup return () => controller.abort()\nReflow-Free 60fps CSS: animate transform & opacity (GPU)" }
    ]
  };

  function init() {
    if (!document.body) return;
    injectStyles();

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

    var pomoBtn = document.createElement("button");
    pomoBtn.id = "stPomoBtn";
    pomoBtn.type = "button";
    pomoBtn.className = "btn st-pill-timer";
    pomoBtn.textContent = "25:00";
    pomoBtn.setAttribute("title", "Pomodoro Focus Timer & Quick Mock Exam link");

    var topActions = document.querySelector(".top-actions");
    var themeBtn = document.getElementById("themeBtn");
    var anchorBefore = document.getElementById("annotToggleBtn") || themeBtn;

    if (topActions) {
      if (anchorBefore && anchorBefore.parentNode === topActions) {
        topActions.insertBefore(searchBtn, anchorBefore);
        topActions.insertBefore(formulaBtn, anchorBefore);
        topActions.insertBefore(pomoBtn, anchorBefore);
      } else {
        topActions.appendChild(searchBtn);
        topActions.appendChild(formulaBtn);
        topActions.appendChild(pomoBtn);
      }
    } else if (themeBtn && themeBtn.parentNode) {
      themeBtn.parentNode.style.display = "flex";
      themeBtn.parentNode.style.alignItems = "center";
      themeBtn.parentNode.style.gap = "0.45rem";
      themeBtn.parentNode.style.flexWrap = "wrap";
      themeBtn.parentNode.insertBefore(searchBtn, anchorBefore);
      themeBtn.parentNode.insertBefore(formulaBtn, anchorBefore);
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
      var list = MASTER_FORMULAS[tabKey] || [];
      formulaBody.innerHTML = list.map(function (c) {
        return '<div class="st-formula-card"><strong>' + escHtml(c.t) + '</strong>' + escHtml(c.b) + '</div>';
      }).join("");
    }

    function openFormulas() {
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
        if (drawer.classList.contains("is-open")) closeFormulas();
        else openFormulas();
        return;
      }

      if (e.key === "Escape") {
        if (modal.classList.contains("is-open")) closeSearch();
        if (drawer.classList.contains("is-open")) closeFormulas();
        if (pomoPop.classList.contains("is-open")) pomoPop.classList.remove("is-open");
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
