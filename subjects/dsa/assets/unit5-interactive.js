/* ==========================================================================
   DSA UNIT 5 — PRACTICE REVEAL, COPY CODE & 33-QUESTION QUIZ ENGINE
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
     2. PART 9 UNIT 5 COMPREHENSIVE QUIZ (25 MCQs + 8 FRESH NUMERICALS = 33 Qs)
     -------------------------------------------------------------------------- */
  const UNIT5_QUIZ = [
    // --- 25 FRESH CONCEPTUAL MCQs ---
    {
      type: "mcq",
      q: "1. Why should teams avoid running heavy multi-million-row analytics queries directly against an app's OLTP production database?",
      hint: "Think about locks and response time during customer checkouts.",
      options: [
        "OLTP databases refuse integers",
        "Heavy analytical table scans lock rows and spike latency for live app users",
        "OLTP cannot join two tables",
        "OLTP uses Schema-on-Read exclusively"
      ],
      ans: 1,
      exp: "OLTP engines optimize millisecond point writes/reads; analytical full-table scans exhaust CPU/locks and stall customer requests."
    },
    {
      type: "mcq",
      q: "2. What prevents an uncataloged Data Lake from decaying into an unusable 'Data Swamp'?",
      hint: "Metadata catalog, folder partitioning, schema governance, and Lakehouse logs.",
      options: [
        "Deleting Parquet files nightly",
        "Data Catalogs, clear Medallion tiers (Bronze/Silver/Gold), partitioning, and Lakehouse ACID metadata",
        "Converting every JPEG image into ASCII XML",
        "Disabling backups"
      ],
      ans: 1,
      exp: "Consistent partitioning, metadata catalogs, data quality checks, and open ACID table layers (Delta/Iceberg) keep Lakes trustworthy."
    },
    {
      type: "mcq",
      q: "3. Which open-table storage feature distinguishes a Data Lakehouse (Delta Lake / Apache Iceberg) from a plain raw Data Lake?",
      hint: "Atomic commits & time-travel directly atop Parquet files.",
      options: [
        "Replacing S3 with floppy disks",
        "Providing ACID transactions, schema enforcement, and time-travel versioning directly over open Parquet files",
        "Blocking SQL access permanently",
        "Storing only unstructured video files"
      ],
      ans: 1,
      exp: "Lakehouses add transactional metadata logs atop cheap object storage so BI reads and updates remain atomic without copying to a separate warehouse."
    },
    {
      type: "mcq",
      q: "4. What is the main engineering drawback of Lambda Architecture compared to Kappa Architecture?",
      hint: "Think about maintaining Batch code AND Speed code simultaneously.",
      options: [
        "Lambda supports only Python scripts",
        "Engineers must write, debug, and synchronize TWO separate codebases (Batch layer + Speed layer) for identical business logic",
        "Kappa forbids event replay",
        "Lambda cannot compute sums"
      ],
      ans: 1,
      exp: "Lambda duplicates logic across separate batch and streaming frameworks; Kappa uses one unified streaming engine over a replayable event log."
    },
    {
      type: "mcq",
      q: "5. Inside the Bronze–Silver–Gold Medallion architecture, what lives in the SILVER zone?",
      hint: "Raw immutable dump comes first; final BI KPI tables come last.",
      options: [
        "Unmodified corrupt zip archives",
        "Cleaned, deduplicated, standardized, schema-checked enterprise tables",
        "Only Tableau PNG screenshots",
        "Airflow web server logs"
      ],
      ans: 1,
      exp: "Bronze holds raw immutable history, Silver holds cleaned/conformed enterprise data, and Gold holds business aggregates & ML features."
    },
    {
      type: "mcq",
      q: "6. In which regulatory scenario is classic ETL (Transform BEFORE Load) strictly preferred over ELT (Load Raw First)?",
      hint: "Privacy laws restricting sensitive Aadhaar/SSN fields from ever reaching analytics buckets.",
      options: [
        "When storage costs are zero",
        "When sensitive PII/healthcare identifiers must be scrubbed or hashed BEFORE touching cloud warehouse/lake disks",
        "When storing raw IoT photos for AI training",
        "When SQL engines are free"
      ],
      ans: 1,
      exp: "ETL transforms data on secure intermediate servers so restricted sensitive fields never enter unmasked analytics storage."
    },
    {
      type: "mcq",
      q: "7. What does 'Idempotency' guarantee in a production batch data pipeline?",
      hint: "Retrying a failed Tuesday run twice will NOT double-count Tuesday orders.",
      options: [
        "The job runs strictly in 1 millisecond",
        "Re-running the exact same job multiple times yields the exact same output with zero duplicate rows",
        "The schema deletes old columns randomly",
        "Only Kafka producers can write data"
      ],
      ans: 1,
      exp: "Idempotent writes (using atomic partition overwrites or MERGE) prevent silent duplicate inflation when schedulers auto-retry failed runs."
    },
    {
      type: "mcq",
      q: "8. A subway rider taps a turnstile at 08:15 AM underground (stamped on device), and the app uploads the packet at 08:32 AM once above ground. Which timestamps are 08:15 vs 08:32?",
      hint: "Creation clock vs cloud server arrival clock!",
      options: [
        "08:15 = Watermark; 08:32 = Event Time",
        "08:15 = Event Time; 08:32 = Processing Time",
        "Both represent Backpressure",
        "08:15 = Processing Time; 08:32 = Event Time"
      ],
      ans: 1,
      exp: "Event Time reflects when the physical event occurred on the device; Processing Time reflects when the stream cluster actually ingests it."
    },
    {
      type: "mcq",
      q: "9. What role does a Watermark perform in a streaming system receiving delayed mobile events?",
      hint: "Wait clock before sealing an open time window.",
      options: [
        "Encrypts consumer passwords",
        "Tracks progress of Event Time and declares when late-arrival grace tolerance expires so a window can close and emit results",
        "Deletes Kafka partitions hourly",
        "Draws Radar spokes in Tableau"
      ],
      ans: 1,
      exp: "Watermarks balance completeness against latency by defining how long to wait for out-of-order delayed events before finalizing windows."
    },
    {
      type: "mcq",
      q: "10. Which stream window type dynamically groups user clicks together until the user goes inactive for 20 consecutive minutes?",
      hint: "Inactivity timeout gap G defines window boundaries!",
      options: [
        "Tumbling Window",
        "Session Window",
        "Sliding Window",
        "Cron Window"
      ],
      ans: 1,
      exp: "Session Windows open dynamically on user activity and close once an inactivity timeout gap passes without new events."
    },
    {
      type: "mcq",
      q: "11. Why MUST banking payment transfers guarantee 'Exactly-Once' processing semantics rather than 'At-Least-Once'?",
      hint: "Retrying without idempotency deducts money twice!",
      options: [
        "At-Least-Once drops transactions silently",
        "At-Least-Once retries on lost acknowledgments can process a ₹10,000 debit twice unless transactional deduplication enforces Exactly-Once effect",
        "Exactly-Once uses Pie charts",
        "Banks never use offsets"
      ],
      ans: 1,
      exp: "At-Least-Once prevents data loss via retries at the risk of duplicates; financial updates require idempotent/transactional Exactly-Once safeguards."
    },
    {
      type: "mcq",
      q: "12. Which Change Data Capture (CDC) bug occurs when relying solely on periodic SQL queries like 'SELECT * WHERE updated_at > last_run'?",
      hint: "What happens if an order row was completely deleted from the table?",
      options: [
        "Hard DELETEs vanish without any updated_at row left behind, so the warehouse misses deletions forever",
        "Timestamp queries duplicate columns cleanly",
        "WAL binlogs run twice as slow",
        "SCD Type 1 adds Surrogate Keys"
      ],
      ans: 0,
      exp: "Once a row is deleted via SQL DELETE, table-polling queries cannot see it; Log-Based CDC reads the database WAL/Binlog to capture Deletes accurately."
    },
    {
      type: "mcq",
      q: "13. Why is Log-Based CDC (e.g., Debezium reading PostgreSQL WAL or MySQL Binlog) favored in production?",
      hint: "Passively tails commit log instead of running heavy SELECT polls or write triggers.",
      options: [
        "It forces full table locks during peak traffic",
        "It incurs near-zero load on OLTP queries while reliably capturing sequential Inserts, Updates, and Deletes in real time",
        "It replaces the Data Lakehouse",
        "It requires manual daily CSV uploads"
      ],
      ans: 1,
      exp: "Reading the database's internal append-only transaction log decouples CDC streaming completely from app query locks."
    },
    {
      type: "mcq",
      q: "14. When a customer shifts city from Pune to Mumbai, which Slowly Changing Dimension (SCD) rule creates a BRAND-NEW versioned row with a Surrogate Key and sets is_current = False on Pune?",
      hint: "Gold standard for preserving accurate point-in-time historical reporting.",
      options: [
        "SCD Type 0",
        "SCD Type 1",
        "SCD Type 2",
        "SCD Type 3"
      ],
      ans: 2,
      exp: "SCD Type 2 preserves full historical timeline fidelity using Surrogate Keys and effective date spans per version."
    },
    {
      type: "mcq",
      q: "15. A company tracks customer city using SCD Type 3 ('current_city' + 'prior_city' columns). If Priya moves Pune → Mumbai → Delhi, what happens to Pune?",
      hint: "Type 3 holds strictly 1 previous column slot!",
      options: [
        "All three cities remain visible in 3 rows",
        "Pune is overwritten and permanently lost once Mumbai replaces Pune inside 'prior_city'",
        "Type 3 deletes Delhi automatically",
        "Type 3 spawns a new Dimension table"
      ],
      ans: 1,
      exp: "SCD Type 3 tracks only limited 1-step prior history; multi-hop history requires SCD Type 2 rows (or Type 4 audit tables)."
    },
    {
      type: "mcq",
      q: "16. What unique architectural strength does Apache NiFi offer for ingesting edge/IoT/enterprise data streams?",
      hint: "Think visual drag-and-drop FlowFiles + built-in lineage tracking.",
      options: [
        "Training deep transformer LLMs on GPUs",
        "Visual drag-and-drop Processor flows, automatic Backpressure queues, and byte-level Data Provenance audit lineage",
        "Replacing Postgres SQL schemas",
        "Serving Excel VBA macros"
      ],
      ans: 1,
      exp: "NiFi excels at reliable multi-protocol data routing with live queue backpressure and granular FlowFile provenance tracing."
    },
    {
      type: "mcq",
      q: "17. Inside Apache NiFi, what two components make up a 'FlowFile' moving along a Connection queue?",
      hint: "Metadata dictionary + actual file bytes.",
      options: [
        "SQL Schema + Power BI Visual",
        "Attributes (Key-Value metadata pairs) + Content (actual byte payload)",
        "Airflow Task + Spark RDD",
        "Event Time + SCD Type 1"
      ],
      ans: 1,
      exp: "NiFi passes lightweight pointers to immutable Content repositories paired with mutable Key-Value Attributes."
    },
    {
      type: "mcq",
      q: "18. How does Apache Kafka allow both a Fraud Detector AND a Warehouse Loader to consume the exact same Topic without deleting messages from each other?",
      hint: "Disk commit log + separate Consumer Group offset bookmarks!",
      options: [
        "Kafka sends copies via email",
        "Messages stay persisted on disk for a retention window while each independent Consumer Group tracks its own read Offset",
        "Fraud Detectors read only odd integers",
        "Kafka runs Spark SQL internally"
      ],
      ans: 1,
      exp: "Unlike destructive push queues that delete messages upon single delivery, Kafka's immutable partitioned log lets multiple groups read & replay independently."
    },
    {
      type: "mcq",
      q: "19. What metadata coordination mechanism replaced external Apache ZooKeeper in modern Apache Kafka deployments (3.3+ / 4.0)?",
      hint: "Raft-based internal quorum controller mode.",
      options: [
        "Hadoop YARN",
        "KRaft (Kafka Raft Metadata mode)",
        "Debezium Trigger",
        "Airflow XCom"
      ],
      ans: 1,
      exp: "KRaft integrates metadata consensus natively inside Kafka brokers, simplifying operations by eliminating separate ZooKeeper clusters."
    },
    {
      type: "mcq",
      q: "20. Why does Apache Spark execute iterative ETL transforms and ML workloads 10×–100× faster than classic Hadoop MapReduce?",
      hint: "Intermediate disk writes vs in-memory DAG caching!",
      options: [
        "Spark compiles Python to Excel files",
        "Spark holds intermediate RDD/DataFrame steps cleanly in distributed RAM and optimizes multi-step DAGs via Catalyst instead of spilling every stage back to slow HDFS disk",
        "MapReduce has no partitions",
        "Spark skips fault tolerance completely"
      ],
      ans: 1,
      exp: "Hadoop MapReduce flushes intermediate results to HDFS between every Map/Reduce job; Spark pipelines stages in memory with Catalyst DAG optimization."
    },
    {
      type: "mcq",
      q: "21. When writing PySpark code, what triggers actual cluster computation over distributed Executors?",
      hint: "Transformations build plans lazily; only Actions run!",
      options: [
        "Calling .filter() or .select()",
        "Invoking an Action such as .count(), .collect(), or .write.parquet()",
        "Importing SparkSession",
        "Defining a Python string variable"
      ],
      ans: 1,
      exp: "Spark uses Lazy Evaluation—recording Transformations cleanly in a DAG until an Action demands a concrete materialized result."
    },
    {
      type: "mcq",
      q: "22. Why MUST Apache Airflow DAGs strictly remain 'Acyclic' (zero closed circular loops)?",
      hint: "Think about Task A waiting on Task B while Task B waits on Task A!",
      options: [
        "Cycles crash Python dictionaries with syntax errors",
        "Circular dependencies create infinite deadlock loops where no downstream task can ever determine start readiness",
        "Airflow accepts only 2 tasks per file",
        "Cycles disable dark mode"
      ],
      ans: 1,
      exp: "A Directed Acyclic Graph defines a valid topological execution order; cycles create impossible dependency deadlocks."
    },
    {
      type: "mcq",
      q: "23. What major architectural anti-pattern occurs when a developer loads a 50 GB Parquet file directly into Pandas inside an Airflow PythonOperator?",
      hint: "Remember: Airflow is the Conductor, NOT the Orchestra compute cluster!",
      options: [
        "Airflow automatically converts it into Spark Executors",
        "The single Airflow worker runs out of RAM and crashes—Airflow should trigger distributed Spark or Cloud SQL instead of crunching 50 GB locally",
        "Kafka drops Partitions",
        "NiFi turns into a Pie chart"
      ],
      ans: 1,
      exp: "Airflow schedules and orchestrates lightweight control tasks; heavy distributed computation should be delegated to Spark, dbt, or cloud data warehouses."
    },
    {
      type: "mcq",
      q: "24. Which Airflow Operator is idiomatic for submitting a heavy distributed PySpark aggregation job from a scheduled daily pipeline?",
      hint: "Triggers external Spark cluster neatly.",
      options: [
        "EmailOperator",
        "SparkSubmitOperator",
        "WordCountMapReduce",
        "FlowFileProcessor"
      ],
      ans: 1,
      exp: "SparkSubmitOperator lets Airflow act cleanly as orchestrator—launching the Spark job on external clusters, tracking completion, and handling retries."
    },
    {
      type: "mcq",
      q: "25. Ordering these four Apache engines across an end-to-end streaming + nightly analytics factory: which flow makes clean engineering sense?",
      hint: "Ingest → Bus → Distributed Crunch, all orchestrated on schedule.",
      options: [
        "Airflow routes packets → Spark stores partitions → NiFi trains ML → Kafka schedules cron",
        "NiFi ingests edge feeds → Kafka buffers durable partitioned streams → Spark processes streaming & batch transforms → Airflow orchestrates scheduled batch DAGs",
        "Kafka plots Matplotlib → Airflow streams WAL → Spark sends emails",
        "NiFi compiles DAX → Spark draws Donuts"
      ],
      ans: 1,
      exp: "Each tool owns its strength cleanly: NiFi routes data, Kafka stores durable streams, Spark processes massive scale, and Airflow orchestrates DAGs."
    },

    // --- 8 FRESH VERIFIED NUMERICALS (verified in verify_dsa_u5.py) ---
    {
      type: "num",
      q: "26. (Numerical — Ingestion Throughput MB/s) An event stream emits 4,000 events/sec averaging 500 Bytes/event. Calculate the ingestion write speed in MB/s (using SI 1 MB = 1,000,000 Bytes).",
      hint: "(4,000 × 500) / 1,000,000.",
      ans: ["2", "2.0"],
      exp: "4,000 × 500 = 2,000,000 Bytes/sec = 2.0 MB/s."
    },
    {
      type: "num",
      q: "27. (Numerical — Sequential ETL Total Minutes) A pipeline pushes 90,000 MB sequentially through Extract (100 MB/s), Transform (30 MB/s), and Load (150 MB/s). Compute the total sequential completion time in MINUTES.",
      hint: "Find seconds for each step (900s + 3000s + 600s) and divide sum by 60.",
      ans: ["75", "75.0"],
      exp: "Extract = 900s (15m), Transform = 3,000s (50m), Load = 600s (10m) → Total = 4,500s / 60 = 75 minutes."
    },
    {
      type: "num",
      q: "28. (Numerical — Tumbling Windows Count) How many non-overlapping 5-minute Tumbling Windows cover exactly 1 full hour (60 minutes)?",
      hint: "60 / 5.",
      ans: ["12", "12.0"],
      exp: "Fixed non-overlapping buckets: 60 minutes / 5 minutes = 12 windows."
    },
    {
      type: "num",
      q: "29. (Numerical — Sliding Window Overlap) A Sliding Window has Size = 15 minutes and Slide Step = 5 minutes. How many separate active windows include any single regular event?",
      hint: "Size / Slide = 15 / 5.",
      ans: ["3", "3.0"],
      exp: "Each event falls into 15 / 5 = 3 overlapping sliding windows."
    },
    {
      type: "num",
      q: "30. (Numerical — Backpressure Queue Pileup) During a traffic surge, producers emit 800 msgs/sec while consumers drain 550 msgs/sec for 40 seconds. How many excess messages build up inside the queue?",
      hint: "(800 − 550) × 40.",
      ans: ["10000", "10,000"],
      exp: "Net arrival = +250 msgs/sec × 40 s = 10,000 queued messages."
    },
    {
      type: "num",
      q: "31. (Numerical — CDC Reduction Multiplier) A database holds 50,000,000 total rows (uniform byte size), and only 100,000 rows change daily. By what multiplier does Log-Based CDC reduce daily transfer volume compared to a full table reload?",
      hint: "50,000,000 / 100,000.",
      ans: ["500", "500x"],
      exp: "50,000,000 / 100,000 = 500× smaller data volume transferred daily."
    },
    {
      type: "num",
      q: "32. (Numerical — SCD Type 2 Dimension Rows) A warehouse initially stores 2 customer records (C1, C2). Over the year, C1 moves cities twice (2 changes) while C2 never moves. Under SCD Type 2, how many total rows now exist in dim_customer?",
      hint: "C1 starts at 1 row + 2 historical versions = 3 rows; C2 has 1 row.",
      ans: ["4", "4.0"],
      exp: "C1 expands to 3 versioned rows and C2 remains 1 row → 3 + 1 = 4 total rows."
    },
    {
      type: "num",
      q: "33. (Numerical — Idle Kafka Consumers) A Kafka Topic has P = 8 partitions. A single Consumer Group launches 12 consumers simultaneously. How many consumers sit completely IDLE?",
      hint: "Max parallel consumers inside one group = P = 8; Idle = 12 − 8.",
      ans: ["4", "4.0"],
      exp: "Only 8 consumers can read 1 partition each simultaneously; the extra 12 − 8 = 4 consumers remain idle."
    }
  ];

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  const startPanel = document.getElementById("quizStartPanel");
  const startBtn = document.getElementById("startQuizBtn");
  const quizMount = document.getElementById("quizMount");
  const scoreBadge = document.getElementById("score-unit-5");
  let questionStatus = new Array(UNIT5_QUIZ.length).fill(null);

  function renderQuiz(onlyWrong) {
    const indices = [];
    for (let i = 0; i < UNIT5_QUIZ.length; i++) {
      if (!onlyWrong || questionStatus[i] === false) indices.push(i);
    }
    if (indices.length === 0) return;

    let html = "";
    indices.forEach((idx) => {
      const item = UNIT5_QUIZ[idx];
      html += `<div class="q-block" data-qidx="${idx}">`;
      html += `<div class="q-text">${esc(item.q)}</div>`;
      if (item.type === "mcq") {
        html += `<div class="q-opts">`;
        item.options.forEach((opt, oIdx) => {
          html += `<label class="q-opt"><input type="radio" name="dsau5q_${idx}" value="${oIdx}" /><span>${esc(opt)}</span></label>`;
        });
        html += `</div>`;
      } else {
        html += `<input class="q-input" type="text" id="dsau5num_${idx}" placeholder="Enter exact answer..." autocomplete="off" />`;
      }
      html += `<div style="margin-top:0.55rem;"><button type="button" class="btn hint-btn" data-hint="${idx}" style="font-size:0.78rem; padding:0.25rem 0.6rem;">💡 Show Hint</button></div>`;
      html += `<div class="q-hint" id="dsau5hint_${idx}">${esc(item.hint)}</div>`;
      html += `<div class="q-feedback" id="dsau5fb_${idx}"></div>`;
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
        const hEl = document.getElementById(`dsau5hint_${b.dataset.hint}`);
        if (hEl) hEl.classList.toggle("show");
      });
    });

    document.getElementById("gradeQuizBtn").addEventListener("click", gradeQuiz);
    document.getElementById("retryWrongBtn").addEventListener("click", () => renderQuiz(true));
    document.getElementById("resetQuizBtn").addEventListener("click", () => {
      questionStatus = new Array(UNIT5_QUIZ.length).fill(null);
      scoreBadge.textContent = "In Progress (0 / 33)";
      renderQuiz(false);
    });
  }

  function gradeQuiz() {
    const blocks = Array.from(quizMount.querySelectorAll(".q-block"));
    blocks.forEach((blk) => {
      const idx = parseInt(blk.dataset.qidx, 10);
      const item = UNIT5_QUIZ[idx];
      const fb = document.getElementById(`dsau5fb_${idx}`);
      blk.classList.remove("is-right", "is-wrong");

      let ok = false;
      if (item.type === "mcq") {
        const picked = blk.querySelector(`input[name="dsau5q_${idx}"]:checked`);
        ok = Boolean(picked && parseInt(picked.value, 10) === item.ans);
      } else {
        const raw = (document.getElementById(`dsau5num_${idx}`)?.value || "").trim();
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
    scoreBadge.textContent = `Score: ${totalCorrect} / ${UNIT5_QUIZ.length}`;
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
