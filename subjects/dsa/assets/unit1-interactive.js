/* ==========================================================================
   DSA UNIT 1 — PRACTICE REVEAL, COPY CODE & 33-QUESTION QUIZ ENGINE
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
     2. PART 11 UNIT 1 COMPREHENSIVE QUIZ (25 MCQs + 8 FRESH NUMERICALS = 33 Qs)
     -------------------------------------------------------------------------- */
  const UNIT1_QUIZ = [
    // --- 25 FRESH CONCEPTUAL MCQs ---
    {
      type: "mcq",
      q: "1. Why do modern processors universally choose Two's Complement over Sign-Magnitude and One's Complement for storing signed integers?",
      hint: "Think about zero representations and addition circuitry.",
      options: [
        "Two's Complement stores decimals without an exponent",
        "It has only ONE bit pattern for zero and uses the exact same adder hardware for both addition and subtraction",
        "It doubles positive integer maximum range",
        "It prevents overflow from ever happening"
      ],
      ans: 1,
      exp: "Sign-Magnitude and 1's Complement suffer from +0 and −0. Two's Complement has a unique 0000...0 zero and makes A − B work directly as A + (~B + 1)."
    },
    {
      type: "mcq",
      q: "2. What is the exact minimum and maximum value that fits inside an 8-bit Two's Complement integer?",
      hint: "Formula: −2ⁿ⁻¹ to 2ⁿ⁻¹ − 1 with n = 8.",
      options: [
        "0 to 255",
        "−127 to +127",
        "−128 to +127",
        "−256 to +255"
      ],
      ans: 2,
      exp: "With 8 bits, 10000000₂ represents −128 and 01111111₂ represents +127 (256 total values including one zero)."
    },
    {
      type: "mcq",
      q: "3. If a 32-bit integer 0xAABBCCDD is stored in RAM as bytes [DD, CC, BB, AA] starting at the lowest address, which Endianness is used?",
      hint: "Look at which byte sits first: the 'little end' DD or the 'big end' AA.",
      options: [
        "Big-Endian",
        "Little-Endian",
        "One's Complement",
        "Normalized Mantissa"
      ],
      ans: 1,
      exp: "Little-Endian writes the least significant byte (0xDD) at the lowest memory address first (used by x86/ARM CPUs and Parquet)."
    },
    {
      type: "mcq",
      q: "4. When can signed arithmetic overflow occur while adding two 8-bit Two's Complement numbers?",
      hint: "Check the signs of inputs vs output.",
      options: [
        "Whenever you add a positive and a negative number",
        "When adding two numbers with the SAME sign produces a result with the OPPOSITE sign",
        "Whenever the sum equals zero",
        "Only when converting from Hex to Binary"
      ],
      ans: 1,
      exp: "Adding opposite-signed numbers stays closer to zero and can NEVER overflow; only same-sign addition can exceed −128 or +127 and flip the sign bit."
    },
    {
      type: "mcq",
      q: "5. In IEEE 754 Single Precision (32-bit), how many bits are assigned to Sign, Biased Exponent, and Mantissa (Fraction) respectively?",
      hint: "Must sum to 32 bits, with bias 127 in the middle.",
      options: [
        "1 bit Sign, 11 bits Exponent, 20 bits Mantissa",
        "1 bit Sign, 8 bits Exponent, 23 bits Mantissa",
        "2 bits Sign, 8 bits Exponent, 22 bits Mantissa",
        "1 bit Sign, 7 bits Exponent, 24 bits Mantissa"
      ],
      ans: 1,
      exp: "Single Precision (float32) uses 1 Sign + 8 Exponent (bias 127) + 23 Fraction (plus 1 hidden leading integer bit = 24 bits precision)."
    },
    {
      type: "mcq",
      q: "6. In IEEE 754 floating-point format, what special value is represented when ALL Exponent bits are 1 (11111111) AND the Mantissa is non-zero?",
      hint: "Think of 0.0 / 0.0 or missing values in Pandas!",
      options: [
        "Zero (+0)",
        "Positive Infinity (+∞)",
        "NaN (Not a Number)",
        "Subnormal tiny float"
      ],
      ans: 2,
      exp: "All-ones Exponent with zero Mantissa represents ±Infinity; All-ones Exponent with NON-zero Mantissa signals NaN."
    },
    {
      type: "mcq",
      q: "7. Why does evaluating 0.1 + 0.2 === 0.3 return false (0.30000000000000004) in Python and JavaScript?",
      hint: "Try turning 1/10 into binary fractions (base 2).",
      options: [
        "Computers use Two's Complement for decimals",
        "Decimal 0.1 and 0.2 repeat infinitely in base-2 binary, so rounding the tail causes tiny precision drift",
        "IEEE 754 cannot store numbers smaller than 1",
        "UTF-8 corrupts the decimal point"
      ],
      ans: 1,
      exp: "Only fractions with powers of 2 in the denominator terminate in binary. Use integer cents or Decimal types for money."
    },
    {
      type: "mcq",
      q: "8. What is the fundamental difference between a Character Set (like Unicode) and a Character Encoding (like UTF-8)?",
      hint: "Phonebook ID number vs. packing rule into 8-bit bytes.",
      options: [
        "Character Set handles emojis only; Character Encoding handles ASCII only",
        "Character Set maps symbols to abstract ID numbers (code points), while Character Encoding defines the exact byte layout on disk/wire",
        "They are two identical terms for ASCII",
        "Character Encoding removes punctuation marks"
      ],
      ans: 1,
      exp: "Unicode assigns abstract Code Points like U+20B9; UTF-8/UTF-16/UTF-32 decide the concrete 8-bit byte patterns."
    },
    {
      type: "mcq",
      q: "9. Why did 8-bit Extended ASCII code pages (like ISO-8859-1 vs. Windows-1252 vs. KOI8-R) often produce 'Mojibake' (garbled foreign text)?",
      hint: "Two regions reused codes 128..255 differently.",
      options: [
        "ASCII had 16 bits instead of 8",
        "Different countries assigned totally different characters to the exact same byte numbers 128–255",
        "Hard disks reversed UTF-8 bit order",
        "Base64 compressed English vowels"
      ],
      ans: 1,
      exp: "Without agreement on codes 128–255, text written in one code page displayed the wrong foreign letters when opened in another."
    },
    {
      type: "mcq",
      q: "10. Which property makes UTF-8 dominate 98%+ of web, CSV, JSON, and Linux data over UTF-16 and UTF-32?",
      hint: "Check compatibility with existing ASCII and endianness.",
      options: [
        "Every character in UTF-8 is fixed at 4 bytes for O(1) array indexing",
        "UTF-8 is 100% ASCII backwards-compatible, uses only 1 byte for English text, and needs no Byte Order Mark (BOM)",
        "UTF-8 stores floats directly inside text",
        "UTF-8 requires no bit prefixes"
      ],
      ans: 1,
      exp: "UTF-8 keeps ASCII bytes (0x00–0x7F) untouched, expands smoothly up to 4 bytes for global symbols/emojis, and has zero endianness ambiguity."
    },
    {
      type: "mcq",
      q: "11. In UTF-16, how are emojis and rare characters above U+FFFF (outside the Basic Multilingual Plane) encoded?",
      hint: "Two 16-bit code units paired together.",
      options: [
        "Compressed using Run-Length Encoding",
        "Using a 4-byte Surrogate Pair (two special 16-bit units in range 0xD800–0xDFFF)",
        "Truncated back to ASCII '?'",
        "Stored inside a floating-point mantissa"
      ],
      ans: 1,
      exp: "Because a single 16-bit word only spans U+0000..U+FFFF, UTF-16 uses Surrogate Pairs (4 bytes total) for astral characters like 😀."
    },
    {
      type: "mcq",
      q: "12. Which statement accurately compares Text Storage (CSV/TXT) vs. Binary Storage for numeric analytics datasets?",
      hint: "Think about human readability vs. parsing CPU & byte footprint.",
      options: [
        "Text storage is smaller and loads faster because CPUs think in ASCII characters",
        "Text is human-readable but larger and slower to parse, whereas Binary is compact, keeps exact IEEE-754 bits, and loads directly",
        "Binary files are always vulnerable to CRLF line-ending corruption",
        "Text files automatically use Parquet Column Pruning"
      ],
      ans: 1,
      exp: "Text uses 1 byte per printed digit and requires slow character parsing, while Binary maps directly into RAM types cleanly."
    },
    {
      type: "mcq",
      q: "13. In the computer Memory & Storage Hierarchy, which combination accurately describes DRAM vs. NVMe Flash / HDD?",
      hint: "Top vs. bottom of the pyramid (Fig 4.1B).",
      options: [
        "RAM is slower and non-volatile; HDD is fastest and volatile",
        "RAM is nanosecond-fast and volatile (erased on power loss); Flash SSD and HDD are slower and non-volatile (persistent)",
        "Optical Blu-ray is faster than CPU registers",
        "Magnetic Tape has the lowest latency of all storage media"
      ],
      ans: 1,
      exp: "Moving down the pyramid trades speed for larger capacity, lower $/GB cost, and persistent non-volatile survival across reboots."
    },
    {
      type: "mcq",
      q: "14. What are the three mechanical delay components that make up total Magnetic HDD access time?",
      hint: "Move arm → wait for spin → stream sector bytes.",
      options: [
        "Wear Leveling + TRIM + Encryption",
        "Seek Time + Rotational Latency + Data Transfer Time",
        "Pit Reflection + Surrogate Pair + Dictionary Lookup",
        "Base64 Padding + Clock Cycles + Cache Flush"
      ],
      ans: 1,
      exp: "An HDD waits for the arm to move to the track (Seek), the platter to rotate the sector halfway under the head (Rotational Latency), and the bytes to transfer."
    },
    {
      type: "mcq",
      q: "15. Why does a Blu-ray disc store ~25–128 GB compared to a CD's 700 MB on the exact same 12 cm physical disc size?",
      hint: "Think about the color / wavelength of the laser beam!",
      options: [
        "Blu-ray spins 100 times faster than a CD",
        "Blu-ray uses a much shorter 405 nm blue-violet laser spot (vs 780 nm IR), letting tiny pits pack much closer together",
        "Blu-ray uses magnetic platters inside plastic",
        "CDs store characters in UTF-32"
      ],
      ans: 1,
      exp: "Shorter laser wavelengths focus to a much finer diffraction-limited spot (780 nm CD → 650 nm DVD → 405 nm Blu-ray), increasing areal density dramatically."
    },
    {
      type: "mcq",
      q: "16. What unique physical constraint in Flash NAND SSDs causes 'Write Amplification' and requires Garbage Collection + Wear Leveling?",
      hint: "Compare Page granularity vs. Block erase granularity.",
      options: [
        "SSDs must spin platters backward before writing",
        "SSDs can read and write small 4–16 KB Pages, yet can ONLY erase whole multi-megabyte Blocks first (no in-place byte overwrite)",
        "SSDs cannot store binary integers",
        "SSDs store data using magnetic actuator arms"
      ],
      ans: 1,
      exp: "Modifying one page forces copying surviving block pages elsewhere and erasing the full block—meaning physical writes exceed logical OS writes (WA > 1)."
    },
    {
      type: "mcq",
      q: "17. Order the four NAND Flash cell technologies from HIGHEST endurance/speed (fewest bits/cell) to HIGHEST density/lowest cost (most bits/cell):",
      hint: "Single (1) → Multi (2) → Triple (3) → Quad (4) bits per cell.",
      options: [
        "QLC → TLC → MLC → SLC",
        "SLC → MLC → TLC → QLC",
        "TLC → SLC → QLC → MLC",
        "MLC → QLC → SLC → TLC"
      ],
      ans: 1,
      exp: "SLC (1 bit/cell) endures ~50k–100k writes quickly, whereas QLC (4 bits/cell, 16 delicate voltage states) packs max capacity at lower endurance."
    },
    {
      type: "mcq",
      q: "18. Why can opening a raw CSV file in spreadsheet software silently corrupt IDs or dates like '00541' or '10-12'?",
      hint: "Does CSV embed column data types inside the file?",
      options: [
        "CSV uses 4-byte Little-Endian prefixes",
        "CSV is schema-less plain text with NO embedded type metadata, forcing readers to guess types heuristically",
        "CSV encrypts strings with Base64",
        "CSV stores numbers in IEEE 754 binary only"
      ],
      ans: 1,
      exp: "CSV lacks a typed schema, stripping leading zeros ('00541' → 541) and converting hyphens to calendar dates unless explicitly overridden."
    },
    {
      type: "mcq",
      q: "19. When streaming 50,000 live microservice events/sec row-by-row vs. querying 5 columns out of a 100-column 10 TB warehouse, which format pairing is best?",
      hint: "Binary row append speed vs. analytical column scanning speed.",
      options: [
        "CSV for both streaming and the 10 TB warehouse",
        "Avro / Protobuf (row binary with strict schema) for streaming; Apache Parquet / ORC (columnar) for the 10 TB warehouse",
        "XML for streaming; Plain text logs for warehouse queries",
        "HDF5 for API chat logs; JSON for dense 4D satellite tensors"
      ],
      ans: 1,
      exp: "Row binary formats excel at single-event appends with schemas; columnar Parquet/ORC dominate large read-heavy analytical SQL queries."
    },
    {
      type: "mcq",
      q: "20. What two Parquet mechanisms allow an analytics engine to skip reading 95%+ of disk bytes during SELECT AVG(price) WHERE year = 2025?",
      hint: "Skip unused columns AND skip irrelevant Row Groups via min/max stats.",
      options: [
        "Wear Leveling and TRIM",
        "Column Pruning and Row-Group Min/Max Predicate Pushdown",
        "Surrogate Pairs and Byte Order Marks",
        "Base64 and One-Hot Encoding"
      ],
      ans: 1,
      exp: "Column Pruning reads only 'year' and 'price' byte ranges; Predicate Pushdown checks chunk min/max metadata to skip irrelevant blocks completely."
    },
    {
      type: "mcq",
      q: "21. Why is Run-Length Encoding (RLE) especially powerful inside sorted Parquet columns like country or status, yet risky on unsorted random IDs?",
      hint: "Count consecutive identical values!",
      options: [
        "Sorted columns group identical values into long runs ('India' × 50,000), whereas alternating unique IDs turn into runs of length 1 (doubling size)",
        "RLE requires a blue-violet laser",
        "Unsorted strings cannot be converted to UTF-8",
        "RLE deletes missing NaN values automatically"
      ],
      ans: 0,
      exp: "RLE shrinks consecutive repeats (e.g., 50000×'India'), whereas storing '1,X' for non-repeating items doubles metadata overhead."
    },
    {
      type: "mcq",
      q: "22. Why must analysts avoid plain Label Encoding (Delhi=0, Mumbai=1, Pune=2) for unordered city names before training a Linear Regression model?",
      hint: "What math comparison does a linear model invent between 0, 1, and 2?",
      options: [
        "It uses too many columns in RAM",
        "It creates a fake numerical order and spacing ('Pune is 2× Mumbai and bigger than Delhi'), distorting model weights",
        "Linear models only accept ASCII bytes",
        "It forces UTF-16 BOM headers"
      ],
      ans: 1,
      exp: "Use Label Encoding ONLY for ordered categories (Low < Med < High); use One-Hot (k−1 columns) or Binary/Target Encoding for unordered nominal classes."
    },
    {
      type: "mcq",
      q: "23. What causes the 'Dummy Variable Trap' (multicollinearity) when keeping all k One-Hot columns alongside an intercept inside linear regression?",
      hint: "Look at Is_Red + Is_Blue + Is_Green across every row.",
      options: [
        "All k columns always sum exactly to 1, making the last column 100% predictable from the other k − 1 columns",
        "One-Hot columns contain negative 2's complement numbers",
        "It overflows 64-bit integers",
        "It converts text files into binary files"
      ],
      ans: 0,
      exp: "Exact linear dependence (c₁ + c₂ + c₃ = 1) breaks matrix inversion in linear models—dropping 1 reference column (keeping k−1) fixes it cleanly."
    },
    {
      type: "mcq",
      q: "24. In Split–Apply–Combine distributed analytics, why is MEDIAN classified as a 'Holistic' aggregate while SUM and COUNT are 'Distributive'?",
      hint: "Can you compute the true global Median just from two sub-cluster medians?",
      options: [
        "MEDIAN takes only 1 byte on disk",
        "Partial node SUMs simply add together, whereas MEDIAN cannot be computed accurately from partial group medians alone without sorting/sketches over all items",
        "SUM cannot run on Parquet files",
        "MEDIAN always equals the Mean"
      ],
      ans: 1,
      exp: "Distributive aggregates merge partial scalars trivially; Holistic aggregates depend on the entire global distribution rank order."
    },
    {
      type: "mcq",
      q: "25. Why should an engineer use MEDIAN instead of MEAN when summarizing house prices or employee salaries containing one billionaire outlier?",
      hint: "Sensitivity of arithmetic sum vs. middle sorted position.",
      options: [
        "MEAN throws a NaN error on values above 1,000,000",
        "MEAN gets dragged upward dramatically by one extreme value, while MEDIAN tracks the true middle household cleanly",
        "MEDIAN runs without sorting",
        "MEAN is only valid for binary text"
      ],
      ans: 1,
      exp: "Mean is sensitive to extreme skew/outliers; Median (50th percentile) is robust against extreme tails."
    },

    // --- 8 FRESH VERIFIED NUMERICALS (verified in verify_dsa_u1.js) ---
    {
      type: "num",
      q: "26. (Numerical — 2's Complement) Represent negative integer −54 as an 8-bit Two's Complement binary string (enter all 8 bits with no spaces, e.g., 11110000).",
      hint: "+54 = 32+16+4+2 = 00110110. Now flip every bit and add 1!",
      ans: ["11001010"],
      exp: "+54 = 00110110₂ → flip bits = 11001001 → +1 = 11001010₂ (−128+64+8+2 = −54)."
    },
    {
      type: "num",
      q: "27. (Numerical — Signed Overflow) Suppose an 8-bit Two's Complement register computes 75 + 65 (= 140, exceeding max +127). What WRONG signed decimal value does the wrapped 8-bit pattern 10001100₂ decode to?",
      hint: "Compute −128 + 8 + 4 (or subtract 256 from 140).",
      ans: ["-116"],
      exp: "140 in unsigned binary is 10001100₂; with MSB weight −128, −128 + 8 + 4 = −116 (overflow!)."
    },
    {
      type: "num",
      q: "28. (Numerical — IEEE 754 Decode) Decode 32-bit IEEE 754 hex value 0x41C80000 into its exact decimal number (Bit layout: S=0, E=10000011₂=131, M=10010...0).",
      hint: "True exponent e = 131 − 127 = 4; compute +(1.1001₂) × 2⁴ = 11001₂!",
      ans: ["25", "25.0", "+25"],
      exp: "S=0 (+), E=131 (e=4), 1.1001₂ × 2⁴ = 11001₂ = 16 + 8 + 1 = 25."
    },
    {
      type: "num",
      q: "29. (Numerical — IEEE 754 Bias Exponent) When encoding −6.5 (= −1.101₂ × 2²) into IEEE 754 Single Precision (Bias = 127), what is the stored unsigned DECIMAL Exponent value E (0–255)?",
      hint: "True exponent e = 2; compute E = e + 127.",
      ans: ["129"],
      exp: "6.5 = 110.1₂ = 1.101₂ × 2² → true exponent e = 2 → Biased E = 2 + 127 = 129 (10000001₂, full hex 0xC0D00000)."
    },
    {
      type: "num",
      q: "30. (Numerical — UTF-8 Byte Length) How many TOTAL UTF-8 bytes are needed to store the 7-character string \"Data₹1🔥\" (5 ASCII chars D,a,t,a,1; 1 Rupee sign '₹' U+20B9; 1 Fire emoji '🔥' U+1F525)?",
      hint: "Add: 5 ASCII (1B each) + 1 BMP symbol (3B) + 1 Emoji (4B).",
      ans: ["12", "12bytes", "12b"],
      exp: "5 × 1B + 1 × 3B + 1 × 4B = 5 + 3 + 4 = 12 bytes in UTF-8."
    },
    {
      type: "num",
      q: "31. (Numerical — HDD Rotational Latency) Calculate the average rotational latency (in milliseconds, rounded to 2 decimal places) of a 5,400 RPM magnetic HDD.",
      hint: "Average latency = ½ full rotation = (0.5 × 60 / 5400) × 1000 ms.",
      ans: ["5.56", "5.55", "5.56ms"],
      exp: "Full spin = 60,000 ms / 5,400 = 11.111 ms; half spin = 5.5555... ≈ 5.56 ms."
    },
    {
      type: "num",
      q: "32. (Numerical — Base64 Output Size) How many printable ASCII characters are produced when 90 raw binary bytes are encoded with Base64 (+33.3% / 3-to-4 expansion)?",
      hint: "Every 3 binary bytes become 4 characters: (90 / 3) × 4.",
      ans: ["120", "120chars"],
      exp: "(90 / 3) × 4 = 30 × 4 = 120 printable ASCII characters."
    },
    {
      type: "num",
      q: "33. (Numerical — Weighted Global Mean) In an analytics summary, Team A averaged 60 points across 4 tasks, while Team B averaged 90 points across 6 tasks. What is the TRUE combined global average across all 10 tasks?",
      hint: "Do NOT compute (60+90)/2! Compute Total Points / Total Tasks = (60×4 + 90×6) / (4 + 6).",
      ans: ["78", "78.0"],
      exp: "Total Points = 240 + 540 = 780 across 10 tasks → 780 / 10 = 78 (not naive 75!)."
    }
  ];

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  const startPanel = document.getElementById("quizStartPanel");
  const startBtn = document.getElementById("startQuizBtn");
  const quizMount = document.getElementById("quizMount");
  const scoreBadge = document.getElementById("score-unit-1");
  let questionStatus = new Array(UNIT1_QUIZ.length).fill(null);

  function renderQuiz(onlyWrong) {
    const indices = [];
    for (let i = 0; i < UNIT1_QUIZ.length; i++) {
      if (!onlyWrong || questionStatus[i] === false) indices.push(i);
    }
    if (indices.length === 0) return;

    let html = "";
    indices.forEach((idx) => {
      const item = UNIT1_QUIZ[idx];
      html += `<div class="q-block" data-qidx="${idx}">`;
      html += `<div class="q-text">${esc(item.q)}</div>`;
      if (item.type === "mcq") {
        html += `<div class="q-opts">`;
        item.options.forEach((opt, oIdx) => {
          html += `<label class="q-opt"><input type="radio" name="dsau1q_${idx}" value="${oIdx}" /><span>${esc(opt)}</span></label>`;
        });
        html += `</div>`;
      } else {
        html += `<input class="q-input" type="text" id="dsau1num_${idx}" placeholder="Enter exact answer..." autocomplete="off" />`;
      }
      html += `<div style="margin-top:0.55rem;"><button type="button" class="btn hint-btn" data-hint="${idx}" style="font-size:0.78rem; padding:0.25rem 0.6rem;">💡 Show Hint</button></div>`;
      html += `<div class="q-hint" id="dsau1hint_${idx}">${esc(item.hint)}</div>`;
      html += `<div class="q-feedback" id="dsau1fb_${idx}"></div>`;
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
        const hEl = document.getElementById(`dsau1hint_${b.dataset.hint}`);
        if (hEl) hEl.classList.toggle("show");
      });
    });

    document.getElementById("gradeQuizBtn").addEventListener("click", gradeQuiz);
    document.getElementById("retryWrongBtn").addEventListener("click", () => renderQuiz(true));
    document.getElementById("resetQuizBtn").addEventListener("click", () => {
      questionStatus = new Array(UNIT1_QUIZ.length).fill(null);
      scoreBadge.textContent = "In Progress (0 / 33)";
      renderQuiz(false);
    });
  }

  function gradeQuiz() {
    const blocks = Array.from(quizMount.querySelectorAll(".q-block"));
    blocks.forEach((blk) => {
      const idx = parseInt(blk.dataset.qidx, 10);
      const item = UNIT1_QUIZ[idx];
      const fb = document.getElementById(`dsau1fb_${idx}`);
      blk.classList.remove("is-right", "is-wrong");

      let ok = false;
      if (item.type === "mcq") {
        const picked = blk.querySelector(`input[name="dsau1q_${idx}"]:checked`);
        ok = Boolean(picked && parseInt(picked.value, 10) === item.ans);
      } else {
        const raw = (document.getElementById(`dsau1num_${idx}`)?.value || "").trim();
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
    scoreBadge.textContent = `Score: ${totalCorrect} / ${UNIT1_QUIZ.length}`;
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
