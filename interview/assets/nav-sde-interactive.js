/* ==========================================================================
   FULL-STACK & CORE SDE INTERVIEW PLAYBOOK — QUIZ & INTERACTIVE HELPERS
   Uses shared window.StudyUnit helpers from assets/js/unit-quiz.js.
   Grows cumulatively as each roadmap topic is completed (currently Topic 1).
   ========================================================================== */
(function () {
  "use strict";

  const SDE_QUIZ = [
    /* --- Topic 1: Web Fundamentals — HTTP & REST APIs --- */
    {
      type: "mcq",
      q: "1. [Topic 1] A client sends PUT /api/inventory/item-42 twice with the identical JSON body, vs. sending POST /api/inventory twice. Which outcome holds under proper REST semantics?",
      hint: "Contrast an idempotent overwrite at a deterministic URI against non-idempotent collection creation.",
      options: [
        "PUT leaves item-42 in the exact same state after the second call (idempotent); POST creates two separate resources unless guarded by an Idempotency-Key",
        "Both PUT and POST automatically reject the second call with 304 Not Modified",
        "POST overwrites item-42 in place while PUT always creates duplicate rows",
        "Neither PUT nor POST can carry a JSON request body in HTTP/1.1"
      ],
      ans: 0,
      exp: "PUT replaces a known target resource URI so N identical calls yield the same final state as 1 call; POST invokes collection processing so retries create duplicates without an Idempotency-Key."
    },
    {
      type: "mcq",
      q: "2. [Topic 1] An authenticated user with role 'viewer' tries DELETE /api/portfolios/99 (which requires role 'admin'). Which HTTP status code should the server return?",
      hint: "Identity is known (valid token), but permission/authority is denied.",
      options: [
        "401 Unauthorized",
        "403 Forbidden",
        "404 Not Found only if CORS failed",
        "502 Bad Gateway"
      ],
      ans: 1,
      exp: "401 means missing/invalid authentication (unknown identity); 403 Forbidden means authenticated identity lacks permission for that action."
    },
    {
      type: "mcq",
      q: "3. [Topic 1] A FastAPI JSON endpoint expects quantity: int > 0, and the client sends valid JSON {\"quantity\": -5}. What status code fits best?",
      hint: "JSON syntax parsed cleanly, but field validation rules failed.",
      options: [
        "401 Unauthorized",
        "422 Unprocessable Entity (Semantic / Schema Validation Error)",
        "500 Internal Server Error",
        "301 Moved Permanently"
      ],
      ans: 1,
      exp: "FastAPI/Pydantic emits 422 Unprocessable Entity when syntactically valid JSON violates schema/business field constraints (vs. 400 for malformed JSON)."
    },
    {
      type: "mcq",
      q: "4. [Topic 1] Your API works cleanly in Postman and curl, but your React SPA at https://app.example.com throws a CORS error before sending Authorization: Bearer ... to https://api.example.com. Why?",
      hint: "Think about what Postman skips vs. what browsers enforce automatically for cross-origin custom headers.",
      options: [
        "HTTPS encrypts headers differently for React",
        "Postman ignores browser Same-Origin Policy; Chrome sends a CORS preflight OPTIONS request because Authorization triggers a non-simple request, and the backend must allow the origin and Authorization header",
        "POST requests cannot carry JSON bodies from localhost",
        "FastAPI blocks React User-Agent strings by default"
      ],
      ans: 1,
      exp: "CORS is strictly enforced by web browsers. Non-simple requests (Authorization header or application/json) trigger an OPTIONS preflight that requires Access-Control-Allow-Origin and Access-Control-Allow-Headers."
    },
    {
      type: "mcq",
      q: "5. [Topic 1] Why must an API server NEVER pair Access-Control-Allow-Credentials: true with Access-Control-Allow-Origin: * (or blindly echo req.headers.origin)?",
      hint: "Consider what happens when any malicious webpage calls your endpoint with a logged-in victim's cookies.",
      options: [
        "HTTP/2 compresses wildcard origins incorrectly",
        "Browsers forbid * with credentials by spec, and echoing arbitrary origins lets any malicious third-party site issue authenticated credentialed requests and read private API responses",
        "MariaDB rejects SQL queries containing '*' in HTTP headers",
        "Node.js crashes on OPTIONS requests carrying cookies"
      ],
      ans: 1,
      exp: "Credentialed CORS must match against a strict server allowlist of trusted origins; echoing req.headers.origin exposes user data cross-site."
    },
    {
      type: "mcq",
      q: "6. [Topic 1] Nginx sits in front of your FastAPI / Express backend. A heavy database report takes 90 seconds, exceeding Nginx's 60-second proxy_read_timeout. What status code does Nginx return to the browser?",
      hint: "Distinguish upstream crash/invalid reply (502) from upstream taking too long to reply (504).",
      options: [
        "408 Request Timeout from PostgreSQL",
        "502 Bad Gateway",
        "504 Gateway Timeout",
        "204 No Content"
      ],
      ans: 2,
      exp: "502 means the gateway received an invalid/closed response from upstream (e.g., process crashed); 504 means upstream stayed alive without responding before the proxy timeout."
    },
    {
      type: "mcq",
      q: "7. [Topic 1] On a live 2-million-row fund ledger endpoint, why is Keyset/Cursor pagination (?after_id=98420&limit=50) superior to OFFSET pagination (?page=2000&limit=50)?",
      hint: "What does SQL still scan and discard for OFFSET 100000, and what happens if a new row arrives between page clicks?",
      options: [
        "OFFSET scans and discards 100,000 rows and shifts/duplicates items when rows insert mid-scroll; cursor queries jump directly via an index range scan in O(log N)",
        "Cursor pagination removes the need for SQL primary keys",
        "OFFSET pagination is disallowed over HTTPS",
        "Cursor pagination loads all 2 million rows into browser localStorage first"
      ],
      ans: 0,
      exp: "OFFSET walks past N skipped rows linearly and breaks under live inserts/deletes; keyset predicates (WHERE id < cursor LIMIT k) use B+Tree index seeks directly."
    },
    {
      type: "mcq",
      q: "8. [Topic 1] In a FastAPI backend, why does calling synchronous requests.get(...) or time.sleep(2) inside an `async def` route hurt throughput severely compared to a plain `def` route?",
      hint: "Notice how FastAPI schedules async def (directly on the single asyncio event loop) vs sync def (offloaded to an AnyIO worker threadpool).",
      options: [
        "async def blocks the entire event loop while synchronous calls execute inside it, freezing concurrent requests; sync def routes are safely dispatched to a worker threadpool (or use httpx.AsyncClient inside async def)",
        "FastAPI forbids importing HTTP libraries in Python",
        "sync def disables Pydantic JSON serialization",
        "async def runs only in Chrome DevTools"
      ],
      ans: 0,
      exp: "Blocking calls inside async def stall the event loop thread for all clients; use non-blocking await libraries (httpx/asyncpg) in async def, or use regular def for blocking sync I/O."
    },
    /* --- Topic 2: Authentication — JWT, Sessions, Cookies & RBAC --- */
    {
      type: "mcq",
      q: "9. [Topic 2] Why must user passwords be hashed with bcrypt or Argon2id instead of plain SHA-256?",
      hint: "Think about speed on GPUs (~billions/sec for SHA-256) and identical hashes without salt.",
      options: [
        "SHA-256 is too fast on GPUs/ASICs and lacks unique per-user salt + adaptive cost rounds, letting attackers run Rainbow Tables and billion-guess/sec brute force",
        "SHA-256 hashes are automatically decrypted by Chrome DevTools",
        "bcrypt encrypts passwords so admins can email forgotten passwords in plaintext",
        "MariaDB cannot store 64-character hex strings"
      ],
      ans: 0,
      exp: "Adaptive slow hashing (bcrypt cost factor / Argon2id memory-hardness) plus a unique per-user cryptographic salt neutralizes Rainbow Tables and slows brute force dramatically."
    },
    {
      type: "mcq",
      q: "10. [Topic 2] An attacker captures a valid signed JWT (HS256) and uses atob() in Chrome DevTools to inspect its middle Payload segment. What do they see?",
      hint: "Standard JWTs (JWS) use Base64URL encoding + HMAC/RSA signature — NOT payload encryption.",
      options: [
        "Random ciphertext encrypted with the HS256 secret",
        "Plain readable JSON claims (sub, role, exp, iat) — Base64URL only encodes text cleanly for URLs and does not hide secrets",
        "Only zeros until verified on the backend",
        "The server's private signing key"
      ],
      ans: 1,
      exp: "JWS payload segments are readable by anyone holding the token; cryptographic signatures protect against tampering, never against reading."
    },
    {
      type: "mcq",
      q: "11. [Topic 2] In Express jwt.verify(token, SECRET, options), why must you explicitly pass `algorithms: [\"HS256\"]`?",
      hint: "Consider alg: 'none' bypasses or asymmetric-public-key confusion.",
      options: [
        "To block alg: 'none' unsigned tokens or RS256/HS256 key-confusion attacks from tricking verification",
        "To disable expiration checks on expired tokens",
        "To store JWT secrets inside document.cookie automatically",
        "To bypass CORS preflight OPTIONS checks"
      ],
      ans: 0,
      exp: "Pinning permitted verification algorithms prevents attackers from switching the token header algorithm to 'none' or misusing a public certificate as an HMAC secret."
    },
    {
      type: "mcq",
      q: "12. [Topic 2] Under Access JWT + Rotating Refresh Cookie authentication, why does a backend mark old refresh tokens with `used_at` inside SQL instead of deleting them immediately?",
      hint: "Think about what happens if a stolen already-used token arrives after the real user rotated it.",
      options: [
        "Deleting on use prevents detecting token replay; keeping the family history lets the server spot reuse of a spent token and immediately revoke the entire session family",
        "MariaDB forbids DELETE statements inside auth routes",
        "Expired refresh tokens speed up frontend CSS loading",
        "To let users reuse old logged-out tokens indefinitely"
      ],
      ans: 0,
      exp: "Refresh token reuse detection spots compromised families instantaneously: any attempt to replay a spent refresh token revokes the entire family chain."
    },
    {
      type: "mcq",
      q: "13. [Topic 2] Which browser storage / cookie combination best prevents BOTH XSS JavaScript token theft and cross-site CSRF for a long-lived session/refresh credential?",
      hint: "Block JS document.cookie access AND block cross-site auto-submission on mutations.",
      options: [
        "Storing refresh tokens in localStorage cleanly",
        "Storing hashed refresh credentials inside an HttpOnly, Secure, SameSite=Strict (or Lax) cookie scoped to the auth path",
        "Storing tokens in query string parameters (?token=...)",
        "Using SameSite=None without HTTPS"
      ],
      ans: 1,
      exp: "HttpOnly blocks document.cookie exfiltration under XSS; Secure forces HTTPS; SameSite=Strict/Lax stops cross-site form/AJAX forgery cleanly."
    },
    {
      type: "mcq",
      q: "14. [Topic 2] A MANAGER role user passes `requireRole('MANAGER', 'ADMIN')` middleware, then sends `PATCH /api/v1/items/905` for an item belonging to a different branch/warehouse. What missing control prevents this IDOR/BOLA breach?",
      hint: "Role checks prove functional permission, NOT ownership over a specific primary key ID.",
      options: [
        "Changing HTTP method from PATCH to GET",
        "Enforcing tenant/owner scoping inside the database query (`WHERE id = :itemId AND warehouse_id = :userWarehouseId`) derived strictly from req.user",
        "Increasing bcrypt salt rounds to 14",
        "Adding Access-Control-Allow-Origin: *"
      ],
      ans: 1,
      exp: "RBAC checks role capability; row-level ownership/tenant predicates in SQL/ORM queries stop authenticated users from editing another branch or user's resource ID."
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
