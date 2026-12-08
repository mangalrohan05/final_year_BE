/* ==========================================================================
   IoT PYQs — PRACTICED TRACKER, UNIT FILTER & CODE COPY ENGINE
   Pure client-side static JS (no external deps, works offline via file:// and Vercel)
   ========================================================================== */
(function () {
  "use strict";

  /* 1. PYQ COMPLETION CHECKBOXES (iot_pyq_done) */
  const checks = Array.from(document.querySelectorAll(".pyq-check"));
  const bar = document.getElementById("pyqProgressBar");
  const label = document.getElementById("pyqProgressLabel");
  let doneMap = {};
  try { doneMap = JSON.parse(localStorage.getItem("iot_pyq_done") || "{}"); } catch (_) {}

  function refreshProgress() {
    const doneCount = checks.filter((c) => c.checked).length;
    if (bar) bar.style.width = `${(doneCount / Math.max(checks.length, 1)) * 100}%`;
    if (label) label.textContent = `${doneCount} / ${checks.length} PYQs Practiced`;
  }

  checks.forEach((c) => {
    c.checked = Boolean(doneMap[c.dataset.pyq]);
    c.addEventListener("change", () => {
      doneMap[c.dataset.pyq] = c.checked;
      try { localStorage.setItem("iot_pyq_done", JSON.stringify(doneMap)); } catch (_) {}
      refreshProgress();
    });
  });
  refreshProgress();

  /* 2. UNIT FILTER BUTTONS (All / Unit 1..Unit 5) */
  const filterBtns = Array.from(document.querySelectorAll("[data-unit-filter]"));
  const articles = Array.from(document.querySelectorAll("article.topic[data-units]"));
  const statusLine = document.getElementById("filterStatus");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.unitFilter;
      filterBtns.forEach((b) => b.classList.toggle("btn-primary", b === btn));

      let shown = 0;
      articles.forEach((art) => {
        const units = (art.dataset.units || "").split(",").map((u) => u.trim());
        const match = target === "all" || units.includes(target);
        art.classList.toggle("is-filtered-out", !match);
        if (match) shown++;
      });

      if (statusLine) {
        statusLine.textContent = target === "all"
          ? `Showing all ${shown} University PYQs (Units 1 to 5)`
          : `Showing ${shown} PYQ(s) mapped to ${target.toUpperCase().replace("U", "Unit ")}`;
      }
    });
  });

  /* 3. COPY CODE BUTTONS */
  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-copy-code]");
    if (!btn) return;
    const targetEl = document.getElementById(btn.dataset.copyCode);
    if (!targetEl) return;
    const text = targetEl.innerText || targetEl.textContent || "";
    const markCopied = () => {
      const orig = btn.textContent;
      btn.textContent = "Copied!";
      setTimeout(() => { btn.textContent = orig; }, 1600);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(markCopied).catch(() => {});
    } else {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); markCopied(); } catch (_) {}
      document.body.removeChild(ta);
    }
  });
})();
