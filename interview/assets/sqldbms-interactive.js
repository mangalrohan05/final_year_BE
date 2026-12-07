/* ==========================================================================
   SQL & DBMS FRESHER SDE INTERVIEW — SELF-TEST QUIZ ENGINE (30 MCQs)
   Pure client-side static JS (no external deps, works offline via file:// and Vercel)
   ========================================================================== */
(function () {
  "use strict";

  const SQLDBMS_QUIZ = [
    {
      type: "mcq",
      q: "1. What key rule strictly distinguishes a Candidate Key from a general Super Key?",
      hint: "A Super Key can hold unnecessary extra attributes; a Candidate Key cannot.",
      options: [
        "Candidate Keys allow NULL values",
        "A Candidate Key is a minimal Super Key containing zero unnecessary extra columns",
        "Super Keys apply only to NoSQL JSON stores",
        "Tables may hold only one Candidate Key"
      ],
      ans: 1,
      exp: "Every Candidate Key uniquely identifies rows minimally; one chosen Candidate Key becomes the Primary Key."
    },
    {
      type: "mcq",
      q: "2. Which command quickly empties all rows from a large table cleanly keeping its columns and schema intact without firing row-level DELETE triggers?",
      hint: "Compare DML row logging vs DDL page deallocation.",
      options: ["DROP TABLE", "DELETE FROM", "TRUNCATE TABLE", "ALTER TABLE"],
      ans: 2,
      exp: "TRUNCATE deallocates table data pages swiftly while keeping the empty table definition intact."
    },
    {
      type: "mcq",
      q: "3. Moving department_name (which depends on non-key dept_id rather than primary key emp_id) into a separate Departments table resolves which normal form?",
      hint: "Eliminating Transitive Dependency A -> B -> C.",
      options: ["1NF", "2NF", "3NF", "Unnormalized Form"],
      ans: 2,
      exp: "3NF eliminates transitive dependencies between non-key attributes, stopping update anomalies."
    },
    {
      type: "mcq",
      q: "4. Why does a SQL query fail with 'invalid column alias' when writing SELECT salary * 12 AS annual FROM Employees WHERE annual > 500000?",
      hint: "Remember exact database execution order: FROM -> WHERE -> ... -> SELECT -> ORDER BY.",
      options: [
        "SQL forbids multiplying integers",
        "WHERE executes BEFORE SELECT, so the alias 'annual' does not exist yet during WHERE filtering",
        "WHERE runs after ORDER BY",
        "AS aliases work only inside DROP statements"
      ],
      ans: 1,
      exp: "FROM and WHERE execute before SELECT creates column aliases; aliases work cleanly inside ORDER BY or outer CTEs."
    },
    {
      type: "mcq",
      q: "5. Which clause filters rows BEFORE grouping starts, and which filters aggregated group sums AFTER grouping?",
      hint: "Filtering active trades first vs checking departments with COUNT(*) > 5.",
      options: [
        "HAVING runs first, then WHERE",
        "WHERE filters raw rows before grouping; HAVING filters grouped aggregates after GROUP BY",
        "Both run only after LIMIT",
        "ORDER BY filters NULL groups"
      ],
      ans: 1,
      exp: "Always filter individual rows early in WHERE for performance, reserving HAVING for aggregate conditions."
    },
    {
      type: "mcq",
      q: "6. A table contains 5 rows with bonus values: [100, 200, NULL, NULL, 300]. What do COUNT(*) and COUNT(bonus) return respectively?",
      hint: "COUNT(*) includes NULL rows; COUNT(column) ignores NULL values.",
      options: ["5 and 5", "3 and 3", "5 and 3", "2 and 5"],
      ans: 2,
      exp: "COUNT(*) counts all 5 rows regardless of NULLs, whereas COUNT(bonus) counts only the 3 non-NULL values."
    },
    {
      type: "mcq",
      q: "7. Why is UNION ALL generally much faster than plain UNION when merging two non-overlapping archive tables?",
      hint: "Does appending rows require expensive duplicate scanning?",
      options: [
        "UNION ALL skips sorting/hashing for duplicate elimination and returns all stacked rows immediately",
        "UNION deletes disk indexes permanently",
        "UNION ALL ignores WHERE clauses",
        "UNION converts integers to text"
      ],
      ans: 0,
      exp: "UNION pays extra CPU/memory to remove duplicates; UNION ALL streams results directly without deduplication."
    },
    {
      type: "mcq",
      q: "8. Table A holds IDs [1, 1, NULL] and Table B holds IDs [1, NULL]. How many rows return from A INNER JOIN B ON A.id = B.id?",
      hint: "NULL never equals NULL inside SQL JOIN predicates!",
      options: ["3 rows", "2 rows", "5 rows", "4 rows"],
      ans: 1,
      exp: "Only the two 1s in A match the single 1 in B (2 x 1 = 2 rows). NULL = NULL evaluates UNKNOWN and never joins."
    },
    {
      type: "mcq",
      q: "9. Why does adding WHERE Orders.amount > 100 silently break a LEFT JOIN Customers -> Orders intended to show customers with zero orders?",
      hint: "Customers without orders hold NULL inside Orders.amount.",
      options: [
        "Orders.amount becomes NULL for unmatched rows, so WHERE Orders.amount > 100 drops them and converts it into an INNER JOIN",
        "LEFT JOIN forbids WHERE clauses globally",
        "NULL > 100 returns TRUE",
        "Database engines crash on NULL comparisons"
      ],
      ans: 0,
      exp: "Move Right-table filters cleanly into the LEFT JOIN ... ON condition so unmatched Left customers stay visible."
    },
    {
      type: "mcq",
      q: "10. Which pattern accurately finds all Customers who have NEVER placed any order, safely handling NULL values?",
      hint: "Anti-Join or EXISTS pattern (never blind NOT IN on nullable columns).",
      options: [
        "WHERE customer_id NOT IN (SELECT nullable_cust_id FROM Orders)",
        "Customers LEFT JOIN Orders ON ... WHERE Orders.order_id IS NULL",
        "CROSS JOIN Orders",
        "GROUP BY customer_id HAVING COUNT(*) = 1"
      ],
      ans: 1,
      exp: "LEFT JOIN + IS NULL (or NOT EXISTS) stays immune to NULL values returning inside subquery sets."
    },
    {
      type: "mcq",
      q: "11. Suppose employee salaries are [100, 90, 90, 80]. Which ranking function assigns [1, 2, 2, 3] so WHERE rnk = 2 cleanly catches both tied 90k salaries?",
      hint: "Compare gapless tie ranking vs RANK (1,2,2,4) vs ROW_NUMBER (1,2,3,4).",
      options: ["ROW_NUMBER()", "RANK()", "DENSE_RANK()", "NTILE(2)"],
      ans: 2,
      exp: "DENSE_RANK leaves zero gaps after ties, making WHERE rnk = N clean and reliable for Nth Highest problems."
    },
    {
      type: "mcq",
      q: "12. Which SQL window clause calculates a cumulative running deposit balance for each investor account ordered by transaction date without collapsing rows?",
      hint: "Partition by account, order chronologically inside OVER().",
      options: [
        "GROUP BY account_id",
        "SUM(amount) OVER (PARTITION BY account_id ORDER BY tx_date, tx_id)",
        "HAVING SUM(amount) > 0",
        "ORDER BY amount DESC LIMIT 1"
      ],
      ans: 1,
      exp: "SUM() OVER (PARTITION BY ... ORDER BY ...) computes running balances row by row per account cleanly."
    },
    {
      type: "mcq",
      q: "13. How does a query compare today's daily fund NAV price against the previous trading day's NAV price inside one SELECT without self-joining?",
      hint: "Window offset function looking backward 1 row.",
      options: ["LAG(nav_price) OVER (PARTITION BY fund_id ORDER BY nav_date)", "ROW_NUMBER()", "COALESCE(nav_price)", "UNION ALL"],
      ans: 0,
      exp: "LAG() reads the preceding row within the partition cleanly, enabling instant day-over-day diffs."
    },
    {
      type: "mcq",
      q: "14. In a bank transfer (Debit A -> Credit B), a crash occurs right after Debit succeeds and before Credit writes. Which ACID guarantee undoes the Debit automatically?",
      hint: "All-or-nothing transaction property.",
      options: ["Durability", "Atomicity", "Consistency", "Sharding"],
      ans: 1,
      exp: "Atomicity treats the entire transfer as a single indivisible unit: commit completely or roll back completely."
    },
    {
      type: "mcq",
      q: "15. Reading temporary money modified by another transaction BEFORE it rolls back is called which concurrency bug?",
      hint: "Reading uncommitted draft state.",
      options: ["Phantom Read", "Dirty Read", "Deadlock", "Index Split"],
      ans: 1,
      exp: "Dirty Reads occur under Read Uncommitted isolation and disappear at Read Committed and higher levels."
    },
    {
      type: "mcq",
      q: "16. Transaction 1 locks Account 101 and asks for Account 205; Transaction 2 holds Account 205 and asks for Account 101. What happens, and how does code prevent it?",
      hint: "Circular wait condition resolved cleanly via sorted lock ordering.",
      options: [
        "Deadlock occurs (engine aborts one victim); prevent by always locking lower account_id first across all code",
        "Both queries finish faster automatically",
        "Databases convert deadlocks to NoSQL",
        "Deleting Primary Keys removes deadlocks"
      ],
      ans: 0,
      exp: "Consistent ascending resource lock ordering eliminates circular lock cycles cleanly."
    },
    {
      type: "mcq",
      q: "17. Contrast Pessimistic Locking (SELECT ... FOR UPDATE) with Optimistic Locking (version check).",
      hint: "Lock early during high-risk writes vs verify zero collision at commit.",
      options: [
        "Optimistic deletes old records before writes",
        "Pessimistic locks matching rows immediately until commit; Optimistic avoids locks and verifies WHERE version = old_ver on UPDATE",
        "Pessimistic works only in Redis",
        "Both disable ACID completely"
      ],
      ans: 1,
      exp: "High-contention money balances fit Pessimistic locks; read-heavy forms fit Optimistic version checks."
    },
    {
      type: "mcq",
      q: "18. Why can a relational table have at most ONE Clustered Index while allowing many Non-Clustered Indexes?",
      hint: "Think about physical disk storage order of the table itself.",
      options: [
        "Clustered indexes physically arrange actual table data rows in sorted order (impossible in two conflicting orders simultaneously)",
        "SQL forbids more than one index globally",
        "Non-clustered indexes ignore integers",
        "Clustered indexes store data only in browser cookies"
      ],
      ans: 0,
      exp: "Physical rows can sit sorted in only one physical order (Clustered); extra Non-Clustered indexes hold separate sorted pointers."
    },
    {
      type: "mcq",
      q: "19. An index covers (dept_id, hire_date, salary). Which WHERE filter benefits directly from this composite B-Tree index?",
      hint: "Apply the Leftmost Prefix Rule starting cleanly at column #1 (dept_id).",
      options: [
        "WHERE salary > 50000",
        "WHERE hire_date >= '2025-01-01'",
        "WHERE dept_id = 4 AND hire_date >= '2025-01-01'",
        "WHERE YEAR(hire_date) = 2025"
      ],
      ans: 2,
      exp: "Queries filtering leading columns from left to right (dept_id, or dept_id + hire_date) utilize the composite B-Tree cleanly."
    },
    {
      type: "mcq",
      q: "20. Why does changing WHERE YEAR(order_date) = 2025 to WHERE order_date >= '2025-01-01' AND order_date < '2026-01-01' run 50x faster?",
      hint: "Functions wrapped around indexed columns force Full Table Scans.",
      options: [
        "Direct range comparisons let the optimizer use the B-Tree index cleanly instead of evaluating YEAR() on every single row",
        "YEAR() always deletes rows",
        "Text strings sort slower without quotes",
        "SQL ranges turn B-Trees into JSON"
      ],
      ans: 0,
      exp: "Keeping indexed columns unwrapped (SARGable predicates) unlocks fast B-Tree range seeks."
    },
    {
      type: "mcq",
      q: "21. Why should a busy high-write audit log table avoid adding 15 extra Non-Clustered Indexes unnecessarily?",
      hint: "Consider write amplification overhead on every INSERT.",
      options: [
        "Every INSERT, UPDATE, and DELETE must update all 15 B-Tree indexes too, slowing writes down and bloating disk space",
        "Over 5 indexes block SELECT queries completely",
        "Extra indexes automatically delete NULL rows",
        "Primary keys stop working above 3 indexes"
      ],
      ans: 0,
      exp: "Indexes accelerate reads at the cost of extra index-maintenance writes during INSERT/UPDATE/DELETE."
    },
    {
      type: "mcq",
      q: "22. How does a Materialized View improve dashboard speed compared to a standard SQL View?",
      hint: "Virtual saved SQL query vs cached physical disk table snapshot.",
      options: [
        "Standard Views recompute dynamically per read; Materialized Views pre-store computed aggregate results physically for instant reads",
        "Materialized Views forbid indexes",
        "Standard Views save full RAM backups",
        "Both act completely identically on disk"
      ],
      ans: 0,
      exp: "Materialized Views store snapshot summaries physically so complex heavy multi-join dashboards load instantaneously."
    },
    {
      type: "mcq",
      q: "23. What separates a SQL Stored Procedure from a User-Defined Scalar Function (UDF)?",
      hint: "Multi-step transactions/DML updates vs clean SELECT column expressions.",
      options: [
        "Functions allow full COMMIT/ROLLBACK while Procedures do not",
        "Procedures run full DML/transactions (INSERT/UPDATE/COMMIT) via EXEC/CALL; Functions return a value with zero table mutation inside SELECT",
        "Procedures cannot take parameters",
        "Functions replace Primary Keys cleanly"
      ],
      ans: 1,
      exp: "Procedures orchestrate full transactional business workflows cleanly, while Functions compute clean side-effect-free expressions."
    },
    {
      type: "mcq",
      q: "24. What is a common real-world reason fintech teams add an AFTER UPDATE Database Trigger on AccountBalances?",
      hint: "Automatic tamper-evident audit logging.",
      options: [
        "To record old balance, new balance, user, and timestamp automatically into an AuditHistory table on every modification",
        "To draw pie charts inside SQL",
        "To bypass HTTPS encryption",
        "To compress HTML cookies"
      ],
      ans: 0,
      exp: "Lightweight audit triggers enforce guaranteed history logging regardless of which script or app updates the balance."
    },
    {
      type: "mcq",
      q: "25. When should a fresher recommend Relational SQL over NoSQL document stores during architecture design?",
      hint: "Strict multi-table transactions and complex accounting reports vs unstructured logs.",
      options: [
        "When storing raw unstructured audio logs only",
        "When building financial ledgers, fund NAV accounting, or inventory orders needing strict ACID integrity and complex relational JOINs",
        "Only for browser cache icons",
        "Never—NoSQL completely replaces SQL transactions"
      ],
      ans: 1,
      exp: "Relational databases remain the gold standard whenever multi-row financial correctness, ACID guarantees, and structured reporting matter."
    },
    {
      type: "mcq",
      q: "26. Which aggregate trick produces a single row per fund showing counts for SETTLED, PENDING, and FAILED trades in separate columns simultaneously?",
      hint: "Conditional counting inside SUM().",
      options: [
        "GROUP BY status only (outputs 3 rows per fund instead of 1)",
        "SUM(CASE WHEN status = 'SETTLED' THEN 1 ELSE 0 END) inside a GROUP BY fund_id query",
        "TRUNCATE TABLE Trades",
        "HAVING COUNT(*) = 3"
      ],
      ans: 1,
      exp: "Conditional aggregation using CASE WHEN turns row categories into clean side-by-side metric columns in one table pass."
    },
    {
      type: "mcq",
      q: "27. Why does a Correlated Subquery (referencing e1.dept_id inside WHERE e1.salary > (SELECT AVG(e2.salary) FROM Emp e2 WHERE e2.dept_id = e1.dept_id)) behave differently from a Non-Correlated Subquery?",
      hint: "Can the inner query compute its result independently before reading outer rows?",
      options: [
        "Non-correlated runs once globally, whereas Correlated depends on outer row values and compares against each employee's own department average",
        "Correlated subqueries bypass PRIMARY KEY rules",
        "Non-correlated subqueries forbid AVG()",
        "Correlated queries execute only inside DROP TABLE"
      ],
      ans: 0,
      exp: "Correlated subqueries reference outer columns and evaluate dynamically per outer department group."
    },
    {
      type: "mcq",
      q: "28. Without using Window Functions or LIMIT/TOP, what does SELECT DISTINCT e1.salary FROM Employees e1 WHERE 2 = (SELECT COUNT(DISTINCT e2.salary) FROM Employees e2 WHERE e2.salary > e1.salary) return?",
      hint: "How many distinct salaries are strictly greater than the salary returned? Exactly 2!",
      options: [
        "Lowest salary",
        "2nd highest salary",
        "3rd highest salary (since exactly 2 distinct salaries sit strictly above it)",
        "Company average salary"
      ],
      ans: 2,
      exp: "Count(distinct higher salaries) = N - 1 picks the Nth highest salary cleanly (2 larger salaries = 3rd highest)."
    },
    {
      type: "mcq",
      q: "29. During daily fund reconciliation, how can one SQL query show unmatched trades missing on EITHER InternalLedger OR BankFeed, plus amount mismatches?",
      hint: "Include non-matching rows from both left AND right tables.",
      options: [
        "INNER JOIN with WHERE l.amount = b.amount",
        "FULL OUTER JOIN ... WHERE l.tx_ref IS NULL OR b.tx_ref IS NULL OR l.amount <> b.amount",
        "CROSS JOIN both tables",
        "LEFT JOIN returning NULLs only from InternalLedger"
      ],
      ans: 1,
      exp: "FULL OUTER JOIN retains rows missing on either side while catching amount discrepancies across matching reference IDs."
    },
    {
      type: "mcq",
      q: "30. In SQL Server or PostgreSQL, evaluating SELECT SUM(aum) * 100 / TotalAUM across integers suddenly outputs 0 for ratios under 100%. Why, and what fixes it?",
      hint: "Integer division truncates decimals completely unless at least one factor is decimal/float.",
      options: [
        "Multiply by 100.0 (float) or CAST AS DECIMAL instead of plain integer 100",
        "Replace SUM() with COUNT()",
        "Remove GROUP BY completely",
        "Change ORDER BY ASC to DESC"
      ],
      ans: 0,
      exp: "Writing 100.0 promotes arithmetic into decimal division so fractional percentages (e.g., 14.25%) are preserved."
    }
  ];

  function esc(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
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
        html += `<label class="q-opt"><input type="radio" name="sqq_${idx}" value="${oIdx}" /><span>${esc(opt)}</span></label>`;
      });
      html += `</div>`;
      html += `<div style="margin-top:0.5rem;"><button type="button" class="btn hint-btn" data-hint="${idx}" style="font-size:0.78rem; padding:0.24rem 0.58rem;">\uD83D\uDCA1 Show Hint</button></div>`;
      html += `<div class="q-hint" id="sqhint_${idx}">${esc(item.hint)}</div>`;
      html += `<div class="q-feedback" id="sqfb_${idx}"></div>`;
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
        const hEl = document.getElementById(`sqhint_${b.dataset.hint}`);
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
      const fb = document.getElementById(`sqfb_${idx}`);
      blk.classList.remove("is-right", "is-wrong");

      const picked = blk.querySelector(`input[name="sqq_${idx}"]:checked`);
      const ok = Boolean(picked && parseInt(picked.value, 10) === item.ans);

      questionStatus[idx] = ok;
      blk.classList.add(ok ? "is-right" : "is-wrong");
      fb.innerHTML = `${ok ? "<strong>\u2713 Correct!</strong> " : "<strong>\u2717 Incorrect.</strong> "}${esc(item.exp)}`;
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
