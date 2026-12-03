/* ==========================================================================
   DSA UNIT 4 — PRACTICE REVEAL, COPY CODE & 33-QUESTION QUIZ ENGINE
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
     2. PART 9 UNIT 4 COMPREHENSIVE QUIZ (25 MCQs + 8 FRESH NUMERICALS = 33 Qs)
     -------------------------------------------------------------------------- */
  const UNIT4_QUIZ = [
    // --- 25 FRESH CONCEPTUAL MCQs ---
    {
      type: "mcq",
      q: "1. According to the Cleveland–McGill visual perception hierarchy, which encoding channel enables humans to compare quantitative magnitudes MOST accurately?",
      hint: "Think about reading heights along one shared flat axis.",
      options: [
        "Color hue brightness",
        "Position along a common aligned scale (Bar/Scatter)",
        "Circle/Bubble Area",
        "3D Slice Angle"
      ],
      ans: 1,
      exp: "Humans judge aligned positions and lengths along a shared baseline far more precisely than angles or 2D areas."
    },
    {
      type: "mcq",
      q: "2. Why must Bar charts and Area charts ALWAYS anchor their value axis starting at 0?",
      hint: "Starting at 95 instead of 0 stretches bar lengths dishonestly.",
      options: [
        "Truncated baselines visually exaggerate tiny percentage leads into giant fake multipliers",
        "Pandas cannot read non-zero numbers",
        "Zero baselines turn bars into Histograms",
        "Matplotlib requires integer ticks"
      ],
      ans: 0,
      exp: "Bar heights and filled areas visually encode full quantity length; cutting the baseline above zero breaks proportional comparison."
    },
    {
      type: "mcq",
      q: "3. In a right-skewed distribution (long tail stretching far to the high right side, like household income), what inequality holds between Mean and Median?",
      hint: "Extreme rich outliers drag the Mean toward the tail.",
      options: [
        "Mean < Median",
        "Mean = Median",
        "Mean > Median",
        "Median equals zero"
      ],
      ans: 2,
      exp: "Extreme high tail values inflate the arithmetic Mean above the rank-based Median (Mean > Median > Mode)."
    },
    {
      type: "mcq",
      q: "4. Suppose X and Y follow a clean symmetrical U-shaped curve (parabola y = x² over [-5..+5]). What does Pearson Correlation r tell you, and what mistake must be avoided?",
      hint: "Pearson r measures ONLY straight-line relationships!",
      options: [
        "r ≈ +1, proving linear growth",
        "r ≈ 0, yet the variables are strongly related non-linearly—only a Scatter Plot catches the U-curve!",
        "r drops below −2",
        "r turns into a Histogram"
      ],
      ans: 1,
      exp: "Positive slopes on the right cancel negative slopes on the left, yielding r ≈ 0 despite an exact mathematical curve."
    },
    {
      type: "mcq",
      q: "5. What is the fundamental visual and data difference between a Column Chart and a Histogram?",
      hint: "Gaps between unrelated categories vs touching continuous numeric buckets.",
      options: [
        "Column charts require negative numbers; Histograms cannot exceed 100",
        "Column charts compare discrete categories WITH gaps between bars; Histograms show ONE continuous binned variable with TOUCHING bars (no gaps)",
        "Histograms show cumulative percentages only",
        "Column charts are circular"
      ],
      ans: 1,
      exp: "Histograms visualize unbroken numeric intervals so bars touch cleanly without gaps and cannot be arbitrarily reordered."
    },
    {
      type: "mcq",
      q: "6. Which chart should be chosen when displaying 15 long city names (e.g., 'Thiruvananthapuram') along with population counts?",
      hint: "Think about horizontal readability vs tilted vertical text!",
      options: [
        "3D Pie Chart",
        "Horizontal Bar Chart (sorted descending)",
        "Radar / Spider Chart with 15 spokes",
        "Candlestick Stock Chart"
      ],
      ans: 1,
      exp: "Horizontal Bar charts give long text labels clean horizontal space without cramped tilting or overlapping."
    },
    {
      type: "mcq",
      q: "7. Which two visual components always make up a classic Pareto Chart rooted in the 80/20 rule?",
      hint: "Bars sorted highest-to-lowest paired with a rising running total curve.",
      options: [
        "Alphabetical bars + Boxplot outliers",
        "Descending frequency bars (left axis) + ascending Cumulative Percentage line (right axis)",
        "Two concentric Donut rings",
        "Bullish & Bearish OHLC candles"
      ],
      ans: 1,
      exp: "Sorting bars descending left-to-right and overlaying cumulative percentage quickly highlights the few top causes generating ~80% of outcomes."
    },
    {
      type: "mcq",
      q: "8. Which scenario represents an anti-pattern (MISUSE) of a Line Chart?",
      hint: "Lines imply continuous intermediate values between points!",
      options: [
        "Tracking daily server CPU usage across July 1–July 31",
        "Connecting discrete unrelated categories ('Physics', 'Chemistry', 'History') with a continuous line",
        "Overlaying an OLS regression trendline onto yearly revenue",
        "Plotting hourly temperature measurements"
      ],
      ans: 1,
      exp: "Connecting non-sequential unordered categories falsely implies intermediate values exist halfway between 'Physics' and 'Chemistry'."
    },
    {
      type: "mcq",
      q: "9. Compared to a standard Pie chart, what practical design advantage does a Donut chart offer?",
      hint: "Hollowed-out center plus reading arc lengths!",
      options: [
        "It supports 50 tiny categories smoothly",
        "Removing the middle apex eases arc-length comparison and frees the center for a total KPI number",
        "It replaces Y-axes on Histograms",
        "It converts categorical data into Continuous numbers"
      ],
      ans: 1,
      exp: "Donuts improve readability by replacing pinched center wedge angles with clean arc bands while placing the grand total KPI in the middle."
    },
    {
      type: "mcq",
      q: "10. When plotting a large Scatter Plot containing 100,000 dense points that merge into one solid ink blob, which technique restores hidden density clarity?",
      hint: "See through overlapping points or bin them into hexagonal cells!",
      options: [
        "Switching to a 3D Pie Chart",
        "Lowering dot opacity (alpha transparency) or using Hexbin / 2D density plots",
        "Replacing X and Y with Radar spokes",
        "Deleting 99% of points arbitrarily"
      ],
      ans: 1,
      exp: "Transparency (alpha < 1) and Hexbin density binning reveal dense clusters hidden inside overplotted scatter clouds."
    },
    {
      type: "mcq",
      q: "11. How many variables can one well-designed Bubble Chart encode simultaneously?",
      hint: "X, Y, Bubble Area, and Color Hue.",
      options: [
        "Strictly 1",
        "Up to 4 (X, Y, Bubble Area Z, and Category Color)",
        "Strictly 2 categories only",
        "Unlimited dimensions without readability loss"
      ],
      ans: 1,
      exp: "Bubble charts extend 2D scatter coordinates (X, Y) using Bubble Area for a 3rd continuous metric and Color Hue for a 4th variable."
    },
    {
      type: "mcq",
      q: "12. Which distribution shape limitation is completely hidden inside a Box & Whisker plot?",
      hint: "Both peaks sit invisibly inside the middle IQR box!",
      options: [
        "Outliers above Upper Fence",
        "Bimodal (two distinct peaks) distributions that share the same Q₁, Median, and Q₃",
        "Interquartile Range width",
        "Group median differences"
      ],
      ans: 1,
      exp: "Because Box plots summarize only 5 quantiles, a double-peaked bimodal distribution looks identical to a flat uniform box unless paired with a Histogram or Violin plot."
    },
    {
      type: "mcq",
      q: "13. When visualizing hierarchical disk storage or national budget allocations spanning 100 nested items, why does a Treemap beat a Sunburst chart?",
      hint: "Rectangular packing vs skinny radial outer rings.",
      options: [
        "Treemaps pack nested rectangles efficiently into 100% of available box space so small leaf areas stay readable",
        "Treemaps show Stock Open/Close prices",
        "Sunburst charts prohibit colors",
        "Treemaps work only with time-series"
      ],
      ans: 0,
      exp: "Rectangular tiling preserves consistent proportional area perception across dozens of nested leaf nodes without outer ring distortion."
    },
    {
      type: "mcq",
      q: "14. Which chart is specifically built to explain how an opening balance changes through intermediate positive additions and negative deductions to reach a closing total?",
      hint: "Middle bars 'float' up and down like stepping stones!",
      options: [
        "Scatter Plot",
        "Waterfall (Bridge) Chart",
        "Pareto Chart",
        "Funnel Chart"
      ],
      ans: 1,
      exp: "Waterfall charts float incremental positive/negative deltas off prior cumulative heights to bridge Start → End cleanly."
    },
    {
      type: "mcq",
      q: "15. An e-commerce team sees 10,000 ad clicks turn into 4,500 landing page views, 600 cart adds, and 300 orders. Which chart pinpoints the single biggest pipeline drop-off instantly?",
      hint: "Progressive narrowing stages from top to bottom.",
      options: [
        "Stock Candlestick Chart",
        "Funnel Chart",
        "Histogram",
        "Radar Web"
      ],
      ans: 1,
      exp: "Funnel charts focus immediately on conversion attrition across ordered stages, highlighting bottlenecks like Landing → Cart."
    },
    {
      type: "mcq",
      q: "16. What critical preprocessing step is mandatory BEFORE drawing a Radar (Spider) Chart comparing Laptop specs (RAM 16 GB, Battery 12 hrs, Price ₹80,000)?",
      hint: "Otherwise Price at 80,000 crushes 12 hrs onto the center dot!",
      options: [
        "Normalize every axis metric onto a common scale (e.g. Min-Max [0, 1])",
        "Convert Price into a Stock Candle",
        "Apply Pareto sorting descending",
        "Drop every positive number"
      ],
      ans: 0,
      exp: "Disparate units collapse smaller variables near center 0 on Radar plots unless all spokes share normalized bounds."
    },
    {
      type: "mcq",
      q: "17. On a financial Stock Candlestick chart, what does a RED (Bearish) thick body with a tiny upper wick signify?",
      hint: "Close < Open means prices dropped by market close.",
      options: [
        "Close price finished HIGHER than Open price",
        "Close price finished LOWER than Open price, and intraday highs barely exceeded the Open",
        "Zero trades occurred",
        "Volume equaled zero"
      ],
      ans: 1,
      exp: "Bearish candles indicate Close < Open; the thick body spans Open down to Close while the upper wick measures High − Open."
    },
    {
      type: "mcq",
      q: "18. In Microsoft Power BI, what does Power Query (M language) handle before data even reaches charts?",
      hint: "First stage: Extract, Transform, Clean, Merge, Unpivot!",
      options: [
        "GPU neural net training",
        "ETL preprocessing—merging tables, unpivoting columns, fixing types, and filling nulls",
        "Publishing Tableau Public PDFs",
        "Drawing OHLC wicks"
      ],
      ans: 1,
      exp: "Power Query acts as Power BI's built-in ETL workshop performing all data operations cleanly prior to loading the Star Schema model."
    },
    {
      type: "mcq",
      q: "19. Contrast Power BI's Import Mode (VertiPaq) vs. DirectQuery mode:",
      hint: "Compressed in-memory snapshot vs live pass-through SQL queries.",
      options: [
        "Import compresses a snapshot in fast VertiPaq RAM; DirectQuery leaves multi-terabyte data inside the source database and sends live SQL on every click",
        "DirectQuery works offline without any database connection",
        "Import disables DAX completely",
        "Both modes are identical"
      ],
      ans: 0,
      exp: "VertiPaq Import yields sub-second speed with scheduled refreshes, while DirectQuery supports real-time massive tables at higher query latency."
    },
    {
      type: "mcq",
      q: "20. Why should business percentages like Profit Margin (Profit / Sales) ALWAYS be written as a DAX Measure rather than an Excel-style Calculated Column?",
      hint: "Filter context awareness prevents the Mean-of-Means distortion!",
      options: [
        "Calculated Columns cannot divide integers",
        "A Measure aggregates totals dynamically for any selected region/month slice before dividing, avoiding distorted unweighted row averages",
        "Measures require Python scripts",
        "Columns delete outliers"
      ],
      ans: 1,
      exp: "DAX Measures evaluate under dynamic Filter Context (DIVIDE(SUM(Profit), SUM(Sales))), staying accurate across any slicer drill-down."
    },
    {
      type: "mcq",
      q: "21. Inside Tableau, what visual difference immediately signals whether a dragged Pill on Columns/Rows is Blue vs. Green?",
      hint: "Nothing to do with Dimensions/Measures exclusivity—focus on Discrete vs Continuous!",
      options: [
        "Blue = Discrete (creates distinct labeled headers/panes); Green = Continuous (draws an unbroken numeric/date axis)",
        "Blue = Numbers only; Green = Text only",
        "Blue = Waterfall; Green = Pie chart",
        "Green = Hidden from dashboards"
      ],
      ans: 0,
      exp: "Tableau uses Blue pills for Discrete category chunks/headers and Green pills for Continuous ranges generating unbroken axes and color gradients."
    },
    {
      type: "mcq",
      q: "22. Which Tableau expression calculates a metric at a custom fixed granularity (e.g., customer's first purchase year) regardless of chart dimensions on screen?",
      hint: "LOD keyword locking exact grouping fields.",
      options: [
        "VLOOKUP()",
        "Level of Detail (LOD) expression using FIXED / INCLUDE / EXCLUDE",
        "DirectQuery M script",
        "Pareto Filter"
      ],
      ans: 1,
      exp: "LOD expressions like { FIXED [Customer] : MIN([Order Date]) } override view-level grouping cleanly."
    },
    {
      type: "mcq",
      q: "23. What hierarchical workspace progression does Tableau use to package single visuals into interactive multi-chart presentations?",
      hint: "Single plot → Combined screen → Narrated sequence.",
      options: [
        "Worksheet → Dashboard → Story",
        "Power Query → DAX → Star Schema",
        "Histogram → Box → Radar",
        "Folder → Zip → CSV"
      ],
      ans: 0,
      exp: "Analysts build single charts in Worksheets, combine linked sheets onto interactive Dashboards, and sequence key insights inside Stories."
    },
    {
      type: "mcq",
      q: "24. How do Power BI Row-Level Security (RLS) and Tableau Data Filters protect enterprise dashboards?",
      hint: "Regional managers see ONLY their own assigned region rows.",
      options: [
        "They encrypt desktop monitors",
        "They automatically filter underlying rows by signed-in user identity so a North Manager sees only North records",
        "They round floats to 1 decimal",
        "They turn Pie charts into Histograms"
      ],
      ans: 1,
      exp: "Row-Level Security restricts database query visibility per authenticated viewer while reusing a single shared dashboard."
    },
    {
      type: "mcq",
      q: "25. Which BI platform is desktop-native on BOTH Windows AND macOS, uses the .hyper in-memory engine, and leads in flexible Grammar-of-Graphics visual exploration?",
      hint: "Contrast Microsoft Windows-only Power BI Desktop.",
      options: [
        "Microsoft Power BI Desktop",
        "Tableau",
        "Excel 2003",
        "Power Query M"
      ],
      ans: 1,
      exp: "Tableau Desktop runs natively on both Windows and macOS using the .hyper engine, while Power BI Desktop runs natively on Windows."
    },

    // --- 8 FRESH VERIFIED NUMERICALS (verified in verify_dsa_u4.py) ---
    {
      type: "num",
      q: "26. (Numerical — Sample Covariance) Given paired samples X = [1, 2, 3] and Y = [4, 6, 8], compute the exact Sample Covariance Cov(X, Y) using denominator (N − 1).",
      hint: "Means are x̄ = 2, ȳ = 6. Compute Σ(xᵢ − 2)(yᵢ − 6) divided by (3 − 1) = 2.",
      ans: ["2", "2.0"],
      exp: "dx = [-1, 0, 1], dy = [-2, 0, 2] → Σ(dx·dy) = 2 + 0 + 2 = 4 → Sample Cov = 4 / (3 − 1) = 2.0."
    },
    {
      type: "num",
      q: "27. (Numerical — Pareto Cumulative %) Customer complaints sorted descending are: [60, 20, 12, 8] (Total = 100). What cumulative percentage (%) is covered by the top 2 causes combined?",
      hint: "(60 + 20) / 100 × 100.",
      ans: ["80", "80%", "80.0", "80.0%"],
      exp: "(60 + 20) / 100 = 80% — matching Pareto's classic 80/20 threshold!"
    },
    {
      type: "num",
      q: "28. (Numerical — Pie/Donut Slice Angle) Out of ₹180 Crore total revenue, the Enterprise segment generates ₹45 Crore. Compute its exact Pie/Donut wedge angle in degrees (number only, e.g., 120).",
      hint: "(45 / 180) × 360°.",
      ans: ["90", "90°", "90.0"],
      exp: "(45 / 180) × 360° = 0.25 × 360° = 90° (a clean quarter circle!)."
    },
    {
      type: "num",
      q: "29. (Numerical — Bubble Radius Area Scaling) City A uses Bubble radius r_A = 5 px. City B has a metric 16× larger than City A. Using proper Area Scaling (r ∝ √Z), enter the honest pixel radius r_B.",
      hint: "r_B = 5 × √16.",
      ans: ["20", "20.0", "20px"],
      exp: "r_B = 5 × √16 = 5 × 4 = 20 px (making visual area π·20² / π·5² = 16× honest!)."
    },
    {
      type: "num",
      q: "30. (Numerical — Funnel Overall Conversion %) Across a 4-stage Funnel, 8,000 initial ad clicks ultimately turn into 320 completed purchases. Compute the overall end-to-end conversion percentage (e.g., 5).",
      hint: "(320 / 8,000) × 100.",
      ans: ["4", "4%", "4.0", "4.0%"],
      exp: "(320 / 8,000) × 100% = 4.0%."
    },
    {
      type: "num",
      q: "31. (Numerical — Waterfall Ending Balance) A quarterly cash Waterfall starts at 100, then steps through +45, −30, +15, and −20. Compute the final anchored total height.",
      hint: "100 + 45 − 30 + 15 − 20.",
      ans: ["110", "110.0"],
      exp: "Running steps: 100 → 145 → 115 → 130 → Final = 110."
    },
    {
      type: "num",
      q: "32. (Numerical — Stock Candlestick Upper Wick) A trading session logs Open = 120, High = 145, Low = 110, Close = 135. Compute the exact length of the Upper Wick (Shadow).",
      hint: "Upper Wick = High − max(Open, Close).",
      ans: ["10", "10.0"],
      exp: "Upper Wick = 145 − max(120, 135) = 145 − 135 = 10."
    },
    {
      type: "num",
      q: "33. (Numerical — Power BI Dynamic DAX Measure %) Two orders exist: Order 1 (Sales = 400, Profit = 80) and Order 2 (Sales = 600, Profit = 120). Enter the TRUE overall Margin % computed by DAX Measure DIVIDE(SUM(Profit), SUM(Sales)) × 100.",
      hint: "(80 + 120) / (400 + 600) × 100.",
      ans: ["20", "20%", "20.0", "20.0%"],
      exp: "Total Profit = 200; Total Sales = 1,000 → DIVIDE(200, 1000) × 100% = 20%."
    }
  ];

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  const startPanel = document.getElementById("quizStartPanel");
  const startBtn = document.getElementById("startQuizBtn");
  const quizMount = document.getElementById("quizMount");
  const scoreBadge = document.getElementById("score-unit-4");
  let questionStatus = new Array(UNIT4_QUIZ.length).fill(null);

  function renderQuiz(onlyWrong) {
    const indices = [];
    for (let i = 0; i < UNIT4_QUIZ.length; i++) {
      if (!onlyWrong || questionStatus[i] === false) indices.push(i);
    }
    if (indices.length === 0) return;

    let html = "";
    indices.forEach((idx) => {
      const item = UNIT4_QUIZ[idx];
      html += `<div class="q-block" data-qidx="${idx}">`;
      html += `<div class="q-text">${esc(item.q)}</div>`;
      if (item.type === "mcq") {
        html += `<div class="q-opts">`;
        item.options.forEach((opt, oIdx) => {
          html += `<label class="q-opt"><input type="radio" name="dsau4q_${idx}" value="${oIdx}" /><span>${esc(opt)}</span></label>`;
        });
        html += `</div>`;
      } else {
        html += `<input class="q-input" type="text" id="dsau4num_${idx}" placeholder="Enter exact answer..." autocomplete="off" />`;
      }
      html += `<div style="margin-top:0.55rem;"><button type="button" class="btn hint-btn" data-hint="${idx}" style="font-size:0.78rem; padding:0.25rem 0.6rem;">💡 Show Hint</button></div>`;
      html += `<div class="q-hint" id="dsau4hint_${idx}">${esc(item.hint)}</div>`;
      html += `<div class="q-feedback" id="dsau4fb_${idx}"></div>`;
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
        const hEl = document.getElementById(`dsau4hint_${b.dataset.hint}`);
        if (hEl) hEl.classList.toggle("show");
      });
    });

    document.getElementById("gradeQuizBtn").addEventListener("click", gradeQuiz);
    document.getElementById("retryWrongBtn").addEventListener("click", () => renderQuiz(true));
    document.getElementById("resetQuizBtn").addEventListener("click", () => {
      questionStatus = new Array(UNIT4_QUIZ.length).fill(null);
      scoreBadge.textContent = "In Progress (0 / 33)";
      renderQuiz(false);
    });
  }

  function gradeQuiz() {
    const blocks = Array.from(quizMount.querySelectorAll(".q-block"));
    blocks.forEach((blk) => {
      const idx = parseInt(blk.dataset.qidx, 10);
      const item = UNIT4_QUIZ[idx];
      const fb = document.getElementById(`dsau4fb_${idx}`);
      blk.classList.remove("is-right", "is-wrong");

      let ok = false;
      if (item.type === "mcq") {
        const picked = blk.querySelector(`input[name="dsau4q_${idx}"]:checked`);
        ok = Boolean(picked && parseInt(picked.value, 10) === item.ans);
      } else {
        const raw = (document.getElementById(`dsau4num_${idx}`)?.value || "").trim();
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
    scoreBadge.textContent = `Score: ${totalCorrect} / ${UNIT4_QUIZ.length}`;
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
