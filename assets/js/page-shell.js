/* ==========================================================================
   SHARED PAGE SHELL — Theme, Sidebar, Scroll-Spy, Progress & Branch Links
   Configures via optional <body data-*> attributes cleanly offline & online.
   ========================================================================== */
(function () {
  "use strict";

  if (typeof window === "undefined" || typeof document === "undefined") return;
  if (window.__PAGE_SHELL_INIT__) return;
  window.__PAGE_SHELL_INIT__ = true;

  var LABELS = {
    it: "IT (Information Technology)",
    aids: "AIDS (AI & Data Science)",
    cse: "CSE (Computer Science)"
  };
  var SHORT = { it: "IT", aids: "AIDS", cse: "CSE" };

  function safeGet(k) {
    try { return localStorage.getItem(k); } catch (_) { return null; }
  }
  function safeSet(k, v) {
    try { localStorage.setItem(k, v); } catch (_) {}
  }

  /* Apply persisted theme and desktop sidebar collapse synchronously before first paint (0 FOUC / 0 CLS) */
  (function applyEarlyPrefs() {
    var root = document.documentElement;
    if (!root) return;
    var earlyTheme = safeGet("cns_theme");
    if (earlyTheme === "dark" || earlyTheme === "light") {
      root.setAttribute("data-theme", earlyTheme);
    }
    if ((window.innerWidth || 1200) > 920 && safeGet("site_sidebar") === "collapsed") {
      root.classList.add("sidebar-collapsed");
    }
  })();

  function appendBranchParam(href, branchKey) {
    if (!href || href.indexOf("branch=") !== -1) return href;
    if (/^(https?:|mailto:|tel:|data:|javascript:|#)/i.test(href)) return href;
    if (/^(?:index|summary|pyq|syllabus|unit-\d+)\.html(?:#.*)?$/i.test(href)) {
      var hashIdx = href.indexOf("#");
      if (hashIdx === -1) return href + "?branch=" + branchKey;
      return href.slice(0, hashIdx) + "?branch=" + branchKey + href.slice(hashIdx);
    }
    return href;
  }

  function applyBranchContext(body) {
    var mode = body.dataset.branchMode;
    if (!mode) return "it";

    var safeKey = "it";
    try {
      var raw = (new URLSearchParams(window.location.search || "").get("branch") || "it").toLowerCase();
      if (LABELS[raw]) safeKey = raw;
    } catch (_) {}

    var branchLabel = body.dataset.branchShort === "true" ? SHORT[safeKey] : LABELS[safeKey];
    var branchHref = "../../index.html#branch/" + safeKey;

    ["branchCrumb", "branchLink"].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) {
        el.textContent = branchLabel;
        el.setAttribute("href", branchHref);
      }
    });

    ["homeTopLink", "backBranchBtn"].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.setAttribute("href", branchHref);
    });

    if (body.dataset.kickerEl && body.dataset.kickerTpl) {
      var kEl = document.getElementById(body.dataset.kickerEl);
      if (kEl) {
        var iotShort = safeKey === "aids" ? "AIDS" : "IT";
        kEl.textContent = body.dataset.kickerTpl
          .replace(/\{IOT_SHORT\}/g, iotShort)
          .replace(/\{BRANCH\}/g, SHORT[safeKey]);
      }
    }

    Array.prototype.forEach.call(document.querySelectorAll("a[href]"), function (a) {
      var rawHref = a.getAttribute("href");
      var nextHref = appendBranchParam(rawHref, safeKey);
      if (nextHref !== rawHref) a.setAttribute("href", nextHref);
    });

    return safeKey;
  }

  function initTheme(body) {
    var root = document.documentElement;
    var themeBtn = document.getElementById("themeBtn");

    function setTheme(mode) {
      root.setAttribute("data-theme", mode);
      if (themeBtn) themeBtn.textContent = mode === "dark" ? "\u2600\uFE0F Light" : "\uD83C\uDF19 Dark";
      safeSet("cns_theme", mode);
    }

    var saved = safeGet("cns_theme");
    if (saved === "dark" || saved === "light") {
      setTheme(saved);
    } else if (body.dataset.themeDefault === "preserve") {
      var current = root.getAttribute("data-theme") === "dark" ? "dark" : "light";
      if (themeBtn) themeBtn.textContent = current === "dark" ? "\u2600\uFE0F Light" : "\uD83C\uDF19 Dark";
    } else {
      setTheme(body.dataset.themeDefault || "dark");
    }

    if (themeBtn) {
      themeBtn.addEventListener("click", function () {
        setTheme(root.getAttribute("data-theme") === "dark" ? "light" : "dark");
      });
    }
  }

  function initSidebar(body) {
    var sidebar = document.getElementById("sidebar");
    var menuBtn = document.getElementById("menuBtn");
    var legacyKey = body.dataset.sidebarLegacyKey || "";
    var mobOpen = body.dataset.menuMobileOpen || "\u2715 Close";
    var mobClosed = body.dataset.menuMobileClosed || "\u2630 Parts";

    function syncMenuButton() {
      if (!menuBtn || !sidebar) return;
      if (window.innerWidth <= 920) {
        var isOpen = sidebar.classList.contains("open");
        menuBtn.textContent = isOpen ? mobOpen : mobClosed;
        menuBtn.setAttribute("aria-expanded", String(isOpen));
      } else {
        var collapsed = document.body.classList.contains("sidebar-collapsed");
        menuBtn.textContent = collapsed ? "\u2630 Show Panel" : "\u2715 Hide Panel";
        menuBtn.setAttribute("aria-expanded", String(!collapsed));
      }
    }

    if (sidebar && menuBtn) {
      var pref = safeGet("site_sidebar") || (legacyKey ? safeGet(legacyKey) : null);
      if (window.innerWidth > 920 && (pref === "collapsed" || document.documentElement.classList.contains("sidebar-collapsed"))) {
        document.documentElement.classList.add("sidebar-collapsed");
        document.body.classList.add("sidebar-collapsed");
      }
      syncMenuButton();

      menuBtn.addEventListener("click", function () {
        if (window.innerWidth <= 920) {
          sidebar.classList.toggle("open");
        } else {
          var collapsed = !document.body.classList.contains("sidebar-collapsed");
          document.body.classList.toggle("sidebar-collapsed", collapsed);
          document.documentElement.classList.toggle("sidebar-collapsed", collapsed);
          var nextState = collapsed ? "collapsed" : "expanded";
          safeSet("site_sidebar", nextState);
          if (legacyKey) safeSet(legacyKey, nextState);
        }
        syncMenuButton();
      });

      sidebar.addEventListener("click", function (e) {
        if (e.target && e.target.classList && e.target.classList.contains("nav-link") && window.innerWidth <= 920) {
          sidebar.classList.remove("open");
          syncMenuButton();
        }
      });

      window.addEventListener("resize", syncMenuButton);
    }

    var spySel = body.dataset.spySelector || ".nav-link[href^='#']";
    var navLinks = Array.prototype.slice.call(document.querySelectorAll(spySel));
    var targets = navLinks.map(function (l) {
      var h = l.getAttribute("href");
      return h ? document.querySelector(h) : null;
    }).filter(Boolean);

    if (typeof IntersectionObserver === "function" && targets.length > 0) {
      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          navLinks.forEach(function (l) { l.classList.remove("active"); });
          var match = navLinks.find(function (l) { return l.getAttribute("href") === "#" + entry.target.id; });
          if (match) match.classList.add("active");
        });
      }, { rootMargin: body.dataset.spyMargin || "-20% 0px -65% 0px" });
      targets.forEach(function (el) { observer.observe(el); });
    }
  }

  function initProgress(body) {
    var storeKey = body.dataset.progressKey;
    if (!storeKey) return;

    var checkSel = body.dataset.checkSel || ".topic-check";
    var dataAttr = body.dataset.checkAttr || "topic";
    var bar = document.getElementById(body.dataset.progressBar || "unitProgressBar");
    var label = document.getElementById(body.dataset.progressLabel || "unitProgressLabel");
    var suffix = body.dataset.progressSuffix || "Core Topics Completed";

    var checks = Array.prototype.slice.call(document.querySelectorAll(checkSel));
    var doneMap = {};
    try { doneMap = JSON.parse(safeGet(storeKey) || "{}"); } catch (_) {}

    function refresh() {
      var doneCount = checks.filter(function (c) { return c.checked; }).length;
      if (bar) bar.style.width = ((doneCount / Math.max(checks.length, 1)) * 100) + "%";
      if (label) label.textContent = doneCount + " / " + checks.length + " " + suffix;
    }

    checks.forEach(function (c) {
      var key = c.dataset ? c.dataset[dataAttr] : null;
      c.checked = Boolean(key && doneMap[key]);
      c.addEventListener("change", function () {
        if (key) {
          doneMap[key] = c.checked;
          safeSet(storeKey, JSON.stringify(doneMap));
        }
        refresh();
      });
    });
    refresh();
  }

  function run() {
    var body = document.body;
    if (!body) return;
    var branchKey = applyBranchContext(body);
    initTheme(body);
    initSidebar(body);
    initProgress(body);
    window.PageShell = { branchKey: branchKey };
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", run);
  } else {
    run();
  }
})();
