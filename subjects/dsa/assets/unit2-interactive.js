/* ==========================================================================
   DSA UNIT 2 — PRACTICE REVEAL, COPY CODE & 33-QUESTION QUIZ ENGINE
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
     2. PART 10 UNIT 2 COMPREHENSIVE QUIZ (25 MCQs + 8 FRESH NUMERICALS = 33 Qs)
     -------------------------------------------------------------------------- */
  const UNIT2_QUIZ = [
    // --- 25 FRESH CONCEPTUAL MCQs ---
    {
      type: "mcq",
      q: "1. Which 1962 paper urged statisticians to leave purely theoretical proofs and explore messy real datasets with computers and charts?",
      hint: "Written by the statistician who also invented the Box Plot.",
      options: [
        "William Cleveland's Action Plan (2001)",
        "John Tukey's 'The Future of Data Analysis' (1962)",
        "Gregory Piatetsky-Shapiro's KDD Workshop",
        "Ronald Fisher's Tea Experiment"
      ],
      ans: 1,
      exp: "John Tukey (1962) championed exploratory data analysis (EDA) with computers decades before 'Data Science' became a job title."
    },
    {
      type: "mcq",
      q: "2. What three overlapping skill pillars form the classic Data Science Venn Diagram?",
      hint: "Coding + math + industry knowledge.",
      options: [
        "Hardware, Optical Lasers, and Endianness",
        "Computer Science (Hacking/Code), Math & Statistics, and Domain Expertise",
        "Marketing, Sales, and Legal Only",
        "SQL Views, Pie Charts, and PDFs"
      ],
      ans: 1,
      exp: "True Data Science sits where Computer Science, Mathematical/Statistical rigor, and Domain context meet."
    },
    {
      type: "mcq",
      q: "3. Which stage of the 4-level Analytics Taxonomy answers 'What optimal action should we take right now to maximize profit?'",
      hint: "Look at the top step of Fig 1.1B staircase.",
      options: [
        "Descriptive Analytics",
        "Diagnostic Analytics",
        "Predictive Analytics",
        "Prescriptive Analytics"
      ],
      ans: 3,
      exp: "Descriptive reports past counts; Diagnostic finds why; Predictive forecasts outcomes; Prescriptive recommends the optimal action."
    },
    {
      type: "mcq",
      q: "4. Determining WHY deliveries took 25 minutes longer in Zone B yesterday falls under which level of the analytics taxonomy?",
      hint: "Finding the root cause of something that already happened.",
      options: [
        "Descriptive",
        "Diagnostic",
        "Predictive",
        "Prescriptive"
      ],
      ans: 1,
      exp: "Diagnostic analytics digs into root causes and segments behind an observed metric change."
    },
    {
      type: "mcq",
      q: "5. Selling engine uptime guarantees ('Power-by-the-Hour') powered by real-time IoT failure sensors is an example of which business model?",
      hint: "Hardware turned into predictive analytics service.",
      options: [
        "Ad-Supported Free Search",
        "Smart Product / Outcome-as-a-Service (Predictive Maintenance)",
        "Static Spreadsheet Reporting",
        "Web Scraping Monetization"
      ],
      ans: 1,
      exp: "Jets and industrial machinery use predictive sensor analytics to prevent breakdowns and price outcomes/uptime cleanly."
    },
    {
      type: "mcq",
      q: "6. What is the 'Data Network Effect' (Value Flywheel) in modern digital platforms?",
      hint: "How do more users make predictions smarter?",
      options: [
        "Converting text files into binary disks",
        "More users create richer data → smarter ML models → better user experience → even more users",
        "Splitting one database across isolated silos",
        "Storing passwords in plain CSV"
      ],
      ans: 1,
      exp: "Data network effects build competitive moats as feedback loops continuously sharpen personalization and matching."
    },
    {
      type: "mcq",
      q: "7. What does 'GIGO' warn about inside Data Science projects?",
      hint: "Quality of inputs determines reliability of model outputs.",
      options: [
        "Graphical Input Generates Optimization",
        "Garbage-In, Garbage-Out — feeding messy, missing, or biased data guarantees untrustworthy insights and predictions",
        "Global Internet Gateway Overflow",
        "Grouping Integers Gives Overflow"
      ],
      ans: 1,
      exp: "No fancy deep-learning algorithm can salvage broken, duplicated, or systematically biased training records."
    },
    {
      type: "mcq",
      q: "8. Which Indian and European laws strictly regulate user consent, purpose limitation, and protection of personal data?",
      hint: "Passed in EU (2018) and India (2023).",
      options: [
        "IEEE 754 & RFC 4226",
        "GDPR (EU) and the Digital Personal Data Protection (DPDP) Act (India)",
        "UTF-8 & ISO-8859-1",
        "Stevens' NOIR Act"
      ],
      ans: 1,
      exp: "GDPR and India's DPDP Act require explicit user consent, data minimization, and security safeguards for personal data."
    },
    {
      type: "mcq",
      q: "9. How does Business Reporting primarily differ from Investigative Data Analysis?",
      hint: "Speedometer push updates vs. mechanic opening the hood to ask 'why'.",
      options: [
        "Reporting answers 'Why did this happen?' using A/B experiments; Analysis prints fixed weekly PDFs",
        "Reporting pushes recurring status metrics ('what happened'), whereas Analysis investigates relationships and root causes ('why' and 'what next')",
        "Analysis never uses SQL or Python",
        "Reporting is strictly Predictive"
      ],
      ans: 1,
      exp: "Reporting tracks standardized ongoing KPIs automatically; Analysis investigates anomalies and drives changes."
    },
    {
      type: "mcq",
      q: "10. Why is 'Cumulative All-Time App Downloads' often criticized as a Vanity Metric in business reporting?",
      hint: "Can that metric go up while a product is actually dying?",
      options: [
        "It uses float64 instead of integers",
        "It climbs forever even if 99% of users delete the app within a day and active revenue is crashing",
        "It requires TF-IDF calculations",
        "It breaks GDPR automatically"
      ],
      ans: 1,
      exp: "Actionable metrics (Day-7 Cohort Retention, Active Paying Conversion) reveal real health rather than inflated cumulative counters."
    },
    {
      type: "mcq",
      q: "11. Downloading an open public census CSV dataset from data.gov.in to study city commuting patterns is an example of:",
      hint: "Collected earlier by another organization outside your company.",
      options: [
        "Internal Primary Data",
        "External Secondary Data",
        "Internal Experiment Data",
        "Direct Hardware Telemetry"
      ],
      ans: 1,
      exp: "Because an outside government portal already collected it earlier for general public use, it is both External and Secondary."
    },
    {
      type: "mcq",
      q: "12. Which serious flaw threatens data quality when a product team surveys ONLY customers who voluntarily click a 'Rate Us' banner after getting a coupon?",
      hint: "Are unhappy or silent users represented fairly?",
      options: [
        "Integer Overflow",
        "Selection / Non-Response Bias (unhappy users stay silent, skewing satisfaction artificially upward)",
        "Endianness Flip",
        "Write Amplification"
      ],
      ans: 1,
      exp: "Voluntary feedback triggered around rewards heavily over-samples happy users while missing churned silent customers."
    },
    {
      type: "mcq",
      q: "13. Why does TF-IDF give common words like 'the' or a domain word appearing in EVERY single document a weight of 0?",
      hint: "Evaluate IDF = log₁₀(N / df) when df = N.",
      options: [
        "TF counts exceed 100",
        "Inverse Document Frequency computes log₁₀(N / N) = log₁₀(1) = 0, silencing uninformative ubiquitous words",
        "Dictionaries sort words alphabetically",
        "Words in every document fail UTF-8 encoding"
      ],
      ans: 1,
      exp: "TF-IDF boosts words frequent in a specific document yet rare across the rest of the corpus."
    },
    {
      type: "mcq",
      q: "14. Converting a raw string timestamp '2026-12-03 23:45:00' into numeric columns [hour=23, is_weekend=0, is_night=1] is an example of:",
      hint: "Creating useful predictive columns from raw strings/objects.",
      options: [
        "Feature Extraction",
        "Optical Laser Focusing",
        "Randomized Complete Blocking",
        "Type I Error"
      ],
      ans: 0,
      exp: "Feature Extraction creates informative numeric measurements out of raw text, timestamps, coordinates, or images."
    },
    {
      type: "mcq",
      q: "15. On Stevens' NOIR scale, why does Temperature measured in Celsius (°C) belong to the INTERVAL scale rather than the RATIO scale?",
      hint: "Does 0°C mean complete physical absence of thermal energy/heat?",
      options: [
        "Temperature cannot be sorted in order",
        "Celsius steps are equal (20°−10° = 30°−20°), yet 0°C is an arbitrary freezing mark rather than a true zero—so 20°C is NOT 'twice as hot' as 10°C",
        "Celsius is a Nominal word label",
        "Thermometers only measure discrete counts"
      ],
      ans: 1,
      exp: "Interval scales have equal spacing without a true zero; only Kelvin (0 K = absolute zero heat), weight, salary, and age are true Ratio variables."
    },
    {
      type: "mcq",
      q: "16. Customer satisfaction ratings ('Poor', 'Fair', 'Good', 'Excellent') belong to which measurement scale, and which summary center works reliably without assuming equal spacing?",
      hint: "Ordered words without guaranteed numeric gap distances.",
      options: [
        "Nominal — only Mode",
        "Ordinal — Mode and Median are valid",
        "Ratio — Geometric Mean",
        "Continuous Interval — Standard Deviation only"
      ],
      ans: 1,
      exp: "Ordinal categories have clear rank order without equal step sizes, making Median (and Mode) appropriate."
    },
    {
      type: "mcq",
      q: "17. What makes a 'Confounding Variable' dangerous when analyzing observational business datasets?",
      hint: "Think of Hot Summer Weather linking Ice Cream sales and Drowning rates!",
      options: [
        "It uses too much disk RAM in UTF-32",
        "A hidden third factor drives BOTH the suspected cause X and outcome Y, creating a fake correlation or reversing trends (Simpson's Paradox)",
        "It turns continuous integers into discrete ones",
        "It halves the required sample size"
      ],
      ans: 1,
      exp: "Confounders hide inside observational data; randomized controlled experiments neutralize them via coin-flip assignment."
    },
    {
      type: "mcq",
      q: "18. Which of Ronald Fisher's Three Principles specifically cancels out unknown confounding variables across Control and Treatment groups?",
      hint: "Flipping a fair coin to decide who gets A vs B.",
      options: [
        "Replication",
        "Randomization",
        "Vanity Reporting",
        "TF-IDF Scaling"
      ],
      ans: 1,
      exp: "Randomization balances both measured and unmeasured confounders evenly between groups as sample size grows; Blocking handles large known nuisance factors."
    },
    {
      type: "mcq",
      q: "19. When testing a new checkout flow where Android users differ sharply in speed from iPhone users, why would an experimenter choose Blocking (RCBD) before randomizing?",
      hint: "Removing known between-device noise before comparing A vs B.",
      options: [
        "To eliminate the need for a Control group",
        "Randomizing A/B separately inside the Android block and inside the iOS block removes device-to-device noise and sharpens experiment precision",
        "To increase Type I error α to 50%",
        "To turn Ordinal ratings into Nominal labels"
      ],
      ans: 1,
      exp: "Local Control (Blocking) compares Treatment against Control among matched similar subjects, lowering variance."
    },
    {
      type: "mcq",
      q: "20. In statistical hypothesis testing for an A/B experiment, what exactly is a Type I Error (α)?",
      hint: "Wait—did H₀ actually fail, or did you get fooled by random luck?",
      options: [
        "Missing a genuinely useful product improvement (False Negative)",
        "Rejecting a true Null Hypothesis H₀ — falsely declaring a change 'a winner' when the difference was just luck (False Positive)",
        "Running too many users in the test",
        "Splitting traffic 50/50 by User ID"
      ],
      ans: 1,
      exp: "Type I error (α, typically 5%) is a False Alarm; Type II error (β, typically 20%) is missing a true win (Power = 1 − β = 80%)."
    },
    {
      type: "mcq",
      q: "21. In the A/B sample size formula n = 2·(Z_α/2 + Z_β)²·σ² / Δ², what happens to the required number of test users if you try to detect an effect Δ that is 3 TIMES SMALLER (Δ/3)?",
      hint: "Look at the power of Δ in the denominator!",
      options: [
        "Sample size shrinks by 3×",
        "Sample size becomes 3× larger",
        "Sample size becomes 9× (3²) larger!",
        "Sample size stays unchanged"
      ],
      ans: 2,
      exp: "Because Δ² is in the denominator, cutting MDE Δ by a factor of 3 explodes required users by 3² = 9×!"
    },
    {
      type: "mcq",
      q: "22. Why do senior data scientists warn against 'Early Peeking' (stopping an A/B test the moment p < 0.05 shows up on Day 2)?",
      hint: "Repeatedly testing before reaching target sample n inflates false alarms.",
      options: [
        "It increases hardware SSD Write Amplification",
        "Multiple interim looks inflate Type I False Positive rate far past 5%, shipping changes driven purely by lucky spikes or novelty",
        "It reverses Big-Endian bytes",
        "It changes Nominal variables into Ratio scales"
      ],
      ans: 1,
      exp: "Always wait until the pre-calculated sample size completes (or use formal sequential testing bounds)."
    },
    {
      type: "mcq",
      q: "23. Why does a Full Factorial (2ᵏ) experiment beat testing one factor at a time?",
      hint: "What happens when Factor A and Factor B work together (or clash)?",
      options: [
        "It always needs fewer than 2 users",
        "Testing combinations together reveals Interaction Effects (when Factor A behaves differently depending on Factor B's setting)",
        "It avoids calculating Z-scores",
        "It converts qualitative surveys into Excel pie charts"
      ],
      ans: 1,
      exp: "Testing Button Color × Headline text across all 2² = 4 cells discovers synergies or clashes missed by isolated tests."
    },
    {
      type: "mcq",
      q: "24. In ride-sharing apps (Uber/Ola) where assigning half of downtown riders to Treatment steals available drivers away from nearby Control riders, which assumption fails and how is it fixed?",
      hint: "SUTVA network spillover interference.",
      options: [
        "Fixed-point rounding fails — switch to UTF-16",
        "Network Interference (SUTVA violation) — switch from per-user randomization to Cluster/Time-Block (Switchback) randomization across whole cities or hours",
        "TF-IDF overflows — divide by N",
        "Label Encoding breaks — use Median"
      ],
      ans: 1,
      exp: "When users compete for the same shared supply pool, randomize entire time windows or isolated cities cleanly."
    },
    {
      type: "mcq",
      q: "25. In an online experiment with n₁ = n₂ users, if the Two-Proportion Z-statistic computes to Z = +1.45 at significance level α = 0.05 (two-tailed critical threshold |Z| = 1.96), what is the statistically sound conclusion?",
      hint: "Does 1.45 beat the 1.96 hurdle?",
      options: [
        "Reject H₀ immediately — Treatment B won",
        "Fail to reject H₀ — the observed lift is within plausible random noise at 95% confidence (cannot claim a proven win)",
        "Double all metric values until Z passes 1.96",
        "Switch Mean to Mode"
      ],
      ans: 1,
      exp: "To reject H₀ at α = 0.05 (two-tailed), |Z| must strictly exceed 1.96; Z = 1.45 could easily occur by chance (~14.7% p-value)."
    },

    // --- 8 FRESH VERIFIED NUMERICALS (verified in verify_dsa_u2.js) ---
    {
      type: "num",
      q: "26. (Numerical — Analytics ROI %) An inventory forecasting model costs $15,000 to build and run for a year, and saves $60,000 in annual waste (so Net Benefit = $45,000). Enter the ROI as a percentage (number only, e.g., 200).",
      hint: "ROI (%) = ((60,000 − 15,000) / 15,000) × 100.",
      ans: ["300", "300%"],
      exp: "Net Profit = $60,000 − $15,000 = $45,000 → ROI = (45,000 / 15,000) × 100% = 300%."
    },
    {
      type: "num",
      q: "27. (Numerical — Funnel Conversion %) Out of 5,000 users who clicked a product ad, 250 completed checkout. What is the checkout conversion rate percentage (e.g., 5)?",
      hint: "(250 / 5,000) × 100.",
      ans: ["5", "5%", "5.0", "5.0%"],
      exp: "(250 / 5,000) × 100% = 5.0%."
    },
    {
      type: "num",
      q: "28. (Numerical — TF-IDF Feature Score) Across N = 1,000 customer chats, the word 'refund' appears in df = 10 chats. In Chat #4 (which has 10 words total), 'refund' occurs 3 times (so TF = 0.3). Using IDF = log₁₀(N / df), compute TF-IDF(refund, Chat #4).",
      hint: "log₁₀(1,000 / 10) = log₁₀(100) = 2. Now multiply TF × IDF = 0.3 × 2!",
      ans: ["0.6", ".6", "0.60"],
      exp: "TF = 3 / 10 = 0.3; IDF = log₁₀(1000 / 10) = log₁₀(100) = 2 → TF-IDF = 0.3 × 2 = 0.6."
    },
    {
      type: "num",
      q: "29. (Numerical — Ordinal Median) Five customers rated support on an Ordinal 1–5 star scale: [1, 2, 2, 3, 5]. Which valid center statistic should be reported (Median), and what is its exact numeric value?",
      hint: "Pick the exact middle (3rd) value of the sorted list [1, 2, 2, 3, 5]!",
      ans: ["2"],
      exp: "For Ordinal scales, Median is valid (unlike Mean!): sorted list [1, 2, 2, 3, 5] has middle element = 2."
    },
    {
      type: "num",
      q: "30. (Numerical — Full Factorial Combinations) A product engineer designs a Full Factorial 2ᵏ experiment testing k = 5 binary interface settings simultaneously. How many distinct experiment cells/variants are required?",
      hint: "Compute 2⁵.",
      ans: ["32"],
      exp: "With 5 binary factors (each at 2 levels), total combinations = 2⁵ = 32 cells."
    },
    {
      type: "num",
      q: "31. (Numerical — Sample Size Calculation) Using n = 2·(Z_α/2 + Z_β)²·σ² / Δ² with Z_α/2 + Z_β = 2.80 (95% conf, 80% power), standard deviation σ = 10, and minimum detectable effect Δ = 1, how many users n are needed PER group (exact integer)?",
      hint: "Compute 2 × (2.80)² × 10² / 1² = 2 × 7.84 × 100.",
      ans: ["1568", "1,568"],
      exp: "n = 2 × (7.84) × 100 / 1 = 1,568 users per variant (3,136 total)."
    },
    {
      type: "num",
      q: "32. (Numerical — Pooled A/B Proportion) Control has 80 conversions out of n₁ = 400 visitors, and Treatment has 120 conversions out of n₂ = 600 visitors. Compute the pooled overall conversion proportion p_pool as a decimal (e.g., 0.25).",
      hint: "p_pool = (80 + 120) / (400 + 600).",
      ans: ["0.2", "0.20", ".2", "20%"],
      exp: "(80 + 120) / (400 + 600) = 200 / 1,000 = 0.20."
    },
    {
      type: "num",
      q: "33. (Numerical — Relative Lift %) If an A/B Treatment raises signup conversion from an 8% Control baseline up to 10%, what is the RELATIVE percentage improvement (lift %)?",
      hint: "Relative Lift = ((10 − 8) / 8) × 100%.",
      ans: ["25", "25%", "25.0", "25.0%"],
      exp: "Absolute gain = +2 percentage points; Relative lift = (2 / 8) × 100% = +25%."
    }
  ];

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  const startPanel = document.getElementById("quizStartPanel");
  const startBtn = document.getElementById("startQuizBtn");
  const quizMount = document.getElementById("quizMount");
  const scoreBadge = document.getElementById("score-unit-2");
  let questionStatus = new Array(UNIT2_QUIZ.length).fill(null);

  function renderQuiz(onlyWrong) {
    const indices = [];
    for (let i = 0; i < UNIT2_QUIZ.length; i++) {
      if (!onlyWrong || questionStatus[i] === false) indices.push(i);
    }
    if (indices.length === 0) return;

    let html = "";
    indices.forEach((idx) => {
      const item = UNIT2_QUIZ[idx];
      html += `<div class="q-block" data-qidx="${idx}">`;
      html += `<div class="q-text">${esc(item.q)}</div>`;
      if (item.type === "mcq") {
        html += `<div class="q-opts">`;
        item.options.forEach((opt, oIdx) => {
          html += `<label class="q-opt"><input type="radio" name="dsau2q_${idx}" value="${oIdx}" /><span>${esc(opt)}</span></label>`;
        });
        html += `</div>`;
      } else {
        html += `<input class="q-input" type="text" id="dsau2num_${idx}" placeholder="Enter exact answer..." autocomplete="off" />`;
      }
      html += `<div style="margin-top:0.55rem;"><button type="button" class="btn hint-btn" data-hint="${idx}" style="font-size:0.78rem; padding:0.25rem 0.6rem;">💡 Show Hint</button></div>`;
      html += `<div class="q-hint" id="dsau2hint_${idx}">${esc(item.hint)}</div>`;
      html += `<div class="q-feedback" id="dsau2fb_${idx}"></div>`;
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
        const hEl = document.getElementById(`dsau2hint_${b.dataset.hint}`);
        if (hEl) hEl.classList.toggle("show");
      });
    });

    document.getElementById("gradeQuizBtn").addEventListener("click", gradeQuiz);
    document.getElementById("retryWrongBtn").addEventListener("click", () => renderQuiz(true));
    document.getElementById("resetQuizBtn").addEventListener("click", () => {
      questionStatus = new Array(UNIT2_QUIZ.length).fill(null);
      scoreBadge.textContent = "In Progress (0 / 33)";
      renderQuiz(false);
    });
  }

  function gradeQuiz() {
    const blocks = Array.from(quizMount.querySelectorAll(".q-block"));
    blocks.forEach((blk) => {
      const idx = parseInt(blk.dataset.qidx, 10);
      const item = UNIT2_QUIZ[idx];
      const fb = document.getElementById(`dsau2fb_${idx}`);
      blk.classList.remove("is-right", "is-wrong");

      let ok = false;
      if (item.type === "mcq") {
        const picked = blk.querySelector(`input[name="dsau2q_${idx}"]:checked`);
        ok = Boolean(picked && parseInt(picked.value, 10) === item.ans);
      } else {
        const raw = (document.getElementById(`dsau2num_${idx}`)?.value || "").trim();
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
    scoreBadge.textContent = `Score: ${totalCorrect} / ${UNIT2_QUIZ.length}`;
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
