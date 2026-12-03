/* ==========================================================================
   DSA UNIT 3 — PRACTICE REVEAL, COPY CODE & 33-QUESTION QUIZ ENGINE
   Pure client-side static JS (no external deps, works offline via file:// and Vercel)
   ========================================================================== */
(function () {
  "use strict";

  /* --------------------------------------------------------------------------
     1. COPY CODE & PRACTICE ANSWER REVEAL
     -------------------------------------------------------------------------- */
  document.addEventListener("click", (e) => {
    const revealBtn = e.target.closest("[data-reveal-target]");
    if (revealBtn) {
      const target = document.getElementById(revealBtn.dataset.revealTarget);
      if (!target) return;
      const shown = target.classList.toggle("is-revealed");
      revealBtn.textContent = shown ? "Hide Answer" : "Reveal Answer";
      return;
    }

    const copyBtn = e.target.closest(".copy-code-btn");
    if (copyBtn) {
      const codeEl = copyBtn.closest(".code-wrap")?.querySelector("code");
      if (!codeEl) return;
      if (navigator.clipboard) navigator.clipboard.writeText(codeEl.textContent).catch(() => {});
      copyBtn.textContent = "Copied ✓";
      setTimeout(() => { copyBtn.textContent = "Copy Code"; }, 1200);
    }
  });

  /* --------------------------------------------------------------------------
     2. PART 9 UNIT 3 COMPREHENSIVE QUIZ (25 MCQs + 8 FRESH NUMERICALS = 33 Qs)
     -------------------------------------------------------------------------- */
  const UNIT3_QUIZ = [
    // --- 25 FRESH CONCEPTUAL MCQs ---
    {
      type: "mcq",
      q: "1. Which relational Pandas join keeps ALL rows from the left DataFrame and places NaN wherever the right DataFrame lacks a matching key?",
      hint: "Think about preserving all main transactions while highlighting orphan records.",
      options: [
        "Inner Join (how='inner')",
        "Left Join (how='left')",
        "Cross Join (how='cross')",
        "Anti Join"
      ],
      ans: 1,
      exp: "A Left Join retains every left-table record regardless of whether a matching right-table row exists (filling missing right fields with NaN)."
    },
    {
      type: "mcq",
      q: "2. What silent error happens when performing a Pandas merge() on a key column where BOTH DataFrames contain duplicate rows for the same ID?",
      hint: "Rows multiply by M × N combinations.",
      options: [
        "Pandas automatically takes the Median",
        "Silent Cartesian row multiplication (M × N expansion)",
        "The script deletes all duplicate rows automatically",
        "Keys are converted into One-Hot vectors"
      ],
      ans: 1,
      exp: "Many-to-many joins match every left occurrence against every right occurrence, inflating row counts and distorting subsequent sums or averages."
    },
    {
      type: "mcq",
      q: "3. Which Pandas function rotates wide multi-column metrics (e.g., Jan, Feb, Mar columns) vertically into long 'tidy' variable-value rows?",
      hint: "Opposite of pivot().",
      options: [
        "pd.melt()",
        "pd.pivot_table()",
        "pd.cut()",
        "df.drop_duplicates()"
      ],
      ans: 0,
      exp: "pd.melt() unpivots wide measurement columns into a tidy Long DataFrame with one observation per row."
    },
    {
      type: "mcq",
      q: "4. Why does df.pivot() raise a ValueError whereas df.pivot_table() succeeds when multiple rows share the same (index, columns) pair?",
      hint: "One aggregates duplicates; the other forbids them.",
      options: [
        "pivot() accepts only integer indices",
        "pivot() requires unique index-column pairs and does NOT perform aggregation",
        "pivot_table() works exclusively with NumPy strings",
        "pivot() automatically drops NaN columns"
      ],
      ans: 1,
      exp: "pivot() strictly reshapes unique coordinates; pivot_table() applies an aggregation function (default mean) whenever duplicate cells collide."
    },
    {
      type: "mcq",
      q: "5. What happens to unmatched values when replacing only two city codes via Series.map({'PUN': 'Pune'}) if 'BLR' also exists in the column?",
      hint: "Contrast .map(dict) vs .replace(dict).",
      options: [
        "'BLR' remains untouched as 'BLR'",
        "'BLR' silently converts into NaN",
        "Pandas throws KeyError immediately",
        "'BLR' converts to 'Pune'"
      ],
      ans: 1,
      exp: "In Pandas, .map(dict) replaces any key absent from the dictionary with NaN; use .replace(dict) to update partial entries safely."
    },
    {
      type: "mcq",
      q: "6. When using SMOTE or image rotations for Data Augmentation in classification, why must augmentation NEVER be applied before train_test_split()?",
      hint: "Synthetic neighbors look almost identical to source samples.",
      options: [
        "It increases float64 file compression",
        "Near-duplicate synthetic rows leak into both Train and Test sets, faking high accuracy",
        "matplotlib refuses to draw augmented points",
        "SMOTE converts Ratio columns to Nominal"
      ],
      ans: 1,
      exp: "Augmenting prior to splitting creates Data Leakage because test points resemble near-clones present during training."
    },
    {
      type: "mcq",
      q: "7. Which discretization method ensures roughly the same NUMBER of rows fall into every bucket regardless of extreme right skew?",
      hint: "Quantile-based pd.qcut() vs fixed-interval pd.cut().",
      options: [
        "Equal-Width Binning (pd.cut)",
        "Equal-Frequency / Quantile Binning (pd.qcut)",
        "Z-Score Standardization",
        "Min-Max Normalization"
      ],
      ans: 1,
      exp: "Equal-Frequency binning splits sorted values by quantiles (e.g., Quartiles/Deciles) so roughly N/k rows populate each bucket."
    },
    {
      type: "mcq",
      q: "8. Under the Curse of Dimensionality (when feature count D grows huge), why do algorithms like KNN struggle?",
      hint: "Think about nearest vs farthest Euclidean distances inside a nearly empty high-D cube.",
      options: [
        "RAM drops below 1 byte",
        "Feature space becomes exponentially sparse and distances between points become nearly indistinguishable",
        "One-Hot columns become Continuous",
        "Pandas stops supporting column names"
      ],
      ans: 1,
      exp: "Volume grows exponentially with dimensions, leaving training points isolated so Euclidean distances lose contrast between close and far neighbors."
    },
    {
      type: "mcq",
      q: "9. Why MUST VarianceThreshold filtering be executed BEFORE Z-Score Standardization?",
      hint: "What does StandardScaler force every column's variance to become?",
      options: [
        "Z-Score Scaling forces every column's variance equal to 1.0, erasing near-constant differences",
        "VarianceThreshold requires negative logs",
        "Z-Score turns constants into NaN without warning",
        "NumPy throws a MemoryError otherwise"
      ],
      ans: 0,
      exp: "Standardization divides each non-constant column by its own standard deviation, forcing Variance = 1 and hiding low-variance columns."
    },
    {
      type: "mcq",
      q: "10. A website monitors API traffic. Individual single HTTPS packets look normal, yet 15,000 hits strike /login from one botnet within 2 seconds. What outlier type is this?",
      hint: "A group acting abnormally together.",
      options: [
        "Point Outlier",
        "Collective Outlier",
        "MCAR Missing Value",
        "Equal-Width Bin"
      ],
      ans: 1,
      exp: "A Collective Outlier occurs when a group of seemingly ordinary data points displays anomalous behavior together over time or space."
    },
    {
      type: "mcq",
      q: "11. Why can a giant outlier escape detection by Standard Z-Score (|Z| > 3), known as the 'Masking Effect'?",
      hint: "Check both numerator and denominator of (x − μ) / σ.",
      options: [
        "Because Mean requires integers",
        "The extreme outlier itself inflates BOTH Mean (μ) and Standard Deviation (σ), shrinking its own Z-score",
        "IQR ignores the median",
        "Tukey Fences use Base64 math"
      ],
      ans: 1,
      exp: "Non-robust estimators μ and σ swell drastically when a huge outlier enters the dataset, keeping |Z| below 3."
    },
    {
      type: "mcq",
      q: "12. Which estimator pair powers the Modified Z-Score (Iglewicz-Hoaglin) so up to nearly half the points could be extreme without distorting detection?",
      hint: "Robust alternatives to Mean and SD.",
      options: [
        "Min and Max",
        "Median and MAD (Median Absolute Deviation)",
        "Mode and Sum",
        "Harmonic Mean and Variance"
      ],
      ans: 1,
      exp: "Modified Z uses Median for center and MAD for spread, achieving a ~50% breakdown point."
    },
    {
      type: "mcq",
      q: "13. Instead of deleting rows containing outliers, which method keeps row count unchanged by pulling extreme points onto chosen boundary percentiles (e.g., 1st and 99th)?",
      hint: "Clamping / Capping tails.",
      options: [
        "Listwise Deletion",
        "Winsorization (Clipping / Capping)",
        "Cross Join",
        "Ordinal Encoding"
      ],
      ans: 1,
      exp: "Winsorization caps extreme lower/upper tail observations at specified fence thresholds rather than deleting records."
    },
    {
      type: "mcq",
      q: "14. High-net-worth applicants deliberately skip the optional 'Annual Income' question on a loan form precisely because their income is unusually high. Which missingness type applies?",
      hint: "Missingness depends directly on the unseen value itself!",
      options: [
        "MCAR (Missing Completely At Random)",
        "MAR (Missing At Random)",
        "MNAR (Missing Not At Random)",
        "Zero Variance"
      ],
      ans: 2,
      exp: "MNAR occurs when the probability of a missing entry depends directly on the unobserved value itself; adding an indicator flag helps preserve signal."
    },
    {
      type: "mcq",
      q: "15. Why is Median imputation strongly preferred over Mean imputation for right-skewed income or housing columns?",
      hint: "One billionaire doesn't shift the middle ranking.",
      options: [
        "Median is faster to plot in pie charts",
        "Median stays stable despite extreme upper outliers that distort the Mean",
        "Mean fails on positive numbers",
        "Pandas prohibits fillna(mean)"
      ],
      ans: 1,
      exp: "The Median depends purely on rank order, preventing skewed extreme tails from distorting filled middle defaults."
    },
    {
      type: "mcq",
      q: "16. Which scaler should be used on a sparse TF-IDF document matrix so all existing zero counts remain zero (avoiding dense memory blowup)?",
      hint: "Never subtract a non-zero Mean or Median from sparse zero cells!",
      options: [
        "StandardScaler (mean centering)",
        "RobustScaler",
        "MaxAbsScaler (dividing only by max(|x|))",
        "Equal-Width pd.cut"
      ],
      ans: 2,
      exp: "MaxAbsScaler scales without subtracting Mean/Median, keeping zeros strictly at zero and preserving sparsity."
    },
    {
      type: "mcq",
      q: "17. What happens to a dataset's Mean (μ) and Variance (σ²) when every number undergoes pure Translation x' = x + 25?",
      hint: "Sliding a ruler sideways shifts location, not width!",
      options: [
        "Both Mean and Variance increase by 25",
        "Mean shifts by +25 (μ + 25), while Variance remains completely UNCHANGED",
        "Mean stays 0 and Variance doubles",
        "Variance becomes negative"
      ],
      ans: 1,
      exp: "Because deviations (x'ᵢ − μ') = (xᵢ + c) − (μ + c) cancel out +c, Variance Var(X + c) equals Var(X) exactly."
    },
    {
      type: "mcq",
      q: "18. Which family of Machine Learning algorithms works cleanly WITHOUT requiring Min-Max or Z-Score Feature Scaling?",
      hint: "Threshold splits like 'Age > 30' depend only on order, not scale.",
      options: [
        "K-Nearest Neighbors (KNN)",
        "Decision Trees and Random Forests / XGBoost",
        "Support Vector Machines (RBF Kernel)",
        "Principal Component Analysis (PCA)"
      ],
      ans: 1,
      exp: "Tree-based models evaluate monotonic order splits feature by feature and are invariant to monotonic scaling or translation."
    },
    {
      type: "mcq",
      q: "19. When analyzing civic agriculture CSVs from India's OGD Portal (data.gov.in), which common structural hazard must be filtered before computing state sums?",
      hint: "Think about embedded aggregate summary lines at the bottom.",
      options: [
        "Binary Big-Endian IEEE floats",
        "Embedded 'Total' / 'All-India' summary rows inside the same column as state rows",
        "Automatic Kaggle Private Leaderboards",
        "Mandatory Base64 prefixes"
      ],
      ans: 1,
      exp: "Many public government CSVs append subtotal/grand-total lines directly below district/state rows, causing silent 2× double-counting unless removed."
    },
    {
      type: "mcq",
      q: "20. Why do Kaggle competitions evaluate submissions on a Public Leaderboard during the contest and finalize rankings on a hidden Private Leaderboard?",
      hint: "Prevents overfitting to public test noise.",
      options: [
        "To force NumPy arrays to use float16",
        "To penalize participants who overfit hyper-parameters specifically to the visible Public test subset",
        "Because CSV files cannot exceed 10 rows",
        "To replace Pandas with SQL"
      ],
      ans: 1,
      exp: "Splitting test metrics keeps contestants honest and measures genuine generalization rather than public-leaderboard chasing."
    },
    {
      type: "mcq",
      q: "21. Why does np.log1p(y) safely handle skewed revenue or count targets on Kaggle where normal np.log(y) might fail?",
      hint: "Think about y = 0.",
      options: [
        "log1p computes ln(1 + y), cleanly mapping zero inputs (y = 0) to 0.0 instead of -infinity",
        "log1p runs only on text strings",
        "log1p performs automatic Left Joins",
        "log1p removes outliers automatically"
      ],
      ans: 0,
      exp: "Adding +1 before taking natural log prevents ln(0) = −∞ runtime warnings while keeping transformations smooth for small non-negative counts."
    },
    {
      type: "mcq",
      q: "22. What enables NumPy ndarray vector operations to outpace standard Python lists by 10×–100×?",
      hint: "Contiguous single-type RAM + C/SIMD loops.",
      options: [
        "NumPy uses Internet cloud GPUs for every addition",
        "Contiguous homogeneous memory layout enabling vectorized C/SIMD loops without per-element Python type checking",
        "NumPy stores strings inside PDF headers",
        "NumPy drops every second element automatically"
      ],
      ans: 1,
      exp: "Python lists hold boxed object pointers scattered across heap memory; NumPy arrays pack unboxed fixed-type bytes contiguously for hardware vectorization."
    },
    {
      type: "mcq",
      q: "23. Given a Pandas Series s with index labels [100, 101, 102, 103], what is the difference between s.loc[100:102] and s.iloc[0:2]?",
      hint: "Inclusive labels vs exclusive positions!",
      options: [
        "Both return 2 elements",
        "s.loc[100:102] INCLUDES label 102 (3 items), while s.iloc[0:2] EXCLUDES position 2 (2 items)",
        "iloc uses string labels while loc uses percentages",
        "loc sorts values before returning"
      ],
      ans: 1,
      exp: "Pandas label slicing (.loc) is closed/inclusive at both ends; integer-position slicing (.iloc) follows standard Python half-open [start, stop) bounds."
    },
    {
      type: "mcq",
      q: "24. In Pandas, what happens during NumPy/Pandas reduction method df.mean(axis=0)?",
      hint: "Rows collapse vertically along axis 0.",
      options: [
        "It computes one mean per COLUMN (collapsing downward across all rows)",
        "It computes one mean per ROW (collapsing horizontally across columns)",
        "It deletes column 0",
        "It draws a Matplotlib histogram"
      ],
      ans: 0,
      exp: "axis=0 traverses downward along the row dimension, returning a single aggregate statistic for each column."
    },
    {
      type: "mcq",
      q: "25. In Matplotlib's recommended Object-Oriented API (fig, ax = plt.subplots()), what roles do 'fig' and 'ax' perform?",
      hint: "Canvas window vs individual chart frame.",
      options: [
        "fig is the entire outer figure canvas; ax (Axes) is an individual plotting box containing data lines, ticks, titles, and legends",
        "fig plots bar charts while ax plots only CSV text",
        "ax saves files to Parquet while fig deletes outliers",
        "Both names point to NumPy 1D arrays"
      ],
      ans: 0,
      exp: "A single Figure container can host one or multiple Axes subplots, giving explicit clean control via methods like ax.set_title() and fig.savefig()."
    },

    // --- 8 FRESH VERIFIED NUMERICALS (verified in verify_dsa_u3.py) ---
    {
      type: "num",
      q: "26. (Numerical — Equal-Width Bin Size) A feature has minimum = 10 and maximum = 70. Using Equal-Width Binning into k = 4 buckets, calculate the exact bin width w.",
      hint: "w = (max − min) / k = (70 − 10) / 4.",
      ans: ["15", "15.0"],
      exp: "w = (70 − 10) / 4 = 60 / 4 = 15."
    },
    {
      type: "num",
      q: "27. (Numerical — Tukey Upper Outlier Fence) A dataset has Q₁ = 20 and Q₃ = 36. Calculate the Upper Tukey Fence (Q₃ + 1.5 × IQR) above which observations are flagged as outliers.",
      hint: "First find IQR = 36 − 20 = 16, then compute 36 + 1.5 × 16.",
      ans: ["60", "60.0"],
      exp: "IQR = 36 − 20 = 16 → Upper Fence = 36 + (1.5 × 16) = 36 + 24 = 60."
    },
    {
      type: "num",
      q: "28. (Numerical — Min-Max Normalization) Training feature bounds are min = 15 and max = 55. Compute the Min-Max normalized value (in [0, 1]) for a sample with x = 35.",
      hint: "(35 − 15) / (55 − 15).",
      ans: ["0.5", "0.50", ".5"],
      exp: "(35 − 15) / (55 − 15) = 20 / 40 = 0.50."
    },
    {
      type: "num",
      q: "29. (Numerical — Z-Score Standardization) A column has Mean μ = 70 and Standard Deviation σ = 5. Compute the standardized Z-score for value x = 85.",
      hint: "Z = (85 − 70) / 5.",
      ans: ["3", "3.0", "+3"],
      exp: "Z = (85 − 70) / 5 = 15 / 5 = 3.0."
    },
    {
      type: "num",
      q: "30. (Numerical — Robust Scaling) Given Median = 30, Q₁ = 26, and Q₃ = 34, compute the Robust-Scaled value of observation x = 38.",
      hint: "IQR = Q₃ − Q₁ = 34 − 26 = 8. Now compute (38 − 30) / 8.",
      ans: ["1", "1.0", "+1"],
      exp: "IQR = 34 − 26 = 8 → Robust x' = (38 − 30) / 8 = 8 / 8 = 1.0."
    },
    {
      type: "num",
      q: "31. (Numerical — Translation Variance Invariance) A feature array has Mean μ = 40 and Population Variance σ² = 25. After translating every element via x' = x + 12, enter the NEW Population Variance.",
      hint: "Does adding a constant shift +12 stretch or widen distances between points?",
      ans: ["25", "25.0"],
      exp: "Pure Translation shifts Mean to 52, leaving dispersion and Variance completely unchanged: Var(X + 12) = Var(X) = 25."
    },
    {
      type: "num",
      q: "32. (Numerical — Linear Time-Series Interpolation) A sensor Series reads [12, NaN, NaN, 24] at indices [0, 1, 2, 3]. Using Pandas Linear Interpolation, what numeric value replaces index 1 (second position)?",
      hint: "Total jump (24 − 12) = 12 split across 3 equal gaps (+4 per step).",
      ans: ["16", "16.0"],
      exp: "Step per index = (24 − 12) / 3 = +4 → Interpolated series is [12, 16, 20, 24]; index 1 equals 16."
    },
    {
      type: "num",
      q: "33. (Numerical — Pandas iloc Slicing Trace) Given s = pd.Series([10, 20, 30, 40], index=[100, 101, 102, 103]), what integer sum is returned by int(s.iloc[1:3].sum())?",
      hint: "Remember iloc is 0-based position indexing and EXCLUDES stop index 3!",
      ans: ["50"],
      exp: "s.iloc[1:3] picks positional index 1 (value 20) and positional index 2 (value 30) → 20 + 30 = 50."
    }
  ];

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  const startPanel = document.getElementById("quizStartPanel");
  const startBtn = document.getElementById("startQuizBtn");
  const quizMount = document.getElementById("quizMount");
  const scoreBadge = document.getElementById("score-unit-3");
  let questionStatus = new Array(UNIT3_QUIZ.length).fill(null);

  function renderQuiz(onlyWrong) {
    const indices = [];
    for (let i = 0; i < UNIT3_QUIZ.length; i++) {
      if (!onlyWrong || questionStatus[i] === false) indices.push(i);
    }
    if (indices.length === 0) return;

    let html = "";
    indices.forEach((idx) => {
      const item = UNIT3_QUIZ[idx];
      html += `<div class="q-block" data-qidx="${idx}">`;
      html += `<div class="q-text">${esc(item.q)}</div>`;
      if (item.type === "mcq") {
        html += `<div class="q-opts">`;
        item.options.forEach((opt, oIdx) => {
          html += `<label class="q-opt"><input type="radio" name="dsau3q_${idx}" value="${oIdx}" /><span>${esc(opt)}</span></label>`;
        });
        html += `</div>`;
      } else {
        html += `<input class="q-input" type="text" id="dsau3num_${idx}" placeholder="Enter exact answer..." autocomplete="off" />`;
      }
      html += `<div style="margin-top:0.55rem;"><button type="button" class="btn hint-btn" data-hint="${idx}" style="font-size:0.78rem; padding:0.25rem 0.6rem;">💡 Show Hint</button></div>`;
      html += `<div class="q-hint" id="dsau3hint_${idx}">${esc(item.hint)}</div>`;
      html += `<div class="q-feedback" id="dsau3fb_${idx}"></div>`;
      html += `</div>`;
    });

    html += `
      <div class="quiz-actions">
        <button class="btn btn-primary" id="gradeQuizBtn" type="button">Check All Answers</button>
        <button class="btn is-hidden" id="retryWrongBtn" type="button">Retry Wrong Questions</button>
        <button class="btn" id="resetQuizBtn" type="button">Restart Full Quiz</button>
      </div>
    `;

    quizMount.innerHTML = html;
    quizMount.classList.remove("is-hidden");
    startPanel.classList.add("is-hidden");

    quizMount.querySelectorAll(".hint-btn").forEach((b) => {
      b.addEventListener("click", () => {
        const hEl = document.getElementById(`dsau3hint_${b.dataset.hint}`);
        if (hEl) hEl.classList.toggle("show");
      });
    });

    document.getElementById("gradeQuizBtn").addEventListener("click", gradeQuiz);
    document.getElementById("retryWrongBtn").addEventListener("click", () => renderQuiz(true));
    document.getElementById("resetQuizBtn").addEventListener("click", () => {
      questionStatus = new Array(UNIT3_QUIZ.length).fill(null);
      scoreBadge.textContent = "In Progress (0 / 33)";
      renderQuiz(false);
    });
  }

  function gradeQuiz() {
    const blocks = Array.from(quizMount.querySelectorAll(".q-block"));
    blocks.forEach((blk) => {
      const idx = parseInt(blk.dataset.qidx, 10);
      const item = UNIT3_QUIZ[idx];
      const fb = document.getElementById(`dsau3fb_${idx}`);
      blk.classList.remove("is-right", "is-wrong");

      let ok = false;
      if (item.type === "mcq") {
        const picked = blk.querySelector(`input[name="dsau3q_${idx}"]:checked`);
        ok = Boolean(picked && parseInt(picked.value, 10) === item.ans);
      } else {
        const raw = (document.getElementById(`dsau3num_${idx}`)?.value || "").trim();
        const norm = raw.toLowerCase().replace(/[\s,]+/g, "");
        ok = item.ans.some((a) => norm === a.toLowerCase().replace(/[\s,]+/g, ""));
      }

      questionStatus[idx] = ok;
      blk.classList.add(ok ? "is-right" : "is-wrong");
      fb.innerHTML = `${ok ? "<strong>✓ Correct!</strong> " : "<strong>✗ Incorrect.</strong> "}${esc(item.exp)}`;
      fb.classList.add("show");
    });

    const totalCorrect = questionStatus.filter((v) => v === true).length;
    const totalWrong = questionStatus.filter((v) => v === false).length;
    scoreBadge.textContent = `Score: ${totalCorrect} / ${UNIT3_QUIZ.length}`;
    const retryBtn = document.getElementById("retryWrongBtn");
    if (retryBtn) retryBtn.classList.toggle("is-hidden", totalWrong === 0);
  }

  if (startBtn && quizMount && startPanel) {
    startBtn.addEventListener("click", () => {
      scoreBadge.textContent = "In Progress (0 / 33)";
      renderQuiz(false);
    });
  }
})();
