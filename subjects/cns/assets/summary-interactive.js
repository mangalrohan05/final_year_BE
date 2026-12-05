(function () {
  "use strict";

  var BRANCH_NAMES = { it: "IT", cse: "CSE", aids: "AIDS" };

  function safeGet(key, fallback) {
    try {
      var v = localStorage.getItem(key);
      return v !== null ? v : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function safeSet(key, val) {
    try {
      localStorage.setItem(key, val);
    } catch (e) {}
  }

  function initBranchLinks() {
    var branchKey = "it";
    try {
      var params = new URLSearchParams(window.location.search);
      var b = (params.get("branch") || "").toLowerCase();
      if (BRANCH_NAMES[b]) branchKey = b;
    } catch (e) {}

    var branchCrumb = document.getElementById("branchCrumb");
    var subjCrumb = document.getElementById("subjCrumb");
    var sumTab = document.getElementById("sumTab");

    if (branchCrumb) {
      branchCrumb.href = "../../index.html#branch/" + branchKey;
      branchCrumb.textContent = BRANCH_NAMES[branchKey];
    }
    if (subjCrumb) subjCrumb.href = "index.html?branch=" + branchKey;
    if (sumTab) sumTab.href = "summary.html?branch=" + branchKey;

    for (var u = 1; u <= 5; u++) {
      var tab = document.getElementById("u" + u + "Tab");
      if (tab) tab.href = "unit-" + u + ".html?branch=" + branchKey;
    }
  }

  function initTheme() {
    var btn = document.getElementById("themeBtn");
    var saved = safeGet("cns_theme", "dark");
    var current = saved === "light" ? "light" : "dark";

    function apply(mode) {
      current = mode;
      document.documentElement.setAttribute("data-theme", mode);
      safeSet("cns_theme", mode);
      if (btn) btn.textContent = mode === "dark" ? "☀️ Light" : "🌙 Dark";
    }

    apply(current);
    if (btn) {
      btn.addEventListener("click", function () {
        apply(current === "dark" ? "light" : "dark");
      });
    }
  }

  function initNavigation() {
    var menuBtn = document.getElementById("menuBtn");
    var sidebar = document.getElementById("sidebar");
    var links = Array.prototype.slice.call(
      document.querySelectorAll(".nav-link[href^='#']")
    );

    function syncMenuButton() {
      if (!menuBtn || !sidebar) return;
      var isMobile = window.innerWidth <= 920;
      if (isMobile) {
        var open = sidebar.classList.contains("open");
        menuBtn.textContent = open ? "\u2715 Close" : "\u2630 Map";
        menuBtn.setAttribute("aria-expanded", String(open));
      } else {
        var collapsed = document.body.classList.contains("sidebar-collapsed");
        menuBtn.textContent = collapsed ? "\u2630 Show Panel" : "\u2715 Hide Panel";
        menuBtn.setAttribute("aria-expanded", String(!collapsed));
      }
    }

    try {
      if (window.innerWidth > 920 && localStorage.getItem("site_sidebar") === "collapsed") {
        document.body.classList.add("sidebar-collapsed");
      }
    } catch (e) {}
    syncMenuButton();

    if (menuBtn && sidebar) {
      menuBtn.addEventListener("click", function () {
        if (window.innerWidth <= 920) {
          sidebar.classList.toggle("open");
        } else {
          document.body.classList.toggle("sidebar-collapsed");
          safeSet(
            "site_sidebar",
            document.body.classList.contains("sidebar-collapsed") ? "collapsed" : "expanded"
          );
        }
        syncMenuButton();
      });
    }

    links.forEach(function (link) {
      link.addEventListener("click", function () {
        if (sidebar && window.innerWidth <= 920) {
          sidebar.classList.remove("open");
          syncMenuButton();
        }
      });
    });

    window.addEventListener("resize", syncMenuButton);

    if (typeof IntersectionObserver !== "undefined" && links.length) {
      var sectionMap = {};
      links.forEach(function (ln) {
        var id = ln.getAttribute("href").slice(1);
        var el = document.getElementById(id);
        if (el) sectionMap[id] = ln;
      });

      var observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            var activeLink = sectionMap[entry.target.id];
            if (!activeLink) return;
            links.forEach(function (l) { l.classList.remove("active"); });
            activeLink.classList.add("active");
          });
        },
        { rootMargin: "-18% 0px -68% 0px", threshold: 0.01 }
      );

      Object.keys(sectionMap).forEach(function (id) {
        observer.observe(document.getElementById(id));
      });
    }
  }

  function initRecallCards() {
    var cards = Array.prototype.slice.call(document.querySelectorAll(".recall-card"));
    var revealAll = document.getElementById("revealAllBtn");
    var hideAll = document.getElementById("hideAllBtn");

    function setCard(card, show) {
      var ans = card.querySelector(".recall-ans");
      var btn = card.querySelector(".recall-btn");
      if (ans) ans.classList.toggle("is-shown", show);
      if (btn) btn.textContent = show ? "Hide Answer" : "Show Answer";
    }

    cards.forEach(function (card) {
      var btn = card.querySelector(".recall-btn");
      var ans = card.querySelector(".recall-ans");
      if (!btn || !ans) return;
      btn.addEventListener("click", function () {
        setCard(card, !ans.classList.contains("is-shown"));
      });
    });

    if (revealAll) {
      revealAll.addEventListener("click", function () {
        cards.forEach(function (card) { setCard(card, true); });
      });
    }
    if (hideAll) {
      hideAll.addEventListener("click", function () {
        cards.forEach(function (card) { setCard(card, false); });
      });
    }
  }

  initBranchLinks();
  initTheme();
  initNavigation();
  initRecallCards();
})();
