/* ==========================================================================
   SHARED UNIT INTERACTIVE HELPERS (Reveal Answers, Recall Cards, Copy & Quiz)
   Reusable zero-dependency helper exposed as window.StudyUnit for all subjects.
   ========================================================================== */
(function () {
  "use strict";

  if (typeof window === "undefined" || typeof document === "undefined") return;

  function esc(str) {
    return String(str === null || str === undefined ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function copyText(text, onDone) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(onDone).catch(function () {});
      return;
    }
    var ta = document.createElement("textarea");
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); onDone(); } catch (_) {}
    document.body.removeChild(ta);
  }

  var practiceBound = false;
  function initPracticeReveal() {
    if (practiceBound) return;
    practiceBound = true;
    document.addEventListener("click", function (e) {
      var btn = e.target && e.target.closest && e.target.closest("[data-reveal-target]");
      if (!btn) return;
      var target = document.getElementById(btn.dataset.revealTarget);
      if (!target) return;
      var shown = target.classList.toggle("is-revealed");
      btn.textContent = shown ? "Hide Answer" : "Reveal Answer";
    });
  }

  var copyBound = false;
  function initCopyCode() {
    if (copyBound) return;
    copyBound = true;
    document.addEventListener("click", function (e) {
      var btnWrap = e.target && e.target.closest && e.target.closest(".copy-code-btn");
      if (btnWrap) {
        var wrap = btnWrap.closest(".code-wrap");
        var codeEl = wrap ? wrap.querySelector("code") : null;
        if (!codeEl) return;
        copyText(codeEl.textContent || "", function () {
          btnWrap.textContent = "Copied \u2713";
          setTimeout(function () { btnWrap.textContent = "Copy Code"; }, 1200);
        });
        return;
      }

      var btnId = e.target && e.target.closest && e.target.closest("[data-copy-code]");
      if (btnId) {
        var target = document.getElementById(btnId.dataset.copyCode);
        if (!target) return;
        var orig = btnId.textContent;
        copyText(target.innerText || target.textContent || "", function () {
          btnId.textContent = "Copied!";
          setTimeout(function () { btnId.textContent = orig; }, 1600);
        });
      }
    });
  }

  var recallBound = false;
  function initRecallCards() {
    if (recallBound) return;
    recallBound = true;

    document.addEventListener("click", function (e) {
      var attrBtn = e.target && e.target.closest && e.target.closest("[data-recall-target]");
      if (attrBtn) {
        var box = document.getElementById(attrBtn.dataset.recallTarget);
        if (!box) return;
        var open = box.classList.toggle("is-revealed");
        attrBtn.textContent = open ? "Hide Answer" : "Reveal Answer";
        return;
      }

      var clsBtn = e.target && e.target.closest && e.target.closest(".recall-btn");
      if (clsBtn) {
        var card = clsBtn.closest(".recall-card");
        var ans = card ? card.querySelector(".recall-ans") : null;
        if (!ans) return;
        var next = !ans.classList.contains("is-shown");
        ans.classList.toggle("is-shown", next);
        clsBtn.textContent = next ? "Hide Answer" : "Show Answer";
      }
    });

    var revealAll = document.getElementById("revealAllBtn");
    var hideAll = document.getElementById("hideAllBtn");
    if (revealAll) {
      revealAll.addEventListener("click", function () {
        document.querySelectorAll(".recall-ans").forEach(function (el) {
          if (el.id) el.classList.add("is-revealed");
          else el.classList.add("is-shown");
        });
        document.querySelectorAll("[data-recall-target]").forEach(function (b) { b.textContent = "Hide Answer"; });
        document.querySelectorAll(".recall-btn").forEach(function (b) { b.textContent = "Hide Answer"; });
      });
    }
    if (hideAll) {
      hideAll.addEventListener("click", function () {
        document.querySelectorAll(".recall-ans").forEach(function (el) {
          el.classList.remove("is-revealed", "is-shown");
        });
        document.querySelectorAll("[data-recall-target]").forEach(function (b) { b.textContent = "Reveal Answer"; });
        document.querySelectorAll(".recall-btn").forEach(function (b) { b.textContent = "Show Answer"; });
      });
    }
  }

  function mountQuiz(opts) {
    var questions = Array.isArray(opts.questions) ? opts.questions : [];
    var startPanel = document.getElementById(opts.startPanelId || "quizStartPanel");
    var startBtn = document.getElementById(opts.startBtnId || "startQuizBtn");
    var quizMount = document.getElementById(opts.mountId || "quizMount");
    var scoreBadge = document.getElementById(opts.scoreBadgeId || "");
    if (!startPanel || !startBtn || !quizMount || !questions.length) return;

    var namePrefix = opts.namePrefix || "uq";
    var idPrefix = opts.idPrefix || "uq";
    var scoreMode = opts.scoreMode === "pct" ? "pct" : "count";
    var checkLabel = opts.checkLabel || "Check All Answers";
    var resetLabel = opts.resetLabel || "Restart Full Quiz";
    var hintBtnText = opts.hintBtnText || "\uD83D\uDCA1 Show Hint";
    var hintPrefix = opts.hintPrefix || "";
    var showRetry = opts.showRetry !== false;
    var startBadge = opts.startBadge !== undefined ? opts.startBadge : ("In Progress (0 / " + questions.length + ")");
    var resetBadge = opts.resetBadge !== undefined ? opts.resetBadge : ("In Progress (0 / " + questions.length + ")");

    var questionStatus = new Array(questions.length).fill(null);

    function renderQuiz(onlyWrong) {
      var indices = [];
      for (var i = 0; i < questions.length; i++) {
        if (!onlyWrong || questionStatus[i] === false) indices.push(i);
      }
      if (!indices.length) return;

      var html = "";
      indices.forEach(function (idx) {
        var item = questions[idx];
        html += '<div class="q-block" data-qidx="' + idx + '">';
        html += '<div class="q-text">' + esc(item.q) + "</div>";
        if (item.type === "mcq") {
          html += '<div class="q-opts">';
          item.options.forEach(function (opt, oIdx) {
            html += '<label class="q-opt"><input type="radio" name="' + namePrefix + "_" + idx + '" value="' + oIdx + '" /><span>' + esc(opt) + "</span></label>";
          });
          html += "</div>";
        } else {
          html += '<input class="q-input" type="text" id="' + idPrefix + "num_" + idx + '" placeholder="' + esc(opts.numPlaceholder || "Enter exact value...") + '" autocomplete="off" />';
        }
        if (item.hint) {
          html += '<div style="margin-top:0.5rem;"><button type="button" class="btn hint-btn" data-hint="' + idx + '" style="font-size:0.78rem; padding:0.24rem 0.58rem;">' + esc(hintBtnText) + "</button></div>";
          html += '<div class="q-hint" id="' + idPrefix + "hint_" + idx + '">' + esc(hintPrefix + item.hint) + "</div>";
        }
        html += '<div class="q-feedback" id="' + idPrefix + "fb_" + idx + '"></div>';
        html += "</div>";
      });

      html += '<div class="quiz-actions">';
      html += '<button class="btn btn-primary" id="gradeQuizBtn" type="button">' + esc(checkLabel) + "</button>";
      if (showRetry) {
        html += '<button class="btn is-hidden" id="retryWrongBtn" type="button">Retry Wrong Questions</button>';
      }
      html += '<button class="btn" id="resetQuizBtn" type="button">' + esc(resetLabel) + "</button>";
      html += "</div>";

      quizMount.innerHTML = html;
      quizMount.classList.remove("is-hidden");
      startPanel.classList.add("is-hidden");

      quizMount.querySelectorAll(".hint-btn").forEach(function (b) {
        b.addEventListener("click", function () {
          var hEl = document.getElementById(idPrefix + "hint_" + b.dataset.hint);
          if (hEl) hEl.classList.toggle("show");
        });
      });

      var gBtn = document.getElementById("gradeQuizBtn");
      var rwBtn = document.getElementById("retryWrongBtn");
      var rsBtn = document.getElementById("resetQuizBtn");
      if (gBtn) gBtn.addEventListener("click", gradeQuiz);
      if (rwBtn) rwBtn.addEventListener("click", function () { renderQuiz(true); });
      if (rsBtn) {
        rsBtn.addEventListener("click", function () {
          questionStatus = new Array(questions.length).fill(null);
          if (scoreBadge && resetBadge !== null) scoreBadge.textContent = resetBadge;
          renderQuiz(false);
        });
      }
    }

    function gradeQuiz() {
      var blocks = Array.prototype.slice.call(quizMount.querySelectorAll(".q-block"));
      blocks.forEach(function (blk) {
        var idx = parseInt(blk.dataset.qidx, 10);
        var item = questions[idx];
        var fb = document.getElementById(idPrefix + "fb_" + idx);
        blk.classList.remove("is-right", "is-wrong");

        var ok = false;
        var expectedText = "";
        if (item.type === "mcq") {
          var picked = blk.querySelector('input[name="' + namePrefix + "_" + idx + '"]:checked');
          ok = Boolean(picked && parseInt(picked.value, 10) === item.ans);
          expectedText = item.options[item.ans];
        } else {
          var inp = document.getElementById(idPrefix + "num_" + idx);
          var raw = (inp && inp.value ? inp.value : "").trim();
          var norm = raw.toLowerCase().replace(/[\s,]+/g, "");
          var numVal = Number(raw.toLowerCase());
          var ansList = Array.isArray(item.ans) ? item.ans : [String(item.ans)];
          ok = ansList.some(function (a) {
            var astr = String(a).trim();
            if (norm === astr.toLowerCase().replace(/[\s,]+/g, "")) return true;
            var numA = Number(astr);
            return raw !== "" && !isNaN(numVal) && !isNaN(numA) && numVal === numA;
          });
          expectedText = ansList[0];
        }

        questionStatus[idx] = ok;
        blk.classList.add(ok ? "is-right" : "is-wrong");
        if (fb) {
          if (ok) {
            fb.innerHTML = "<strong>\u2713 Correct!</strong> " + esc(item.exp);
          } else {
            var wrongHdr = opts.showExpectedOnWrong ? ("<strong>Expected: <code>" + esc(expectedText) + "</code>.</strong> ") : "<strong>\u2717 Incorrect.</strong> ";
            fb.innerHTML = wrongHdr + esc(item.exp);
          }
          fb.classList.add("show");
        }
      });

      var totalCorrect = questionStatus.filter(function (v) { return v === true; }).length;
      var totalWrong = questionStatus.filter(function (v) { return v === false; }).length;
      if (scoreBadge) {
        if (scoreMode === "pct") {
          var pct = Math.round((totalCorrect / questions.length) * 100);
          scoreBadge.textContent = "Score: " + totalCorrect + " / " + questions.length + " (" + pct + "%)";
        } else {
          scoreBadge.textContent = "Score: " + totalCorrect + " / " + questions.length;
        }
      }
      var retryBtn = document.getElementById("retryWrongBtn");
      if (retryBtn) retryBtn.classList.toggle("is-hidden", totalWrong === 0);
    }

    startBtn.addEventListener("click", function () {
      if (scoreBadge && startBadge !== null) scoreBadge.textContent = startBadge;
      renderQuiz(false);
    });
  }

  window.StudyUnit = {
    esc: esc,
    initPracticeReveal: initPracticeReveal,
    initCopyCode: initCopyCode,
    initRecallCards: initRecallCards,
    mountQuiz: mountQuiz
  };
})();
