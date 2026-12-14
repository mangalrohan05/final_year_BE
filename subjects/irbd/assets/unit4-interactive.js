/* IRBD Unit 4 Interactive Quiz (33 Questions: 25 MCQs + 8 Numericals) */
(function () {
  "use strict";

  var UNIT4_QUIZ = [
    {
      type: "mcq",
      q: "1. Where are intermediate (key, value) records emitted by MapReduce Mappers stored BEFORE the Shuffle stage sends them to Reducers?",
      hint: "Does Hadoop waste 3x HDFS replication on temporary intermediate spills?",
      options: [
        "Written to HDFS with Replication Factor 3",
        "Buffered in Mapper circular RAM (spilling at 80%) onto temporary LOCAL Linux disk (deleted once job completes)",
        "Stored inside NameNode FsImage",
        "Inserted directly into Cassandra SSTables"
      ],
      ans: 1,
      exp: "Only final Reducer outputs go into replicated HDFS; Mapper outputs sit briefly on local node disk so Shuffle can stream them via HTTP."
    },
    {
      type: "mcq",
      q: "2. What is the exact job of an optional MapReduce 'Combiner'?",
      hint: "Mini-reducer running on the Mapper machine before network transmission!",
      options: [
        "Merges two NameNodes during Federation",
        "Pre-aggregates repeated intermediate keys locally on each Mapper node to slash Shuffle network bandwidth",
        "Replaces HDFS Checksums",
        "Schedules YARN Containers across racks"
      ],
      ans: 1,
      exp: "A Combiner acts as a local mini-Reducer before writing final Map output partitions, dramatically shrinking network I/O."
    },
    {
      type: "mcq",
      q: "3. Why is directly reusing an Average reducer class as a MapReduce Combiner MATHEMATICALLY WRONG on skewed split sizes?",
      hint: "Is Mean associative across unequal sample sizes?",
      options: [
        "Because Reducers cannot read floats",
        "Average is non-associative across unequal counts; Combiners must emit (partial_sum, partial_count) tuples instead!",
        "Combiners run only after HDFS output closes",
        "HDFS deletes floating point numbers"
      ],
      ans: 1,
      exp: "Taking avg(avg(s1), avg(s2)) weights small and large splits equally, corrupting global averages; emit (sum, count) tuples!"
    },
    {
      type: "mcq",
      q: "4. Which MapReduce Partitioner function guarantees all occurrences of the exact same key from ALL Mappers reach the same Reducer?",
      hint: "Hash modulo total Reducers R.",
      options: [
        "RandomPartitioner",
        "HashPartitioner: (key.hashCode() & Integer.MAX_VALUE) % numReduceTasks",
        "RoundRobinPartitioner",
        "RackAwarePartitioner"
      ],
      ans: 1,
      exp: "Deterministic hashing mod R sends identical keys consistently to identical Reducer partition indices."
    },
    {
      type: "mcq",
      q: "5. Which MapReduce Design Pattern executes a Distributed Grep or row-level filter WITHOUT launching any Reducers (R = 0)?",
      hint: "Zero key grouping needed across machines!",
      options: [
        "Total Order Sort",
        "Map-Only Filtering Pattern",
        "Reduce-Side Join",
        "Iterative PageRank"
      ],
      ans: 1,
      exp: "Filtering evaluates each line independently inside map() and outputs directly to HDFS, skipping Shuffle & Reduce completely."
    },
    {
      type: "mcq",
      q: "6. When joining a tiny 40 MB countries table with a 2 TB sales log table, which MapReduce join pattern avoids shuffling the 2 TB sales table?",
      hint: "DistributedCache inside Mapper RAM!",
      options: [
        "Reduce-Side Repartition Join",
        "Map-Side / Replicated Broadcast Join using DistributedCache",
        "Cartesian Cross Join",
        "Secondary NameNode Join"
      ],
      ans: 1,
      exp: "Broadcasting the 40 MB lookup table to all Mappers joins every 2 TB record in memory locally with zero shuffle!"
    },
    {
      type: "mcq",
      q: "7. In a Top-K MapReduce job, how do Mappers and Reducers avoid shuffling all 10 billion records over the network?",
      hint: "Local top-K filter first, global merge last!",
      options: [
        "Each Mapper keeps only its local top-K (emitting K items total in cleanup), then 1 single Reducer finds the global top-K",
        "Shuffle all 10B records into 100 Reducers then discard them",
        "Use Sqoop --num-mappers 1",
        "Run HBase MemStore"
      ],
      ans: 0,
      exp: "Maintaining a local size-K heap per Mapper caps shuffled traffic to just (M * K) items total!"
    },
    {
      type: "mcq",
      q: "8. Which YARN scheduler divides the cluster dynamically into EQUAL shares across running apps so small interactive queries aren't starved by huge batch jobs?",
      hint: "Created by Facebook; shares dynamically rather than rigid FIFO order.",
      options: [
        "FIFO Scheduler",
        "Fair Scheduler",
        "Sequential Block Scheduler",
        "Strict LIFO Stack"
      ],
      ans: 1,
      exp: "Fair Scheduler redistributes slots smoothly among active applications (with preemption), preventing large jobs from monopolizing the cluster."
    },
    {
      type: "mcq",
      q: "9. What is 'Speculative Execution' in MapReduce?",
      hint: "Solving the 99%-complete job delayed by one slow failing server!",
      options: [
        "Running ML regression before reading data",
        "Launching a duplicate backup copy of a trailing straggler task on another idle node; whichever finishes first commits and cancels the other",
        "Encrypting Map keys during Shuffle",
        "Predicting future HDFS disk sizes"
      ],
      ans: 1,
      exp: "Speculative execution mitigates hardware degradation / straggler tails via competitive duplicate execution."
    },
    {
      type: "mcq",
      q: "10. If a worker NodeManager completely dies mid-job, why must YARN re-run EVEN FINISHED Map tasks that previously ran on that dead node?",
      hint: "Where were those finished Mapper outputs living?",
      options: [
        "Because HDFS corrupted NameNode metadata",
        "Finished Map outputs reside on that dead node's LOCAL Linux disk (not HDFS!), so downstream Reducers can no longer pull them",
        "Because Java deletes Reducer code",
        "Because ZooKeeper erases finished Reduce results"
      ],
      ans: 1,
      exp: "Since intermediate Map output stays on local disk rather than replicated HDFS, node loss invalidates those Map outputs until re-computed."
    },
    {
      type: "mcq",
      q: "11. Why must Hadoop MapReduce Key classes implement 'WritableComparable' instead of plain 'Writable'?",
      hint: "Look at what happens between Map and Reduce!",
      options: [
        "To render SVG diagrams",
        "Because Shuffle & Sort MUST compare and sort intermediate keys before grouping values for Reduce",
        "Only Values need sorting, never Keys",
        "To bypass UTF-8 encoding"
      ],
      ans: 1,
      exp: "Map keys require comparison/ordering semantics during Shuffle/Sort (`compareTo`), whereas Values only need serialization (`Writable`)."
    },
    {
      type: "mcq",
      q: "12. With default `TextInputFormat`, what exact (Key, Value) types are passed into your Mapper function?",
      hint: "Byte offset in file + line of text.",
      options: [
        "(Text filename, IntWritable wordCount)",
        "(LongWritable byteOffset, Text lineContent)",
        "(Text primaryKey, Text JSONRow)",
        "(NullWritable, BytesWritable wholeFile)"
      ],
      ans: 1,
      exp: "TextInputFormat delivers each line's starting byte offset (LongWritable) as key and line string (Text) as value."
    },
    {
      type: "mcq",
      q: "13. Which Hadoop InputFormat groups MANY tiny files on the same node/rack together into single Map InputSplits without creating HAR archives?",
      hint: "Combines small files dynamically at split calculation time.",
      options: [
        "NLineInputFormat",
        "CombineFileInputFormat",
        "NullOutputFormat",
        "KeyValueTextInputFormat"
      ],
      ans: 1,
      exp: "CombineFileInputFormat batches multiple small local files into combined splits so you don't waste thousands of JVM Map containers."
    },
    {
      type: "mcq",
      q: "14. What key architectural problem in Hadoop 1.x's JobTracker motivated building YARN in Hadoop 2.x?",
      hint: "Two coupled bottlenecks + single compute model limit!",
      options: [
        "Hadoop 1.x could not store blocks in HDFS",
        "JobTracker coupled cluster resource management AND per-job task tracking in one JVM (~4,000 node ceiling) and locked Hadoop strictly to MapReduce",
        "YARN removed DataNodes",
        "JobTracker did not allow FIFO queues"
      ],
      ans: 1,
      exp: "YARN separated global ResourceManager from per-job ApplicationMasters, unlocking 10,000+ node scalability and non-MapReduce frameworks like Spark."
    },
    {
      type: "mcq",
      q: "15. Inside YARN, which daemon runs ONE dedicated instance PER submitted application inside its own Container to negotiate resources and monitor tasks?",
      hint: "Specific to each job rather than global across the entire cluster!",
      options: [
        "ResourceManager",
        "NodeManager",
        "ApplicationMaster (AM)",
        "Secondary NameNode"
      ],
      ans: 2,
      exp: "Each job spawns its own ApplicationMaster (e.g., MR AppMaster or Spark Driver) inside Container #0 to negotiate worker Containers and track progress."
    },
    {
      type: "mcq",
      q: "16. What does a YARN 'Container' strictly represent?",
      hint: "Resource lease on a worker node!",
      options: [
        "A Docker registry website",
        "An allocated resource lease granting bounded CPU (vCPUs) and Memory (RAM) on a specific NodeManager host to run a task or AM",
        "A 128 MB HDFS disk chunk",
        "An immutable HFile"
      ],
      ans: 1,
      exp: "YARN Containers encapsulate isolated CPU/RAM resource slices enforced by NodeManager agents."
    },
    {
      type: "mcq",
      q: "17. Inside Apache Hive, what happens to underlying HDFS files when you run `DROP TABLE my_table;` on an EXTERNAL table vs. a MANAGED table?",
      hint: "Data safety trap for shared Data Lakes!",
      options: [
        "Both delete HDFS data files permanently",
        "External DROP deletes ONLY Hive Metastore metadata while leaving HDFS files safe; Managed DROP deletes BOTH metadata and HDFS data!",
        "External DROP deletes HDFS blocks while keeping metadata",
        "Neither alters Metastore"
      ],
      ans: 1,
      exp: "Always use EXTERNAL tables over shared Data Lake directories so accidental DROP TABLE commands never erase raw HDFS datasets."
    },
    {
      type: "mcq",
      q: "18. Inside Apache Hive, how does 'Partitioning' (`PARTITIONED BY (dt)`) differ from 'Bucketing' (`CLUSTERED BY (user_id) INTO 16 BUCKETS`)?",
      hint: "Directory hierarchy splits vs. fixed hash-mod files inside directories.",
      options: [
        "Partitioning creates HDFS subdirectories per distinct value; Bucketing hashes records into N fixed files to avoid huge partition explosion & speed joins",
        "Bucketing deletes columns; Partitioning encrypts strings",
        "Both are identical terms",
        "Partitioning runs only inside Cassandra"
      ],
      ans: 0,
      exp: "Partition by low-cardinality columns (date/country) into folders, and Bucket high-cardinality keys (user_id) into bounded hash files."
    },
    {
      type: "mcq",
      q: "19. When is Apache Pig preferred over Apache Hive inside a traditional Hadoop ETL team?",
      hint: "Procedural step-by-step dirty log pipeline vs. declarative BI SQL queries.",
      options: [
        "When BI analysts want familiar SQL tables over curated schemas",
        "When data engineers write procedural step-by-step data-flow transformations over semi-structured/nested logs without strict upfront schemas",
        "For millisecond random row lookups",
        "For distributed leader election"
      ],
      ans: 1,
      exp: "Pig Latin excels at complex procedural ETL pipelines (`LOAD -> FILTER -> TOKENIZE -> JOIN`), while Hive shines for SQL warehousing."
    },
    {
      type: "mcq",
      q: "20. What capability does Apache HBase add on top of HDFS that plain HDFS & Hive lack?",
      hint: "Think Google Bigtable & random single-row latency!",
      options: [
        "SQL subquery parsing only",
        "Millisecond random real-time Reads and Writes/Updates by Row-Key atop immutable HDFS via MemStore + WAL + HFiles",
        "Multi-datacenter masterless P2P ring",
        "MapReduce WordCount compilation"
      ],
      ans: 1,
      exp: "HBase layers LSM-Tree RAM MemStores and Write-Ahead Logs above HDFS so random row reads/mutations run in milliseconds."
    },
    {
      type: "mcq",
      q: "21. How does Apache ZooKeeper's 'Ephemeral ZNode' automatically enable split-brain-free Leader Election and crash detection?",
      hint: "Tied to client session heartbeats!",
      options: [
        "It stores 10 TB backups",
        "An Ephemeral ZNode persists ONLY while the owning master keeps its active session alive; if the master crashes, ZooKeeper deletes it and triggers Watches automatically!",
        "It reboots Linux servers automatically",
        "It replaces HDFS DataNodes"
      ],
      ans: 1,
      exp: "Standby nodes place Watches on an Ephemeral lock ZNode; instant deletion upon Active node crash lets a Standby take leadership cleanly."
    },
    {
      type: "mcq",
      q: "22. Architectural difference: Why does Apache Cassandra have NO Single Point of Failure (masterless) compared to HBase's HMaster/ZooKeeper setup?",
      hint: "Inspired by Amazon Dynamo!",
      options: [
        "Cassandra runs inside a single server RAM",
        "Every Cassandra node is an equal peer arranged in a Consistent Hashing Ring coordinating via Gossip without any central Master node",
        "Cassandra forbids writes during reads",
        "Cassandra writes strictly to HDFS NameNode"
      ],
      ans: 1,
      exp: "Cassandra's peer-to-peer Dynamo Ring treats every node identically, eliminating master-bottlenecks across multi-datacenter deployments."
    },
    {
      type: "mcq",
      q: "23. How do Apache HBase and Apache Cassandra typically differ on the CAP Theorem trade-off by default?",
      hint: "One single active RegionServer authority vs. anytime-writable peer ring!",
      options: [
        "HBase favors CP (Strong Consistency via single RegionServer ownership); Cassandra favors AP (High Availability with Tunable Quorum consistency)",
        "Both sacrifice Partition Tolerance (P)",
        "Cassandra strictly forces single-master ACID locking",
        "HBase drops consistency completely"
      ],
      ans: 0,
      exp: "Each HBase region is served by exactly one RegionServer (CP); Cassandra stays writable across partitions via hinted handoffs and tunable quorums (AP)."
    },
    {
      type: "mcq",
      q: "24. Inside YARN's Application Lifecycle, what happens when a Client runs `hadoop jar`?",
      hint: "Does RM launch all 1,000 Mappers directly, or only Container 0 first?",
      options: [
        "ResourceManager immediately starts all 1,000 Map tasks without any AM",
        "ASM allocates Container #0 on a NodeManager to start the job's ApplicationMaster, which then requests worker Containers from RM's Scheduler",
        "NodeManager asks ZooKeeper for HDFS FsImage",
        "Client directly executes code inside ResourceManager JVM"
      ],
      ans: 1,
      exp: "ASM boots only the ApplicationMaster first; the AM owns negotiating worker containers and orchestrating the actual job tasks."
    },
    {
      type: "mcq",
      q: "25. Which statement accurately describes Apache Pig's execution evaluation strategy?",
      hint: "Does Pig execute `LOAD` immediately when typed?",
      options: [
        "Runs a full MapReduce job on every single line immediately",
        "Lazy Evaluation: validates schema/syntax and runs jobs ONLY when a terminal `DUMP` or `STORE` action is triggered (optimizing the DAG first!)",
        "Executes inside Hive Metastore",
        "Supports only Python loops"
      ],
      ans: 1,
      exp: "Lazy evaluation lets Pig merge filters and optimize projection steps into minimal MapReduce stages before running."
    },
    {
      type: "num",
      q: "26. (Numerical — InputSplit Mappers) A 1,024 MB dataset is stored in HDFS using 128 MB blocks and read by a default MapReduce job. How many Mapper tasks are launched?",
      hint: "1,024 / 128.",
      ans: ["8", "8.0"],
      exp: "1,024 / 128 = 8 InputSplits -> 8 parallel Mapper tasks."
    },
    {
      type: "num",
      q: "27. (Numerical — Shuffle Partition Fetches) If that MapReduce job runs with 8 Mappers and R = 5 Reducers, how many total partitioned HTTP transfers occur across the Shuffle phase?",
      hint: "M * R.",
      ans: ["40", "40.0"],
      exp: "Every one of the 8 Mappers produces 5 sorted partitions -> 8 * 5 = 40 HTTP partition pulls."
    },
    {
      type: "num",
      q: "28. (Numerical — Combiner Savings%) Each Mapper originally emits 400,000 KV pairs; adding a local Combiner collapses each Mapper's emissions down to 10,000 pairs. What PERCENTAGE (%) of Shuffle network traffic is saved?",
      hint: "((400,000 - 10,000) / 400,000) * 100.",
      ans: ["97.5", "97.5%"],
      exp: "390,000 / 400,000 = 0.975 = 97.5% Shuffle reduction!"
    },
    {
      type: "num",
      q: "29. (Numerical — Reduce-Side Join Shuffle) A Reduce-Side Join pairs a 50 MB lookup table with a 5,000 MB transaction table. How many TOTAL MEGABYTES (MB) of data must pass through the network Shuffle stage?",
      hint: "50 MB + 5,000 MB (both full tables travel to Reducers!).",
      ans: ["5050", "5,050", "5050mb"],
      exp: "Reduce-Side joins shuffle ALL records from both tables -> 50 + 5,000 = 5,050 MB."
    },
    {
      type: "num",
      q: "30. (Numerical — YARN Containers per Node) A NodeManager exposes 64 GB allocatable RAM and 16 allocatable vCPUs. Each Container requests 8 GB RAM and 1 vCPU. What is the MAXIMUM concurrent Containers on 1 node?",
      hint: "min(64/8, 16/1).",
      ans: ["8", "8.0"],
      exp: "RAM limits to 64/8 = 8 while vCPUs allow 16; min(8, 16) = 8 Containers per node."
    },
    {
      type: "num",
      q: "31. (Numerical — Cluster Concurrency) Continuing Q30 across 15 identical worker nodes (each capped at 8 Containers), how many TOTAL concurrent YARN Containers can run cluster-wide?",
      hint: "15 * 8.",
      ans: ["120", "120.0"],
      exp: "15 nodes * 8 Containers/node = 120 concurrent Containers."
    },
    {
      type: "num",
      q: "32. (Numerical — Associative Combiner Global Mean) Using `(sum, count)` tuples across Split 1 `(200, 4)` and Split 2 `(540, 6)`, what is the TRUE Global Average computed by the Reducer?",
      hint: "(200 + 540) / (4 + 6).",
      ans: ["74", "74.0"],
      exp: "Total sum = 740 divided by total count 10 = 74 (not naive average of means (50+90)/2 = 70!)."
    },
    {
      type: "num",
      q: "33. (Numerical — Cassandra Quorum Math) A Cassandra keyspace has Replication Factor RF = 5 and Write level W = 2. What is the MINIMUM integer Read quorum R needed to enforce Strong Consistency (`R + W > RF`)?",
      hint: "Find smallest integer R such that R + 2 > 5.",
      ans: ["4", "4.0"],
      exp: "R + 2 > 5 implies R > 3 -> minimum integer R = 4."
    }
  ];

  if (window.StudyUnit) {
    window.StudyUnit.initPracticeReveal();
    window.StudyUnit.initCopyCode();
    window.StudyUnit.mountQuiz({
      questions: UNIT4_QUIZ,
      scoreBadgeId: "score-unit-4",
      namePrefix: "irbdu4q",
      idPrefix: "irbdu4",
      scoreMode: "count",
      checkLabel: "Check All Answers",
      resetLabel: "Restart Full Quiz",
      hintBtnText: "Show Hint",
      numPlaceholder: "Enter exact value..."
    });
  }
})();
