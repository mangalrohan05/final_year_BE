/* ==========================================================================
   CLOUD COMPUTING COMPLETE SUMMARY — PROGRESS CHECKS & ACTIVE RECALL ENGINE
   Pure client-side static JS (no external deps, works offline via file:// and Vercel)
   ========================================================================== */
(function () {
  "use strict";

  /* 1. SECTION COMPLETION CHECKBOXES (cc_sum_done) */
  const checks = Array.from(document.querySelectorAll(".sum-check"));
  const bar = document.getElementById("sumProgressBar");
  const label = document.getElementById("sumProgressLabel");
  let doneMap = {};
  try { doneMap = JSON.parse(localStorage.getItem("cc_sum_done") || "{}"); } catch (_) {}

  function refreshProgress() {
    const doneCount = checks.filter((c) => c.checked).length;
    if (bar) bar.style.width = `${(doneCount / Math.max(checks.length, 1)) * 100}%`;
    if (label) label.textContent = `${doneCount} / ${checks.length} Units Reviewed`;
  }

  checks.forEach((c) => {
    c.checked = Boolean(doneMap[c.dataset.unit]);
    c.addEventListener("change", () => {
      doneMap[c.dataset.unit] = c.checked;
      try { localStorage.setItem("cc_sum_done", JSON.stringify(doneMap)); } catch (_) {}
      refreshProgress();
    });
  });
  refreshProgress();

  /* 2. ACTIVE RECALL ANSWER REVEAL / HIDE ALL */
  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-recall-target]");
    if (btn) {
      const box = document.getElementById(btn.dataset.recallTarget);
      if (!box) return;
      const open = box.classList.toggle("is-revealed");
      btn.textContent = open ? "Hide Answer" : "Reveal Answer";
    }
  });

  const revealAllBtn = document.getElementById("revealAllBtn");
  const hideAllBtn = document.getElementById("hideAllBtn");
  if (revealAllBtn) {
    revealAllBtn.addEventListener("click", () => {
      document.querySelectorAll(".recall-ans").forEach((el) => el.classList.add("is-revealed"));
      document.querySelectorAll("[data-recall-target]").forEach((b) => { b.textContent = "Hide Answer"; });
    });
  }
  if (hideAllBtn) {
    hideAllBtn.addEventListener("click", () => {
      document.querySelectorAll(".recall-ans").forEach((el) => el.classList.remove("is-revealed"));
      document.querySelectorAll("[data-recall-target]").forEach((b) => { b.textContent = "Reveal Answer"; });
    });
  }
})();
