/* IRBD Unit 2 Interactive Quiz (33 Questions: 25 MCQs + 8 Numericals) */
(function () {
  "use strict";

  var UNIT2_QUIZ = [
    {
      type: "mcq",
      q: "1. Who originally formulated the classic 3Vs (Volume, Velocity, Variety) definition of Big Data in 2001?",
      hint: "Gartner analyst whose 3Vs grew into the 5Vs.",
      options: [
        "Doug Laney",
        "Edgar F. Codd",
        "Gerard Salton",
        "Martin Porter"
      ],
      ans: 0,
      exp: "Doug Laney (META Group / Gartner, 2001) introduced Volume, Velocity, and Variety as the three defining dimensions of data growth."
    },
    {
      type: "mcq",
      q: "2. Which 'V' in the 5Vs captures noise, missing fields, sensor calibration drift, and trustworthiness of raw incoming records?",
      hint: "Think 'Garbage In, Garbage Out' risk.",
      options: [
        "Velocity",
        "Veracity",
        "Variability",
        "Visualization"
      ],
      ans: 1,
      exp: "Veracity represents data quality, accuracy, uncertainty, and cleanliness across heterogeneous inputs."
    },
    {
      type: "mcq",
      q: "3. Which category makes up the LARGEST share (~65-80%) of global enterprise Big Data (video, audio, prose emails, PDFs)?",
      hint: "Cannot sit naturally inside fixed SQL columns without preprocessing.",
      options: [
        "Strictly Structured Relational Tables",
        "Semi-Structured XML only",
        "Unstructured Data",
        "CSV numeric ledgers"
      ],
      ans: 2,
      exp: "Most real-world data is unstructured (images, CCTV streams, social text, sensor waves), breaking rigid table schemas."
    },
    {
      type: "mcq",
      q: "4. How are JSON server logs, XML documents, and key-value telemetry classified under Big Data Variety?",
      hint: "They carry self-describing tags/keys without rigid global table columns.",
      options: [
        "Strictly Structured",
        "Semi-Structured",
        "Purely Unstructured raw binary",
        "Fixed-width mainframe binary"
      ],
      ans: 1,
      exp: "Semi-structured formats contain structural markers (keys, tags, hierarchies) yet allow optional or varying fields per record."
    },
    {
      type: "mcq",
      q: "5. What happens when an organization dumps petabytes of uncleaned logs into a cluster without governance, quality checks, or business ROI?",
      hint: "Contrasts a healthy Data Lake against an unusable mess.",
      options: [
        "It becomes a Gold Data Mart",
        "It turns into an expensive 'Data Swamp' (high Volume without Veracity or Value)",
        "It automatically normalizes into 3NF SQL tables",
        "It reduces replication factor to 1"
      ],
      ans: 1,
      exp: "Without Veracity curation and clear Value goals, raw lakes degrade into unsearchable, untrusted Data Swamps."
    },
    {
      type: "mcq",
      q: "6. Which Big Data trait specifically describes sudden erratic bursts in traffic (such as IPL finals or flash sales) and shifting context?",
      hint: "The 6th extended 'V' often paired with seasonal spikes.",
      options: [
        "Variability",
        "Veracity",
        "Verticality",
        "Vectorization"
      ],
      ans: 0,
      exp: "Variability captures inconsistencies in arrival rates (load spikes) and semantic interpretation over time."
    },
    {
      type: "mcq",
      q: "7. Why does traditional random 1% sampling fail for fraud detection or predictive jet-engine maintenance?",
      hint: "How frequent are critical failures compared to normal ticks?",
      options: [
        "Sampling cannot run on numerical fields",
        "Critical anomalies occur in <0.1% of records, so random sampling deletes the exact needle you want to catch",
        "Sampling increases disk I/O bottlenecks",
        "SQL forbids LIMIT clauses on large tables"
      ],
      ans: 1,
      exp: "Rare tail events require full-population ('N = All') telemetry capture so fleeting failure precursors aren't thrown away."
    },
    {
      type: "mcq",
      q: "8. What architectural principle states 'Move Computation to Data instead of moving Data to Computation'?",
      hint: "Saves saturating network switches with petabyte transfers.",
      options: [
        "Schema-on-Write",
        "Two-Phase Commit (2PC)",
        "Data Locality",
        "Vertical Scale-Up"
      ],
      ans: 2,
      exp: "Data Locality ships tiny kilobyte code directly to storage nodes holding local data blocks, eliminating massive network traffic."
    },
    {
      type: "mcq",
      q: "9. Why does Vertical Scaling (Scale-Up) hit a wall far earlier than Horizontal Scaling (Scale-Out) on petabyte workloads?",
      hint: "Compare upgrading 1 expensive mainframe vs. chaining 100 cheap servers.",
      options: [
        "Vertical scaling has exponential cost growth, CPU thermal limits, single-motherboard RAM/I/O ceilings, and Single Point of Failure",
        "Commodity clusters require only 1 CPU core",
        "Vertical servers cannot execute SQL joins",
        "Horizontal clusters forbid fault replication"
      ],
      ans: 0,
      exp: "Hardware costs escalate non-linearly at extreme single-server specs, and a single node still hits local disk throughput limits."
    },
    {
      type: "mcq",
      q: "10. What happens in a Conventional RDBMS ('Schema-on-Write') when an upstream microservice adds a new JSON field mid-stream?",
      hint: "Relational engines check schema strictly BEFORE writing rows.",
      options: [
        "It stores the new attribute seamlessly inside every table",
        "Writes fail/reject unless ALTER TABLE modifies schema first (which can lock giant tables)",
        "It triggers Porter stemming automatically",
        "It converts the query to Schema-on-Read"
      ],
      ans: 1,
      exp: "Strict Schema-on-Write rejects unexpected shapes until tables are explicitly migrated; Big Data Lakes defer structure to Schema-on-Read."
    },
    {
      type: "mcq",
      q: "11. Why did hard-drive capacity growth create a 'Disk I/O Wall' for single-server analytics?",
      hint: "Storage size grew 100x faster than how fast heads read bytes per second.",
      options: [
        "Disks shrunk below 1 TB",
        "Sequential read bandwidth (~100-200 MB/s per disk) lagged far behind multi-terabyte capacity growth, making single-disk scans take days",
        "SSDs cannot store CSV files",
        "RAM became slower than magnetic tape"
      ],
      ans: 1,
      exp: "Scanning 100 TB sequentially on one 150 MB/s disk takes ~7.7 days; reading 100 partitioned nodes in parallel cuts that by ~100x."
    },
    {
      type: "mcq",
      q: "12. Which consistency contrast accurately pairs Conventional RDBMS against Distributed Big Data NoSQL/Lakes?",
      hint: "Atomic banking locks vs. horizontally scalable eventual availability.",
      options: [
        "RDBMS favors strict ACID; many Big Data stores trade toward BASE / eventual consistency for partition tolerance",
        "Big Data lakes strictly enforce 2PC locks across 10,000 nodes on every log line",
        "RDBMS never supports transactions",
        "NoSQL forbids horizontal scaling"
      ],
      ans: 0,
      exp: "ACID Two-Phase Commit across giant clusters kills throughput/availability under network partitions (CAP theorem)."
    },
    {
      type: "mcq",
      q: "13. How should a student clearly separate 'Need of Big Data' from 'Drivers of Big Data' in a 10-mark exam?",
      hint: "'Why businesses want insights' vs. 'What tech/economic trends enabled it'.",
      options: [
        "They are identical terms and should list identical bullet points",
        "Need focuses on business value/use-cases (fraud defense, ML, ROI); Drivers cover external catalysts (IoT explosion, $/TB drop, Cloud, Open-source, Social)",
        "Drivers apply only to SQL RDBMS while Need applies only to CSV files",
        "Need equals Velocity while Drivers equal Volume"
      ],
      ans: 1,
      exp: "Separating business Need from hardware/cloud/ecosystem Drivers shows mature architectural understanding."
    },
    {
      type: "mcq",
      q: "14. Which Google research papers directly catalyzed the open-source Apache Hadoop & Big Data ecosystem driver?",
      hint: "Published in 2003 and 2004 by Google engineers.",
      options: [
        "Google File System (GFS, 2003) and MapReduce (2004)",
        "SQL-92 and Boyce-Codd Normal Form",
        "Porter Stemmer and BM25",
        "HTTPS/TLS 1.3 RFC"
      ],
      ans: 0,
      exp: "Google's GFS & MapReduce whitepapers inspired Doug Cutting & Mike Cafarella to build HDFS and Hadoop MapReduce."
    },
    {
      type: "mcq",
      q: "15. Which storage-cost shift drove companies to switch from deleting weekly server logs to retaining raw archives indefinitely?",
      hint: "Cost per Gigabyte economics.",
      options: [
        "Disk prices rose 100x since 2000",
        "Storage cost per GB plummeted >1,000x alongside elastic pay-as-you-go cloud object stores",
        "Relational databases removed DELETE commands",
        "CPU speeds exceeded 100 GHz"
      ],
      ans: 1,
      exp: "Cheap commodity drives and cloud object storage (< $0.02/GB) made hoarding raw data far cheaper than risky deletion."
    },
    {
      type: "mcq",
      q: "16. Why do modern Cloud Big Data platforms overwhelmingly favor ELT (Extract-Load-Transform) over classic ETL?",
      hint: "Keep raw Bronze copies intact in case new business questions arise next year!",
      options: [
        "ELT drops unmodeled columns forever before saving to disk",
        "ELT loads raw data directly into scalable Bronze storage first (Schema-on-Read), allowing cheap re-transformations anytime",
        "ELT forbids SQL queries",
        "ETL cannot clean duplicate records"
      ],
      ans: 1,
      exp: "ELT decouples fast raw ingestion from heavy downstream transforms inside Spark/Cloud Warehouses without discarding raw history."
    },
    {
      type: "mcq",
      q: "17. What does the 'Bronze -> Silver -> Gold' (Medallion) architecture organize inside a Data Pipeline?",
      hint: "Raw landing zone -> Cleaned/Deduped -> Aggregated Business KPIs.",
      options: [
        "Physical CPU voltage tiers",
        "Progressive refinement tiers: Immutable Raw Ingestion (Bronze) -> Validated/Deduplicated (Silver) -> Analytics/BI Aggregations (Gold)",
        "Three types of optical discs",
        "OSI Network Layers 1-3"
      ],
      ans: 1,
      exp: "Medallion layering isolates corrupt ingest noise from verified reporting dashboards and supports replayable reprocessing."
    },
    {
      type: "mcq",
      q: "18. What does 'Idempotency' guarantee inside an automated Data Pipeline?",
      hint: "What happens if an Airflow job crashes halfway and automatically retries?",
      options: [
        "Data shrinks by 50% on every retry",
        "Re-running the same pipeline stage for the same input window yields the exact same state without duplicate rows",
        "Streaming pipelines turn into batch pipelines",
        "Passwords encrypt using SHA-1"
      ],
      ans: 1,
      exp: "Idempotent writes (via partition overwrites or upsert dedup keys) keep totals exact even after crashes and automated retries."
    },
    {
      type: "mcq",
      q: "19. Where should malformed JSON packets or negative-price transactions be routed instead of crashing an entire batch pipeline?",
      hint: "Separating poisonous rows from healthy Silver records.",
      options: [
        "Directly into the CEO Gold revenue dashboard",
        "A Dead-Letter / Quarantine Table for inspection and replay",
        "Deleted silently with zero logging",
        "Sent back into RDBMS B+ Trees"
      ],
      ans: 1,
      exp: "Routing bad records to a Quarantine/Dead-Letter sink protects downstream KPIs while preserving forensic debugging trails."
    },
    {
      type: "mcq",
      q: "20. Which workload genuinely STILL belongs inside a Conventional RDBMS rather than an HDFS/Spark Big Data cluster?",
      hint: "Think high-concurrency bank account debit/credit integrity.",
      options: [
        "Training a 50-TB image classification model",
        "High-integrity ACID OLTP banking transactions updating normalized account rows with sub-10ms locks",
        "Storing 10 years of raw CCTV security video",
        "Full-text web crawl indexing across 5 billion pages"
      ],
      ans: 1,
      exp: "Conventional RDBMS remains unbeatable for transactional OLTP workloads demanding strict ACID consistency over structured tables."
    },
    {
      type: "mcq",
      q: "21. Which pipeline style fits real-time credit-card fraud scoring (<50 ms decision SLA)?",
      hint: "Nightly 2:00 AM batch runs happen hours after the thief has left the store!",
      options: [
        "Weekly Batch Sqoop dump",
        "Continuous Streaming Data Pipeline (Kafka + Stream Processor)",
        "Manual CSV email export",
        "Offline DVD archive"
      ],
      ans: 1,
      exp: "Fraud blocking requires sub-second continuous streaming evaluation before transaction authorization completes."
    },
    {
      type: "mcq",
      q: "22. Which component manages DAG schedules, task dependencies, retries, and SLA alerting across Data Pipelines?",
      hint: "Apache Airflow is the classic open-source example (covered further in Units 4-5).",
      options: [
        "Porter Stemmer",
        "Orchestration Layer",
        "Hardware RAID Controller",
        "Optical Laser Pickup"
      ],
      ans: 1,
      exp: "The Orchestrator schedules tasks in dependency order (DAGs), retries failed steps idempotently, and alerts on missed SLAs."
    },
    {
      type: "mcq",
      q: "23. How does Big Data 'Elastic Cloud' economics differ from owning an on-premise mainframe for spiky monthly workloads?",
      hint: "Think paying for peak-hour spikes vs. buying idle servers for 29 quiet days.",
      options: [
        "Cloud forces paying 100% upfront CapEx for 5 years",
        "Cloud lets teams spin up 500 workers for 2 hours, pay only for active compute, and auto-terminate afterwards",
        "Cloud prohibits horizontal scale-out",
        "On-premise hardware charges zero electricity"
      ],
      ans: 1,
      exp: "Elasticity converts massive fixed capital expenditure (CapEx) into flexible pay-per-use operating expenditure (OpEx)."
    },
    {
      type: "mcq",
      q: "24. What does CDC (Change Data Capture) optimize when ingesting updates from an operational SQL database into a Big Data pipeline?",
      hint: "Reading the write-ahead commit log instead of running heavy SELECT * full-table copies every hour.",
      options: [
        "It drops all primary keys from SQL tables",
        "It streams only incremental inserts, updates, and deletes efficiently with minimal load on the production OLTP DB",
        "It converts videos into CSV rows",
        "It disables HDFS replication"
      ],
      ans: 1,
      exp: "CDC taps database transaction logs continuously so large source tables aren't slammed by repeated full-table batch scans."
    },
    {
      type: "mcq",
      q: "25. Why does raw Ingestion Bandwidth (MB/s) sometimes look manageable on paper, yet 3x replication + retention blows up cluster sizing?",
      hint: "Multiply 86,400 sec/day * days * RF!",
      options: [
        "Continuous 24/7 velocity compounds linearly across days and multiplies by replication factor (e.g., 3x) on disk",
        "Every JSON row expands 1000x in UTF-8",
        "Networks run at 1 bit/hour",
        "HDFS deletes files older than 10 seconds"
      ],
      ans: 0,
      exp: "Even 50 MB/s becomes 4.32 TB every single day and nearly 389 TB physical HDFS disk across 30 days at RF=3."
    },
    {
      type: "num",
      q: "26. (Numerical — Daily Volume) 50,000 IoT sensors each emit a 500-Byte packet every 10 seconds. Using SI decimal units (1 GB = 10^9 B, 86,400 s/day), how many GB/day of raw data are generated?",
      hint: "Rate = (50000 * 500) / 10 = 2.5 MB/s; multiply by 86,400 s/day.",
      ans: ["216", "216gb", "216.0"],
      exp: "2,500,000 B/s * 86,400 s/day = 216,000,000,000 B/day = 216 GB/day."
    },
    {
      type: "num",
      q: "27. (Numerical — Replicated Storage) Using the 216 GB/day (= 0.216 TB/day) stream from Q26, how many TERABYTES (TB) of physical disk are needed for 10 days using 3x HDFS replication?",
      hint: "0.216 TB/day * 10 days * 3 copies.",
      ans: ["6.48", "6.48tb"],
      exp: "0.216 * 10 * 3 = 6.48 TB physical cluster storage."
    },
    {
      type: "num",
      q: "28. (Numerical — Ingestion Velocity) A stock-market feed blasts 120,000 messages/second, each averaging 250 Bytes. What is the continuous ingestion rate in MB/s (SI: 1 MB = 10^6 B)?",
      hint: "(120,000 * 250) / 1,000,000.",
      ans: ["30", "30mb/s", "30.0"],
      exp: "120,000 * 250 = 30,000,000 B/s = 30 MB/s."
    },
    {
      type: "num",
      q: "29. (Numerical — Single-Disk I/O Wall) A conventional server reads sequentially at 100 MB/s over a 90 TB (90,000,000 MB) archive. How many HOURS does a single full scan take?",
      hint: "(90,000,000 MB / 100 MB/s) / 3600 s/hr.",
      ans: ["250", "250hrs", "250hours"],
      exp: "900,000 seconds / 3,600 = 250 hours (~10.4 days)."
    },
    {
      type: "num",
      q: "30. (Numerical — Parallel Speedup) If that same 90 TB dataset (250 hours on 1 node) is distributed evenly across 50 commodity nodes reading in parallel, how many MINUTES does the full scan take?",
      hint: "(250 hours / 50 nodes) * 60 min/hr.",
      ans: ["300", "300min", "300minutes"],
      exp: "250 / 50 = 5 hours -> 5 * 60 = 300 minutes."
    },
    {
      type: "num",
      q: "31. (Numerical — Veracity Yield%) Out of 4,000,000 raw incoming events, 8% fail with missing user IDs and another distinct 12% are duplicates suppressed by Silver dedup. What PERCENT (%) of records survive cleanly into Silver storage?",
      hint: "100% - (8% + 12%).",
      ans: ["80", "80%", "80.0"],
      exp: "20% of records are quarantined/deduplicated, leaving 80% clean Silver rows (3,200,000 rows)."
    },
    {
      type: "num",
      q: "32. (Numerical — Unstructured Variety Share%) A 20 TB enterprise repository holds 3 TB of SQL tables and 5 TB of semi-structured JSON logs; the rest is unstructured video and text. What PERCENT (%) is unstructured?",
      hint: "((20 - 3 - 5) / 20) * 100.",
      ans: ["60", "60%", "60.0"],
      exp: "12 TB out of 20 TB = 0.60 = 60% unstructured data."
    },
    {
      type: "num",
      q: "33. (Numerical — Batch SLA Throughput) A nightly batch pipeline must process 36 TB (36,000 GB) within a 2.5-hour (9,000 s) window with zero skew. What minimum sustained throughput in GB/s is needed?",
      hint: "36,000 GB / 9,000 s.",
      ans: ["4", "4.0", "4gb/s"],
      exp: "36,000 GB / 9,000 s = 4 GB/s sustained pipeline throughput."
    }
  ];

  if (window.StudyUnit) {
    window.StudyUnit.initPracticeReveal();
    window.StudyUnit.initCopyCode();
    window.StudyUnit.mountQuiz({
      questions: UNIT2_QUIZ,
      scoreBadgeId: "score-unit-2",
      namePrefix: "irbdu2q",
      idPrefix: "irbdu2",
      scoreMode: "count",
      checkLabel: "Check All Answers",
      resetLabel: "Restart Full Quiz",
      hintBtnText: "Show Hint",
      numPlaceholder: "Enter exact value..."
    });
  }
})();
