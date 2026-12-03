/* ==========================================================================
   SQL & DBMS INTERVIEW — SELF-TEST QUIZ ENGINE (40 INTERVIEW MCQs)
   Pure client-side static JS (no external deps, works offline via file:// and Vercel)
   ========================================================================== */
(function () {
  "use strict";

  const SQLDBMS_QUIZ = [
    {
      type: "mcq",
      q: "1. In the ANSI/SPARC 3-Schema Architecture, adding a new B+ Tree index or moving database files onto faster NVMe disks without rewriting SQL queries demonstrates which property?",
      hint: "Does changing disk organization alter table definitions or application queries?",
      options: [
        "Logical Data Independence",
        "Physical Data Independence",
        "Referential Integrity",
        "Lossless-Join Preservation"
      ],
      ans: 1,
      exp: "Physical Data Independence allows storage layouts, indexes, and hardware placement to change without requiring changes to logical schemas or SQL queries."
    },
    {
      type: "mcq",
      q: "2. Why do random UUIDv4 Primary Keys often hurt MySQL InnoDB insert throughput compared to sequential BIGSERIAL or time-ordered UUIDv7?",
      hint: "InnoDB tables are physically clustered inside the Primary Key B+ Tree.",
      options: [
        "Random UUIDv4 keys insert into random cold leaf pages, causing frequent 50% B+ Tree page splits and Buffer Pool cache misses",
        "MySQL forbids VARCHAR primary keys",
        "UUIDv4 keys bypass ACID transactions",
        "Sequential IDs automatically disable foreign keys"
      ],
      ans: 0,
      exp: "Sequential keys append smoothly at the rightmost leaf page of a clustered B+ Tree, whereas random UUIDv4 keys scatter writes across random disk pages."
    },
    {
      type: "mcq",
      q: "3. Which statement about DELETE, TRUNCATE, and DROP is strictly accurate across relational databases?",
      hint: "Compare row-level DML logging against fast page deallocation and full schema removal.",
      options: [
        "TRUNCATE runs row-level ON DELETE triggers identically to DELETE",
        "DELETE removes rows one-by-one logging every row in WAL/Undo; TRUNCATE deallocates table data pages cleanly while keeping schema; DROP removes schema and indexes permanently",
        "DROP preserves foreign key indexes while deleting rows only",
        "TRUNCATE scans B+ Tree secondary indexes individually slower than DELETE"
      ],
      ans: 1,
      exp: "DELETE is row-level DML supporting WHERE predicates and triggers; TRUNCATE is fast page-deallocating DDL keeping table definition; DROP deletes the entire object."
    },
    {
      type: "mcq",
      q: "4. An e-commerce order stores products purchased in 2025. Six months later the product price rises, and historical invoices suddenly show the wrong higher price. What design change fixes this permanently?",
      hint: "Is historical purchase price dependent on live catalog updates or the order moment?",
      options: [
        "Delete historical rows monthly",
        "Store unit_price_at_purchase directly on order_items as an immutable point-in-time snapshot column",
        "Disable Foreign Keys on order_items",
        "Convert all prices to floating-point FLOAT columns"
      ],
      ans: 1,
      exp: "Capturing unit_price_at_purchase on order_items models the true functional dependency on the order timestamp and prevents catalog edits from rewriting historical invoices."
    },
    {
      type: "mcq",
      q: "5. Given relation R(A, B, C, D) with FDs AB -> C and C -> D (Primary Key = AB), why is R stuck in 2NF instead of 3NF?",
      hint: "Look closely at AB -> C -> D between two non-key columns.",
      options: [
        "Because B -> D is a partial dependency",
        "Because C -> D is a Transitive Dependency where non-superkey C determines non-prime D",
        "Because AB cannot be a Primary Key",
        "Because R contains a multivalued array"
      ],
      ans: 1,
      exp: "No non-prime column depends on half of AB (so 2NF holds), yet non-key C determines non-prime D transitively—violating 3NF until decomposed into (A,B,C) and (C,D)."
    },
    {
      type: "mcq",
      q: "6. Relation Enroll(Student, Course, Instructor) satisfies FDs { (Student, Course) -> Instructor, Instructor -> Course }. Why does it satisfy 3NF yet fail BCNF?",
      hint: "Check whether Course in Instructor -> Course is a Prime Attribute.",
      options: [
        "Instructor -> Course has prime RHS Course (allowed in 3NF), yet LHS Instructor is NOT a Superkey (forbidden in BCNF)",
        "It violates 1NF because Student names repeat",
        "It lacks a Candidate Key",
        "3NF is strictly stricter than BCNF"
      ],
      ans: 0,
      exp: "Candidate Keys are (Student, Course) and (Student, Instructor), making Course prime so 3NF passes, whereas BCNF rejects any determinant LHS that is not a full Superkey."
    },
    {
      type: "mcq",
      q: "7. Decomposing relation R into R1 and R2 guarantees a Lossless Join IF AND ONLY IF which condition holds?",
      hint: "Check the intersection attributes (R1 intersect R2).",
      options: [
        "R1 and R2 contain the exact same number of columns",
        "The common intersection columns (R1 intersect R2) form a Superkey of either R1 OR R2",
        "Both tables contain no nullable fields",
        "Every column appears on a right-hand side"
      ],
      ans: 1,
      exp: "When the shared attribute set uniquely identifies rows (Superkey) in at least one sub-relation, joining R1 and R2 produces zero spurious fake tuples."
    },
    {
      type: "mcq",
      q: "8. Following logical SQL execution order, why does SELECT salary * 1.1 AS adjusted FROM emp WHERE adjusted > 50000 raise an 'unknown column adjusted' error?",
      hint: "Which clause evaluates earlier: SELECT or WHERE?",
      options: [
        "Arithmetic operators are banned in SELECT",
        "Step 2 (WHERE) evaluates BEFORE Step 5 (SELECT), so the alias adjusted does not exist yet during filtering",
        "WHERE only parses INTEGER columns",
        "DISTINCT strips SELECT aliases automatically"
      ],
      ans: 1,
      exp: "SQL executes FROM/JOIN -> WHERE -> GROUP BY -> HAVING -> SELECT/WINDOW -> DISTINCT -> ORDER BY -> LIMIT, so SELECT expressions are unavailable inside WHERE."
    },
    {
      type: "mcq",
      q: "9. Table Orders(customer_id) contains values [1, 2, NULL]. Why does SELECT name FROM Customers WHERE id NOT IN (SELECT customer_id FROM Orders) return 0 rows cleanly instead of unmatched customers?",
      hint: "Expand NOT IN using Three-Valued Logic (3VL) with NULL.",
      options: [
        "Subqueries disallow PRIMARY KEY columns",
        "id NOT IN (1, 2, NULL) expands to id != 1 AND id != 2 AND id != NULL, evaluating to UNKNOWN for every row",
        "Orders lacks a GROUP BY clause",
        "SELECT triggers an automatic INNER JOIN"
      ],
      ans: 1,
      exp: "Comparing any value to NULL yields UNKNOWN; in an AND chain that poisons every row! Always replace NOT IN on nullable subqueries with NOT EXISTS."
    },
    {
      type: "mcq",
      q: "10. A query joins Departments d LEFT JOIN Employees e ON d.id = e.dept_id and filters WHERE e.status = 'ACTIVE'. What silently happens to empty departments with zero employees?",
      hint: "What value sits in e.status for an unmatched department row right after LEFT JOIN?",
      options: [
        "They remain in output with NULL employee count",
        "They are silently dropped (turning the LEFT JOIN into an INNER JOIN) because NULL = 'ACTIVE' fails WHERE",
        "Postgres throws a Foreign Key error",
        "All employees duplicate twice"
      ],
      ans: 1,
      exp: "Right-table filters placed inside WHERE reject the NULL rows produced by LEFT JOIN; move optional right filters into the JOIN's ON clause."
    },
    {
      type: "mcq",
      q: "11. When counting matched employees per department after FROM departments d LEFT JOIN employees e ON d.id = e.dept_id GROUP BY d.id, why should the SELECT use COUNT(e.id) instead of COUNT(*)?",
      hint: "What does COUNT(*) return for a department row carrying NULL in e.id?",
      options: [
        "COUNT(e.id) is always faster regardless of NULLs",
        "COUNT(*) counts the padded left row itself returning 1 for an empty department, whereas COUNT(e.id) ignores NULLs and accurately returns 0",
        "COUNT(*) crashes on NULL columns",
        "GROUP BY ignores COUNT(*)"
      ],
      ans: 1,
      exp: "COUNT(*) counts every resulting grouped row (emitting 1 for unmatched LEFT JOIN rows); COUNT(e.id) ignores NULL right keys and accurately produces 0."
    },
    {
      type: "mcq",
      q: "12. Table A holds 3 identical rows with k = 1, and Table B holds 4 identical rows with k = 1. How many rows does SELECT * FROM A INNER JOIN B ON A.k = B.k emit?",
      hint: "Duplicates multiply cleanly across equijoins.",
      options: ["3 rows", "4 rows", "7 rows", "12 rows"],
      ans: 3,
      exp: "Each of the 3 matching rows in A pairs with all 4 matching rows in B, yielding 3 x 4 = 12 output rows."
    },
    {
      type: "mcq",
      q: "13. Given tied scores [95, 95, 88], what ranking sequence does DENSE_RANK() OVER (ORDER BY score DESC) assign?",
      hint: "No gaps after equal ties.",
      options: ["1, 2, 3", "1, 1, 3", "1, 1, 2", "1, 2, 2"],
      ans: 2,
      exp: "ROW_NUMBER() yields 1,2,3; RANK() skips to 1,1,3; DENSE_RANK() assigns equal ranks with zero skipped numbers: 1,1,2."
    },
    {
      type: "mcq",
      q: "14. Why does LAST_VALUE(amount) OVER (ORDER BY day) commonly surprise developers by returning the current row's amount instead of the partition's final row?",
      hint: "Inspect the hidden default Window Frame whenever ORDER BY is present.",
      options: [
        "LAST_VALUE ignores ORDER BY",
        "Default frame is RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW—ending right at the current row until extended to UNBOUNDED FOLLOWING",
        "Window functions run before WHERE",
        "ORDER BY reverses rows silently"
      ],
      ans: 1,
      exp: "Supplying ORDER BY inside OVER() triggers a default window frame ending at CURRENT ROW; declare ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING to see the final row."
    },
    {
      type: "mcq",
      q: "15. In the Recursive CTE syntax WITH RECURSIVE Tree AS (...), which two mandatory components must exist paired cleanly with UNION ALL?",
      hint: "Base starting case + iterative self-reference + stopping guard.",
      options: [
        "Two GROUP BY clauses",
        "A non-recursive Anchor Member (base rows) combined with a Recursive Member querying Tree itself until returning zero rows",
        "An INNER JOIN followed by TRUNCATE",
        "Two WINDOW definitions"
      ],
      ans: 1,
      exp: "Recursive CTEs seed results with an Anchor SELECT and repeatedly execute the Recursive SELECT against newly added rows until empty (with depth guards for cyclic data)."
    },
    {
      type: "mcq",
      q: "16. In the classic 'Consecutive Dates / Streaks' SQL interview problem, why does grouping by (login_date - ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY login_date)) work cleanly?",
      hint: "Watch how both date and ROW_NUMBER increment by 1 across uninterrupted consecutive days.",
      options: [
        "It deletes missing gaps from the table automatically",
        "Whenever consecutive dates step by +1 simultaneously with ROW_NUMBER +1, their difference stays an identical constant island key for the entire streak",
        "ROW_NUMBER sorts dates lexicographically",
        "Modulo arithmetic hashes dates to zeros"
      ],
      ans: 1,
      exp: "Dates [Jan 5, Jan 6, Jan 7] minus [1, 2, 3] all map to anchor Jan 4; a missed day jumps straight to a different constant anchor cleanly grouping streaks."
    },
    {
      type: "mcq",
      q: "17. When computing a month-over-month growth % via (curr - prev) / prev, which SQL helper cleanly prevents runtime division-by-zero crashes if prev = 0?",
      hint: "Convert zero denominators gracefully to NULL before dividing.",
      options: ["COALESCE(prev, 0)", "NULLIF(prev, 0)", "DISTINCT(prev)", "CAST(prev AS VARCHAR)"],
      ans: 1,
      exp: "NULLIF(prev, 0) returns NULL whenever prev equals 0, causing the division to evaluate cleanly to NULL rather than throwing a divide-by-zero exception."
    },
    {
      type: "mcq",
      q: "18. Why is Materialized View querying dramatically faster than standard Views for complex BI aggregations, and what is its operational trade-off?",
      hint: "Stored query text vs precomputed physical snapshot.",
      options: [
        "Views skip ACID rules entirely",
        "Materialized Views persist precomputed rows on disk for instant O(1) reads, at the trade-off of becoming stale until refreshed",
        "Standard Views lock the whole DB for 1 hour",
        "Materialized Views forbid indexes"
      ],
      ans: 1,
      exp: "Standard Views run underlying joins fresh every read; Materialized Views save results physically on disk for fast reads yet require scheduled or concurrent refreshes."
    },
    {
      type: "mcq",
      q: "19. What structural property makes B+ Trees superior to binary trees and standard B-Trees for relational range queries (e.g., WHERE price BETWEEN 100 AND 500)?",
      hint: "Routing-only upper nodes + horizontal pointers at bottom level.",
      options: [
        "B+ Trees omit sorting altogether",
        "Upper nodes pack hundreds of routing keys only (3–4 levels for 100M rows) while Leaf Pages connect horizontally via doubly-linked pointers for sequential scans",
        "Every internal node holds complete row payloads directly",
        "B+ Trees guarantee zero disk usage"
      ],
      ans: 1,
      exp: "High branching fanout minimizes tree depth, and doubly-linked leaves allow fast linear range scanning once the lower boundary is located."
    },
    {
      type: "mcq",
      q: "20. Given composite index INDEX(tenant_id, status, created_at), which query condition CANNOT efficiently use this index due to the Leftmost Prefix Rule?",
      hint: "Check which query omits the leftmost column or puts a range before equality.",
      options: [
        "WHERE tenant_id = 5",
        "WHERE tenant_id = 5 AND status = 'OPEN'",
        "WHERE status = 'OPEN' AND created_at > '2026-01-01'",
        "WHERE tenant_id = 5 AND status = 'OPEN' AND created_at > '2026-01-01'"
      ],
      ans: 2,
      exp: "Skipping leading column tenant_id makes entries for status='OPEN' scatter across every tenant subtree, forcing a full scan instead of an index seek."
    },
    {
      type: "mcq",
      q: "21. A frequent query executes WHERE org_id = 12 AND created_at >= '2026-01-01' AND status = 'PAID'. What optimal composite column order maximizes B+ Tree index filtering?",
      hint: "Equality columns first, range/inequality columns last!",
      options: [
        "INDEX(created_at, org_id, status)",
        "INDEX(org_id, status, created_at)",
        "INDEX(created_at, status, org_id)",
        "Three separate boolean indexes"
      ],
      ans: 1,
      exp: "Equality predicates (org_id, status) narrow exact index prefixes first so the trailing range column (created_at) scans one contiguous slice."
    },
    {
      type: "mcq",
      q: "22. How does a Covering Index (CREATE INDEX ... ON orders(user_id) INCLUDE (total_cents)) eliminate random table heap I/O during SELECT total_cents FROM orders WHERE user_id = 7?",
      hint: "Where does the engine find total_cents?",
      options: [
        "It deletes older orders automatically",
        "It places total_cents directly inside index leaf entries, allowing an Index-Only Scan without visiting main table heap pages",
        "It converts B+ Trees into Hash Maps",
        "It bypasses the Buffer Pool completely"
      ],
      ans: 1,
      exp: "When all SELECT and WHERE columns reside inside the index structure (and Postgres visibility map confirms all-visible pages), disk heap lookups are completely skipped."
    },
    {
      type: "mcq",
      q: "23. When indexing a multi-million-row jobs table where 99.5% of rows are 'COMPLETED' and workers poll only status = 'PENDING', which index minimizes RAM footprint & write overhead?",
      hint: "Filter index membership directly with a predicate.",
      options: [
        "Full Composite Index on all 12 columns",
        "A Partial Index: CREATE INDEX idx_pending ON jobs(created_at) WHERE status = 'PENDING'",
        "A Clustered UUIDv4 Index on job description text",
        "No index at all"
      ],
      ans: 1,
      exp: "Partial indexes skip the 99.5% historical completed rows completely, fitting the active queue tightly into Buffer Pool RAM while lowering write maintenance cost."
    },
    {
      type: "mcq",
      q: "24. Which SQL WHERE clause silently prevents using a standard B+ Tree index on users(email VARCHAR)?",
      hint: "Function wrappers, leading wildcards, and implicit type mismatches break SARGability.",
      options: [
        "WHERE email = 'alice@site.com'",
        "WHERE email LIKE 'alice%'",
        "WHERE LOWER(email) = 'alice@site.com' (without an expression index)",
        "WHERE email IN ('a@x.com', 'b@x.com')"
      ],
      ans: 2,
      exp: "Calling LOWER() around an indexed column hides raw sorted strings behind a per-row function call, forcing a full scan unless an expression index on LOWER(email) exists."
    },
    {
      type: "mcq",
      q: "25. In PostgreSQL EXPLAIN ANALYZE output, seeing 'rows=12' estimated yet 'actual rows=840000' alongside a slow Nested Loop points directly to what immediate fix?",
      hint: "The Cost-Based Optimizer relies on sampled histograms & counts.",
      options: [
        "Switch Primary Key to VARCHAR",
        "Run ANALYZE on the tables to refresh stale planner statistics",
        "Replace INNER JOIN with CROSS JOIN",
        "Disable WAL logging permanently"
      ],
      ans: 1,
      exp: "Stale statistics mislead the optimizer into misestimating join cardinality dramatically; running ANALYZE restores accurate row histograms so it selects Hash/Merge Joins cleanly."
    },
    {
      type: "mcq",
      q: "26. Which physical JOIN algorithm builds an in-memory hash table on the smaller relation and streams the larger table through it in O(M + N) time when no indexes exist?",
      hint: "Dominates large unsorted equality joins when work_mem RAM fits.",
      options: ["Nested Loop Join", "Hash Join", "Cartesian Cross Join", "Index-Only Merge"],
      ans: 1,
      exp: "Hash Join avoids quadratic scanning cleanly on large unindexed equality joins, as long as the build-side hash table fits cleanly inside work_mem."
    },
    {
      type: "mcq",
      q: "27. Why does deep OFFSET pagination (SELECT * FROM posts ORDER BY created_at DESC LIMIT 20 OFFSET 400000) degrade linearly, and how does Keyset Pagination solve it?",
      hint: "OFFSET cannot teleport past skipped rows cleanly.",
      options: [
        "OFFSET crashes after row 1000",
        "OFFSET scans and discards 400,020 rows before returning 20; Keyset seeks directly via WHERE (created_at, id) < (?, ?) in O(log N)",
        "LIMIT disables B+ Trees completely",
        "Keyset duplicates ties across every page"
      ],
      ans: 1,
      exp: "Keyset (cursor) pagination seeks directly to the previous boundary tuple in the B+ Tree, delivering constant sub-millisecond performance at any depth."
    },
    {
      type: "mcq",
      q: "28. Given schedule S: R1(A), R2(A), W1(A), W2(A) (two transactions read A first, then both overwrite A), how does the Precedence Graph test classify S?",
      hint: "Draw conflict edges T_i -> T_j on R-W conflicts.",
      options: [
        "Conflict Serializable (zero cycles)",
        "Not Conflict Serializable (contains cycle T1 <-> T2, causing a Lost Update anomaly)",
        "Deadlock-free Strict 2PL",
        "Guaranteed ACID Serializable"
      ],
      ans: 1,
      exp: "R2(A) before W1(A) adds edge T2 -> T1, and R1(A) before W2(A) adds T1 -> T2; a cycle proves S is not equivalent to any serial order."
    },
    {
      type: "mcq",
      q: "29. Which subtle concurrency anomaly occurs under MVCC Snapshot Isolation (REPEATABLE READ) when two transactions read the SAME valid state, see no conflict yet update TWO DIFFERENT rows, breaking a shared invariant?",
      hint: "Remember the classic On-Call Doctors example.",
      options: [
        "Dirty Read",
        "Write Skew (stopped by SERIALIZABLE or explicit parent/table locks)",
        "Index Fragmentation",
        "Cartesian Explosion"
      ],
      ans: 1,
      exp: "Snapshot Isolation detects write-write collisions on identical rows, NOT disjoint updates reading overlapping state; SERIALIZABLE (SSI) or FOR UPDATE locks prevent Write Skew."
    },
    {
      type: "mcq",
      q: "30. How do PostgreSQL Default Isolation (Read Committed) and MySQL InnoDB Default Isolation (Repeatable Read) differ cleanly?",
      hint: "Per-statement snapshots vs per-transaction snapshots.",
      options: [
        "Postgres Read Committed permits Dirty Reads",
        "Postgres Read Committed refreshes its MVCC snapshot on every single statement; MySQL Repeatable Read locks a consistent snapshot for the whole transaction plus uses Gap Locks on locking reads",
        "MySQL Repeatable Read bans concurrent SELECTs completely",
        "Both isolate identical anomalies equally"
      ],
      ans: 1,
      exp: "Postgres defaults to Read Committed (fresh snapshot per SQL statement); MySQL InnoDB defaults to Repeatable Read (single transaction snapshot + Next-Key Gap Locks against phantoms)."
    },
    {
      type: "mcq",
      q: "31. Under Multi-Version Concurrency Control (MVCC), why can a long-running reporting query read consistent snapshot totals without blocking live checkout UPDATE queries?",
      hint: "Readers look at immutable committed snapshots while writers append/chain versions.",
      options: [
        "Reporting queries bypass disk storage",
        "Writers keep prior committed versions alive via tuple xmin/xmax (Postgres) or Undo Logs (InnoDB) instead of blocking readers with table locks",
        "SELECT drops write transactions",
        "WAL deletes rows immediately on UPDATE"
      ],
      ans: 1,
      exp: "MVCC gives readers snapshot isolation via historical versions while writers update concurrently without readers and writers blocking one another."
    },
    {
      type: "mcq",
      q: "32. Twenty background job workers poll a PostgreSQL queue table concurrently. Which SQL clause lets each worker atomically claim the next unclaimed row without waiting on sibling workers?",
      hint: "Skip rows currently locked by another active transaction.",
      options: [
        "SELECT ... ORDER BY id LIMIT 1 READ UNCOMMITTED",
        "SELECT ... FROM jobs WHERE status = 'QUEUED' ORDER BY id LIMIT 1 FOR UPDATE SKIP LOCKED",
        "TRUNCATE TABLE jobs LIMIT 1",
        "GROUP BY status HAVING COUNT(*) = 1"
      ],
      ans: 1,
      exp: "FOR UPDATE SKIP LOCKED atomically locks an unlocked pending job and skips any row already claimed by concurrent workers."
    },
    {
      type: "mcq",
      q: "33. Service Thread A locks Account #10 then requests #20; simultaneously Thread B locks #20 then requests #10, causing a deadlock. What code change eliminates this deadlock cleanly forever?",
      hint: "Break Coffman's Circular Wait condition.",
      options: [
        "Lower isolation to READ UNCOMMITTED",
        "Enforce canonical deterministic lock ordering (always acquire locks sorted by ORDER BY id ASC: lower ID first!)",
        "Switch B+ Trees to Gin Indexes",
        "Retry forever without backoff"
      ],
      ans: 1,
      exp: "Locking multi-row sets consistently in ascending ID order makes circular Wait-For dependencies mathematically impossible."
    },
    {
      type: "mcq",
      q: "34. Why can PostgreSQL return COMMIT OK in sub-milliseconds via Write-Ahead Logging (WAL) without immediately writing scattered modified B+ Tree heap pages to disk?",
      hint: "Sequential append log + fsync vs slow random SSD page flushes.",
      options: [
        "WAL disables Durability completely",
        "Appending sequentially to WAL + calling fsync() guarantees crash recovery so modified Buffer Pool dirty pages can flush cleanly in batches later",
        "Commits skip SSD storage completely",
        "B+ Trees rewrite all indexes per commit"
      ],
      ans: 1,
      exp: "No-Force logging flushes sequential redo logs durably first, decoupling commit speed from random table/index page checkpoints."
    },
    {
      type: "mcq",
      q: "35. In ARIES Crash Recovery after sudden power loss, what do the three phases (Analysis -> Redo -> Undo) accomplish in order?",
      hint: "Scan state, repeat history forward, revert losers backward.",
      options: [
        "Delete logs -> Vacuum tables -> Rebuild schemas",
        "Analysis maps dirty pages/active TXs; Redo replays all logged events forward to crash instant; Undo rolls back uncommitted losers cleanly",
        "Undo committed TXs -> Drop indexes -> Format disk",
        "Flush cache -> Run ANALYZE -> Restart Replicas"
      ],
      ans: 1,
      exp: "ARIES repeats history cleanly from the checkpoint redo point forward before undoing incomplete uncommitted transactions using CLRs."
    },
    {
      type: "mcq",
      q: "36. In PostgreSQL MVCC, why does disabling Autovacuum on a high-churn table cause severe performance degradation and eventual emergency shutdown?",
      hint: "Dead tuple accumulation and 32-bit transaction counter wraparound.",
      options: [
        "Postgres deletes all B+ Trees after 1M rows",
        "Dead tuple versions accumulate causing massive heap bloat and slow scans, while un-frozen transaction IDs risk fatal XID Wraparound!",
        "Autovacuum creates read replicas",
        "VACUUM automatically shards databases"
      ],
      ans: 1,
      exp: "Autovacuum reclaims dead tuple slots left by UPDATE/DELETE MVCC copies and freezes aging XIDs so transaction wraparound never occurs."
    },
    {
      type: "mcq",
      q: "37. Why does placing PgBouncer in Transaction Pooling mode in front of PostgreSQL matter critically for serverless Node.js / Vercel backends?",
      hint: "Postgres opens ~10MB OS process per raw TCP connection.",
      options: [
        "PgBouncer encrypts SQL queries into JSON",
        "PgBouncer multiplexes thousands of short-lived client sockets cleanly across a small pool of persistent DB backends at COMMIT boundaries, preventing RAM exhaustion",
        "PgBouncer compiles SQL into WebAssembly",
        "Postgres disallows concurrent queries natively"
      ],
      ans: 1,
      exp: "Without pooling, thousands of serverless containers spawn thousands of heavyweight OS Postgres processes; Transaction Pooling recycles ~40 backends seamlessly."
    },
    {
      type: "mcq",
      q: "38. A user updates their profile name (routed to Primary DB) and redirects 40ms later to a page reading from an async Read Replica—seeing their old name! How is Read-Your-Own-Writes consistency preserved?",
      hint: "Avoid stale replica reads immediately after mutations by the same user.",
      options: [
        "Delete the Read Replica completely",
        "Route reads for that user to Primary briefly post-write (or wait until replica catches up to user's LSN token)",
        "Switch all queries to CROSS JOIN",
        "Use TRUNCATE instead of UPDATE"
      ],
      ans: 1,
      exp: "Short-window primary pinning or checking replication LSN ensures users immediately observe their own mutations without sacrificing read replica scale globally."
    },
    {
      type: "mcq",
      q: "39. In a Dynamo-style leaderless store with N = 5 replicas, Write Quorum W = 3, and Read Quorum R = 3, what does W + R > N guarantee?",
      hint: "Set overlap (3 + 3 > 5).",
      options: [
        "Zero network latency anywhere on Earth",
        "The read set and write set overlap by at least 1 replica holding the latest timestamped version (Strong Consistency Quorum)",
        "Only 1 copy exists on disk",
        "SQL JOINs execute without indexes"
      ],
      ans: 1,
      exp: "Whenever W + R > N, every read intersects with at least one replica that acknowledged the newest write."
    },
    {
      type: "mcq",
      q: "40. Why do OLAP analytics warehouses (ClickHouse / BigQuery / Parquet) execute 'SELECT SUM(revenue) FROM billion_sales' dramatically faster than Postgres row stores?",
      hint: "Compare disk blocks fetched per row vs per column.",
      options: [
        "OLAP skips checking numbers accurately",
        "Columnar storage reads ONLY the contiguous revenue column blocks with heavy RLE compression, ignoring all 40 other columns completely",
        "Columnar databases ban numeric integers",
        "OLAP always uses Nested Loop Joins"
      ],
      ans: 1,
      exp: "Row stores read entire row blocks across disk; columnar engines project and compress only the queried column slices via vectorized scans."
    }
  ];

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  const startPanel = document.getElementById("quizStartPanel");
  const startBtn = document.getElementById("startQuizBtn");
  const quizMount = document.getElementById("quizMount");
  const scoreBadge = document.getElementById("score-sqldbms");
  let questionStatus = new Array(SQLDBMS_QUIZ.length).fill(null);

  function renderQuiz(onlyWrong) {
    const indices = [];
    for (let i = 0; i < SQLDBMS_QUIZ.length; i++) {
      if (!onlyWrong || questionStatus[i] === false) indices.push(i);
    }
    if (indices.length === 0) return;

    let html = "";
    indices.forEach((idx) => {
      const item = SQLDBMS_QUIZ[idx];
      html += `<div class="q-block" data-qidx="${idx}">`;
      html += `<div class="q-text">${esc(item.q)}</div>`;
      html += `<div class="q-opts">`;
      item.options.forEach((opt, oIdx) => {
        html += `<label class="q-opt"><input type="radio" name="sqldbmsq_${idx}" value="${oIdx}" /><span>${esc(opt)}</span></label>`;
      });
      html += `</div>`;
      html += `<div style="margin-top:0.5rem;"><button type="button" class="btn hint-btn" data-hint="${idx}" style="font-size:0.78rem; padding:0.24rem 0.58rem;">💡 Show Hint</button></div>`;
      html += `<div class="q-hint" id="sqldbmshint_${idx}">${esc(item.hint)}</div>`;
      html += `<div class="q-feedback" id="sqldbmsfb_${idx}"></div>`;
      html += `</div>`;
    });

    html += `
      <div class="quiz-actions">
        <button class="btn btn-primary" id="gradeQuizBtn" type="button">Check All Answers</button>
        <button class="btn is-hidden" id="retryWrongBtn" type="button">Retry Wrong Questions</button>
        <button class="btn" id="resetQuizBtn" type="button">Restart Quiz</button>
      </div>
    `;

    quizMount.innerHTML = html;
    quizMount.classList.remove("is-hidden");
    startPanel.classList.add("is-hidden");

    quizMount.querySelectorAll(".hint-btn").forEach((b) => {
      b.addEventListener("click", () => {
        const hEl = document.getElementById(`sqldbmshint_${b.dataset.hint}`);
        if (hEl) hEl.classList.toggle("show");
      });
    });

    document.getElementById("gradeQuizBtn").addEventListener("click", gradeQuiz);
    document.getElementById("retryWrongBtn").addEventListener("click", () => renderQuiz(true));
    document.getElementById("resetQuizBtn").addEventListener("click", () => {
      questionStatus = new Array(SQLDBMS_QUIZ.length).fill(null);
      scoreBadge.textContent = `In Progress (0 / ${SQLDBMS_QUIZ.length})`;
      renderQuiz(false);
    });
  }

  function gradeQuiz() {
    const blocks = Array.from(quizMount.querySelectorAll(".q-block"));
    blocks.forEach((blk) => {
      const idx = parseInt(blk.dataset.qidx, 10);
      const item = SQLDBMS_QUIZ[idx];
      const fb = document.getElementById(`sqldbmsfb_${idx}`);
      blk.classList.remove("is-right", "is-wrong");

      const picked = blk.querySelector(`input[name="sqldbmsq_${idx}"]:checked`);
      const ok = Boolean(picked && parseInt(picked.value, 10) === item.ans);

      questionStatus[idx] = ok;
      blk.classList.add(ok ? "is-right" : "is-wrong");
      fb.innerHTML = `${ok ? "<strong>✓ Correct!</strong> " : "<strong>✗ Incorrect.</strong> "}${esc(item.exp)}`;
      fb.classList.add("show");
    });

    const totalCorrect = questionStatus.filter((v) => v === true).length;
    const totalWrong = questionStatus.filter((v) => v === false).length;
    scoreBadge.textContent = `Score: ${totalCorrect} / ${SQLDBMS_QUIZ.length}`;
    const retryBtn = document.getElementById("retryWrongBtn");
    if (retryBtn) retryBtn.classList.toggle("is-hidden", totalWrong === 0);
  }

  if (startBtn && quizMount && startPanel) {
    startBtn.addEventListener("click", () => {
      scoreBadge.textContent = `In Progress (0 / ${SQLDBMS_QUIZ.length})`;
      renderQuiz(false);
    });
  }
})();
