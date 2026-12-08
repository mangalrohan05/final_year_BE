/* ==========================================================================
   IoT PYQs — UNIT FILTER ENGINE
   Progress tracking & code copy live cleanly in page-shell.js & unit-quiz.js.
   ========================================================================== */
(function () {
  "use strict";

  if (window.StudyUnit) window.StudyUnit.initCopyCode();

  var filterBtns = Array.prototype.slice.call(document.querySelectorAll("[data-unit-filter]"));
  var articles = Array.prototype.slice.call(document.querySelectorAll("article.topic[data-units]"));
  var statusLine = document.getElementById("filterStatus");

  filterBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var target = btn.dataset.unitFilter;
      filterBtns.forEach(function (b) { b.classList.toggle("btn-primary", b === btn); });

      var shown = 0;
      articles.forEach(function (art) {
        var units = (art.dataset.units || "").split(",").map(function (u) { return u.trim(); });
        var match = target === "all" || units.indexOf(target) !== -1;
        art.classList.toggle("is-filtered-out", !match);
        if (match) shown++;
      });

      if (statusLine) {
        statusLine.textContent = target === "all"
          ? "Showing all " + shown + " University PYQs (Units 1 to 5)"
          : "Showing " + shown + " PYQ(s) mapped to " + target.toUpperCase().replace("U", "Unit ");
      }
    });
  });
})();
