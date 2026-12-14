/* IRBD Unit 3 Interactive Quiz (33 Questions: 25 MCQs + 8 Numericals) */
(function () {
  "use strict";

  var UNIT3_QUIZ = [
    {
      type: "mcq",
      q: "1. Which open-source project were Doug Cutting and Mike Cafarella building before Google's GFS & MapReduce papers inspired Hadoop?",
      hint: "An open-source web crawler & search indexer.",
      options: [
        "Apache Nutch",
        "Apache Kafka",
        "PostgreSQL",
        "TensorFlow"
      ],
      ans: 0,
      exp: "Hadoop grew directly out of scaling bottlenecks faced inside Apache Nutch (2002-2006) alongside Google's GFS (2003) and MapReduce (2004) papers."
    },
    {
      type: "mcq",
      q: "2. What is the default HDFS block size in Hadoop 2.x and Hadoop 3.x (doubled from 64 MB in Hadoop 1.x)?",
      hint: "Much bigger than a 4 KB Linux ext4 block!",
      options: [
        "4 KB",
        "128 MB",
        "16 GB",
        "512 Bytes"
      ],
      ans: 1,
      exp: "Hadoop 2.x/3.x default block size is 128 MB (some deployments tune to 256 MB) to amortize disk seeks and keep NameNode metadata small."
    },
    {
      type: "mcq",
      q: "3. What does HDFS's 'WORM' (Write-Once-Read-Many) coherency model mean?",
      hint: "Can you edit bytes arbitrarily in the middle of an existing closed HDFS file?",
      options: [
        "Files can be edited at random byte offsets 1,000 times/second",
        "Files are created, written sequentially once, closed, and then read many times without arbitrary mid-file overwrites",
        "Files delete themselves after 1 read",
        "Every DataNode writes only 1 block total"
      ],
      ans: 1,
      exp: "Restricting arbitrary mid-file updates simplifies replication coherency and focuses HDFS on high-throughput batch/streaming reads."
    },
    {
      type: "mcq",
      q: "4. What information does the HDFS NameNode store persistently on disk across restarts inside FsImage + EditLog?",
      hint: "Does FsImage store block-to-DataNode host mappings?",
      options: [
        "Actual multi-terabyte user file bytes",
        "Namespace directory tree, filenames, permissions, and file-to-block ID lists (NOT DataNode locations!)",
        "Only Kafka topic offsets",
        "Raw MySQL table passwords"
      ],
      ans: 1,
      exp: "FsImage + EditLog persist the namespace and file-to-block lists; DataNode block locations are rebuilt dynamically in RAM via BlockReports at boot."
    },
    {
      type: "mcq",
      q: "5. Which statement is TRUE about the 'Secondary NameNode' in classic HDFS?",
      hint: "Biggest exam misconception in Unit 3!",
      options: [
        "It instantly acts as a zero-downtime hot failover master if NameNode crashes",
        "It periodically checkpoints/merges FsImage and EditLog so the EditLog does not grow infinitely; it is NOT a hot HA failover!",
        "It stores actual 128 MB user data blocks",
        "It runs Sqoop Map tasks"
      ],
      ans: 1,
      exp: "Secondary NameNode only prevents EditLog bloat by checkpointing; true Active/Standby failover uses QJM + ZooKeeper HA (Hadoop 2.x+)."
    },
    {
      type: "mcq",
      q: "6. How does a DataNode verify whether locally stored HDFS block bytes suffered silent disk bit-rot corruption?",
      hint: "Stored inside the companion .meta file next to every block file.",
      options: [
        "Porter Stemming",
        "CRC32 Checksums verified during reads and periodic DataBlockScanner checks",
        "By forwarding every read through the NameNode",
        "By running Sqoop export"
      ],
      ans: 1,
      exp: "Clients check CRC32 block checksums during every read; on mismatch they fetch another healthy replica and report the bad block to NameNode."
    },
    {
      type: "mcq",
      q: "7. What exact scaling bottleneck motivated introducing HDFS Federation in Hadoop 2.x?",
      hint: "Not DataNode disk capacity — think NameNode memory!",
      options: [
        "DataNodes could not hold more than 1 TB each",
        "A single NameNode's JVM RAM capped the total files/blocks a whole cluster could index; Federation scales multiple independent NameNodes horizontally",
        "HDFS could not support Linux servers",
        "Replication factor 3 stopped working"
      ],
      ans: 1,
      exp: "HDFS Federation deploys multiple independent NameNodes + Block Pools sharing a common underlying DataNode storage pool."
    },
    {
      type: "mcq",
      q: "8. In HDFS Federation, how do DataNodes interact with multiple Federated NameNodes (NN1, NN2, NN3)?",
      hint: "Do separate NameNodes require separate physical DataNode clusters?",
      options: [
        "NameNodes constantly vote via Two-Phase Commit on every block",
        "All DataNodes register with all NameNodes and store blocks from every isolated Block Pool side by side",
        "Each NameNode locks its own exclusive physical servers that cannot share disks",
        "DataNodes talk only to Secondary NameNode"
      ],
      ans: 1,
      exp: "Federated NameNodes operate independently with zero coordination between each other while sharing common underlying DataNode storage."
    },
    {
      type: "mcq",
      q: "9. If a 300 MB file is stored in HDFS using a 128 MB block size, how much physical disk does its final 44 MB block take per replica?",
      hint: "Does HDFS pad partial tail blocks to full 128 MB?",
      options: [
        "128 MB (padded with 84 MB of empty zeros)",
        "44 MB (HDFS does NOT waste empty space for partial final blocks)",
        "300 MB",
        "0 MB (dropped)"
      ],
      ans: 1,
      exp: "Unlike fixed OS partitions, an incomplete last HDFS block consumes strictly the exact bytes written (44 MB), zero wasted space."
    },
    {
      type: "mcq",
      q: "10. Under HDFS Default Rack Awareness (RF = 3) when writing from inside the cluster, where are the 3 replicas placed?",
      hint: "Balances rack-switch fault tolerance against cross-rack core bandwidth!",
      options: [
        "All 3 on 3 nodes in the exact same rack",
        "Replica 1 on Local Node; Replica 2 on Remote Rack; Replica 3 on a different node inside that SAME Remote Rack",
        "1 copy on NameNode, 2 copies on Client RAM",
        "Across 3 different continents"
      ],
      ans: 1,
      exp: "Putting Replica 2 and 3 on two distinct nodes in one remote rack survives a full rack switch failure using only ONE cross-rack hop!"
    },
    {
      type: "mcq",
      q: "11. During an HDFS File Write, why does the Client send 64 KB packets ONLY to DataNode 1 instead of uploading 3 separate copies itself?",
      hint: "Think pipelined forwarding DN1 -> DN2 -> DN3.",
      options: [
        "Because Client disks have no OS permissions",
        "Pipelined replication lets DN1 forward packets straight to DN2 and DN2 to DN3, saving Client network bandwidth",
        "NameNode uploads Replicas 2 and 3",
        "HDFS only writes 1 copy during create()"
      ],
      ans: 1,
      exp: "DataNode pipelining offloads replication fan-out across DataNodes; acknowledgments ripple backward DN3 -> DN2 -> DN1 -> Client."
    },
    {
      type: "mcq",
      q: "12. During an HDFS File Read (`open()`), in what order does the NameNode sort candidate DataNode locations returned to the Client?",
      hint: "Minimize network latency & switch traffic!",
      options: [
        "Randomly to spread wear",
        "By Network Topology Proximity (Same Node -> Same Rack -> Different Rack) so Client reads the closest healthy replica",
        "Alphabetically by hostname",
        "Always from Replica 3 first"
      ],
      ans: 1,
      exp: "HDFS always favors node-local reads first, then same-rack, reserving cross-rack reads only as fallback."
    },
    {
      type: "mcq",
      q: "13. In HDFS Data Flow, how many bytes of actual file payload flow through the NameNode during normal Reads and Writes?",
      hint: "Control plane vs. Data plane!",
      options: [
        "100% of every file passes through NameNode RAM",
        "Zero payload bytes pass through NameNode; bulk file data streams directly between Client and DataNodes",
        "50% of Reads pass through NameNode",
        "Only Block 1 passes through NameNode"
      ],
      ans: 1,
      exp: "Separating control metadata (Client <-> NameNode) from data streaming (Client <-> DataNode) prevents the NameNode from becoming a bandwidth choke."
    },
    {
      type: "mcq",
      q: "14. Why is Apache Hadoop 3.x Erasure Coding (e.g., RS(6,3)) favored over Replication Factor 3 for cold archival datasets?",
      hint: "Compare 200% overhead vs 50% overhead!",
      options: [
        "It increases storage overhead from 200% to 500%",
        "It cuts storage overhead from 200% (3x) down to ~50% (1.5x) while still tolerating up to 3 disk/node failures",
        "It converts HDFS into an RDBMS",
        "It disables NameNode entirely"
      ],
      ans: 1,
      exp: "Reed-Solomon (6 data + 3 parity) reconstructs lost blocks via parity math at 1.5x storage cost vs 3.0x for classic RF=3."
    },
    {
      type: "mcq",
      q: "15. What are the three core building components inside an Apache Flume agent?",
      hint: "Ingest -> Staging Buffer -> Output Writer.",
      options: [
        "NameNode -> EditLog -> DataNode",
        "Source -> Channel -> Sink",
        "Mapper -> Shuffle -> Reducer",
        "Crawler -> Inverted Index -> Cosine"
      ],
      ans: 1,
      exp: "A Flume agent connects a Source (receives event stream) to a passive Channel (memory/disk buffer) drained by a Sink (writes to HDFS/HBase)."
    },
    {
      type: "mcq",
      q: "16. Why should production pipelines choose a Flume 'File Channel' instead of a 'Memory Channel' for critical log ingestion?",
      hint: "What happens if the Flume process crashes mid-flight?",
      options: [
        "Memory Channel cannot read Syslog events",
        "Memory Channel is volatile and loses buffered events on crash, whereas File Channel persists them to a durable disk write-ahead log (WAL)",
        "File Channel skips HDFS sinks",
        "Memory Channel enforces Schema-on-Write"
      ],
      ans: 1,
      exp: "File Channel trades slight disk latency for crash-safe durability across restarts."
    },
    {
      type: "mcq",
      q: "17. How does Apache Flume guarantee transactional reliability between Source, Channel, and Sink?",
      hint: "When does an event actually leave the Channel?",
      options: [
        "It deletes events immediately on Source arrival",
        "Events stay inside the Channel until the downstream Sink explicitly confirms transaction commit to HDFS/next hop",
        "It sends UDP broadcasts with zero ACKs",
        "It relies on Secondary NameNode"
      ],
      ans: 1,
      exp: "Two separate transactions (put into Channel + take/commit from Channel) ensure zero silent event drops."
    },
    {
      type: "mcq",
      q: "18. Which MapReduce phases does 'sqoop import' execute when copying a MySQL table into HDFS?",
      hint: "Does copying table slices require sorting/combining keys across a Reducer?",
      options: [
        "Only Map phase (Map-only job; zero Reducers!)",
        "Only Reduce phase",
        "Three sequential Reducers",
        "Neither Map nor Reduce; NameNode copies JDBC rows"
      ],
      ans: 0,
      exp: "Sqoop launches parallel Map-only JDBC tasks split by primary key ranges (--split-by), writing directly to HDFS without any Shuffle/Reduce overhead."
    },
    {
      type: "mcq",
      q: "19. When choosing between Apache Flume and Apache Sqoop, which task strictly requires Sqoop?",
      hint: "Structured bidirectional RDBMS table dumps vs. streaming web clicklogs.",
      options: [
        "Streaming continuous Apache web server error logs over TCP",
        "Parallel batch import of a 500M-row PostgreSQL table (plus exporting Gold KPI aggregates back to SQL)",
        "Tailing real-time IoT tweets",
        "Archiving small HDFS files into HAR"
      ],
      ans: 1,
      exp: "Sqoop ('SQL-to-Hadoop') handles structured JDBC imports and reverse exports; Flume handles continuous streaming event/log flows."
    },
    {
      type: "mcq",
      q: "20. In Apache Sqoop, what does flag '--split-by <column>' determine?",
      hint: "How multiple mappers avoid all reading the exact same rows!",
      options: [
        "The HDFS block compression codec",
        "Which column's min..max boundary is partitioned across parallel mappers so each reads a disjoint SQL slice",
        "The Flume sink timeout",
        "Password encryption salt"
      ],
      ans: 1,
      exp: "Sqoop queries MIN(col) and MAX(col) first to assign disjoint WHERE range slices to each parallel JDBC mapper."
    },
    {
      type: "mcq",
      q: "21. Why does storing millions of tiny 2 KB files natively cause HDFS clusters to stall or crash?",
      hint: "Every single file and block occupies RAM inside one central JVM process.",
      options: [
        "DataNode disks reject files smaller than 1 MB",
        "Every file + block consumes ~300 bytes of NameNode RAM, rapidly exhausting NameNode JVM Heap and degrading RPC latency",
        "Small files disable CRC32 checksums",
        "Small files bypass Rack Awareness"
      ],
      ans: 1,
      exp: "NameNode RAM holds metadata for every file and block; 50M tiny files can exhaust 15 GB+ NameNode Heap even with tiny total disk usage."
    },
    {
      type: "mcq",
      q: "22. How does a Hadoop Archive (HAR) relieve NameNode memory exhaustion?",
      hint: "Think bundling + internal index files.",
      options: [
        "It deletes half of the small files automatically",
        "It packs millions of tiny files into large 'part-N' HDFS files plus '_index' and '_masterindex', slashing NameNode file entries dramatically",
        "It moves files into Secondary NameNode RAM",
        "It streams files through Flume Memory Channels"
      ],
      ans: 1,
      exp: "NameNode tracks only a few big part/index files in RAM, while apps still address inner files cleanly via har:/// URIs."
    },
    {
      type: "mcq",
      q: "23. Which limitation applies directly to Hadoop Archives (HAR)?",
      hint: "Can you append a single new 5 KB file into an existing .har archive later?",
      options: [
        "HAR files automatically delete original files before finishing",
        "HAR files are immutable (cannot append new files later without recreating) and add a 2-step index lookup overhead without auto-compression",
        "HAR files cannot store text files",
        "HAR files bypass DataNode storage completely"
      ],
      ans: 1,
      exp: "Once built, a HAR file cannot be appended incrementally, reading requires traversing _masterindex -> _index -> part-N, and HAR does not compress data itself."
    },
    {
      type: "mcq",
      q: "24. What does `hdfs fsck /path -files -blocks -locations` diagnose cleanly?",
      hint: "Filesystem check inspecting blocks, missing replicas, and corrupt nodes.",
      options: [
        "MySQL foreign key joins",
        "HDFS file health, exact block IDs, replica counts, rack/DataNode host locations, and corrupt/under-replicated blocks",
        "SparkML accuracy",
        "Linux kernel CPU temperature"
      ],
      ans: 1,
      exp: "`hdfs fsck` verifies file health across DataNodes, reporting missing, under-replicated, or corrupt blocks and exact host locations."
    },
    {
      type: "mcq",
      q: "25. Why does HDFS wait ~10.5 minutes (default ~630 seconds) before declaring a silent DataNode DEAD and scheduling re-replication?",
      hint: "Avoid expensive GB-scale replication storms on brief 5-second GC pauses or switch hiccups!",
      options: [
        "Because TCP takes 10 minutes per packet",
        "So brief network blips or JVM garbage-collection pauses do not trigger massive unnecessary petabyte re-replication storms",
        "Because Secondary NameNode runs every 10 minutes",
        "Because 128 MB blocks require 10 minutes per CRC"
      ],
      ans: 1,
      exp: "Waiting for missed heartbeats + recheck intervals balances fast failover against avoiding false-alarm network replication floods."
    },
    {
      type: "num",
      q: "26. (Numerical — Logical Block Count) How many logical HDFS blocks are created for a 700 MB file when HDFS block size is 128 MB?",
      hint: "ceil(700 / 128).",
      ans: ["6", "6.0"],
      exp: "5 full 128 MB blocks = 640 MB, plus 1 partial 6th block of 60 MB -> 6 logical blocks."
    },
    {
      type: "num",
      q: "27. (Numerical — Tail Block Disk Size) For that same 700 MB file (128 MB block size), how many MEGABYTES (MB) does the 6th partial block physically occupy on a single DataNode?",
      hint: "700 - (5 * 128); HDFS does not pad empty tail space!",
      ans: ["60", "60mb"],
      exp: "700 - 640 = 60 MB physically stored (no wasted empty zero-padding)."
    },
    {
      type: "num",
      q: "28. (Numerical — Physical Footprint with RF=3) Continuing Q26/Q27, what TOTAL physical disk space (in MB) does the 700 MB file occupy across the cluster under default Replication Factor RF = 3?",
      hint: "700 MB * 3 replicas.",
      ans: ["2100", "2100mb", "2,100"],
      exp: "Each block replica takes its exact byte length * 3 -> 700 * 3 = 2,100 MB total."
    },
    {
      type: "num",
      q: "29. (Numerical — Small-Files NameNode RAM) Assume each tiny HDFS file uses 300 bytes of NameNode RAM (150 B file metadata + 150 B block metadata). How many MEGABYTES (SI: 1 MB = 10^6 B) of NameNode RAM are burned by storing 5,000,000 tiny 2 KB files?",
      hint: "(5,000,000 * 300) / 1,000,000.",
      ans: ["1500", "1500mb", "1,500"],
      exp: "5,000,000 * 300 = 1,500,000,000 bytes = 1,500 MB (1.5 GB) of NameNode RAM!"
    },
    {
      type: "num",
      q: "30. (Numerical — Erasure Coding Storage) How many TERABYTES (TB) of physical storage are required for 200 TB of logical data under Hadoop 3.x Erasure Coding RS(6,3) [multiplier = (6+3)/6 = 1.5x]?",
      hint: "200 * 1.5.",
      ans: ["300", "300tb"],
      exp: "RS(6,3) stores 6 data blocks + 3 parity blocks per stripe = 1.5x logical size -> 200 * 1.5 = 300 TB."
    },
    {
      type: "num",
      q: "31. (Numerical — Erasure Coding Savings%) Compared against classic RF = 3 (which needs 600 TB for 200 TB logical data), what PERCENTAGE (%) of physical disk space is SAVED by using RS(6,3) (300 TB)?",
      hint: "((600 - 300) / 600) * 100.",
      ans: ["50", "50%", "50.0"],
      exp: "(600 - 300) / 600 = 0.50 = 50% storage space saved!"
    },
    {
      type: "num",
      q: "32. (Numerical — Dead DataNode Timeout) Using HDFS's default formula TimeToDead = 2 * heartbeat.recheck.interval (300 s) + 10 * heartbeat.interval (3 s), after how many total SECONDS is an unreachable DataNode declared DEAD?",
      hint: "(2 * 300) + (10 * 3).",
      ans: ["630", "630s", "630sec"],
      exp: "600 + 30 = 630 seconds (10 minutes 30 seconds)."
    },
    {
      type: "num",
      q: "33. (Numerical — Sqoop Mapper Split) Running `sqoop import --num-mappers 5 --split-by id` across a contiguous primary key range id = 1..500,000 assigns how many rows to EACH mapper?",
      hint: "500,000 / 5.",
      ans: ["100000", "100,000"],
      exp: "500,000 / 5 = 100,000 contiguous IDs per parallel JDBC mapper."
    }
  ];

  if (window.StudyUnit) {
    window.StudyUnit.initPracticeReveal();
    window.StudyUnit.initCopyCode();
    window.StudyUnit.mountQuiz({
      questions: UNIT3_QUIZ,
      scoreBadgeId: "score-unit-3",
      namePrefix: "irbdu3q",
      idPrefix: "irbdu3",
      scoreMode: "count",
      checkLabel: "Check All Answers",
      resetLabel: "Restart Full Quiz",
      hintBtnText: "Show Hint",
      numPlaceholder: "Enter exact value..."
    });
  }
})();
