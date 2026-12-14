/* ==========================================================================
   FULL-STACK & CORE SDE INTERVIEW PLAYBOOK — QUIZ & INTERACTIVE HELPERS
   Uses shared window.StudyUnit helpers from assets/js/unit-quiz.js.
   Grows cumulatively as each roadmap topic is completed (currently Topic 1).
   ========================================================================== */
(function () {
  "use strict";

  const SDE_QUIZ = [
      {
          "type": "mcq",
          "q": "1. [Topic 1] A client sends PUT /api/inventory/item-42 twice with the identical JSON body, vs. sending POST /api/inventory twice. Which outcome holds under proper REST semantics?",
          "hint": "Contrast an idempotent overwrite at a deterministic URI against non-idempotent collection creation.",
          "options": [
              "PUT leaves item-42 in the exact same state after the second call (idempotent); POST creates two separate resources unless guarded by an Idempotency-Key",
              "Both PUT and POST automatically reject the second call with 304 Not Modified",
              "POST overwrites item-42 in place while PUT always creates duplicate rows",
              "Neither PUT nor POST can carry a JSON request body in HTTP/1.1"
          ],
          "ans": 0,
          "exp": "PUT replaces a known target resource URI so N identical calls yield the same final state as 1 call; POST invokes collection processing so retries create duplicates without an Idempotency-Key."
      },
      {
          "type": "mcq",
          "q": "2. [Topic 1] An authenticated user with role 'viewer' tries DELETE /api/portfolios/99 (which requires role 'admin'). Which HTTP status code should the server return?",
          "hint": "Identity is known (valid token), but permission/authority is denied.",
          "options": [
              "401 Unauthorized",
              "403 Forbidden",
              "404 Not Found only if CORS failed",
              "502 Bad Gateway"
          ],
          "ans": 1,
          "exp": "401 means missing/invalid authentication (unknown identity); 403 Forbidden means authenticated identity lacks permission for that action."
      },
      {
          "type": "mcq",
          "q": "3. [Topic 1] A FastAPI JSON endpoint expects quantity: int > 0, and the client sends valid JSON {\"quantity\": -5}. What status code fits best?",
          "hint": "JSON syntax parsed cleanly, but field validation rules failed.",
          "options": [
              "401 Unauthorized",
              "422 Unprocessable Entity (Semantic / Schema Validation Error)",
              "500 Internal Server Error",
              "301 Moved Permanently"
          ],
          "ans": 1,
          "exp": "FastAPI/Pydantic emits 422 Unprocessable Entity when syntactically valid JSON violates schema/business field constraints (vs. 400 for malformed JSON)."
      },
      {
          "type": "mcq",
          "q": "4. [Topic 1] Your API works cleanly in Postman and curl, but your React SPA at https://app.example.com throws a CORS error before sending Authorization: Bearer ... to https://api.example.com. Why?",
          "hint": "Think about what Postman skips vs. what browsers enforce automatically for cross-origin custom headers.",
          "options": [
              "HTTPS encrypts headers differently for React",
              "Postman ignores browser Same-Origin Policy; Chrome sends a CORS preflight OPTIONS request because Authorization triggers a non-simple request, and the backend must allow the origin and Authorization header",
              "POST requests cannot carry JSON bodies from localhost",
              "FastAPI blocks React User-Agent strings by default"
          ],
          "ans": 1,
          "exp": "CORS is strictly enforced by web browsers. Non-simple requests (Authorization header or application/json) trigger an OPTIONS preflight that requires Access-Control-Allow-Origin and Access-Control-Allow-Headers."
      },
      {
          "type": "mcq",
          "q": "5. [Topic 1] Why must an API server NEVER pair Access-Control-Allow-Credentials: true with Access-Control-Allow-Origin: * (or blindly echo req.headers.origin)?",
          "hint": "Consider what happens when any malicious webpage calls your endpoint with a logged-in victim's cookies.",
          "options": [
              "HTTP/2 compresses wildcard origins incorrectly",
              "Browsers forbid * with credentials by spec, and echoing arbitrary origins lets any malicious third-party site issue authenticated credentialed requests and read private API responses",
              "MariaDB rejects SQL queries containing '*' in HTTP headers",
              "Node.js crashes on OPTIONS requests carrying cookies"
          ],
          "ans": 1,
          "exp": "Credentialed CORS must match against a strict server allowlist of trusted origins; echoing req.headers.origin exposes user data cross-site."
      },
      {
          "type": "mcq",
          "q": "6. [Topic 1] Nginx sits in front of your FastAPI / Express backend. A heavy database report takes 90 seconds, exceeding Nginx's 60-second proxy_read_timeout. What status code does Nginx return to the browser?",
          "hint": "Distinguish upstream crash/invalid reply (502) from upstream taking too long to reply (504).",
          "options": [
              "408 Request Timeout from PostgreSQL",
              "502 Bad Gateway",
              "504 Gateway Timeout",
              "204 No Content"
          ],
          "ans": 2,
          "exp": "502 means the gateway received an invalid/closed response from upstream (e.g., process crashed); 504 means upstream stayed alive without responding before the proxy timeout."
      },
      {
          "type": "mcq",
          "q": "7. [Topic 1] On a live 2-million-row fund ledger endpoint, why is Keyset/Cursor pagination (?after_id=98420&limit=50) superior to OFFSET pagination (?page=2000&limit=50)?",
          "hint": "What does SQL still scan and discard for OFFSET 100000, and what happens if a new row arrives between page clicks?",
          "options": [
              "OFFSET scans and discards 100,000 rows and shifts/duplicates items when rows insert mid-scroll; cursor queries jump directly via an index range scan in O(log N)",
              "Cursor pagination removes the need for SQL primary keys",
              "OFFSET pagination is disallowed over HTTPS",
              "Cursor pagination loads all 2 million rows into browser localStorage first"
          ],
          "ans": 0,
          "exp": "OFFSET walks past N skipped rows linearly and breaks under live inserts/deletes; keyset predicates (WHERE id < cursor LIMIT k) use B+Tree index seeks directly."
      },
      {
          "type": "mcq",
          "q": "8. [Topic 1] In a FastAPI backend, why does calling synchronous requests.get(...) or time.sleep(2) inside an `async def` route hurt throughput severely compared to a plain `def` route?",
          "hint": "Notice how FastAPI schedules async def (directly on the single asyncio event loop) vs sync def (offloaded to an AnyIO worker threadpool).",
          "options": [
              "async def blocks the entire event loop while synchronous calls execute inside it, freezing concurrent requests; sync def routes are safely dispatched to a worker threadpool (or use httpx.AsyncClient inside async def)",
              "FastAPI forbids importing HTTP libraries in Python",
              "sync def disables Pydantic JSON serialization",
              "async def runs only in Chrome DevTools"
          ],
          "ans": 0,
          "exp": "Blocking calls inside async def stall the event loop thread for all clients; use non-blocking await libraries (httpx/asyncpg) in async def, or use regular def for blocking sync I/O."
      },
      {
          "type": "mcq",
          "q": "9. [Topic 2] Why must user passwords be hashed with bcrypt or Argon2id instead of plain SHA-256?",
          "hint": "Think about speed on GPUs (~billions/sec for SHA-256) and identical hashes without salt.",
          "options": [
              "SHA-256 is too fast on GPUs/ASICs and lacks unique per-user salt + adaptive cost rounds, letting attackers run Rainbow Tables and billion-guess/sec brute force",
              "SHA-256 hashes are automatically decrypted by Chrome DevTools",
              "bcrypt encrypts passwords so admins can email forgotten passwords in plaintext",
              "MariaDB cannot store 64-character hex strings"
          ],
          "ans": 0,
          "exp": "Adaptive slow hashing (bcrypt cost factor / Argon2id memory-hardness) plus a unique per-user cryptographic salt neutralizes Rainbow Tables and slows brute force dramatically."
      },
      {
          "type": "mcq",
          "q": "10. [Topic 2] An attacker captures a valid signed JWT (HS256) and uses atob() in Chrome DevTools to inspect its middle Payload segment. What do they see?",
          "hint": "Standard JWTs (JWS) use Base64URL encoding + HMAC/RSA signature — NOT payload encryption.",
          "options": [
              "Random ciphertext encrypted with the HS256 secret",
              "Plain readable JSON claims (sub, role, exp, iat) — Base64URL only encodes text cleanly for URLs and does not hide secrets",
              "Only zeros until verified on the backend",
              "The server's private signing key"
          ],
          "ans": 1,
          "exp": "JWS payload segments are readable by anyone holding the token; cryptographic signatures protect against tampering, never against reading."
      },
      {
          "type": "mcq",
          "q": "11. [Topic 2] In Express jwt.verify(token, SECRET, options), why must you explicitly pass `algorithms: [\"HS256\"]`?",
          "hint": "Consider alg: 'none' bypasses or asymmetric-public-key confusion.",
          "options": [
              "To block alg: 'none' unsigned tokens or RS256/HS256 key-confusion attacks from tricking verification",
              "To disable expiration checks on expired tokens",
              "To store JWT secrets inside document.cookie automatically",
              "To bypass CORS preflight OPTIONS checks"
          ],
          "ans": 0,
          "exp": "Pinning permitted verification algorithms prevents attackers from switching the token header algorithm to 'none' or misusing a public certificate as an HMAC secret."
      },
      {
          "type": "mcq",
          "q": "12. [Topic 2] Under Access JWT + Rotating Refresh Cookie authentication, why does a backend mark old refresh tokens with `used_at` inside SQL instead of deleting them immediately?",
          "hint": "Think about what happens if a stolen already-used token arrives after the real user rotated it.",
          "options": [
              "Deleting on use prevents detecting token replay; keeping the family history lets the server spot reuse of a spent token and immediately revoke the entire session family",
              "MariaDB forbids DELETE statements inside auth routes",
              "Expired refresh tokens speed up frontend CSS loading",
              "To let users reuse old logged-out tokens indefinitely"
          ],
          "ans": 0,
          "exp": "Refresh token reuse detection spots compromised families instantaneously: any attempt to replay a spent refresh token revokes the entire family chain."
      },
      {
          "type": "mcq",
          "q": "13. [Topic 2] Which browser storage / cookie combination best prevents BOTH XSS JavaScript token theft and cross-site CSRF for a long-lived session/refresh credential?",
          "hint": "Block JS document.cookie access AND block cross-site auto-submission on mutations.",
          "options": [
              "Storing refresh tokens in localStorage cleanly",
              "Storing hashed refresh credentials inside an HttpOnly, Secure, SameSite=Strict (or Lax) cookie scoped to the auth path",
              "Storing tokens in query string parameters (?token=...)",
              "Using SameSite=None without HTTPS"
          ],
          "ans": 1,
          "exp": "HttpOnly blocks document.cookie exfiltration under XSS; Secure forces HTTPS; SameSite=Strict/Lax stops cross-site form/AJAX forgery cleanly."
      },
      {
          "type": "mcq",
          "q": "14. [Topic 2] A MANAGER role user passes `requireRole('MANAGER', 'ADMIN')` middleware, then sends `PATCH /api/v1/items/905` for an item belonging to a different branch/warehouse. What missing control prevents this IDOR/BOLA breach?",
          "hint": "Role checks prove functional permission, NOT ownership over a specific primary key ID.",
          "options": [
              "Changing HTTP method from PATCH to GET",
              "Enforcing tenant/owner scoping inside the database query (`WHERE id = :itemId AND warehouse_id = :userWarehouseId`) derived strictly from req.user",
              "Increasing bcrypt salt rounds to 14",
              "Adding Access-Control-Allow-Origin: *"
          ],
          "ans": 1,
          "exp": "RBAC checks role capability; row-level ownership/tenant predicates in SQL/ORM queries stop authenticated users from editing another branch or user's resource ID."
      },
      {
          "type": "mcq",
          "q": "15. [Topic 1] In a browser client wrapper using native fetch(), what happens by default when a backend REST API returns HTTP 404 or 500?",
          "hint": "Native fetch() behaves differently from axios on HTTP error status codes.",
          "options": [
              "fetch() resolves normally instead of throwing (so you must explicitly check res.ok before parsing/returning success); it rejects ONLY on network failures or aborted requests",
              "fetch() automatically throws a SyntaxError and retries 3 times",
              "fetch() converts 404 into 204 No Content automatically",
              "Browser CORS deletes all 500 error responses"
          ],
          "ans": 0,
          "exp": "Checking if (!res.ok) inside a reusable client wrapper is essential because native fetch() only rejects promises on network errors."
      },
      {
          "type": "mcq",
          "q": "16. [Topic 1] In FastAPI, why define two separate Pydantic models (ProductIn vs ProductPatch with Optional fields + p.model_dump(exclude_unset=True)) for PUT vs PATCH?",
          "hint": "Contrast full replacement against updating ONLY fields explicitly sent in the JSON payload.",
          "options": [
              "So PUT validates the complete object replacement while PATCH extracts strictly fields provided by the caller without overwriting omitted columns with null defaults",
              "Because Pydantic cannot validate integers on PUT routes",
              "So PATCH skips authentication dependencies automatically",
              "To expose database passwords in OpenAPI /docs"
          ],
          "ans": 0,
          "exp": "ProductPatch + exclude_unset=True distinguishes fields the client intentionally omitted from explicit null resets."
      },
      {
          "type": "mcq",
          "q": "17. [Topic 2] How does normalizing RBAC with join tables (users, roles, permissions, user_roles, role_permissions) compare to ABAC?",
          "hint": "Look at many-to-many role assignment vs runtime resource-ownership attributes.",
          "options": [
              "M:N RBAC assigns users to reusable roles holding permissions cleanly at database level; ABAC evaluates contextual attributes (owner_id, tenant_id, time) for fine-grained per-record decisions",
              "RBAC runs inside React CSS while ABAC runs inside DNS",
              "M:N RBAC limits each user to exactly one fixed role string",
              "ABAC replaces bcrypt password hashing"
          ],
          "ans": 0,
          "exp": "Normalized M:N tables support multiple roles per user cleanly; combining RBAC with ABAC/row-level attributes enforces tenant and document ownership."
      },
      {
          "type": "mcq",
          "q": "18. [Topic 2] On an enterprise single sign-on login flow using 'Sign in with Google', what does OpenID Connect (OIDC) add on top of OAuth 2.0?",
          "hint": "Separate delegated authorization tokens from signed caller identity.",
          "options": [
              "OAuth 2.0 handles delegated authorization; OIDC adds an authentication/identity layer via a signed ID Token (JWT) confirming who the user is",
              "OIDC disables HTTPS certificates cleanly",
              "OAuth 2.0 stores plaintext passwords in localStorage",
              "OIDC converts JWT into raw SQL SELECT queries"
          ],
          "ans": 0,
          "exp": "OAuth 2.0 delegates scoped resource access; OIDC layers standardized identity (id_token JWT) on top for login authentication."
      },
      {
          "type": "mcq",
          "q": "19. [Topic 3] In Node.js internals, why does an intensive bcrypt.hash() call or fs.readFile() NOT freeze the single-threaded JS Event Loop the way a synchronous while(true){} or fs.readFileSync() does?",
          "hint": "Distinguish V8 JS execution from OS async sockets and libuv's default 4-worker thread pool.",
          "options": [
              "V8 spawns a brand-new OS thread for every incoming HTTP request automatically",
              "libuv offloads asynchronous fs, crypto (bcrypt), DNS lookup, and zlib tasks to its background worker thread pool (default 4 threads), freeing the main JS thread",
              "JavaScript runs natively across all CPU cores without cluster or Worker Threads",
              "bcrypt executes completely inside the browser DOM before reaching Node"
          ],
          "ans": 1,
          "exp": "JS runs single-threaded on V8, while libuv handles network sockets via OS async I/O and delegates blocking fs/crypto/dns/zlib calls to its thread pool (UV_THREADPOOL_SIZE=4 by default)."
      },
      {
          "type": "mcq",
          "q": "20. [Topic 3] What is the exact console output order for: sync 'A' -> setTimeout(0) -> setImmediate -> Promise.resolve().then -> process.nextTick -> sync 'B' (inside the main module, where timers resolve immediately)?",
          "hint": "Order priority: sync code -> process.nextTick queue -> Promise microtasks -> timer/check phases.",
          "options": [
              "A, B, promise, nextTick, timeout, immediate",
              "A, timeout, immediate, promise, nextTick, B",
              "A, B, nextTick, promise, timeout, immediate",
              "A, nextTick, B, timeout, promise, immediate"
          ],
          "ans": 2,
          "exp": "Synchronous logs run first ('A', 'B'), followed by the process.nextTick queue, then Promise microtasks, and finally the Event Loop phases (timers before check/setImmediate when the timer threshold has elapsed)."
      },
      {
          "type": "mcq",
          "q": "21. [Topic 3] When comparing setTimeout(fn, 0) vs setImmediate(fn), inside which context is setImmediate GUARANTEED to run BEFORE setTimeout(..., 0)?",
          "hint": "Think about which phase follows the 'poll' phase in libuv's loop cycle.",
          "options": [
              "Only at the top level of a CommonJS entry script",
              "Inside an asynchronous I/O callback (e.g., fs.readFile callback), because 'check' (setImmediate) executes immediately after the 'poll' phase before looping back to 'timers'",
              "Never; setTimeout(fn, 0) always runs strictly before setImmediate everywhere",
              "Only when running inside process.nextTick recursion"
          ],
          "ans": 1,
          "exp": "Top-level timing between setTimeout(0) and setImmediate depends on OS timer jitter, whereas inside an I/O callback in the poll phase, libuv always proceeds next to the check phase (setImmediate) before wrapping around to timers."
      },
      {
          "type": "mcq",
          "q": "22. [Topic 3] Which statement accurately describes JavaScript Promise execution and state transitions?",
          "hint": "Separate when the new Promise((resolve, reject) => ...) executor runs from when .then() callbacks run.",
          "options": [
              "The Promise executor runs synchronously when constructed, settled states (fulfilled or rejected) are immutable, and .then()/.catch() handlers ALWAYS run asynchronously in the microtask queue",
              "A Promise can transition from fulfilled back to pending or rejected later",
              "Promise.resolve('ok').then(fn) invokes fn synchronously on the current call stack",
              "Calling await inside an async function blocks the entire Node.js Event Loop until the DB replies"
          ],
          "ans": 0,
          "exp": "The executor runs immediately and synchronously, a settled Promise never changes state again, and .then continuations are always queued as microtasks (never synchronous)."
      },
      {
          "type": "mcq",
          "q": "23. [Topic 3] You need to fire 3 independent microservice calls in parallel, still collect results from the 2 that succeed even if 1 fails, and inspect every individual outcome. Which Promise combinator should you use?",
          "hint": "Compare fail-fast rejection vs collecting status objects for every input promise.",
          "options": [
              "Promise.all([...])",
              "Promise.race([...])",
              "Promise.allSettled([...])",
              "Promise.any([...])"
          ],
          "ans": 2,
          "exp": "Promise.all fails fast as soon as any promise rejects; Promise.allSettled waits for every promise to settle and returns { status, value | reason } for each without rejecting."
      },
      {
          "type": "mcq",
          "q": "24. [Topic 3] Which bug occurs when an Express route handler runs `ids.forEach(async (id) => { await sendReceipt(id); }); res.json({ ok: true });`?",
          "hint": "Does Array.prototype.forEach await async callbacks returned per element?",
          "options": [
              "forEach throws a SyntaxError because async arrows are invalid inside arrays",
              "forEach ignores the returned Promises, so res.json() executes immediately before sendReceipt finishes (and unhandled rejections may escape); use Promise.all(ids.map(...)) instead",
              "forEach automatically parallelizes and awaits every sendReceipt call cleanly",
              "fetch() inside sendReceipt automatically throws an Error on HTTP 404 or 500"
          ],
          "ans": 1,
          "exp": "Array.prototype.forEach invokes callbacks synchronously without awaiting returned Promises; use await Promise.all(ids.map(...)) for parallel async waits or for...of for sequential awaits."
      },
      {
          "type": "mcq",
          "q": "25. [Topic 3] In an Express application, what happens if a custom auth middleware validates a request and neither sends a response (res.status(...).json(...)) nor invokes next()?",
          "hint": "Trace the middleware pipeline when no exit or handoff occurs.",
          "options": [
              "Express automatically advances to the route handler after 100ms",
              "The request hangs indefinitely until the client or reverse proxy times out",
              "Express jumps automatically to the 4-argument error middleware",
              "Node restarts the process via cluster"
          ],
          "ans": 1,
          "exp": "Every Express middleware must terminate the cycle (res.json/send), call next() to continue down the stack, or call next(err) to enter error handling; doing none leaves the socket hanging."
      },
      {
          "type": "mcq",
          "q": "26. [Topic 3] How must Express 4 error-handling middleware be defined and ordered so rejected async route handlers (via try/catch + next(err) or asyncHandler wrapper) produce a clean JSON error instead of an HTML stack trace or hang?",
          "hint": "Count the required parameters on the error middleware signature and verify registration order.",
          "options": [
              "Define a 3-argument (err, req, res) middleware at the very top of app.js before express.json()",
              "Define a 4-argument (err, req, res, next) middleware registered LAST after all routes/routers, and forward async rejections via next(err) (Express 5 forwards async rejections automatically)",
              "Only wrap app.listen() in try/catch",
              "Replace PostgreSQL/MariaDB with localStorage inside Express"
          ],
          "ans": 1,
          "exp": "Express recognizes error middleware strictly by its 4-parameter arity (err, req, res, next) and requires registering it after routes; Express 4 does not auto-catch async throws without try/catch or a wrapper calling next(err)."
      },
      {
          "type": "mcq",
          "q": "27. [Topic 4] When designing an orders/inventory schema in MariaDB or MySQL (InnoDB), why MUST financial price columns use DECIMAL(10,2) instead of FLOAT or DOUBLE?",
          "hint": "Compare exact base-10 arithmetic against binary IEEE-754 floating-point representation.",
          "options": [
              "FLOAT does not allow numbers larger than 100",
              "FLOAT/DOUBLE use base-2 IEEE-754 approximations that cause binary rounding drift (e.g., 0.1 + 0.2 != 0.3), whereas DECIMAL stores exact base-10 digits for currency calculations",
              "DECIMAL automatically encrypts columns with AES-256",
              "FLOAT triggers an automatic syntax error inside InnoDB FOREIGN KEY tables"
          ],
          "ans": 1,
          "exp": "Financial balances and prices require exact base-10 arithmetic (DECIMAL(10,2)) because binary floating-point types suffer precision drift on decimal fractions."
      },
      {
          "type": "mcq",
          "q": "28. [Topic 4] Storing orders(order_id, customer_name, customer_phone, product_name, price) puts transitive dependency (customer info -> phone) and composite dependency into one table. Which normal form rule breaks when storing zip -> city alongside user_id?",
          "hint": "Remember: 1NF = atomic, 2NF = whole key, 3NF = nothing but the key (no transitive dependency).",
          "options": [
              "1NF violation (non-atomic CSV list)",
              "3NF violation (transitive dependency where a non-key attribute city depends on another non-key attribute zip instead of directly on the PK)",
              "Only BCNF when using UUIDv7",
              "None; SQL tables allow arbitrary transitive duplication in 3NF"
          ],
          "ans": 1,
          "exp": "3NF requires zero transitive dependencies (non-key -> non-key): every non-key attribute must depend directly on the PK, the whole PK (2NF), and nothing but the PK (3NF)."
      },
      {
          "type": "mcq",
          "q": "29. [Topic 4] Compare DELETE FROM audit_logs, TRUNCATE TABLE audit_logs, and DROP TABLE audit_logs in MariaDB/MySQL InnoDB.",
          "hint": "Distinguish DML row logging + rollbackability from instant DDL deallocation and table destruction.",
          "options": [
              "DELETE is DDL and cannot be rolled back; TRUNCATE supports WHERE clauses",
              "DELETE is DML (supports WHERE, logs per row, can be rolled back, keeps AUTO_INCREMENT); TRUNCATE is DDL (drops/recreates segments fast, resets AUTO_INCREMENT, forbids WHERE); DROP deletes structure + data",
              "TRUNCATE deletes only columns while keeping rows intact",
              "DROP can always be undone cleanly by calling ROLLBACK"
          ],
          "ans": 1,
          "exp": "DELETE removes rows via transactional undo logs (DML); TRUNCATE deallocates table data pages instantly and resets AUTO_INCREMENT without WHERE filtering (DDL); DROP removes the table schema itself."
      },
      {
          "type": "mcq",
          "q": "30. [Topic 4] Why does `SELECT price * qty AS line_total FROM order_items WHERE line_total > 1000` fail in standard SQL / MySQL?",
          "hint": "Trace logical SQL query evaluation order step by step.",
          "options": [
              "Column aliases cannot contain underscores",
              "The engine evaluates WHERE BEFORE SELECT, so the alias line_total does not exist yet during the WHERE pass (it can only be referenced in ORDER BY, or filtered via a CTE/subquery/expression)",
              "MULTIPLICATION (*) is forbidden inside SELECT projections",
              "WHERE requires HAVING right after FROM"
          ],
          "ans": 1,
          "exp": "Logical execution runs FROM/JOIN -> WHERE -> GROUP BY -> HAVING -> SELECT -> DISTINCT -> ORDER BY -> LIMIT. Because WHERE runs before SELECT, SELECT aliases are unavailable in WHERE."
      },
      {
          "type": "mcq",
          "q": "31. [Topic 4] Which SQL predicate and aggregate comparison correctly handles NULL values without silently miscounting or returning zero rows?",
          "hint": "Remember NULL means UNKNOWN, not zero or empty string.",
          "options": [
              "WHERE deleted_at = NULL finds deleted rows, and COUNT(col) includes NULL rows",
              "WHERE deleted_at IS NULL is required (= NULL evaluates to UNKNOWN/falsy), and COUNT(*) counts all rows including NULLs whereas COUNT(col) skips NULLs",
              "COUNT(*) skips NULL rows unless GROUP BY is present",
              "NULL = NULL evaluates to TRUE in strict mode"
          ],
          "ans": 1,
          "exp": "Any `= NULL` comparison produces UNKNOWN (effectively false in WHERE), so always use IS NULL / IS NOT NULL; COUNT(*) counts rows while COUNT(column) counts only non-NULL values."
      },
      {
          "type": "mcq",
          "q": "32. [Topic 4] What happens if you write `SELECT u.id, o.id FROM users u LEFT JOIN orders o ON o.user_id = u.id WHERE o.status = 'PAID'`?",
          "hint": "Trace what happens to an unmatched user whose padded o.status is NULL when WHERE evaluates.",
          "options": [
              "Unmatched users are still kept with o.id = NULL",
              "WHERE rejects rows where o.status is NULL (UNKNOWN), silently turning the LEFT JOIN into an INNER JOIN — move `AND o.status = 'PAID'` into the ON clause (or use WHERE o.id IS NULL strictly to find users with zero orders)",
              "MariaDB throws a syntax error combining LEFT JOIN and WHERE",
              "The query automatically emulates a FULL OUTER JOIN"
          ],
          "ans": 1,
          "exp": "Putting a right-table filter in WHERE filters out the NULL-padded unmatched rows from a LEFT JOIN. Filter the right table in the ON clause when you still want unmatched left rows preserved."
      },
      {
          "type": "mcq",
          "q": "33. [Topic 4] Given ties in product prices [999, 999, 750], what sequence do ROW_NUMBER(), RANK(), and DENSE_RANK() produce under ORDER BY price DESC?",
          "hint": "Differentiate unique numbering, gapped olympic ranking, and gapless ranking.",
          "options": [
              "ROW_NUMBER: 1,1,2 | RANK: 1,2,3 | DENSE_RANK: 1,2,2",
              "ROW_NUMBER: 1,2,3 | RANK: 1,1,3 (gap) | DENSE_RANK: 1,1,2 (no gap)",
              "All three return 1,2,3 identically",
              "Window functions collapse rows like GROUP BY so only 1 row returns"
          ],
          "ans": 1,
          "exp": "Window functions keep every input row intact: ROW_NUMBER assigns unique 1,2,3; RANK skips after ties (1,1,3); DENSE_RANK keeps consecutive ranks without gaps (1,1,2)."
      },
      {
          "type": "mcq",
          "q": "34. [Topic 4] In MySQL/MariaDB InnoDB, how does a non-clustered Secondary Index lookup differ from a Clustered Index or a Covering Index?",
          "hint": "Recall what physical data lives inside InnoDB PK leaves vs secondary index leaves.",
          "options": [
              "Secondary index leaves hold full table rows directly so no PK exists",
              "InnoDB's Primary Key is the single Clustered Index storing full physical rows; a Secondary Index stores (indexed_col, PK) requiring a second B+ tree lookup unless all SELECT columns are inside the index (Covering Index / Extra: Using index)",
              "Clustered indexes use hash tables while covering indexes force full disk scans",
              "A table can create up to 16 clustered indexes"
          ],
          "ans": 1,
          "exp": "Secondary index leaves store indexed columns + the PK pointer, forcing a bookmark lookup into the clustered PK tree unless the secondary index already covers every column needed by the query."
      },
      {
          "type": "mcq",
          "q": "35. [Topic 4] You create `CREATE INDEX idx_cat_price ON products (category_id, price)`. Which WHERE clause FAILS to use this composite B+ tree index efficiently?",
          "hint": "Apply the leftmost prefix rule and check for column-wrapping functions or leading wildcards.",
          "options": [
              "WHERE category_id = 3",
              "WHERE category_id = 3 AND price BETWEEN 500 AND 1500",
              "WHERE price = 999 (or WHERE YEAR(created_at) = 2026 / LIKE '%board')",
              "WHERE category_id = 3 ORDER BY price DESC"
          ],
          "ans": 2,
          "exp": "Composite B+ trees sort by the leftmost column first (category_id), then price within equal categories; filtering solely on price (skipping category_id), wrapping columns in functions, or using leading `%` wildcards breaks index seeks."
      },
      {
          "type": "mcq",
          "q": "36. [Topic 4] Why do production backends replace deep `LIMIT 20 OFFSET 100000` pagination and sequential ORM relationship loops (`for (o of orders) await o.getUser()`)?",
          "hint": "Analyze how many rows OFFSET 100000 discards and how many round-trips 1 + N executes.",
          "options": [
              "Deep OFFSET fails SQL syntax past 65,535 rows, while ORM loops skip HTTP cookies",
              "OFFSET 100000 scans and discards 100k rows (replace with O(log N) keyset `WHERE id > :lastId LIMIT 20`), and ORM loops cause the N+1 query problem (fix with Sequelize `include` eager loading or batched `IN (...)`)",
              "Keyset pagination eliminates Primary Keys altogether",
              "Using `SELECT *` makes N+1 loops run inside a single SQL query automatically"
          ],
          "ans": 1,
          "exp": "OFFSET scans & discards skipped rows linearly and drifts on live inserts, whereas cursor/keyset pagination seeks directly from lastId; meanwhile, looping ORM lazy loads issues 1 + N queries instead of 1 JOIN or batched IN query."
      },
      {
          "type": "mcq",
          "q": "37. [Topic 5] Inside InnoDB (MariaDB/MySQL), which internal storage logs enforce Atomicity and Durability across crashes?",
          "hint": "Pair pre-change rollback images with sequential Write-Ahead Logs synced at COMMIT.",
          "options": [
              "Binary cache files in localStorage provide ACID durability",
              "Undo Logs store pre-change row versions to implement Atomicity/ROLLBACK & MVCC, while sequential Redo Logs (WAL) flushed to disk on COMMIT guarantee Durability",
              "Redo logs reverse failed queries, while Undo logs persist committed buffers after power loss",
              "CHECK constraints flush every index B+ tree synchronously after every SELECT"
          ],
          "ans": 1,
          "exp": "Atomicity rewinds partial failures using Undo Logs; Durability flushes sequential Redo/WAL records to disk on COMMIT before asynchronous dirty-page flushes."
      },
      {
          "type": "mcq",
          "q": "38. [Topic 5] Two concurrent API requests both read `products.qty = 10`, subtract 1 in JavaScript, and run `UPDATE products SET qty = 9 WHERE id = 42`. What concurrency anomaly just occurred, and how is it fixed cleanly?",
          "hint": "Both requests succeeded cleanly yet one checkout vanished from inventory.",
          "options": [
              "Dirty Read; solved by switching to READ UNCOMMITTED",
              "Lost Update (read-modify-write race); prevented by atomic SQL (`SET qty = qty - 1 WHERE qty >= 1`), `SELECT ... FOR UPDATE`, or an Optimistic `version` check",
              "Phantom Read; fixed solely by removing Primary Keys",
              "SQL Injection; fixed by calling JSON.stringify()"
          ],
          "ans": 1,
          "exp": "Overwriting another transaction's committed update using stale JS reads is a Lost Update; solve it via atomic conditional SQL, pessimistic row locking (FOR UPDATE), or optimistic CAS versioning."
      },
      {
          "type": "mcq",
          "q": "39. [Topic 5] Which statement accurately contrasts default isolation behavior in MariaDB/MySQL InnoDB vs. PostgreSQL?",
          "hint": "Remember both engines' defaults plus how InnoDB Next-Key Locks close gaps.",
          "options": [
              "Both engines default to READ UNCOMMITTED",
              "PostgreSQL defaults to READ COMMITTED (new snapshot per statement), whereas MariaDB/MySQL InnoDB defaults to REPEATABLE READ (single transaction MVCC snapshot + Next-Key Gap Locks stopping phantoms on locking reads)",
              "InnoDB defaults to SERIALIZABLE so all SELECT queries block writers",
              "READ COMMITTED allows Dirty Reads in PostgreSQL"
          ],
          "ans": 1,
          "exp": "PostgreSQL defaults to READ COMMITTED (blocking dirty reads with per-statement snapshots); InnoDB defaults to REPEATABLE READ and uses Next-Key Locks on locking scans/writes to prevent phantoms too."
      },
      {
          "type": "mcq",
          "q": "40. [Topic 5] In InnoDB, why can running `SELECT ... FOR UPDATE` on a column with NO index severely degrade application concurrency?",
          "hint": "Recall what structure InnoDB actually attaches row/next-key locks onto.",
          "options": [
              "Unindexed FOR UPDATE forces a browser CORS preflight",
              "InnoDB acquires row locks along index records — if no index supports the WHERE clause, InnoDB scans and places next-key locks across the whole clustered table index, blocking unrelated writes",
              "FOR UPDATE disables ACID Durability completely",
              "InnoDB automatically switches the column to READ UNCOMMITTED"
          ],
          "ans": 1,
          "exp": "InnoDB attaches record and gap locks to index entries; without an index on the filter predicate, a full clustered scan locks scanned ranges across the table."
      },
      {
          "type": "mcq",
          "q": "41. [Topic 5] You design an admin product editor where humans read details and click Save 45 seconds later (low conflict rate). Which locking strategy fits best vs. high-contention bank debits?",
          "hint": "Never hold a DB exclusive lock while waiting on human think time.",
          "options": [
              "Hold `SELECT ... FOR UPDATE` open across the 45-second human think time",
              "Optimistic Locking using a `version` column (`UPDATE ... SET version = version + 1 WHERE id = ? AND version = :seen`, returning 409 Conflict if affectedRows === 0); reserve Pessimistic `FOR UPDATE` for short high-contention debits",
              "Disable transactions completely for admin saves and financial debits",
              "Call `sequelize.sync({ force: true })` before each save"
          ],
          "ans": 1,
          "exp": "Optimistic locking holds zero DB locks during read/think intervals and checks `version` at commit (ideal for low contention); pessimistic FOR UPDATE serializes high-contention short transactions cleanly."
      },
      {
          "type": "mcq",
          "q": "42. [Topic 5] How do production backend services prevent frequent `ER_LOCK_DEADLOCK` failures when transferring balances between arbitrary account pairs (A <-> B)?",
          "hint": "Eliminate circular wait cycles, keep external I/O out of DB transactions, and add idempotent retries.",
          "options": [
              "Set JWT expiration to 7 days",
              "Acquire row locks in a consistent sorted ID order (`minId` before `maxId`), keep transactions fast without external HTTP/email calls inside, and retry aborted deadlock victims idempotently",
              "Randomize lock order on every request",
              "Wrap every SELECT in READ UNCOMMITTED"
          ],
          "ans": 1,
          "exp": "Sorting lock targets prevents circular wait cycles, keeping HTTP/SMTP outside the DB transaction minimizes lock hold duration, and short retries handle rare engine-aborted deadlocks gracefully."
      },
      {
          "type": "mcq",
          "q": "43. [Topic 5] What bug happens inside `await sequelize.transaction(async (t) => { ... })` if you run `await Order.create(payload)` WITHOUT passing `{ transaction: t }`?",
          "hint": "Track which pool connection executes a query missing `{ transaction: t }`.",
          "options": [
              "Sequelize throws a compile-time TypeScript error at app startup automatically",
              "Order.create runs on a separate autocommit connection outside transaction `t` — risking partial non-atomic commits on rollback or self-deadlocks against `t`'s locks",
              "Sequelize converts Order.create into a SAVEPOINT inside `t` automatically without CLS",
              "It forces READ COMMITTED only for PostgreSQL"
          ],
          "ans": 1,
          "exp": "Without explicit `{ transaction: t }` (or CLS configuration), a Sequelize call fires on another connection outside `t`, breaking Atomicity and risking self-locking against open row locks."
      },
      {
          "type": "mcq",
          "q": "44. [Topic 5] Which Sequelize pattern eliminates the N+1 problem when fetching orders together with buyer emails while avoiding unneeded column bloat?",
          "hint": "Combine eager JOIN loading with explicit attribute selection.",
          "options": [
              "Looping over orders with `for (o of orders) await o.getUser()`",
              "Using `Order.findAll({ attributes: ['id', 'total'], include: [{ model: User, attributes: ['email'] }] })`",
              "Running `sequelize.sync({ alter: true })` inside the GET handler",
              "Storing passwords inside JWT payloads"
          ],
          "ans": 1,
          "exp": "Eager loading with `include` runs a single SQL JOIN / batched fetch, while `attributes` prevents over-fetching unneeded columns like `password_hash` or blobs."
      },
      {
          "type": "mcq",
          "q": "45. [Topic 5] Why do production Node + Sequelize deployments forbid `sequelize.sync({ force: true })` and `sequelize.sync({ alter: true })`, favoring versioned CLI migrations instead?",
          "hint": "Contrast live heuristic table syncing against tracked, reversible `up/down` scripts.",
          "options": [
              "sync() works only on NoSQL Redis clusters",
              "force: true drops and wipes all tables; alter: true runs risky heuristic table alters on live prod tables. CLI migrations (`up`/`down` in `SequelizeMeta`) are versioned in Git, code-reviewed, safe, and reversible",
              "CLI migrations run automatically inside React browser state",
              "Migrations eliminate the need for Foreign Keys or indexes"
          ],
          "ans": 1,
          "exp": "Versioned Sequelize migrations apply deterministic, peer-reviewed schema transitions (`up`/`down` tracked in `SequelizeMeta`) instead of destructive drops or unsafe live auto-altering."
      },
      {
          "type": "mcq",
          "q": "46. [Topic 6] During a React commit cycle, what is the exact execution order of DOM updates, `useLayoutEffect`, browser paint, and `useEffect`?",
          "hint": "Separate synchronous pre-paint DOM measurement from non-blocking post-paint side effects.",
          "options": [
              "useEffect runs before DOM commit; useLayoutEffect runs asynchronously 100ms after paint",
              "Fiber computes diffs (Render) -> React mutates real DOM (Commit) -> useLayoutEffect runs synchronously BEFORE paint -> Browser Paints pixels -> useEffect runs asynchronously AFTER paint",
              "Browser Paints before Fiber diffs Virtual DOM elements",
              "useLayoutEffect and useEffect only run inside StrictMode production builds"
          ],
          "ans": 1,
          "exp": "React commits DOM patches first, runs useLayoutEffect synchronously before paint (good only for layout measurements), lets the browser paint, then fires useEffect without blocking the frame."
      },
      {
          "type": "mcq",
          "q": "47. [Topic 6] A parent component updates an unrelated counter state. Inside Parent sits `<MemoChild onClick={() => log('hi')} />` wrapped with React.memo. Why does MemoChild still re-render?",
          "hint": "Check shallow reference equality across every parent render.",
          "options": [
              "React.memo only memoizes class components",
              "Parent creates a new arrow function object on every render, so `Object.is(prevProps.onClick, nextProps.onClick)` is false and React.memo misses unless stabilized with `useCallback`",
              "useState triggers useEffect loops across sibling contexts automatically",
              "Virtual DOM always clears every child DOM node from scratch on click"
          ],
          "ans": 1,
          "exp": "React.memo performs shallow reference equality on props; inline arrows and object literals create fresh references on every parent render, bypassing memoization."
      },
      {
          "type": "mcq",
          "q": "48. [Topic 6] You push an item onto a React state array: `items.push(newItem); setItems(items);`. Why does the UI completely fail to update?",
          "hint": "How does React decide whether setState actually supplied a new state?",
          "options": [
              "Arrays cannot be stored inside useState",
              "Mutating in-place reuses the identical array pointer, so React's `Object.is(prev, next)` check returns true and bails out without re-rendering; pass `[...items, newItem]` instead",
              "push() runs inside the Commit phase after useEffect",
              "React requires a SQL transaction to update arrays"
          ],
          "ans": 1,
          "exp": "React relies on shallow reference comparison (`Object.is`). Mutating the existing array/object keeps the same reference, so always return a new shallow copy."
      },
      {
          "type": "mcq",
          "q": "49. [Topic 6] Inside one click handler (`count === 0`), you call `setCount(count + 1); setCount(count + 1);` twice, vs. calling `setCount(c => c + 1)` twice. What happens?",
          "hint": "Contrast closed-over snapshot values under batching with updater queue callbacks.",
          "options": [
              "Both produce 2 cleanly in React 18",
              "The first batches both calls using stale `count = 0` resulting in 1; the updater callback `c => c + 1` receives the latest queued value so count becomes 2",
              "React throws an Error on two consecutive setCount calls",
              "The updater callback `c => c + 1` causes an infinite re-render loop"
          ],
          "ans": 1,
          "exp": "State snapshots stay fixed per render pass (`0 + 1` twice still writes `1`). Updater functions `c => c + 1` chain against the queued pending state safely."
      },
      {
          "type": "mcq",
          "q": "50. [Topic 6] Why does React crash or corrupt component state if you place `const [x, setX] = useState(0)` inside an `if (isLoggedIn)` branch?",
          "hint": "Think about how React matches hook state slots across consecutive renders.",
          "options": [
              "JavaScript forbids calling functions inside if blocks",
              "React stores hooks per Fiber node as a call-order linked list; skipping a hook shifts every subsequent hook's slot index and mixes up state pointers",
              "useState inside an if block executes SQL queries automatically",
              "if statements disable browser DOM event bubbling"
          ],
          "ans": 1,
          "exp": "Hook calls are matched strictly by call index across renders on the Fiber node, never by variable name — enforcing the Rules of Hooks (top-level only)."
      },
      {
          "type": "mcq",
          "q": "51. [Topic 6] In `<input>`-bearing dynamic rows that users reorder, filter, or delete from the top, why should you AVOID `key={index}`?",
          "hint": "Trace which item React associates with key `0` after row 0 is deleted.",
          "options": [
              "Numbers are forbidden as JSX keys",
              "When rows reorder or delete, array index 0 shifts onto a different item, causing React to reuse stale DOM input text / local component state on the wrong record; always use stable unique IDs",
              "key={index} forces `React.lazy` to reload chunks on every keystroke",
              "key props are only needed for CSS styling"
          ],
          "ans": 1,
          "exp": "React binds Fiber instances & DOM element state to `key`. Shifting array indexes tricks React into preserving old UI state on newly shifted items."
      },
      {
          "type": "mcq",
          "q": "52. [Topic 6] How do you eliminate stale out-of-order search API overwrites AND memory-leak warnings when dependencies change rapidly inside `useEffect`?",
          "hint": "Cancel the in-flight request inside useEffect's cleanup return function.",
          "options": [
              "Pass an empty dependency array `[]` for all search terms",
              "Attach an `AbortController` signal to `fetch` and call `controller.abort()` (plus `clearTimeout` if debounced) inside the `useEffect` cleanup function",
              "Use `useLayoutEffect` instead of `useEffect` without any cleanup",
              "Call `useState` inside a `setTimeout` callback conditionally"
          ],
          "ans": 1,
          "exp": "Returning a cleanup function runs before the next effect execution and on unmount — aborting older in-flight network requests guarantees fresh query alignment."
      },
      {
          "type": "mcq",
          "q": "53. [Topic 6] Which approach is cleaner and avoids extra wasted renders when deriving filtered/sorted items from `items` and `minPrice` state?",
          "hint": "Spot the unnecessary double-render caused by syncing derived state in useEffect.",
          "options": [
              "Maintain a second `useState(filtered)` + `useEffect` that updates it whenever `items` changes",
              "Compute `const visible = useMemo(() => items.filter(...), [items, minPrice])` directly during render (no redundant state or sync effect needed)",
              "Write filtered arrays into `window.localStorage` every render",
              "Trigger two consecutive `setItems` calls inside `useLayoutEffect`"
          ],
          "ans": 1,
          "exp": "Storing derivable values in separate state synced via `useEffect` causes double renders and stale frames; compute derived state cleanly inline during render (with `useMemo` if heavy)."
      },
      {
          "type": "mcq",
          "q": "54. [Topic 6] Which state and performance strategy best keeps a complex React fintech dashboard responsive at scale?",
          "hint": "Pair Context caveat handling with selector stores, server cache, code splitting, and table virtualization.",
          "options": [
              "Store 100k table rows, API caches, and keystrokes together in one un-memoized top-level Context Provider",
              "Keep local state local, split fast state out of Context (or use Zustand/RTK selectors + TanStack Query for server cache), lazy-load routes (`React.lazy`), and virtualize large lists (`react-window`)",
              "Wrap every single HTML `<span>` tag in `useMemo` and `React.memo`",
              "Disable React list `key` props so Reconciliation skips array diffing"
          ],
          "ans": 1,
          "exp": "Scoped state, selector-based stores or TanStack Query (avoiding Context re-render storms), route code-splitting, and windowing/virtualization keep both bundle size and frame times tiny."
      },
      {
          "type": "mcq",
          "q": "55. [Topic 7] Suppose Parent defines `static void greet()` and `void run()`, and Child subclasses Parent overriding `run()` and hiding `greet()`. Calling `Parent p = new Child(); p.greet(); p.run();` invokes:",
          "hint": "Separate compile-time static method binding from runtime dynamic polymorphism (vtable).",
          "options": [
              "Child.greet() and Child.run()",
              "Parent.greet() (static methods resolve by compile-time reference type) and Child.run() (instance dispatch resolves at runtime)",
              "Parent.greet() and Parent.run()",
              "Compile error because static methods cannot share names across subclasses"
          ],
          "ans": 1,
          "exp": "Static methods belong to classes and undergo method hiding resolved by reference type at compile time; overridden instance methods use dynamic dispatch based on the actual object."
      },
      {
          "type": "mcq",
          "q": "56. [Topic 7] Which SOLID principle directly explains why `OrderService` should accept an injected `PaymentGateway` interface via its constructor instead of calling `new StripeClient()` directly?",
          "hint": "High-level modules should depend on abstractions rather than concrete details.",
          "options": [
              "Liskov Substitution Principle (LSP) only",
              "Dependency Inversion Principle (DIP) paired with Open/Closed extensibility",
              "Java String Pool Interning",
              "Checked Exception Propagation"
          ],
          "ans": 1,
          "exp": "Dependency Inversion decouples high-level business logic from concrete vendor classes via constructor-injected interfaces, making mocking and swapping gateways trivial."
      },
      {
          "type": "mcq",
          "q": "57. [Topic 7] Given `String a = \"NAV\"; String b = \"NAV\"; String c = new String(\"NAV\");`, what do `a == b` and `a == c` evaluate to, and why should loop concatenation use `StringBuilder`?",
          "hint": "Trace String Constant Pool sharing vs Heap allocation and immutable string copying.",
          "options": [
              "a == b is false; a == c is true; StringBuilder uses Red-Black Trees",
              "a == b is true (same String Pool entry), a == c is false (new allocates separate Heap object); `StringBuilder` avoids O(n^2) temporary array copies inside loops",
              "Both == checks return true automatically",
              "StringBuilder is only for SQL JDBC statements"
          ],
          "ans": 1,
          "exp": "String literals share one pooled instance, whereas `new String(...)` forces a distinct heap allocation. Always compare Strings with `.equals()`, and concatenate in loops using `StringBuilder`."
      },
      {
          "type": "mcq",
          "q": "58. [Topic 7] Why is Java strictly considered pass-by-value even when mutating an object passed into a method updates the caller's object?",
          "hint": "Differentiate copying the object reference pointer from rebinding the caller's variable itself.",
          "options": [
              "Primitives pass by value while Objects pass strictly by reference",
              "Java copies the value of the reference pointer into the parameter; mutating fields through that copy changes the shared heap object, whereas reassigning the parameter never updates the caller's variable",
              "Java allocates every method parameter inside Metaspace",
              "Only final parameters pass by value"
          ],
          "ans": 1,
          "exp": "In Java, references themselves are passed by value (copied pointer). You can mutate the target heap object's state, but reassigning `param = new Obj()` is strictly local."
      },
      {
          "type": "mcq",
          "q": "59. [Topic 7] What bug breaks `HashMap` and `HashSet` lookups if a class overrides `equals()` without overriding `hashCode()`?",
          "hint": "Trace the two-step bucket-then-equals lookup contract inside HashMap.",
          "options": [
              "The JVM throws OutOfMemoryError on insertion",
              "Two logically equal keys get distinct default memory hashCodes, land in different buckets, and `map.get(equalKey)` returns `null` (and HashSet permits duplicates)",
              "The HashMap automatically turns into a TreeSet",
              "equals() stops working on String objects"
          ],
          "ans": 1,
          "exp": "Equal objects MUST produce identical `hashCode()` values so HashMap inspects the right bucket before testing `equals()`."
      },
      {
          "type": "mcq",
          "q": "60. [Topic 7] How does Java 8+ `HashMap` avoid degrading into `O(n)` lookup performance under heavy hash collisions inside a single bucket?",
          "hint": "Recall what structure replaces a long bucket linked list above the threshold.",
          "options": [
              "It drops colliding entries automatically",
              "Once a bucket reaches 8 nodes (and map capacity >= 64), it converts the bucket's linked list into a balanced Red-Black Tree for O(log n) lookup",
              "It spawns a background Thread Pool to scan arrays in parallel",
              "It disables load factor resizing permanently"
          ],
          "ans": 1,
          "exp": "Treeification in Java 8 `HashMap` (`TREEIFY_THRESHOLD = 8`) transforms colliding chains into balanced Red-Black Trees, bounding worst-case bucket operations to `O(log n)`."
      },
      {
          "type": "mcq",
          "q": "61. [Topic 7] Compare `ArrayList`, `TreeMap`, and `ConcurrentHashMap` when choosing a Java collection cleanly.",
          "hint": "Match index speed/cache locality, sorted key ordering, and thread-safe map concurrency.",
          "options": [
              "LinkedList beats ArrayList at random access; TreeMap allows null keys and gives O(1)",
              "ArrayList gives O(1) indexed access with strong cache locality; TreeMap keeps keys sorted in O(log n) (no null key); ConcurrentHashMap uses CAS + per-bucket locking (no null keys/values)",
              "Hashtable is faster than ConcurrentHashMap because it uses a single global lock",
              "TreeSet stores key-value pairs faster than HashMap"
          ],
          "ans": 1,
          "exp": "`ConcurrentHashMap` provides scalable concurrency via CAS and bin-level synchronization; `TreeMap` maintains sorted Red-Black Tree keys in `O(log n)`; `ArrayList` dominates sequential/indexed lists."
      },
      {
          "type": "mcq",
          "q": "62. [Topic 7] Inside the JVM memory layout, where do local primitive variables/method frames live vs. object instances (`new Order()`) vs. loaded class metadata?",
          "hint": "Separate thread-private frames, generational shared storage, and native OS Metaspace.",
          "options": [
              "All objects and local primitives live inside Metaspace",
              "Local primitives and references live per-thread on the JVM Stack; object instances & String Pool live on the Shared Heap (Young/Old Gen); class metadata lives in native Metaspace",
              "Young Gen objects allocate on each thread's PC Register",
              "StackOverflowError happens when Old Gen fills up with large arrays"
          ],
          "ans": 1,
          "exp": "Stacks are thread-private (frames hold primitives & heap pointers); the Shared Heap stores instances managed by Generational GC; Java 8+ stores class metadata in native Metaspace."
      },
      {
          "type": "mcq",
          "q": "63. [Topic 7] Why is `volatile int count = 0; count++;` unsafe for concurrent counters, and how do `Thread.sleep()` and `Object.wait()` behave differently on locks?",
          "hint": "Check visibility vs compound read-modify-write atomicity, plus monitor lock release.",
          "options": [
              "volatile makes count++ atomic cleanly, while sleep() releases monitor locks",
              "volatile only guarantees cross-thread memory visibility/ordering (count++ is 3 steps, so use `AtomicInteger` or `synchronized`); `wait()` RELEASES the monitor lock whereas `sleep()` KEEPS holding it",
              "wait() works outside synchronized blocks without IllegalMonitorStateException",
              "ReentrantLock creates a brand-new Heap per thread"
          ],
          "ans": 1,
          "exp": "Use `AtomicInteger` (CAS) or locks for compound updates because `volatile` handles visibility only. Inside `synchronized`, `wait()` releases the lock so other threads can signal `notifyAll()`; `sleep()` holds any acquired lock."
      },
      {
          "type": "mcq",
          "q": "64. [Topic 7] Which statement accurately distinguishes Checked Exceptions, Unchecked Exceptions, Errors, and `try-with-resources` in Java?",
          "hint": "Contrast compiler-checked external recovery, RuntimeException bugs, JVM Errors, and AutoCloseable.",
          "options": [
              "NullPointerException is checked at compile time and forces `throws`",
              "Checked exceptions (IOException, SQLException) require handling/throws; Unchecked (`RuntimeException` like NPE) represent logic errors; `Error` (OOM) is fatal; `try-with-resources` auto-closes `AutoCloseable` cleanly",
              "Error subclasses must always be caught with `catch (OutOfMemoryError)` to prevent compilation",
              "try-with-resources skips closing resources when an exception is thrown"
          ],
          "ans": 1,
          "exp": "Checked exceptions guard recoverable external I/O faults; RuntimeExceptions reflect code/contract bugs; Errors signal unrecoverable JVM faults; try-with-resources closes `AutoCloseable` safely even on throw."
      },
      {
          "type": "mcq",
          "q": "65. [Topic 8] Which GoF pattern lets you swap interchangeable pricing/discount formulas at runtime without modifying an existing tested OrderService with nested `if/else` branches?",
          "hint": "Choose the behavioral pattern aligned with the Open/Closed Principle.",
          "options": [
              "Singleton Pattern",
              "Strategy Pattern (injecting an algorithm interface such as PricingStrategy)",
              "Adapter Pattern only",
              "Builder Pattern"
          ],
          "ans": 1,
          "exp": "Strategy encapsulates interchangeable algorithms behind a shared interface so new behaviors plug in cleanly without editing tested orchestrators."
      },
      {
          "type": "mcq",
          "q": "66. [Topic 8] Compare the Adapter and Decorator structural patterns in real backend engineering.",
          "hint": "Separate converting incompatible interfaces from dynamically layering extra behavior around the same contract.",
          "options": [
              "Decorator creates DB shards while Adapter validates JWTs",
              "Adapter translates an incompatible interface into one your system expects; Decorator wraps an object implementing the SAME interface to add cross-cutting behavior (logging, caching, middleware)",
              "Both forbid composition and require multiple class inheritance",
              "Adapter executes strictly in React client state"
          ],
          "ans": 1,
          "exp": "Adapters bridge mismatched third-party interfaces; Decorators wrap objects of the same interface (like Express middleware chains or Java BufferedInputStream)."
      },
      {
          "type": "mcq",
          "q": "67. [Topic 8] Why is the Bill Pugh static inner class Holder (or Java `enum`) preferred for thread-safe Singletons — yet why do teams still favor Dependency Injection over direct static `getInstance()` calls?",
          "hint": "Check both lazy JVM initialization safety AND unit test mocking / hidden global state.",
          "options": [
              "Static inner holders leak OS sockets cleanly",
              "The JVM classloader initializes static holder classes lazily and atomically without synchronized lock cost; however, hardcoded `getInstance()` calls hide dependencies and hinder unit-test mocking compared to DI",
              "Enums cannot implement interfaces cleanly in Java",
              "Dependency Injection prevents Singleton objects from living longer than 1 HTTP call"
          ],
          "ans": 1,
          "exp": "JVM class initialization guarantees safe lazy construction in Bill Pugh Singletons, while DI manages single-instance lifecycle cleanly without locking callers to hardcoded globals."
      },
      {
          "type": "mcq",
          "q": "68. [Topic 8] You scale an Express API from 1 server to 6 servers behind an L7 Load Balancer. Users suddenly get logged out intermittently when requests hit different servers. What is the root cause?",
          "hint": "Look for stateful server-local RAM storage vs shared/stateless architecture.",
          "options": [
              "DNS refuses to resolve 6 servers behind one domain",
              "Session state was stored in process-local Node memory instead of keeping servers stateless (JWT) or sharing session state in an external Redis cluster",
              "HTTPS breaks Load Balancers under HTTP/2",
              "Token Bucket rate limiting resets cookies cleanly"
          ],
          "ans": 1,
          "exp": "Horizontal scaling requires stateless servers (verify signed JWTs on any node) or shared external session state (Redis) so any node can serve any request seamlessly."
      },
      {
          "type": "mcq",
          "q": "69. [Topic 8] Why do distributed Redis/cache clusters route keys with Consistent Hashing instead of `hash(key) % N`?",
          "hint": "Trace what happens to cached keys when N scales from 4 nodes to 5 nodes.",
          "options": [
              "Modulo hashing produces strings instead of integers",
              "Under `hash(key) % N`, changing N remaps almost ~100% of keys causing massive cache misses, whereas Consistent Hashing on a ring remaps only ~K/N keys belonging to neighbors",
              "Consistent Hashing encrypts cache payloads automatically",
              "Consistent Hashing disables LRU eviction cleanly"
          ],
          "ans": 1,
          "exp": "Adding or removing a node in a hash ring only transfers adjacent key slices (~1/N of data) rather than invalidating the entire cluster."
      },
      {
          "type": "mcq",
          "q": "70. [Topic 8] Immediately after saving a profile update to Primary MariaDB, the user refreshes and sees old data from a Read Replica. What occurred and how do you solve it?",
          "hint": "Trace asynchronous Primary-to-Replica log shipping delay (read-your-own-writes).",
          "options": [
              "B+ Tree corruption in InnoDB",
              "Asynchronous Replication Lag; solve by routing the user's own immediate reads to Primary for a short window or updating UI state directly from the write response",
              "SQL Injection inside SELECT",
              "Missing Base62 URL encoding"
          ],
          "ans": 1,
          "exp": "Read replicas lag slightly behind Primary writes; read-your-own-writes consistency routes short post-write reads from that author to Primary or updates client cache directly."
      },
      {
          "type": "mcq",
          "q": "71. [Topic 8] Match the caching failure: (A) Popular key expires triggering 5,000 simultaneous DB queries, vs. (B) Malicious requests for non-existent IDs `-1, 999999` bypassing cache completely:",
          "hint": "Separate Cache Stampede (singleflight/jitter) from Cache Penetration (Bloom filter/negative caching).",
          "options": [
              "A = Cache Penetration; B = Consistent Hashing",
              "A = Cache Stampede / Thundering Herd (fix: singleflight mutex + TTL jitter); B = Cache Penetration (fix: Bloom filter + short negative null caching)",
              "Both are fixed solely by deleting Redis TTLs",
              "A = Write-Behind crash; B = Token Bucket refill"
          ],
          "ans": 1,
          "exp": "Stampedes overload DBs when a hot key expires concurrently (defend via mutex + randomized TTL); Penetration streams missing ID lookups straight to DB (defend via Bloom filter or null cache)."
      },
      {
          "type": "mcq",
          "q": "72. [Topic 8] When should an API endpoint offload work to a Message Queue (BullMQ / RabbitMQ / Kafka) returning `202 Accepted` instead of completing everything synchronously?",
          "hint": "Think of slow CPU/external tasks (PDF export, OCR/ML, bulk email) and burst spike smoothing.",
          "options": [
              "For fast sub-10ms Primary Key login lookups",
              "For slow I/O/CPU pipelines (PDF generation, email delivery, OCR/embeddings) where decoupling protects HTTP response latency and enables retries + Dead Letter Queues (DLQ)",
              "To replace PostgreSQL/MariaDB ACID primary ledgers cleanly",
              "Only when running single-threaded Java Swing apps"
          ],
          "ans": 1,
          "exp": "Async queues absorb burst spikes, keep HTTP latency low (`202 Accepted`), and support resilient worker retries + Dead Letter Queues for failed jobs."
      },
      {
          "type": "mcq",
          "q": "73. [Topic 8] Which API rate-limiting algorithm prevents the 2x boundary-burst loophole of Fixed Windows cleanly while permitting controlled short bursts?",
          "hint": "Contrast window-edge spikes against continuous token refills or weighted sliding tracking.",
          "options": [
              "Naive Fixed Window without boundary tracking",
              "Token Bucket (or Sliding Window Counter) returning HTTP 429 Too Many Requests with Retry-After",
              "HTTP 301 permanent redirects cleanly",
              "Removing Load Balancers cleanly"
          ],
          "ans": 1,
          "exp": "Fixed Windows let twice the limit fire right across `:59` and `:00`; Token Bucket smoothly controls steady rate + bounded burst capacity cleanly."
      },
      {
          "type": "mcq",
          "q": "74. [Topic 8] In a URL Shortener design (`bit.ly`), why does returning `302 Found` differ critically from `301 Moved Permanently`, and how many codes fit in 7 Base62 characters?",
          "hint": "Think about browser HTTP caching impact on click-count analytics and 62^7 math.",
          "options": [
              "301 enables real-time server analytics while 302 caches forever in Chrome",
              "301 lets browsers cache the redirect locally (reducing server hits but losing analytics); 302 sends every click through your server for tracking. Base62 across 7 chars gives 62^7 (~3.5 trillion) short URLs",
              "Base62 allows only 620 URLs total",
              "302 deletes cookies automatically across origins"
          ],
          "ans": 1,
          "exp": "301 caches permanently in the browser skipping the shortener backend; 302 preserves click telemetry on every redirect. 62^7 provides ~3.52 trillion unique alphanumeric codes."
      },
      {
          "type": "mcq",
          "q": "75. [Topic 9] Why does a standard shrinking Sliding Window work for 'Longest Subarray with Sum <= K' ONLY on non-negative numbers, whereas 'Count Subarrays Equal to K' with negative numbers requires Prefix Sum + HashMap?",
          "hint": "Evaluate whether shrinking left pointer L guarantees monotonic sum reduction.",
          "options": [
              "HashMaps cannot store positive sums",
              "Sliding Window relies on monotonicity (shrinking L shrinks sum); negative values break monotonicity so future elements might cancel excess sums — solved cleanly in O(N) via `prefixSum - k` lookup + `{0: 1}` seed",
              "Sorting the array keeps contiguous subarray order unchanged",
              "Two Pointers always requires O(N^2) space"
          ],
          "ans": 1,
          "exp": "Negative values allow a window sum to jump up and down unpredictably, breaking the shrink invariant; Prefix Sum + HashMap handles arbitrary signs in O(N) time and space."
      },
      {
          "type": "mcq",
          "q": "76. [Topic 9] What is the true worst-case time complexity of a Monotonic Stack algorithm (e.g., Next Greater Element / Daily Temperatures) containing a `while` pop loop inside a single `for (i = 0..N-1)` loop?",
          "hint": "Count how many total times any element can ever be pushed onto or popped from the stack.",
          "options": [
              "O(N^2) because a while loop is nested inside the for loop",
              "Amortized O(N), because each element is pushed at most once and popped at most once across the entire run (max 2N stack ops total)",
              "O(N log N) due to Red-Black Tree balancing",
              "O(2^N) recursion depth"
          ],
          "ans": 1,
          "exp": "Even though one iteration might pop multiple smaller items, across all iterations combined total pops cannot exceed N."
      },
      {
          "type": "mcq",
          "q": "77. [Topic 9] In Binary Search, why do experienced engineers write `int mid = lo + (hi - lo) / 2;` cleanly and when does Binary Search apply BEYOND searching sorted arrays?",
          "hint": "Address 32-bit integer overflow and monotonic predicate spaces (FFFF...TTTT).",
          "options": [
              "Binary Search works only on LinkedLists",
              "`(lo + hi) / 2` can overflow 32-bit signed ints when `lo + hi > Integer.MAX_VALUE`; beyond arrays, Binary Search applies to any monotonic Feasibility/Answer Space (O(N log Range))",
              "lo + (hi - lo) / 2 runs in O(1) time on unsorted linked lists",
              "It prevents HashMap key collisions cleanly"
          ],
          "ans": 1,
          "exp": "Computing `lo + (hi - lo) / 2` prevents signed overflow, and monotonic `canFinish(mid)` predicates let Binary Search optimize minimum capacities/speeds efficiently."
      },
      {
          "type": "mcq",
          "q": "78. [Topic 9] When scanning an integer stream of 50 million events to track the **Kth Largest** element, which data structure and complexity are optimal?",
          "hint": "Keep ONLY K candidates in RAM with rapid smallest-element eviction.",
          "options": [
              "Sort all 50M values in an ArrayList on each event — O(N^2 log N)",
              "Maintain a Min-Heap (PriorityQueue) of max size K — O(N log K) time and O(K) space, where `heap.peek()` is the Kth Largest",
              "Maintain a Max-Heap of size K",
              "Use a Queue without sorting"
          ],
          "ans": 1,
          "exp": "A Min-Heap of capacity K retains the K largest elements seen so far; its smallest item at the root (`peek()`) is the exact Kth Largest in O(1)!"
      },
      {
          "type": "mcq",
          "q": "79. [Topic 9] A recursive Tree Diameter function calls a separate `getHeight(node.left) + getHeight(node.right)` inside every node traversal. What complexity bug occurs on a skewed tree, and how do you fix it?",
          "hint": "Compute height once bottom-up while updating the diameter accumulator.",
          "options": [
              "O(N log N) space overflow",
              "Recomputing height per node degrades into O(N^2) on skewed trees; merge height return + max-diameter update in ONE bottom-up postorder DFS pass for O(N) time and O(H) stack space",
              "Inorder BST traversal fixes time to O(1)",
              "Converting recursion into Bubble Sort"
          ],
          "ans": 1,
          "exp": "Postorder bottom-up DFS computes left/right heights once per edge, updating a running diameter (`leftH + rightH`) cleanly in single-pass O(N) time."
      },
      {
          "type": "mcq",
          "q": "80. [Topic 9] Which statement is ALWAYS true about traversals on a Binary Search Tree (BST) vs. unweighted Graph shortest path?",
          "hint": "Connect BST property to Inorder DFS, and unweighted shortest hops to BFS enqueue marking.",
          "options": [
              "Postorder of a BST is sorted; DFS always finds the shortest unweighted path",
              "Inorder traversal of a BST yields values in sorted ascending order; BFS finds shortest unweighted paths cleanly when `visited` is marked AT ENQUEUE TIME (before pushing into queue)",
              "Marking BFS visited only after popping never causes duplicate queue entries",
              "Dijkstra runs faster on unweighted trees than BFS"
          ],
          "ans": 1,
          "exp": "BST Left <= Root <= Right makes Inorder output sorted; BFS explores wave-by-wave by edge count, and marking visited during enqueue prevents multi-parent blowups."
      },
      {
          "type": "mcq",
          "q": "81. [Topic 9] How do Dijkstra's Algorithm and Kahn's Topological Sort behave on directed graphs with cycles vs. negative edge weights?",
          "hint": "Separate DAG requirement for Kahn from Dijkstra's greedy non-negative weight assumption.",
          "options": [
              "Kahn's Topological Sort succeeds even if directed cycles exist; Dijkstra handles negative edge weights accurately",
              "Kahn's BFS processes only acyclic DAG nodes (if `processedCount < V`, a cycle exists); Dijkstra requires non-negative edge weights cleanly (negative weights break greedy relaxation, needing Bellman-Ford)",
              "Dijkstra uses Union-Find instead of a PriorityQueue",
              "Bellman-Ford runs in O(1) time on dense graphs"
          ],
          "ans": 1,
          "exp": "In Kahn's algorithm, cycle members never hit indegree 0 so `count < V` proves a cycle; Dijkstra assumes adding edges only increases path cost (non-negative weights)."
      },
      {
          "type": "mcq",
          "q": "82. [Topic 9] Which optimizations give Disjoint Set Union (Union-Find) near-constant `O(alpha(N))` amortized time for cycle detection & connected components?",
          "hint": "Combine flat parent shortcutting with shallow tree balancing.",
          "options": [
              "Sorting edges before every find()",
              "Path Compression in `find()` paired with Union by Rank/Size in `union()`",
              "Storing an N x N adjacency matrix",
              "Replacing arrays with LinkedList iteration"
          ],
          "ans": 1,
          "exp": "Path compression flattens lookup paths directly to the root, while union by rank/size keeps trees balanced — yielding inverse-Ackermann `O(alpha(N))` amortized performance."
      },
      {
          "type": "mcq",
          "q": "83. [Topic 9] When compressing a 2D Knapsack DP table into a 1D `dp[w]` array, why MUST **0/1 Knapsack** loop `w` backward (`W` down to `wt`) while **Unbounded Coin Change** loops forward (`wt` up to `W`)?",
          "hint": "Prevent vs allow reusing the same item multiple times in the current row transition.",
          "options": [
              "Loop direction affects only Java compiler syntax",
              "0/1 Knapsack loops backward so `dp[w - wt]` still reflects the prior item row (at most 1 use); Coin Change loops forward so the current coin can accumulate onto `dp[a - c]` repeatedly (unlimited reuse)",
              "Both must loop backward or both miss base cases",
              "1D Coin Change counts permutations unless looping over amount first inside outer loop"
          ],
          "ans": 1,
          "exp": "Backward capacity iteration reads un-updated previous-row states (0/1 single choice), while forward iteration lets already-updated cells reuse the item infinitely!"
      },
      {
          "type": "mcq",
          "q": "84. [Topic 9] For input constraint `N <= 10^5` in a coding assessment, which algorithm families pass reliably vs. hitting Time Limit Exceeded (TLE)?",
          "hint": "Apply the ~10^7–10^8 operations/sec threshold against Big-O classes.",
          "options": [
              "O(2^N) backtracking passes cleanly at N = 10^5",
              "O(N^2) passes (10^10 ops), while O(N) fails",
              "O(N) (Two Pointers, Sliding Window, Prefix Sum, Stack/Hash) and O(N log N) (Sorting, Heap, Binary Search) pass cleanly, whereas O(N^2) (~10^10 ops) hits TLE",
              "Only O(1) math formulas pass when N = 10^5"
          ],
          "ans": 2,
          "exp": "At N = 10^5, N^2 hits 10^10 ops (guaranteed TLE), whereas O(N log N) is ~1.7 x 10^6 ops and passes with huge margin."
      },
      {
          "type": "mcq",
          "q": "85. [Topic 10] Why should a Dockerfile run `COPY package*.json ./` and `RUN npm ci` BEFORE `COPY . .`?",
          "hint": "Understand how Docker build cache invalidates downstream layers.",
          "options": [
              "npm ci fails if JavaScript files exist in the folder",
              "Docker caches layers top-down and invalidates every step after a changed layer — putting package manifests first avoids reinstalling node_modules on every source code tweak",
              "COPY package*.json enables TLS certificates automatically",
              "Docker images do not allow `.js` files after node_modules"
          ],
          "ans": 1,
          "exp": "Ordering immutable manifests + dependency installation before source code keeps heavy dependency layers cached across rapid edits."
      },
      {
          "type": "mcq",
          "q": "86. [Topic 10] A developer builds a file upload feature saving PDFs to `/app/uploads` on a Render / PaaS web container, then discovers uploads vanish after redeploy. Why?",
          "hint": "Recall container / PaaS local disk lifecycle behavior vs. object storage.",
          "options": [
              "Express deletes files over 10KB automatically",
              "PaaS / container filesystems are ephemeral and reset on every restart/redeploy or horizontal scale — store user assets in persistent Object Storage (S3/Blob/R2)",
              "Nginx compresses `/app/uploads` into React chunks cleanly",
              "Node.js lacks filesystem write support on Linux"
          ],
          "ans": 1,
          "exp": "Cloud PaaS containers recreate stateless local disks across deploys and scale-outs; store uploads outside the container in durable object storage."
      },
      {
          "type": "mcq",
          "q": "87. [Topic 10] Why do production Linux VPS stacks place Nginx in front of Node.js or FastAPI rather than exposing the app server directly to public traffic?",
          "hint": "Identify Nginx's strengths: TLS, static assets, slow-client buffering, rate limits, and multi-upstream routing.",
          "options": [
              "Node.js cannot bind ports above 1024",
              "Nginx handles TLS termination, gzipped static files, slow-client buffering (Slowloris defense), edge rate limits, and load-balancing cleanly without tying up Node's event loop",
              "Nginx automatically migrates Sequelize tables cleanly",
              "Browser CORS preflights bypass Nginx completely"
          ],
          "ans": 1,
          "exp": "Offloading TLS, compression, static caching, request buffering, and routing to Nginx protects backend runtime threads and simplifies zero-downtime restarts."
      },
      {
          "type": "mcq",
          "q": "88. [Topic 10] How should database schema updates and new application code be ordered during a zero-downtime Rolling or Blue-Green deployment?",
          "hint": "Apply the Expand-and-Contract rule so both old and new versions run safely together.",
          "options": [
              "Drop legacy columns before draining old servers",
              "Deploy backward-compatible additive DB migrations FIRST (e.g., nullable columns) so old and new pods both succeed, swap/roll healthy app pods via `/health`, then drop legacy columns in a later release",
              "Run `sequelize.sync({ force: true })` inside every container startup",
              "Shut down Nginx cleanly for 30 minutes on every deploy"
          ],
          "ans": 1,
          "exp": "Expand-and-contract migrations guarantee old running nodes never crash during the rolling transition while the new schema activates."
      },
      {
          "type": "mcq",
          "q": "89. [Topic 10] You committed and pushed a regression commit `abc123` to shared `main`. Which Git command is safest for teammates' branches?",
          "hint": "Separate safe additive inverse commits from rewriting shared branch SHA history.",
          "options": [
              "git reset --hard HEAD~1 && git push --force",
              "git revert abc123 (creates a clean new inverse commit while preserving shared commit history)",
              "git rebase -i HEAD~5 && git push --force",
              "Delete the `.git` folder locally cleanly"
          ],
          "ans": 1,
          "exp": "`git revert` creates a new safe inverse commit without rewriting shared history (`rebase` / `reset --force` breaks teammates' local branches)."
      },
      {
          "type": "mcq",
          "q": "90. [Topic 10] Contrast `git reset --soft HEAD~1`, `git reset --mixed HEAD~1`, and `git reset --hard HEAD~1` cleanly.",
          "hint": "Track what survives in the Staging Index vs Working Directory vs wiped permanently.",
          "options": [
              "All three delete all uncommitted edits permanently",
              "--soft moves HEAD back keeping changes STAGED; --mixed (default) keeps edits in working dir UNSTAGED; --hard discards index AND working directory changes",
              "--hard pushes commits to GitHub automatically",
              "--soft reverts commits on shared branches without changing HEAD"
          ],
          "ans": 1,
          "exp": "Only `--hard` wipes working tree changes; `--soft` leaves edits ready to recommit and `--mixed` leaves edits unstaged for selective re-staging."
      },
      {
          "type": "mcq",
          "q": "91. [Topic 10] On a Linux production server, an app crashes with `EADDRINUSE: address already in use :::4000`. Which command sequence locates the process and shuts it down cleanly?",
          "hint": "Find listening TCP port PID cleanly (`ss`/`lsof`) and issue graceful `SIGTERM` before `SIGKILL`.",
          "options": [
              "rm -rf /tmp && chmod 777 /",
              "Run `ss -tulpn | grep :4000` (or `lsof -i :4000`) to find the PID, then send `kill -15 <pid>` (SIGTERM) for graceful shutdown before ever resorting to `kill -9` (SIGKILL)",
              "git bisect start",
              "df -i"
          ],
          "ans": 1,
          "exp": "`ss -tulpn` / `lsof` identifies the socket owner; `kill -15` triggers app graceful cleanup (`SIGTERM`), whereas `kill -9` terminates immediately without closing pools."
      },
      {
          "type": "mcq",
          "q": "92. [Topic 10] Why might Linux throw `ENOSPC: No space left on device` even when `df -h` shows only 40% disk block usage, and which CLI command reveals it?",
          "hint": "Think beyond byte blocks to filesystem file-entry table limits.",
          "options": [
              "Nginx ran out of SSL ports cleanly",
              "Inode exhaustion caused by millions of tiny uncleaned files — verify with `df -i` (and track bloated folders with `du -sh * | sort -h`)",
              "JavaScript Integer cache exceeded 127 cleanly",
              "Docker ignored COPY . ."
          ],
          "ans": 1,
          "exp": "Every file requires an inode; `df -i` reveals 100% inode usage cleanly when gigabytes of blocks remain free."
      },
      {
          "type": "mcq",
          "q": "93. [Topic 10] What do Linux permissions `chmod 600 ~/.ssh/id_ed25519` and `chmod 755 ./start.sh` enforce cleanly?",
          "hint": "Decode octal bits (`read=4`, `write=2`, `execute=1`) across Owner | Group | Others.",
          "options": [
              "600 grants full world read/write; 755 denies owner execution",
              "600 gives Owner read+write only (`rw-------`, required by SSH private keys); 755 gives Owner full `rwx` while Group & Others get read+execute (`r-x`)",
              "755 encrypts files with SHA-256",
              "600 allows everyone root sudo access cleanly"
          ],
          "ans": 1,
          "exp": "In octal bits: `6 = 4+2 (rw)` and `0 = none`; `7 = 4+2+1 (rwx)` and `5 = 4+1 (r-x)`."
      },
      {
          "type": "mcq",
          "q": "94. [Topic 10] Why should frontend build env vars (`VITE_API_URL`, `NEXT_PUBLIC_*`) NEVER store JWT secrets or MariaDB credentials, even when hidden in a private Git repo?",
          "hint": "Trace where Vite/Next public env prefixes end up during `npm run build`.",
          "options": [
              "Vite ignores `.env` files on Windows",
              "Frontend bundlers inline public-prefixed vars as plain text directly inside browser JavaScript bundles downloadable by every visitor via DevTools",
              "Private Git repos are encrypted differently for CI/CD",
              "MariaDB rejects HTTP requests from Vercel IPs automatically"
          ],
          "ans": 1,
          "exp": "Client bundles run in untrusted browsers — any value in `VITE_*` / `NEXT_PUBLIC_*` is readable by anyone inspecting Network or Sources."
      },
      {
          "type": "mcq",
          "q": "95. [Topic 11] Why is a context switch between two OS Processes significantly heavier than switching two Threads inside the same Process?",
          "hint": "Look at Virtual Address Space separation and the CPU TLB cache.",
          "options": [
              "Threads cannot use CPU registers",
              "Threads share the same virtual address space, Heap, code segment, and open File Descriptors; switching Processes swaps address spaces and flushes/invalidates TLB page mappings",
              "Processes share local call stacks cleanly while Threads isolate Heap",
              "Threads run strictly at OSI Layer 7"
          ],
          "ans": 1,
          "exp": "Each Thread holds its own registers, PC, and stack inside the shared process memory map, sparing costly page-table switches and TLB flushes."
      },
      {
          "type": "mcq",
          "q": "96. [Topic 11] Which synchronization tool has strict thread ownership (only the locking thread may unlock), and how do you break the 4 Coffman deadlock conditions cleanly in code?",
          "hint": "Separate Mutex vs Counting Semaphore, then look at Circular Wait.",
          "options": [
              "Semaphore enforces ownership; break Mutual Exclusion by disabling memory",
              "Mutex enforces ownership for critical sections while Semaphore counts permits for signaling; break Circular Wait reliably by ordering lock acquisitions consistently",
              "Round Robin scheduling eliminates deadlocks automatically",
              "TIME_WAIT prevents Thread starvation"
          ],
          "ans": 1,
          "exp": "Mutexes require the acquiring thread to release them (critical section protection), while ordered resource locking eliminates Circular Wait."
      },
      {
          "type": "mcq",
          "q": "97. [Topic 11] What happens in Virtual Memory when a process accesses an unswapped valid page vs. an unmapped null/protected pointer vs. RAM overcommitment?",
          "hint": "Distinguish OS Page Fault recovery, SIGSEGV termination, and Disk Thrashing.",
          "options": [
              "All three halt the CPU with BIOS panic",
              "Valid non-resident access raises a recoverable Page Fault (OS loads from disk into RAM frame); illegal address raises Segmentation Fault (SIGSEGV); RAM overcommit causes Thrashing (nonstop swapping)",
              "TLB miss deletes physical RAM frames",
              "Thrashing speeds up FIFO page replacement cleanly (Belady improvement)"
          ],
          "ans": 1,
          "exp": "Page Faults transparently fetch swapped valid pages, illegal accesses raise SIGSEGV, and overcommitted active working sets cause severe disk Thrashing."
      },
      {
          "type": "mcq",
          "q": "98. [Topic 11] Why does FIFO page replacement sometimes generate MORE page faults when given MORE physical RAM frames?",
          "hint": "Name the classic OS anomaly solved by stack algorithms like LRU.",
          "options": [
              "Thrashing Inversion",
              "Belady's Anomaly (FIFO ignores recency of use; LRU avoids it completely)",
              "TLB Aliasing",
              "ARP Spoofing"
          ],
          "ans": 1,
          "exp": "Belady's Anomaly demonstrates FIFO is non-monotonic under frame increases, whereas stack-property algorithms like LRU never worsen when given more frames."
      },
      {
          "type": "mcq",
          "q": "99. [Topic 11] In OS CPU Scheduling, what breaks if you set the Round Robin time quantum `q` extremely small (e.g., 10 microseconds) vs. arbitrarily huge?",
          "hint": "Compare context-switch overhead fraction against FCFS convoy behavior.",
          "options": [
              "Small q guarantees zero page faults; huge q eliminates I/O",
              "Tiny q wastes most CPU cycles performing context switches; huge q turns Round Robin into non-preemptive FCFS (causing Convoy Effect)",
              "Round Robin runs only on single-user DOS",
              "SJF always causes higher average waiting time than FCFS"
          ],
          "ans": 1,
          "exp": "An overly tiny quantum stalls useful throughput under context switching, while a huge quantum lets CPU-bound tasks starve interactive ones like FCFS."
      },
      {
          "type": "mcq",
          "q": "100. [Topic 11] Compare TCP Flow Control (`rwnd`) vs. TCP Congestion Control (`cwnd`) vs. `TIME_WAIT` on socket close:",
          "hint": "Separate protecting the receiver buffer from protecting intermediate network routers, and 2*MSL packet draining.",
          "options": [
              "`rwnd` speeds up DNS; `cwnd` encrypts TLS packets",
              "`rwnd` keeps the sender from overwhelming the receiver's buffer; `cwnd` (Slow Start/AIMD) prevents flooding intermediate network links; `TIME_WAIT` (2*MSL) drains delayed packets & re-acks lost FIN ACKs",
              "TCP uses UDP handshakes when rwnd hits zero",
              "TIME_WAIT only applies to HTTP GET requests with status 200"
          ],
          "ans": 1,
          "exp": "TCP caps in-flight bytes to `min(rwnd, cwnd)` and holds closed active sockets in `TIME_WAIT` cleanly for `2 * MSL` so stray duplicate segments never corrupt fresh sockets."
      },
      {
          "type": "mcq",
          "q": "101. [Topic 11] Why do DNS queries, real-time audio/video streams, and HTTP/3 (QUIC) choose UDP over classic TCP?",
          "hint": "Look at connection setup latency and TCP Head-of-Line blocking across streams.",
          "options": [
              "UDP automatically encrypts payloads with AES-256 without certificates",
              "UDP skips the 3-way handshake and retransmission stalls (no Head-of-Line blocking), giving ultra-low latency for short queries (DNS), real-time media, or QUIC user-space streams",
              "TCP cannot run over Ethernet LAN switches",
              "UDP works strictly on ports below 100"
          ],
          "ans": 1,
          "exp": "Avoiding mandatory connection handshakes and single-packet stall blocking lets UDP deliver instant short requests or independent QUIC/media streams cleanly."
      },
      {
          "type": "mcq",
          "q": "102. [Topic 11] Why does HTTPS/TLS use BOTH asymmetric cryptography (ECDHE/RSA) AND symmetric encryption (AES-GCM) cleanly?",
          "hint": "Balance trust/key-agreement over public networks against high-throughput packet encryption speed.",
          "options": [
              "AES-GCM cannot run inside Node.js V8",
              "Asymmetric crypto proves CA identity & derives a shared secret securely over an untrusted network during handshake, then switches to ~1000x faster Symmetric AES-GCM for actual HTTP data",
              "Symmetric keys verify X.509 browser certificates without a CA",
              "TLS runs purely inside HTML `<script>` tags"
          ],
          "ans": 1,
          "exp": "Asymmetric primitives solve key exchange + server authentication cleanly during handshake, while symmetric ciphers encrypt bulk traffic at hardware speed."
      },
      {
          "type": "mcq",
          "q": "103. [Topic 11] Arrange the exact order of a cold `https://api.example.com` browser request before pixels appear on screen:",
          "hint": "Resolve IP -> establish reliable socket -> verify cert/encrypt -> send GET -> parse DOM/CSSOM/Paint.",
          "options": [
              "TCP Handshake -> DNS Lookup -> HTTP GET -> TLS Handshake -> DOM",
              "DNS Resolution (Browser/OS/Resolver -> Root -> TLD -> Auth) -> TCP 3-Way Handshake -> TLS 1.3 Handshake -> HTTP Request/Response -> DOM + CSSOM -> Layout -> Paint",
              "TLS Handshake -> ARP -> Browser Paint -> DNS Lookup",
              "DOM Paint -> HTTP GET -> DNS Lookup -> TCP SYN"
          ],
          "ans": 1,
          "exp": "Chrome needs the IP first (DNS), then opens the socket (TCP), secures it (TLS), exchanges HTTP bytes, and finally parses DOM/CSSOM to compute Layout and Paint."
      },
      {
          "type": "mcq",
          "q": "104. [Topic 11] Match these critical infrastructure protocols and default TCP/UDP ports cleanly: DNS, HTTPS, SSH, MySQL/MariaDB, Postgres, Redis:",
          "hint": "Memorize standard server port numbers used during prod debugging and firewall setup.",
          "options": [
              "DNS: 22 | HTTPS: 80 | SSH: 443 | MariaDB: 6379",
              "DNS: 53 | HTTPS: 443 | SSH: 22 | MySQL/MariaDB: 3306 | Postgres: 5432 | Redis: 6379",
              "DNS: 5432 | HTTPS: 3306 | SSH: 53 | Redis: 25",
              "HTTPS: 8080 | SSH: 21 | Postgres: 27017 | Redis: 80"
          ],
          "ans": 1,
          "exp": "22=SSH, 53=DNS, 80=HTTP, 443=HTTPS, 3306=MySQL/MariaDB, 5432=Postgres, 6379=Redis — vital for `ss -tulpn` and firewall rule checks."
      },
      {
          "type": "mcq",
          "q": "105. [Topic 12] Why does contextual BERT differentiate 'bank deposit' from 'river bank', whereas TF-IDF and classic Word2Vec treat both instances identically?",
          "hint": "Look at how Bidirectional Self-Attention adjusts token vectors per context vs. fixed lookup tables.",
          "options": [
              "BERT removes all nouns before scoring",
              "BERT computes dynamic contextual embeddings using Bidirectional Self-Attention (`softmax(QK^T/sqrt(d_k))V`) over surrounding tokens, whereas Word2Vec stores 1 fixed vector per word",
              "Word2Vec uses 10x more Transformer layers than BERT",
              "TF-IDF runs multi-head attention across entire PDFs automatically"
          ],
          "ans": 1,
          "exp": "Self-attention mixes query/key/value representations across the whole input sentence so every token vector captures contextual meaning (solving polysemy)."
      },
      {
          "type": "mcq",
          "q": "106. [Topic 12] Why do retrieval pipelines embed documents once with a **Sentence-BERT Bi-Encoder** (`mean pooling`) instead of feeding every `(Query, Doc)` pair into a vanilla BERT Cross-Encoder?",
          "hint": "Contrast O(N) pre-computed vector storage + O(1) dot products against O(N) live GPU cross-attention passes per query.",
          "options": [
              "Cross-Encoders cannot score pairwise similarity",
              "Cross-Encoders require running full joint Transformer forward passes per `(Query, Doc)` candidate pair (too slow over 10k+ docs); SBERT encodes docs independently ONCE into L2-normalized vectors for sub-ms retrieval",
              "Bi-Encoders forbid cosine similarity metrics",
              "SBERT uses regex matching instead of neural weights"
          ],
          "ans": 1,
          "exp": "Bi-Encoders enable pre-indexing document embeddings in vector DBs for millisecond ANN search, while Cross-Encoders can optionally rerank just the top 20–50 results."
      },
      {
          "type": "mcq",
          "q": "107. [Topic 12] When embedding vectors `u` and `v` are L2-normalized (`||u|| = ||v|| = 1`), what does computing their simple dot product `u . v` equal?",
          "hint": "Plug `||u|| = ||v|| = 1` cleanly into `cos(u, v) = (u . v) / (||u|| * ||v||)`.",
          "options": [
              "Euclidean distance squared",
              "Exact Cosine Similarity ranging from -1 to +1",
              "TF-IDF Term Frequency",
              "ROC-AUC probability threshold"
          ],
          "ans": 1,
          "exp": "When norms equal 1, dividing by `||u|| * ||v||` disappears — making unit dot product identical to Cosine Similarity and ultra-fast on CPUs/GPUs."
      },
      {
          "type": "mcq",
          "q": "108. [Topic 12] Why should you avoid stripping stopwords (`not`, `no`, `without`) when feeding text into BERT or Sentence-BERT, unlike classic Bag-of-Words/TF-IDF baselines?",
          "hint": "Think about negation and syntactic dependencies inside self-attention.",
          "options": [
              "Stopwords cause Python syntax errors in PyTorch",
              "Self-Attention depends on negation and prepositions (`'not fraudulent'` vs `'fraudulent'`) cleanly to compute contextual polarity; removing them corrupts meaning",
              "WordPiece tokenizers cannot tokenize spaces cleanly",
              "TF-IDF requires BERT logits to calculate word frequency"
          ],
          "ans": 1,
          "exp": "Transformers preserve order and grammatical modifiers like `not`/`without`; dropping stopwords destroys contextual negation cues."
      },
      {
          "type": "mcq",
          "q": "109. [Topic 12] How does BERT's WordPiece / Subword tokenization handle unseen domain jargon (e.g., `'cryptojacking'` or typos) without throwing Unknown (`<UNK>`) collapse?",
          "hint": "Contrast word-level vocabularies against frequent subword unit splitting.",
          "options": [
              "It deletes unrecognized words cleanly",
              "It breaks rare words into known subword pieces (`crypto`, `##jack`, `##ing`) learned by frequency, preserving compositional meaning without `<UNK>` blind spots",
              "It falls back to SQL LIKE `%word%` queries",
              "It converts all unknown text to numeric zero vectors"
          ],
          "ans": 1,
          "exp": "Subword tokenization bridges character and full-word models so unseen compound words still compose cleanly from meaningful pieces."
      },
      {
          "type": "mcq",
          "q": "110. [Topic 12] An ML team runs `X_scaled = StandardScaler().fit_transform(X_all)` BEFORE `train_test_split()`. What flaw occurs and how does scikit-learn fix it cleanly?",
          "hint": "Spot statistical information leaking across validation boundaries.",
          "options": [
              "Overfitting decreases cleanly across test data",
              "Data Leakage: global mean/variance from test samples leaks into training; fit transformers strictly on `X_train` inside a scikit-learn `Pipeline` after splitting",
              "Stratified K-Fold eliminates scaling cleanly",
              "StandardScaler requires JSON serialization"
          ],
          "ans": 1,
          "exp": "Fitting preprocessors on combined data inflates offline validation scores artificially; always isolate `.fit()` to training folds via `Pipeline`."
      },
      {
          "type": "mcq",
          "q": "111. [Topic 12] On an imbalanced fraud dataset (99.5% Genuine, 0.5% Fraud), a dummy classifier predicting 'Genuine' every time scores 99.5% Accuracy cleanly. Which metrics expose the failure?",
          "hint": "Evaluate Recall (`TP / (TP + FN)`), Precision, F1-Score, and PR-AUC.",
          "options": [
              "Training Accuracy alone cleanly",
              "Recall (0% fraud caught!), Precision, F1-Score, and Precision-Recall AUC",
              "Euclidean Mean Squared Error",
              "Vector Embedding Norm"
          ],
          "ans": 1,
          "exp": "Accuracy misleads heavily under class imbalance; Fraud Recall (`TP/(TP+FN)`), Precision (`TP/(TP+FP)`), F1, and PR-AUC capture real minority-class detection."
      },
      {
          "type": "mcq",
          "q": "112. [Topic 12] Compare `Random Forest` (Bagging) vs. `XGBoost / Gradient Boosting` on how each ensemble improves base Decision Trees:",
          "hint": "Separate variance-reducing parallel averaging from bias-reducing sequential error fitting.",
          "options": [
              "Random Forest fixes residual errors sequentially; XGBoost averages deep independent trees",
              "Random Forest builds deep independent trees in parallel on bootstrap samples to reduce Variance; XGBoost builds sequential trees fitting prior residual gradients to reduce Bias",
              "Both algorithms require L2 distance normalization on tree splits",
              "LinearSVC uses bagging trees cleanly"
          ],
          "ans": 1,
          "exp": "Bagging reduces Variance across noisy deep trees concurrently; Boosting reduces Bias iteratively by focusing each step on prior mistakes."
      },
      {
          "type": "mcq",
          "q": "113. [Topic 12] When training `LinearSVC` or `LogisticRegression` on mixed numeric features (age `0..90` and income `0..5,000,000`), why MUST you scale features while `XGBoost` doesn't need it?",
          "hint": "Compare margin/gradient dot-product magnitudes against monotonic axis-aligned tree thresholds.",
          "options": [
              "LinearSVC cannot multiply floats cleanly",
              "Linear/SVM weights depend on feature scale in dot products and L2 penalties (so huge income dominates margin), whereas decision trees split monotonically on single thresholds regardless of scale",
              "XGBoost deletes negative columns cleanly",
              "Tree models run exclusively inside React WebAssembly"
          ],
          "ans": 1,
          "exp": "Gradient/margin models distort decision boundaries under unscaled features, whereas single-feature inequality splits (`x > c`) stay invariant under scaling."
      },
      {
          "type": "mcq",
          "q": "114. [Topic 12] How do L1 (Lasso) and L2 (Ridge) regularization penalties prevent overfitting differently?",
          "hint": "Recall sparse zero weights (`|w|`) vs. uniform weight shrinkage (`w^2`).",
          "options": [
              "L1 shrinks gradients uniformly without zeroing weights; L2 forces sparse feature deletion",
              "L1 adds `|w|` penalty producing sparse zero weights (built-in feature selection); L2 adds `w^2` penalty shrinking correlated weights smoothly toward zero cleanly",
              "Both increase training loss variance deliberately",
              "Regularization is identical to increasing epochs cleanly"
          ],
          "ans": 1,
          "exp": "L1 diamond geometry pushes unhelpful weights directly to 0, while smooth L2 shrinks large weights proportionally to curb overfitting."
      },
      {
          "type": "mcq",
          "q": "115. [Topic 13] When an enterprise needs grounded Q&A over daily updated internal policy PDFs with clickable page citations and per-tenant RBAC, why choose RAG over fine-tuning?",
          "hint": "Contrast parametric weight updates against dynamic non-parametric retrieval + instant updates.",
          "options": [
              "Fine-tuning deletes hallucinations completely across arbitrary fresh facts without retrieval",
              "Fine-tuning adapts format/tone slowly on frozen snapshots, whereas RAG injects live authorized chunks cleanly at query time with source citations and instant deletion/updates",
              "RAG removes the need for Vector or Keyword indexing",
              "Vector Databases execute SQL transactions faster than MariaDB"
          ],
          "ans": 1,
          "exp": "RAG separates factual knowledge storage (retrievable, auditable, RBAC-filterable) from LLM reasoning weights cleanly."
      },
      {
          "type": "mcq",
          "q": "116. [Topic 13] Why do production RAG chunkers use overlapping windows (e.g., 300-512 tokens with 15% overlap) instead of splitting cleanly with zero overlap every 50 tokens or 3,000 tokens?",
          "hint": "Balance semantic boundary continuity against embedding dilution and Lost-in-the-Middle.",
          "options": [
              "Overlap prevents ChromaDB from reading UTF-8 characters",
              "Tiny chunks drop context cleanly; huge chunks blur topic vectors and worsen LLM Lost-in-the-Middle misses; moderate recursive chunks + overlap preserve sentences split across borders",
              "3,000-token chunks take O(1) dot-product RAM without compression",
              "ChromaDB rejects chunks smaller than 1,000 words"
          ],
          "ans": 1,
          "exp": "Moderate recursive chunks keep embeddings topically focused while overlap ensures key clauses straddling boundaries remain retrievable."
      },
      {
          "type": "mcq",
          "q": "117. [Topic 13] Users search exact error strings ('ERR-904B') and ISIN codes inside your RAG knowledge base, but dense SBERT search misses exact matches. How do you fix this?",
          "hint": "Combine sparse exact lexical matching with dense semantic vectors.",
          "options": [
              "Lower cosine similarity threshold to 0.01",
              "Use Hybrid Search pairing sparse BM25 exact keyword scoring with dense vector similarity fused via Reciprocal Rank Fusion (RRF)",
              "Replace Python FastAPI with HTML iframes cleanly",
              "Drop chunk metadata cleanly before indexing"
          ],
          "ans": 1,
          "exp": "Hybrid retrieval (BM25 + dense vector + RRF) excels at both exact opaque codes/identifiers AND paraphrased conceptual questions."
      },
      {
          "type": "mcq",
          "q": "118. [Topic 13] How does ChromaDB's HNSW index achieve millisecond Approximate Nearest Neighbor (ANN) vector queries across 500k+ chunks instead of O(N * D) brute-force scanning?",
          "hint": "Picture multi-layer navigable skip-list proximity graphs.",
          "options": [
              "It sorts all vectors alphabetically in SQL ORDER BY",
              "HNSW constructs layered proximity graphs where sparse upper layers take wide jumps near the target cluster before dense bottom layers converge locally in ~O(log N) hops",
              "HNSW runs full BERT cross-attention per stored chunk on every query",
              "It hashes vectors into MD5 strings"
          ],
          "ans": 1,
          "exp": "HNSW trades tiny exact-recall margins (>95% typical) for orders-of-magnitude faster logarithmic graph traversal over high-dimensional vectors."
      },
      {
          "type": "mcq",
          "q": "119. [Topic 13] In a multi-tenant RAG app storing all funds inside ChromaDB, where MUST tenant access filtering happen?",
          "hint": "Prevent cross-tenant context leakage cleanly BEFORE the top-K context reaches the LLM.",
          "options": [
              "Ask the LLM politely inside the prompt to hide competitor chunks if leaked",
              "Apply strict ChromaDB `where` metadata pre-filtering (`where: { tenant_id: user.tenantId }`) during retrieval so unauthorized vectors are never returned or placed in prompts",
              "Filter strings on the React frontend after LLM generation",
              "Disable HTTPS between client and FastAPI"
          ],
          "ans": 1,
          "exp": "Never trust LLM system prompts for RBAC boundaries; isolate tenant permissions cleanly inside retrieval metadata filters before context assembly."
      },
      {
          "type": "mcq",
          "q": "120. [Topic 13] What exact problem do IoU (Intersection over Union) and NMS (Non-Maximum Suppression) solve in a YOLOv8 detection pipeline?",
          "hint": "Deduplicate multiple overlapping candidate grid bounding boxes around one physical object.",
          "options": [
              "IoU generates SQL joins cleanly; NMS converts audio WAV to MP3",
              "YOLOv8 emits overlapping boxes around an object; NMS retains the top-confidence box and suppresses same-class neighbors exceeding an IoU overlap threshold",
              "NMS trains ResNet weights during browser render",
              "IoU strips stopwords from EasyOCR output cleanly"
          ],
          "ans": 1,
          "exp": "NMS ranks predictions by score and removes redundant candidate detections overlapping heavily (`IoU > threshold`) on the same target object."
      },
      {
          "type": "mcq",
          "q": "121. [Topic 13] What unique capability makes **OpenCLIP** effective for checking whether an image crop matches a visual/textual class without training custom classifiers per SKU?",
          "hint": "Look at OpenCLIP's dual-tower contrastive alignment between image patches and text descriptions.",
          "options": [
              "OpenCLIP performs CTC sequence decoding on handwriting",
              "Contrastive pretraining projects both images and text descriptions into one shared vector space so similarity works via cosine dot product zero-shot",
              "OpenCLIP creates relational Postgres tables automatically",
              "OpenCLIP encrypts JWT refresh cookies"
          ],
          "ans": 1,
          "exp": "Shared multimodal latent alignment enables image-to-image AND image-to-text zero-shot verification with fast normalized embeddings."
      },
      {
          "type": "mcq",
          "q": "122. [Topic 13] Why do real-world verification pipelines crop detected regions with YOLOv8 and apply OpenCV CLAHE contrast/deskewing BEFORE calling EasyOCR?",
          "hint": "Consider EasyOCR's CRAFT + CRNN sensitivity to cluttered backgrounds, shadows, and skew.",
          "options": [
              "EasyOCR crashes on PNG images smaller than 100MB",
              "Cluttered backgrounds, shadows, and tilt distort CRAFT text boxes and CRNN CTC decoding; tight deskewed ROI crops isolate characters and boost OCR precision/speed sharply",
              "OpenCV replaces FastAPI event loops cleanly",
              "EasyOCR requires BERT Cross-Encoders per pixel"
          ],
          "ans": 1,
          "exp": "Tight ROI cropping + lighting normalization (CLAHE/deskew) removes visual clutter, lifting OCR accuracy while cutting inference pixels."
      },
      {
          "type": "mcq",
          "q": "123. [Topic 13] Why architect a verification system to run YOLOv8 + OpenCLIP + EasyOCR first and escalate ONLY uncertain low-confidence frames to a Vision-Language Model (like Qwen VLM)?",
          "hint": "Balance ~20–80ms lightweight CV latency/cost against multi-second heavyweight VLM inference.",
          "options": [
              "VLMs cannot process PNG or JPEG images",
              "Cascaded confidence gating resolves ~80% of clear frames locally in <80ms at near-zero GPU cost while reserving heavyweight VLM visual reasoning solely for borderline edge cases",
              "YOLOv8 requires a VLM to calculate Non-Maximum Suppression",
              "EasyOCR always generates slower outputs than a 72B VLM"
          ],
          "ans": 1,
          "exp": "Gated escalation delivers fast p95 latency and low compute bills without sacrificing VLM semantic/layout accuracy on tricky edge inputs."
      },
      {
          "type": "mcq",
          "q": "124. [Topic 13] Which RAGAS metric pair cleanly isolates whether a bad RAG response resulted from broken retrieval vs. the LLM hallucinating despite correct retrieved snippets?",
          "hint": "Separate evaluating the retrieved documents (`Recall/Precision`) from checking answer entailment (`Faithfulness`).",
          "options": [
              "Train Accuracy vs Inference Batch Size",
              "Context Recall / Context Precision (measures retrieval quality) vs. Faithfulness (measures whether generated claims actually match retrieved chunks)",
              "IoU vs CER solely",
              "Time-to-First-Byte vs DNS TTL"
          ],
          "ans": 1,
          "exp": "RAGAS separates retriever metrics (`Context Recall/Precision`) from generator grounding (`Faithfulness`), showing exactly which stage needs tuning."
      },
      {
          "type": "mcq",
          "q": "125. [Topic 14] When explaining a past team or internship system to an SDE panel using STAR, what distinguishes a top-tier answer from a generic walkthrough?",
          "hint": "Evaluate ownership ('I' vs vague 'we'), measurable reasoning, and honest trade-off awareness.",
          "options": [
              "Reciting marketing buzzwords without naming endpoints, SQL tables, or bottlenecks",
              "Keeping Context brief (15s), speaking cleanly with 'I' on exact components owned, defending architectural trade-offs (e.g., why SQL FOR UPDATE or SBERT), and citing measurable improvements",
              "Claiming the first draft had zero bugs and needs zero scaling changes",
              "Blaming teammates cleanly whenever latency spiked"
          ],
          "ans": 1,
          "exp": "Panels hire engineers who own clear technical boundaries, articulate why one architecture beat alternatives cleanly, and diagnose bugs objectively."
      },
      {
          "type": "mcq",
          "q": "126. [Topic 14] Suppose your prototype stored JWTs in `localStorage`, and an interviewer challenges XSS exposure. Which response scores highest?",
          "hint": "Demonstrate self-awareness, exact mechanism knowledge, and the production upgrade.",
          "options": [
              "Insist `localStorage` is completely immune to injected JavaScript",
              "Acknowledge candidly it was a rapid dev choice, explain the XSS token-read risk cleanly, and describe migrating to short-lived in-memory access tokens + HttpOnly/SameSite refresh rotation cookies",
              "Claim HTTP status 302 fixes XSS permanently",
              "Move passwords directly into browser React props"
          ],
          "ans": 1,
          "exp": "Candid trade-off awareness plus a concrete production remediation beats bluffing every single time in senior engineering interviews."
      },
      {
          "type": "mcq",
          "q": "127. [Topic 14] Why does choosing a Relational SQL engine (MariaDB/MySQL) with 3NF foreign keys beat NoSQL document embedding for an enterprise inventory and ledger portal?",
          "hint": "Connect entity relationships, monetary decimal precision, and multi-table transactional atomicity.",
          "options": [
              "MongoDB cannot store JSON objects cleanly",
              "Strict Foreign Key integrity, exact `DECIMAL(10,2)` financial types, composite B+ tree queries, and multi-table ACID transactions (order + stock + audit log) protect correctness without app-level join glue",
              "SQL removes all indexing overhead completely",
              "Relational databases never need backups or migrations"
          ],
          "ans": 1,
          "exp": "Structured financial/inventory workflows depend heavily on cross-table consistency, referential constraints, and ACID atomicity."
      },
      {
          "type": "mcq",
          "q": "128. [Topic 14] During a live coding or design round, what is the strongest first 60 seconds BEFORE writing any code on a whiteboard?",
          "hint": "Prevent solving the wrong problem by confirming constraints, edge cases, and complexity targets upfront.",
          "options": [
              "Start coding blindly as fast as possible cleanly without asking anything",
              "Restate the problem cleanly, clarify constraints (`N`, duplicates, negative values, null inputs), verify one small example trace, and confirm target Big-O before coding",
              "Immediately write a brute-force O(2^N) loop without mentioning complexity",
              "Skip testing boundary cases after writing code"
          ],
          "ans": 1,
          "exp": "Aligning on inputs, constraints, and Big-O budgets upfront avoids wasted rewrites and shows real-world engineering communication."
      },
      {
          "type": "mcq",
          "q": "129. [Topic 14] You built a flagship dashboard with an ORM and now get asked: 'What breaks first at 10x traffic and how do you prepare it cleanly?' Which checklist is complete?",
          "hint": "Cover compute statefulness, database queries/replicas, caching, and async queues.",
          "options": [
              "Add console.log inside every route and increase React CSS font sizes",
              "Keep APIs stateless behind an L7 LB, fix ORM N+1 queries with eager `include` + composite indexes (`EXPLAIN`), add Read Replicas + Redis Cache-Aside, and offload heavy work to Queues with Rate Limiting",
              "Switch from DECIMAL to FLOAT cleanly",
              "Run `sequelize.sync({ force: true })` on every horizontal replica boot"
          ],
          "ans": 1,
          "exp": "Systematically addressing stateless horizontal scaling, DB index/query efficiency, read replicas/caching, async decoupling, and rate limiting shows full-stack maturity."
      },
      {
          "type": "mcq",
          "q": "130. [Topic 14] At the close of a technical interview, which question demonstrates strong engineering ownership to the panel?",
          "hint": "Focus on engineering craft, testing, deployment rigor, and team onboarding.",
          "options": [
              "'Can I skip writing unit tests and git commits if my code compiles locally?'",
              "'How does your engineering team handle CI checks, schema migrations, and code reviews before releasing financial/production updates?'",
              "'Does the office provide free snacks only on Fridays?'",
              "'What does your company actually build?'"
          ],
          "ans": 1,
          "exp": "Thoughtful questions about engineering quality bars, release safety, and 90-day onboarding signal immediate readiness for production software teams."
      },
      {
          "type": "mcq",
          "q": "131. [NAV Readiness] What key facts accurately summarize NAV Fund Administration Group for your Jaipur SDE interview?",
          "hint": "Recall founding history, Jaipur hub timeline, bootstrapped AUA scale, and hedge/digital-asset domain.",
          "options": [
              "A food-delivery startup founded in 2022 exclusively running static HTML blogs",
              "Founded 1991 in Chicago by Nav Gupta, operating a major Jaipur tech/ops hub since 2001 (Sitapura & Kanakpura), bootstrapped past $540B+ AUA for 2,750+ global hedge, PE, and digital-asset funds ($45B+ across 1,000+ crypto funds)",
              "A social network built solely on client-side localStorage",
              "A hardware semiconductor fab headquartered in Tokyo"
          ],
          "ans": 1,
          "exp": "Knowing NAV's 1991 Chicago roots, 2001 Jaipur hub expansion, bootstrapped $540B+ AUA milestone, and high-stakes financial accounting mission shows strong preparation."
      },
      {
          "type": "mcq",
          "q": "132. [Crisis Scenario] A primary datacenter crashes 5 minutes before 5 PM daily NAV portfolio calculations. Which recovery sequence protects financial data integrity cleanly?",
          "hint": "Pair automatic Multi-AZ/Replica failover + WAL committed durability + idempotent job re-execution.",
          "options": [
              "Shut down Read Replicas and delete Redo logs before running SELECT *",
              "Fail over via Load Balancer/DNS to Multi-AZ standby (WAL guarantees committed transactions survive with RPO~0; Undo unwinds partial writes), then run idempotent batch steps so restarts never double-post ledger entries",
              "Wait 24 hours without failover and ask clients to use `GET /reset`",
              "Switch financial balances to FLOAT to speed up restarts"
          ],
          "ans": 1,
          "exp": "High-availability failover + WAL/Undo ACID guarantees preserve committed state, while idempotent calculation workers prevent duplicate postings upon restart."
      },
      {
          "type": "mcq",
          "q": "133. [Crisis Scenario] A 50M-row trades table query filtering `WHERE account_id = 104 AND trade_date BETWEEN '2026-10-01' AND '2026-12-01'` (selecting `amount`) times out. Which exact index design solves it cleanly?",
          "hint": "Apply equality-first leftmost prefix + range column + covering leaf projection on a B+ Tree.",
          "options": [
              "Hash Index on `trade_date` alone",
              "Composite B+ Tree Index on `(account_id, trade_date, amount)` (equality column first, range second, projected column included as a Covering Index avoiding double lookup)",
              "Index ONLY on boolean column `is_settled`",
              "Remove the Primary Key and run `LIMIT 20 OFFSET 40000000`"
          ],
          "ans": 1,
          "exp": "B+ trees handle equality followed by range seamlessly (`account_id` narrows cleanly, `trade_date` scans sorted leaves, `amount` makes it Covering without touching clustered pages)."
      },
      {
          "type": "mcq",
          "q": "134. [Crisis Scenario] Two operators concurrently try approving a redemption exceeding remaining fund balance at the exact same millisecond. What stops double spending?",
          "hint": "Keep verification + balance update atomic inside a DB transaction using row locking or conditional UPDATE + Idempotency-Key.",
          "options": [
              "Disable React submit buttons with `disabled={true}` only",
              "Execute inside a managed transaction (`{ transaction: t }`) with `SELECT ... FOR UPDATE` or atomic `UPDATE ... WHERE balance >= amt`, backed by `CHECK (balance >= 0)` and `Idempotency-Key`",
              "Store account balances in `window.localStorage` cleanly",
              "Use `READ UNCOMMITTED` across every endpoint"
          ],
          "ans": 1,
          "exp": "Server-side DB transactions with pessimistic row locks or atomic `WHERE` checks plus idempotency keys stop simultaneous race withdrawals even under client retries."
      },
      {
          "type": "mcq",
          "q": "135. [Crisis Scenario] A Friday release introduces a severe regression in production checkout APIs. What is your FIRST move in minute 1?",
          "hint": "Restore healthy service for live customers before attaching a debugger.",
          "options": [
              "SSH into production and edit live JavaScript files directly via nano while customers fail",
              "Execute an immediate clean rollback (`git revert` / Blue-Green traffic cutback to the last green build) to restore service FIRST, then inspect logs, reproduce via tests, and patch calmly",
              "Run `git reset --hard && git push --force` on shared main without checking logs",
              "Clear all production tables with `TRUNCATE TABLE orders`"
          ],
          "ans": 1,
          "exp": "Fast rollback restores user SLAs cleanly in minutes so engineering can investigate root causes safely offline without prolonged outages."
      },
      {
          "type": "mcq",
          "q": "136. [Crisis Scenario] At 9:15 AM market open, MariaDB throws `Too many connections`. What architectural anti-pattern almost always drains connection pools under load?",
          "hint": "Trace what sits open across slow network hops inside a database transaction.",
          "options": [
              "Using prepared parameterized `?` queries cleanly",
              "Holding slow external HTTP calls, PDF generation, or SMTP emails INSIDE an open SQL transaction alongside missing pool max limits / missing Redis read caching",
              "Adding composite B+ tree indexes on Foreign Keys",
              "Enabling gzip compression inside Nginx"
          ],
          "ans": 1,
          "exp": "Pinning a pool connection across multi-second external HTTP calls starves hundreds of waiting requests; keep DB transactions short, add Redis cache-aside, and use queues."
      },
      {
          "type": "mcq",
          "q": "137. [Team Scenario] In a code review 1 hour before release, a teammate accidentally pushed `.env` database credentials into a Git commit. What two actions MUST happen?",
          "hint": "Removing `.env` in a follow-up commit alone still leaves secrets inside prior Git objects!",
          "options": [
              "Rename `.env` to `.env.txt` and merge cleanly",
              "Strip `.env` via `.gitignore` + history cleanup AND immediately rotate/revoke the exposed DB/JWT credentials on the database/cloud dashboard",
              "Run `chmod 777 .env` on production Linux",
              "Keep the credentials active cleanly if the repo is private"
          ],
          "ans": 1,
          "exp": "Once pushed to remote Git objects, secrets must be considered compromised and rotated immediately — merely deleting `.env` in commit N+1 leaves it visible in commit N."
      },
      {
          "type": "mcq",
          "q": "138. [Resume Deep-Dive] In your QR-Authentiq pipeline, why do OpenCV CLAHE + YOLOv8 NMS + OpenCLIP + EasyOCR run BEFORE Qwen 7B VLM?",
          "hint": "Recall latency/cost gating vs deep VLM explanation on complex/ambiguous frames.",
          "options": [
              "YOLOv8 translates Python FastAPI routes into Java bytecodes",
              "Lightweight CV/OCR stages resolve clear cases cleanly in <80ms using tight ROI crops and weighted scoring, reserving heavy Qwen VLM reasoning for plain-English explanations & uncertain edge cases",
              "OpenCLIP performs SQL JOINs inside ChromaDB automatically",
              "EasyOCR cannot run unless Qwen 7B runs first cleanly"
          ],
          "ans": 1,
          "exp": "Confidence-gated cascading pairs fast deterministic/CV accuracy (`~20–80ms`) with explainable rich VLM reasoning cleanly without paying 2-second VLM latency on every frame."
      },
      {
          "type": "mcq",
          "q": "139. [Resume Deep-Dive] In Resume Analyzer & FaN-De, why pair Sentence-BERT embeddings with explicit skill rules (spaCy) or a live RAG fact check rather than relying solely on one raw classifier?",
          "hint": "Complement semantic paraphrasing with exact technical symbol/fresh-fact grounding.",
          "options": [
              "Sentence-BERT requires `FLOAT` instead of `DECIMAL` cleanly",
              "SBERT catches semantic paraphrases ('REST backend' <-> 'Express APIs'), while exact spaCy/BM25 rules catch exact skills/IDs and RAG fact lookup checks breaking claims absent from stale training weights",
              "spaCy replaces React Virtual DOM reconciliation cleanly",
              "ChromaDB runs `git rebase` before computing cosine similarity"
          ],
          "ans": 1,
          "exp": "Hybrid architectures eliminate the blind spots of standalone embeddings (exact keywords/stale weights) cleanly."
      },
      {
          "type": "mcq",
          "q": "140. [Personal Fit] When a NAV Funds panel asks 'Your tech stack lists Node/Python/React — what if we assign you to C#/.NET and MS SQL Server?', which mindset lands best?",
          "hint": "Bridge transferable language/DB fundamentals instead of treating syntax as a barrier.",
          "options": [
              "'I refuse to learn anything outside Node.js or JavaScript cleanly'",
              "'I'm excited to adapt — C# shares Java's OOP, strong static typing, and async/await model, while MS SQL Server uses the exact relational B+ tree indexing, JOINs, and ACID isolation I practiced in MariaDB/MySQL'",
              "'Only MongoDB works cleanly for financial accounting'",
              "'Syntax never changes between Python and SQL'"
          ],
          "ans": 1,
          "exp": "Demonstrating adaptability grounded in transferable OOP, strong typing, relational SQL, and concurrency fundamentals reassures hiring managers cleanly."
      }
  ];

  if (window.StudyUnit) {
    window.StudyUnit.initCopyCode();
    window.StudyUnit.initPracticeReveal();
    window.StudyUnit.mountQuiz({
      questions: SDE_QUIZ,
      scoreBadgeId: "score-sdeprep",
      namePrefix: "sdeq",
      idPrefix: "sde",
      scoreMode: "count",
      checkLabel: "Check All Answers",
      resetLabel: "Restart Quiz",
      hintBtnText: "Show Hint",
      numPlaceholder: "Enter exact value..."
    });
  }
})();
