/* IRBD Unit 5 Interactive Quiz (33 Questions: 25 MCQs + 8 Numericals) */
(function () {
  "use strict";

  var UNIT5_QUIZ = [
    {
      type: "mcq",
      q: "1. What fundamentally distinguishes a 'Standing Query' in a Stream Processor from an ordinary batch SQL query?",
      hint: "Does it run once and stop, or execute continuously over arriving tuples?",
      options: [
        "It drops all arriving tuples automatically",
        "It stays registered permanently, evaluating continuously over sliding/tumbling windows to fire live alerts",
        "It executes exclusively on Hadoop Archives (HAR)",
        "It forces Schema-on-Write locks on Kafka"
      ],
      ans: 1,
      exp: "Standing queries execute continuously over incoming streams inside bounded working memory windows."
    },
    {
      type: "mcq",
      q: "2. Which stream window type splits time cleanly into fixed, NON-OVERLAPPING intervals like [10:00-10:05), [10:05-10:10)?",
      hint: "Ends clean, starts next with zero overlap.",
      options: [
        "Sliding Window",
        "Tumbling Window",
        "Global Infinite Window",
        "Broadcast Window"
      ],
      ans: 1,
      exp: "Tumbling windows partition time into disjoint fixed buckets; Sliding windows overlap by sliding more frequently than window length."
    },
    {
      type: "mcq",
      q: "3. What guarantee does a standard Bloom Filter ALWAYS maintain when testing membership of elements?",
      hint: "Could an inserted element EVER return 'definitely not present'?",
      options: [
        "Zero False Positives (100% precision) and high False Negatives",
        "Zero False Negatives (if any bit is 0, it is 100% absent), with a small tunable False Positive probability",
        "Allows instant deletion without side effects",
        "Requires storing full uncompressed strings in RAM"
      ],
      ans: 1,
      exp: "Inserted items flip all k bits to 1 permanently, so testing a missing 0 bit guarantees absence (0% False Negative), though hash collisions can yield False Positives."
    },
    {
      type: "mcq",
      q: "4. Why cannot you delete an item simply by clearing its k bits back to 0 inside a standard binary Bloom Filter?",
      hint: "What if another distinct element happened to hash onto one of those same 1-bits?",
      options: [
        "Because clearing a shared bit would accidentally cause False Negatives for OTHER elements that also hashed there!",
        "Because CPU caches forbid zeroing bits",
        "Because Bloom filters live on magnetic tape",
        "Because k = 1 only"
      ],
      ans: 0,
      exp: "Shared bit collisions break the 0% False Negative invariant on deletion; use a Counting Bloom Filter (counters per slot) if deletions are needed."
    },
    {
      type: "mcq",
      q: "5. Which streaming algorithm tracks exponentially sized power-of-2 buckets in O(log^2 N) bits to count 1s across a sliding window?",
      hint: "Named after Datar, Gionis, Indyk, and Motwani.",
      options: [
        "Flajolet-Martin",
        "DGIM Algorithm",
        "Porter Stemmer",
        "ALS Matrix Factorization"
      ],
      ans: 1,
      exp: "DGIM keeps bounded-memory logarithmic buckets of 1-bit timestamps, yielding tight estimates using tiny working memory."
    },
    {
      type: "mcq",
      q: "6. Which stream sketch estimates COUNT DISTINCT unique visitors in small RAM using the longest run of trailing zero hash bits?",
      hint: "Observing R trailing zeros implies ~2^R distinct items!",
      options: [
        "Reservoir Sampling",
        "Flajolet-Martin / HyperLogLog",
        "CombineFileInputFormat",
        "HashPartitioner"
      ],
      ans: 1,
      exp: "Flajolet-Martin (and its modern refinement HyperLogLog) tracks maximum trailing/leading zero patterns to estimate stream cardinality in kilobytes."
    },
    {
      type: "mcq",
      q: "7. Why is Apache Spark typically 10x to 100x faster than Hadoop MapReduce on iterative ML and interactive analytics?",
      hint: "Compare repeated HDFS disk spills against Executor RAM!",
      options: [
        "Spark skips writing code",
        "Spark keeps working RDD/DataFrame partitions cached inside Executor RAM and optimizes multi-step execution via an in-memory DAG",
        "Spark disables network switches completely",
        "MapReduce runs single-threaded on 1 node"
      ],
      ans: 1,
      exp: "MapReduce forces intermediate disk/HDFS serialization between every stage, whereas Spark pipelines RAM operations and retains hot partitions in memory."
    },
    {
      type: "mcq",
      q: "8. How does Apache Spark recover a lost in-memory RDD partition cleanly if an Executor node crashes?",
      hint: "Lineage graph instead of 3x disk replication!",
      options: [
        "It reboots the failed cluster",
        "It consults the RDD Lineage DAG (history of parent transformations) to recompute ONLY the lost partition deterministically",
        "It stops the whole job permanently",
        "It reads from Secondary NameNode EditLog"
      ],
      ans: 1,
      exp: "Because Spark RDDs are immutable and record parent transformations in a DAG, lost partitions regenerate cleanly from surviving parents/source files."
    },
    {
      type: "mcq",
      q: "9. Which Spark operation is a LAZY Transformation vs. a triggering Action?",
      hint: "Nothing computes until you ask for a concrete output result!",
      options: [
        "collect() is a lazy transformation; filter() triggers immediate execution",
        "filter() and map() are lazy transformations building the DAG; count(), collect(), and write() are Actions triggering execution",
        "Both map() and collect() run eagerly on call",
        "Only Kafka Topics trigger Spark RDDs"
      ],
      ans: 1,
      exp: "Lazy evaluation allows Spark's DAG scheduler and Catalyst optimizer to fuse pipelines and prune columns before running a single task."
    },
    {
      type: "mcq",
      q: "10. What divides a Spark DAG cleanly into separate Execution 'Stages'?",
      hint: "Think Narrow dependencies (`map`, `filter`) vs. Wide Shuffle boundaries!",
      options: [
        "Every single `map()` creates 10 stages",
        "Wide transformations (`reduceByKey`, `groupByKey`, `join`) force data Shuffles across partitions, cutting Stage boundaries",
        "Comments inside Python code",
        "HDFS block size exceeding 1 MB"
      ],
      ans: 1,
      exp: "Narrow transformations pipeline seamlessly inside one Stage (1-to-1); Wide transformations require cross-node network Shuffles starting a new Stage."
    },
    {
      type: "mcq",
      q: "11. Why do Spark engineers strictly prefer `reduceByKey()` over `groupByKey()` whenever summing/reducing values by key?",
      hint: "Local pre-aggregation before Shuffle!",
      options: [
        "`groupByKey()` forbids integer values",
        "`reduceByKey()` runs local per-partition map-side combining BEFORE the Shuffle, drastically cutting network & memory traffic",
        "`reduceByKey()` skips creating Stages",
        "`groupByKey()` uses Bloom filters"
      ],
      ans: 1,
      exp: "Shipping all duplicate raw values over the network via groupByKey() causes massive shuffles and Executor OOMs."
    },
    {
      type: "mcq",
      q: "12. What are Spark's four higher-level ecosystem components running on Spark Core?",
      hint: "SQL + Streaming + Machine Learning + Graph algorithms!",
      options: [
        "Flume, Sqoop, Pig, HAR",
        "Spark SQL, Structured Streaming, MLlib (SparkML), and GraphX",
        "NameNode, DataNode, JobTracker, TaskTracker",
        "HBase, ZooKeeper, Cassandra, MapReduce"
      ],
      ans: 1,
      exp: "Spark Core powers Spark SQL (DataFrames/Catalyst), Structured Streaming, MLlib/SparkML, and GraphX under one unified runtime."
    },
    {
      type: "mcq",
      q: "13. How does Apache Kafka preserve event ordering cleanly while scaling write throughput across many servers?",
      hint: "Key-hashed partitioning + sequential offsets inside each partition!",
      options: [
        "Kafka sorts every message across all topics globally inside 1 thread",
        "Topics split into Partitions; ordering is strictly guaranteed WITHIN each Partition (same key hashes to the same partition)",
        "Kafka deletes messages on Producer push",
        "Kafka stores messages randomly via HashMaps"
      ],
      ans: 1,
      exp: "Producers hashing a user_id to a deterministic Partition guarantee strict per-user FIFO order while parallelizing across Brokers."
    },
    {
      type: "mcq",
      q: "14. Unlike traditional queues (RabbitMQ) that delete messages once read, what does Apache Kafka do after a consumer reads offset #42?",
      hint: "Replayable commit log!",
      options: [
        "Immediately erases offset #42 forever",
        "Retains messages cleanly on disk for the full retention policy (e.g., 7 days), allowing replay and independent reads by OTHER Consumer Groups",
        "Overwrites offset #42 with zeros",
        "Transfers offset #42 into Secondary NameNode"
      ],
      ans: 1,
      exp: "Retention by time/size decouples reads cleanly: multiple Consumer Groups track independent offsets and can rewind on bugs."
    },
    {
      type: "mcq",
      q: "15. Inside a single Kafka Consumer Group, what is the MAXIMUM number of consumers that can actively read from a 12-Partition topic concurrently?",
      hint: "One partition serves at most one consumer per group!",
      options: [
        "Unlimited (all 100 consumers share Partition 0 simultaneously)",
        "12 active consumers (any extra consumer instances beyond Partition count P sit idle!)",
        "Only 1 consumer regardless of partitions",
        "24 consumers"
      ],
      ans: 1,
      exp: "Because Kafka assigns each Partition exclusively to a single consumer inside a given group to preserve per-partition order, max concurrency = P."
    },
    {
      type: "mcq",
      q: "16. What OS/filesystem techniques enable Kafka Brokers to stream millions of events/sec using ordinary hard disks?",
      hint: "Sequential O(1) appends + bypassing user-space JVM memory copies!",
      options: [
        "Storing everything inside MySQL 3NF",
        "Sequential append-only disk I/O + Linux OS PageCache + Zero-Copy `sendfile()` transfer directly to NIC",
        "Porter Stemming every payload",
        "Two-Phase Commit across brokers"
      ],
      ans: 1,
      exp: "Appending sequentially avoids slow disk seeks, OS PageCache avoids JVM GC bloat, and sendfile() avoids copying kernel buffers into user-space."
    },
    {
      type: "mcq",
      q: "17. What architectural consensus engine replaces Apache ZooKeeper inside modern Apache Kafka 3.x+ deployments?",
      hint: "Embedded Raft quorum metadata inside Kafka itself!",
      options: [
        "Hadoop Archives (HAR)",
        "KRaft (Kafka Raft metadata mode)",
        "Apache Pig",
        "Google Chubby"
      ],
      ans: 1,
      exp: "KRaft removes external ZooKeeper operational complexity by storing cluster metadata right inside an embedded Kafka Raft quorum."
    },
    {
      type: "mcq",
      q: "18. How do Apache Kafka and Apache Spark differ primarily in system architecture?",
      hint: "Distributed Event Bus/Log vs. Distributed Compute Engine!",
      options: [
        "Spark is ONLY a message queue; Kafka trains Deep Learning",
        "Kafka is a durable distributed streaming messaging/storage log; Spark is an in-memory distributed processing engine that consumes streams from Kafka",
        "Both execute identical SQL MapReduce HiveQL plans",
        "Kafka strictly forbids Spark Structured Streaming"
      ],
      ans: 1,
      exp: "In production architectures they are complementary: Kafka reliably buffers and replays streams while Spark runs windows, joins, and ML over them."
    },
    {
      type: "mcq",
      q: "19. In a joint Kafka + Spark Structured Streaming setup where 2 separate teams read one Kafka Topic (Team A = Spark Fraud Engine, Team B = S3 Archiver), how should they connect?",
      hint: "Give each team its own tracking offsets!",
      options: [
        "Share the exact same `group.id` so each misses half the messages",
        "Use TWO distinct Consumer Group IDs (`group-fraud` and `group-archive`) so BOTH receive 100% of events independently",
        "Duplicate the Kafka cluster physically",
        "Run Sqoop export every millisecond"
      ],
      ans: 1,
      exp: "Distinct Consumer Groups behave as Publish-Subscribe subscribers, each consuming every partition at its own independent offset speed."
    },
    {
      type: "mcq",
      q: "20. What distinguishes the modern `spark.ml` (SparkML) library from the deprecated `spark.mllib` library?",
      hint: "Think DataFrames + Pipelines vs. legacy RDDs!",
      options: [
        "`spark.ml` runs ONLY on single-node laptops",
        "`spark.ml` operates on Spark DataFrames (leveraging Catalyst optimizer) with unified Pipeline APIs, whereas `spark.mllib` targeted RDDs",
        "`spark.mllib` supports only SQL",
        "`spark.ml` deletes Kafka partitions"
      ],
      ans: 1,
      exp: "SparkML standardized on DataFrames and composable Pipeline stages (`Estimators` + `Transformers`), deprecating the RDD-based `mllib` API."
    },
    {
      type: "mcq",
      q: "21. Inside a SparkML Pipeline, what distinguishes an 'Estimator' from a 'Transformer'?",
      hint: "`fit()` vs `transform()`!",
      options: [
        "An Estimator reads a DataFrame via `fit()` to learn parameters and produce a Model/Transformer; a Transformer converts one DataFrame into another via `transform()`",
        "Transformers train neural networks via `fit()`",
        "Estimators only run Kafka consumers",
        "Both are completely stateless functions"
      ],
      ans: 0,
      exp: "Estimators (e.g., `IDF`, `StandardScaler`, `LogisticRegression`) learn from training data; Transformers (`Tokenizer`, `VectorAssembler`, fitted Models) apply `.transform()`."
    },
    {
      type: "mcq",
      q: "22. Why is `VectorAssembler` virtually mandatory before feeding numeric/categorical features into any SparkML classifier or regressor?",
      hint: "SparkML trainers expect ONE combined vector column!",
      options: [
        "It connects Spark to MySQL over JDBC",
        "SparkML models expect all input features packed into ONE single Vector column (`features`) rather than separate scalar columns",
        "It deletes null rows from HDFS",
        "It splits Kafka topics into 12 partitions"
      ],
      ans: 1,
      exp: "`VectorAssembler` merges scalars and encoded arrays cleanly into a unified sparse/dense Vector column consumed by Estimators."
    },
    {
      type: "mcq",
      q: "23. How does wrapping `Tokenizer -> HashingTF -> IDF -> LogisticRegression` inside a SparkML `Pipeline` protect ML accuracy?",
      hint: "Think preventing train-test preprocessing drift/leakage!",
      options: [
        "It drops test labels silently",
        "Calling `pipeline.fit(train)` fits IDF strictly on train data and freezes identical transform steps into one `PipelineModel` applied cleanly to test/live streams",
        "It allows test set leakage cleanly",
        "It disables Catalyst optimizer"
      ],
      ans: 1,
      exp: "Pipelines eliminate train-serving skew and guarantee stateful preprocessing (scaling/IDF) never peeks at test distributions."
    },
    {
      type: "mcq",
      q: "24. Which SparkML algorithm builds large-scale Netflix/Amazon collaborative-filtering recommendation matrices?",
      hint: "Three-letter matrix factorization technique!",
      options: [
        "DGIM",
        "ALS (Alternating Least Squares)",
        "Bloom Filter",
        "HashPartitioner"
      ],
      ans: 1,
      exp: "ALS factorizes giant sparse user-item rating matrices into latent user and item vectors cleanly in parallel."
    },
    {
      type: "mcq",
      q: "25. In streaming architectures, why are 'Watermarks' essential when computing 5-minute Tumbling Window metrics?",
      hint: "What if a mobile packet arrives 45 seconds late due to a tunnel cellular outage?",
      options: [
        "Watermarks delete HDFS NameNodes",
        "Watermarks bound how long a streaming engine waits for late out-of-order events before closing and finalizing a window state",
        "Watermarks encrypt Kafka keys",
        "Watermarks compress CSV into HAR"
      ],
      ans: 1,
      exp: "Without Watermarks, window state would have to stay in RAM forever waiting for delayed events; Watermarks trade bounded lateness tolerance for finite RAM!"
    },
    {
      type: "num",
      q: "26. (Numerical — Optimal Bloom Hashes) A Bloom Filter uses m = 20,000 bits for n = 2,000 inserted keys. Using k = (m / n) * 0.693, what is the rounded OPTIMAL integer number of hash functions k?",
      hint: "(20,000 / 2,000) * 0.693 = 6.93 -> round to nearest integer.",
      ans: ["7", "7.0"],
      exp: "m/n = 10 -> 10 * 0.693 = 6.93, rounding cleanly to k = 7 optimal hash functions."
    },
    {
      type: "num",
      q: "27. (Numerical — Bloom Bit Vector Trace) Starting with an empty 10-bit array, you insert element A hashing to slots [1, 4, 7] and element B hashing to slots [4, 9]. How many DISTINCT bits in the array equal 1?",
      hint: "Take set union {1, 4, 7} U {4, 9}.",
      ans: ["4", "4.0"],
      exp: "Slot 4 overlaps cleanly -> set bits = {1, 4, 7, 9} = 4 bits set to 1."
    },
    {
      type: "num",
      q: "28. (Numerical — Bloom False Negative Guarantee) Out of 1,000,000 valid strings actually inserted into a standard Bloom filter (with zero deletions), how many FALSE NEGATIVES can possibly occur?",
      hint: "Remember the invariant whenever an item was definitely inserted!",
      ans: ["0", "0.0"],
      exp: "Standard Bloom filters guarantee 0 False Negatives always: every inserted key turned its k bits to 1 permanently."
    },
    {
      type: "num",
      q: "29. (Numerical — Kafka Idle Consumers) A Kafka topic has 6 Partitions, and ONE Consumer Group starts 9 consumer processes simultaneously. How many consumer processes sit completely IDLE?",
      hint: "9 - 6 (since Active Consumers <= Partitions).",
      ans: ["3", "3.0"],
      exp: "Only 6 consumers receive exclusive partitions; 9 - 6 = 3 sit idle as standby backups."
    },
    {
      type: "num",
      q: "30. (Numerical — Kafka Retention Storage) A Kafka topic receives 50 MB/s (SI: 1 TB = 10^6 MB), retained for 2 days (1 day = 86,400 s) with Replication Factor RF = 2. How many TERABYTES (TB) of broker disk are consumed?",
      hint: "50 * 86,400 * 2 * 2 / 1,000,000.",
      ans: ["17.28", "17.28tb"],
      exp: "50 MB/s * 86,400 s = 4.32 TB/day -> * 2 days * 2 replicas = 17.28 TB total disk."
    },
    {
      type: "num",
      q: "31. (Numerical — Spark DAG Stage Count) How many total Execution Stages does Spark create for: `sc.textFile('f').map(...).filter(...).reduceByKey(...).map(...).collect()`?",
      hint: "Count Narrow segments + 1 Wide Shuffle boundary at reduceByKey!",
      ans: ["2", "2.0"],
      exp: "One Wide shuffle boundary at reduceByKey() divides the DAG into Stage 1 (textFile->map->filter) and Stage 2 (reduceByKey->map->collect)."
    },
    {
      type: "num",
      q: "32. (Numerical — Spark In-Memory Speedup) An ML algorithm runs 5 passes. MapReduce takes 120 s/pass (600 s total). Spark loads HDFS once in 50 s and runs each RAM pass in 20 s. What is Spark's exact SPEEDUP factor (MR_Time / Spark_Time)?",
      hint: "Spark_Time = 50 + (5 * 20) = 150 s; compute 600 / 150.",
      ans: ["4", "4x", "4.0"],
      exp: "Spark runs in 50 + 100 = 150 s vs 600 s in MapReduce -> 600 / 150 = 4x speedup."
    },
    {
      type: "num",
      q: "33. (Numerical — SparkML Feature Vector Size) VectorAssembler combines scalar columns `[age, salary]` (2 numbers) with a 5-element vector output from `OneHotEncoder(city)`. What is the exact dimension length of the resulting `features` Vector?",
      hint: "2 + 5.",
      ans: ["7", "7.0"],
      exp: "VectorAssembler flattens scalar columns and nested vector columns end-to-end: 2 + 5 = 7 features."
    }
  ];

  if (window.StudyUnit) {
    window.StudyUnit.initPracticeReveal();
    window.StudyUnit.initCopyCode();
    window.StudyUnit.mountQuiz({
      questions: UNIT5_QUIZ,
      scoreBadgeId: "score-unit-5",
      namePrefix: "irbdu5q",
      idPrefix: "irbdu5",
      scoreMode: "count",
      checkLabel: "Check All Answers",
      resetLabel: "Restart Full Quiz",
      hintBtnText: "Show Hint",
      numPlaceholder: "Enter exact value..."
    });
  }
})();
