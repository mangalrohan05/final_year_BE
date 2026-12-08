/* ==========================================================================
   WEB DEVELOPMENT FRESHER SDE INTERVIEW — SELF-TEST QUIZ ENGINE (35 MCQs)
   Pure client-side static JS (no external deps, works offline via file:// and Vercel)
   ========================================================================== */
(function () {
  "use strict";

  const WEBDEV_QUIZ = [
    {
      type: "mcq",
      q: "1. What order prints for: console.log('A'); setTimeout(()=>console.log('B'),0); Promise.resolve().then(()=>console.log('C')); console.log('D');?",
      hint: "Synchronous runs first, then ALL Microtasks, then Macrotasks.",
      options: ["A -> B -> C -> D", "A -> D -> B -> C", "A -> D -> C -> B", "C -> A -> D -> B"],
      ans: 2,
      exp: "Sync logs ('A', 'D') finish first; Microtasks ('C') drain completely before Macrotasks ('B')."
    },
    {
      type: "mcq",
      q: "2. Why does for (var i = 0; i < 3; i++) setTimeout(() => console.log(i), 0) print 3, 3, 3 instead of 0, 1, 2?",
      hint: "Function scoping vs per-iteration block scope.",
      options: [
        "setTimeout deletes closure scopes",
        "var shares one function-scoped variable updated to 3 before callbacks run; let creates a fresh block variable per iteration",
        "Promises execute before console.log",
        "JavaScript ignores for loops"
      ],
      ans: 1,
      exp: "All three timeout callbacks point to the same hoisted var i binding, which equals 3 once the loop finishes."
    },
    {
      type: "mcq",
      q: "3. Which <script> loading attribute downloads JS in parallel without blocking HTML parsing and runs in declared order once HTML finishes?",
      hint: "Preferred default for modern web scripts.",
      options: ["async", "defer", "blocking default", "style"],
      ans: 1,
      exp: "defer downloads asynchronously while HTML continues parsing and runs in script order right before DOMContentLoaded."
    },
    {
      type: "mcq",
      q: "4. Which CSS hiding style completely removes the element from page layout so it occupies zero screen space?",
      hint: "Contrast against visibility: hidden and opacity: 0.",
      options: ["visibility: hidden", "opacity: 0", "display: none", "pointer-events: none"],
      ans: 2,
      exp: "display: none omits the box from layout (zero space); visibility: hidden leaves blank geometry."
    },
    {
      type: "mcq",
      q: "5. What does box-sizing: border-box fix cleanly in CSS?",
      hint: "Think about adding padding and borders inside an explicit width: 300px box.",
      options: [
        "Encrypts CSS files",
        "Keeps stated width inclusive of padding and border so added padding does not widen elements unexpectedly",
        "Replaces Flexbox with HTML tables",
        "Prevents images from loading"
      ],
      ans: 1,
      exp: "border-box absorbs padding and border thickness inside the declared width and height."
    },
    {
      type: "mcq",
      q: "6. When is CSS Grid a better choice than Flexbox?",
      hint: "1-dimensional row/column vs 2-dimensional matrix layout.",
      options: [
        "Centering a single button horizontally",
        "Designing a 2-dimensional dashboard aligning both rows and columns together",
        "Replacing SQL databases",
        "Hiding inline cookies"
      ],
      ans: 1,
      exp: "Flexbox handles 1D rows or columns cleanly; CSS Grid controls 2D row + column matrices simultaneously."
    },
    {
      type: "mcq",
      q: "7. An arrow function is created inside an outer method, then called with fn.call(otherObj). What is 'this' inside the arrow function?",
      hint: "Arrow functions lack dynamic 'this'.",
      options: [
        "otherObj from .call",
        "null",
        "The lexical 'this' inherited permanently from the outer enclosing scope where the arrow function was defined",
        "undefined always"
      ],
      ans: 2,
      exp: "Arrow functions ignore call/apply/bind and preserve the surrounding outer lexical 'this'."
    },
    {
      type: "mcq",
      q: "8. Reading a 'let' or 'const' variable inside its block BEFORE the line where it is declared triggers a ReferenceError due to what?",
      hint: "TDZ acronym.",
      options: [
        "Event Bubbling",
        "Temporal Dead Zone (TDZ)",
        "Cross-Site Scripting",
        "Lazy Loading"
      ],
      ans: 1,
      exp: "let and const are hoisted into the Temporal Dead Zone until execution reaches their initialization line."
    },
    {
      type: "mcq",
      q: "9. Why does { ...original } fail to protect deeply nested objects from mutation, and what fixes it natively in modern JS?",
      hint: "Shallow spread vs native deep clone.",
      options: [
        "Spread shares nested object references; structuredClone(original) creates a true deep copy",
        "Spread converts objects to HTML",
        "JSON.parse never clones strings",
        "let variables cannot hold nested objects"
      ],
      ans: 0,
      exp: "Object spread copies only top-level keys (shallow copy); structuredClone clones nested objects cleanly."
    },
    {
      type: "mcq",
      q: "10. A search bar calls an API only after the user stops typing for 300 ms. Which technique is this?",
      hint: "Contrast pausing until silence stops vs fixed interval firing.",
      options: ["Throttling", "Debouncing", "Polling", "Event Delegation"],
      ans: 1,
      exp: "Debouncing delays invoking the search call until activity pauses for the specified wait window."
    },
    {
      type: "mcq",
      q: "11. Why must React array lists that get reordered or filtered NEVER use the loop index (0, 1, 2) as key?",
      hint: "Imagine row 0 has an expanded dropdown or typed note when row 0 is deleted.",
      options: [
        "Indexes crash CSS Flexbox",
        "Shifting array indexes misalign React's Virtual DOM match, keeping state stuck on the wrong visual row",
        "Numbers are forbidden in JSX",
        "useEffect ignores index zero"
      ],
      ans: 1,
      exp: "Stable unique record IDs let React track exact list items across insertions, deletions, and sorting."
    },
    {
      type: "mcq",
      q: "12. Calling setCount(count + 1) three times inside one click handler only increments count by 1 unless written how?",
      hint: "Pass an updater callback receiving latest pending state.",
      options: [
        "setCount(prev => prev + 1)",
        "count = count + 1",
        "useRef(count + 1)",
        "JSON.stringify(count)"
      ],
      ans: 0,
      exp: "React batches state snapshots per render; updater callbacks (prev => prev + 1) chain safely over pending state."
    },
    {
      type: "mcq",
      q: "13. Updating ref.current inside useRef() behaves differently from updating useState() because:",
      hint: "Does changing ref.current repaint UI automatically?",
      options: [
        "useRef triggers a synchronous full page reload",
        "Mutating ref.current stores values across renders silently WITHOUT triggering a React re-render",
        "useRef encrypts state in localStorage",
        "useRef throws a ReferenceError"
      ],
      ans: 1,
      exp: "useRef persists values or DOM nodes across renders quietly without scheduling a visual re-render."
    },
    {
      type: "mcq",
      q: "14. Why does returning a cleanup callback inside useEffect(() => { ...; return () => clearInterval(id); }, []) matter?",
      hint: "Think about timers or WebSockets left alive after navigating away.",
      options: [
        "Increases CSS specificity",
        "Cancels old timers, subscriptions, or aborted fetches cleanly on unmount so zero memory leaks occur",
        "Converts REST calls to GraphQL",
        "Runs SQL migrations inside Chrome"
      ],
      ans: 1,
      exp: "Cleanup hooks prevent orphan intervals, duplicate event listeners, and stale background requests."
    },
    {
      type: "mcq",
      q: "15. Which HTTP verb is NOT idempotent because repeating the identical request multiple times creates duplicate orders or fund transfers?",
      hint: "Compare creating new entries vs full replacement or reading.",
      options: ["GET", "PUT", "DELETE", "POST"],
      ans: 3,
      exp: "POST creates new server resources on each request unless protected by a unique Idempotency Key."
    },
    {
      type: "mcq",
      q: "16. An employee logs into the portal cleanly, then tries opening an Admin Salary page and gets blocked. Which HTTP status applies?",
      hint: "401 = missing identity; 403 = valid identity yet zero permission.",
      options: ["401 Unauthorized", "403 Forbidden", "404 Not Found", "201 Created"],
      ans: 1,
      exp: "403 Forbidden indicates the caller is known yet lacks authorization role permissions."
    },
    {
      type: "mcq",
      q: "17. Why do Postman API tests succeed while the exact same fetch() call from React at localhost:3000 fails with a CORS error?",
      hint: "CORS runs inside browsers, not servers or desktop REST tools.",
      options: [
        "Postman disables TLS encryption",
        "CORS is strictly a browser enforcement rule blocking cross-origin JS unless the server returns Access-Control-Allow-Origin headers",
        "React bans JSON responses",
        "GET requests cannot use HTTP"
      ],
      ans: 1,
      exp: "Cross-Origin Resource Sharing protects browser pages only; backends and tools like Postman skip browser CORS checks."
    },
    {
      type: "mcq",
      q: "18. For loading pages 1..500 across a 1-million row transaction table, why is Cursor Pagination (?after_id=500) much faster than OFFSET 10000?",
      hint: "Counting 10,000 skipped rows vs direct indexed B-Tree lookup.",
      options: [
        "OFFSET scans and skips thousands of earlier rows sequentially on every page, whereas Cursor jumps directly via indexed WHERE id > 500",
        "Cursor pagination bypasses SQL authentication",
        "OFFSET deletes earlier table pages",
        "Cursor turns SQL into XML"
      ],
      ans: 0,
      exp: "Keyset/Cursor pagination seeks straight to the indexed row rather than walking past skipped rows."
    },
    {
      type: "mcq",
      q: "19. What is the key security difference between Base64 Encoding, bcrypt Hashing, and AES Encryption?",
      hint: "Can anyone reverse Base64? Can passwords ever be unhashed back?",
      options: [
        "Base64 encrypts passwords securely",
        "Base64 is readable reversible formatting (no security); bcrypt is one-way salted password hashing; AES is secret-key reversible encryption",
        "Hashing and encryption mean the exact same thing",
        "bcrypt stores plaintext passwords cleanly"
      ],
      ans: 1,
      exp: "Passwords must always be stored using salted one-way hashing (bcrypt/Argon2), never plain Base64 or raw hashing without salt."
    },
    {
      type: "mcq",
      q: "20. Why should sensitive secrets NEVER be stored inside a JWT Payload even though the token is signed with HMAC/RSA?",
      hint: "Inspect how JWTs store Header.Payload.Signature.",
      options: [
        "JWT payloads expire in 1 millisecond",
        "The JWT signature blocks tampering only—the Payload itself is merely Base64-encoded and readable by anyone intercepting it",
        "HTTPS removes JWT signatures",
        "Browsers refuse tokens over 50 bytes"
      ],
      ans: 1,
      exp: "Anyone can Base64-decode a JWT payload; signing guarantees integrity, not confidentiality."
    },
    {
      type: "mcq",
      q: "21. Why does storing an auth token inside an HttpOnly cookie defend strongly against XSS token theft?",
      hint: "Can malicious document.cookie scripts read HttpOnly cookies?",
      options: [
        "HttpOnly forbids browser JavaScript (document.cookie) from reading or exfiltrating the token",
        "HttpOnly shrinks cookie sizes to 1 byte",
        "HttpOnly blocks SQL databases completely",
        "HttpOnly replaces HTTPS encryption"
      ],
      ans: 0,
      exp: "Even if an XSS bug injects script onto a page, JavaScript cannot read HttpOnly cookies directly."
    },
    {
      type: "mcq",
      q: "22. What single backend coding practice defeats SQL Injection attacks completely?",
      hint: "Keep SQL query syntax separate from raw user input.",
      options: [
        "Renaming SQL tables to random strings",
        "Using Parameterized Queries / Prepared Statements so input stays literal values rather than executable SQL syntax",
        "Converting text inside JavaScript alerts only",
        "Replacing SQL with localStorage"
      ],
      ans: 1,
      exp: "Prepared statements bind parameters safely outside SQL command structure."
    },
    {
      type: "mcq",
      q: "23. A fund dashboard simply needs real-time one-way NAV prices pushed from server to browser without heavy bidirectional chat setup. Which fits cleanly?",
      hint: "Server -> Browser push natively over HTTP.",
      options: ["Short Polling every 100 ms", "Server-Sent Events (SSE)", "FTP upload", "Email alerts"],
      ans: 1,
      exp: "SSE streams live one-way server updates over standard HTTP/HTTPS with automatic reconnects."
    },
    {
      type: "mcq",
      q: "24. Inside the Redis Cache-Aside read/write pattern, what happens immediately after an admin updates a record inside SQL DB?",
      hint: "How do backends prevent users from seeing outdated cached data?",
      options: [
        "Delete (invalidate) the matching stale key from Redis so the next read fetches fresh SQL data cleanly",
        "Flush every user's browser cookies",
        "Turn off Redis permanently",
        "Double the Redis TTL"
      ],
      ans: 0,
      exp: "Invalidating stale cache keys on write/update ensures fresh SQL state repopulates Redis on next fetch."
    },
    {
      type: "mcq",
      q: "25. When designing a clean URL Shortener or Report API in a fresher interview, why pair a Unique Database Index with a short-TTL Redis Cache?",
      hint: "Consider write integrity plus blazing-fast read latency.",
      options: [
        "SQL unique index prevents duplicate codes safely while Redis serves frequent reads in ~1 ms without pounding the database",
        "Redis replaces unique keys safely with HTML tags",
        "SQL forbids string URLs",
        "Databases ignore read indexes"
      ],
      ans: 0,
      exp: "Combining persistent SQL constraints for durable integrity with Redis in-memory reads handles both correctness and speed."
    },
    {
      type: "mcq",
      q: "26. Why does Event Delegation attach ONE listener on a parent table or list (using e.target.closest()) instead of binding listeners on 500 individual rows?",
      hint: "Uses DOM event bubbling to save memory and cover newly added rows.",
      options: [
        "Bubbling delivers child clicks up to one parent handler, cutting listener memory AND automatically supporting dynamically added rows",
        "Individual row buttons cannot emit DOM click events",
        "closest() cancels CSS inheritance inside browsers",
        "JavaScript caps total DOM elements at 100"
      ],
      ans: 0,
      exp: "Event Delegation exploits the Bubbling phase so one stable parent handles clicks for existing and future child rows via e.target.closest()."
    },
    {
      type: "mcq",
      q: "27. Why do CSS transform and opacity animations run much smoother at 60 FPS than animating width or top/left?",
      hint: "Compare expensive Layout/Reflow + Paint stages against GPU Compositing.",
      options: [
        "width and left trigger expensive Layout Reflow and Paint cycles, whereas transform and opacity run directly on GPU Compositor layers",
        "transform skips HTTPS TLS handshakes",
        "opacity converts DOM trees into JSON strings",
        "browsers disable CSS Grid whenever width animates"
      ],
      ans: 0,
      exp: "Animating geometry forces the browser to recompute coordinates (Reflow) and redraw pixels (Paint); transform and opacity composite on the GPU."
    },
    {
      type: "mcq",
      q: "28. When a user taps 'Transfer' on flaky mobile Wi-Fi, how does an Idempotency-Key HTTP header prevent duplicate POST fund charges?",
      hint: "Servers track completed client UUID keys before executing mutations.",
      options: [
        "The server checks the UUID key in Redis/SQL first: if already processed, it replays the saved receipt without executing the transfer twice",
        "The header converts HTTP POST into HTTP GET automatically",
        "The browser encrypts SQL rows before sending packets",
        "HTTP 200 blocks all future POST calls globally"
      ],
      ans: 0,
      exp: "Because POST is non-idempotent, storing each client-generated Idempotency-Key alongside its result ensures safe retries on network timeouts."
    },
    {
      type: "mcq",
      q: "29. An authenticated user edits a URL from /api/statements/901 to /api/statements/902 and views another client's PDF. How do backends eliminate this IDOR flaw?",
      hint: "Never rely on record IDs alone; tie authorization to the verified session user ID inside data queries.",
      options: [
        "Enforce ownership directly against the verified server session or JWT user ID inside the SQL predicate (WHERE id = @id AND owner_id = @tokenUserId)",
        "Hide record numbers using Base64 encoding on the frontend",
        "Move the PDF link into sessionStorage",
        "Return HTTP 201 instead of HTTP 200"
      ],
      ans: 0,
      exp: "Authorization belongs on the server: checking row ownership against the server-verified caller ID closes Insecure Direct Object Reference (IDOR)."
    },
    {
      type: "mcq",
      q: "30. For a sensitive bank statement endpoint, what is the critical difference between Cache-Control: no-cache and Cache-Control: no-store?",
      hint: "One validates a stored copy with ETag/304; the other forbids saving any copy at all.",
      options: [
        "no-cache still caches locally and revalidates with the server via ETag (304), whereas no-store forbids writing any copy to browser disk or memory",
        "no-store caches permanently offline for 30 days",
        "no-cache deletes HttpOnly session cookies immediately",
        "Both headers disable HTTPS compression identically"
      ],
      ans: 0,
      exp: "Despite its name, no-cache permits caching with mandatory server revalidation; sensitive financial/personal documents require no-store."
    },
    {
      type: "mcq",
      q: "31. Why is frontend React validation (min='100') considered UX-only and NEVER a sufficient backend security boundary?",
      hint: "Can attackers bypass Chrome completely using terminal HTTP tools?",
      options: [
        "Attackers can skip the browser and send crafted negative or tampered JSON values straight to the API with curl or Postman; servers must re-validate and read trusted SQL prices",
        "HTML input tags stop validating numbers after 10 clicks",
        "CORS automatically multiplies invalid inputs by zero",
        "Browsers strip negative signs from HTTP JSON"
      ],
      ans: 0,
      exp: "Anything executing on the user's device can be inspected or bypassed; the Backend Server must act as the Single Source of Truth."
    },
    {
      type: "mcq",
      q: "32. Which technology set runs strictly inside the Client Browser versus strictly inside Private Backend Server infrastructure?",
      hint: "Separate UI rendering and browser storage from API runtimes, caches, and relational DBs.",
      options: [
        "Client: React, CSS3, DOM API, WebAssembly, localStorage | Server: ASP.NET Core, Node.js, PostgreSQL, Redis, bcrypt",
        "Client: PostgreSQL, Redis, Spring Boot | Server: CSS Grid, localStorage, HTML5",
        "Client: MSSQL, Kafka, JWT private keys | Server: DOM tree, Service Workers",
        "All databases run inside Chrome localStorage permanently"
      ],
      ans: 0,
      exp: "Browsers run HTML, CSS, client UI frameworks, WASM, and local storage; servers run API runtimes, databases, Redis, queues, and secrets."
    },
    {
      type: "mcq",
      q: "33. Why should a React browser component NEVER import pg or mssql SQL drivers directly to query company production tables?",
      hint: "Think about secret exposure in F12 DevTools and browser security sandboxes.",
      options: [
        "Embedding DB passwords inside downloadable JS bundles exposes credentials publicly, and browser sandboxes restrict raw SQL TCP sockets and per-row server authorization",
        "SQL databases cannot accept UTF-8 characters over Ethernet",
        "React forbids JSON arrays larger than 10 items",
        "HTML browsers delete relational foreign keys automatically"
      ],
      ans: 0,
      exp: "Browser clients communicate strictly through secured HTTP/GraphQL/WebSocket APIs; backend servers guard DB credentials and enforce ownership SQL."
    },
    {
      type: "mcq",
      q: "34. How do Vite environment variables prefixed with VITE_ differ from Next.js Server Component process.env variables at runtime?",
      hint: "Bundler build-time substitution vs private backend execution.",
      options: [
        "Vite replaces VITE_ keys publicly inside the downloadable JS bundle at build time, whereas Next.js Server Components keep non-public .env secrets safely on the server",
        "VITE_ variables encrypt HTML tags automatically inside Chrome",
        "Next.js Server Components mail .env keys to browser cookies",
        "Vite runs SQL queries inside browser DevTools during production"
      ],
      ans: 0,
      exp: "Frontend build tools bake public-prefixed variables directly into static client JS; real secrets belong solely in server-only code."
    },
    {
      type: "mcq",
      q: "35. Both Chrome and Node.js run JavaScript via Google's V8 engine. What allows Node.js to open backend files and SQL pools while Chrome stays safely sandboxed?",
      hint: "Compare browser Web APIs with C++ libuv host bindings.",
      options: [
        "Chrome wires V8 to sandboxed DOM/Web APIs without disk or socket access, whereas Node.js wires V8 to C++ libuv OS APIs running on the private server",
        "Node.js disables ECMAScript functions globally",
        "Chrome converts JavaScript back into C# bytecode",
        "Node.js executes exclusively inside HTML style tags"
      ],
      ans: 0,
      exp: "JavaScript itself is a sandboxed core language; the surrounding runtime host (Browser vs Node.js) determines available OS, network, and DB capabilities."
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
  const scoreBadge = document.getElementById("score-webdev");
  let questionStatus = new Array(WEBDEV_QUIZ.length).fill(null);

  function renderQuiz(onlyWrong) {
    const indices = [];
    for (let i = 0; i < WEBDEV_QUIZ.length; i++) {
      if (!onlyWrong || questionStatus[i] === false) indices.push(i);
    }
    if (indices.length === 0) return;

    let html = "";
    indices.forEach((idx) => {
      const item = WEBDEV_QUIZ[idx];
      html += `<div class="q-block" data-qidx="${idx}">`;
      html += `<div class="q-text">${esc(item.q)}</div>`;
      html += `<div class="q-opts">`;
      item.options.forEach((opt, oIdx) => {
        html += `<label class="q-opt"><input type="radio" name="wdq_${idx}" value="${oIdx}" /><span>${esc(opt)}</span></label>`;
      });
      html += `</div>`;
      html += `<div style="margin-top:0.5rem;"><button type="button" class="btn hint-btn" data-hint="${idx}" style="font-size:0.78rem; padding:0.24rem 0.58rem;">\uD83D\uDCA1 Show Hint</button></div>`;
      html += `<div class="q-hint" id="wdhint_${idx}">${esc(item.hint)}</div>`;
      html += `<div class="q-feedback" id="wdfb_${idx}"></div>`;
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
        const hEl = document.getElementById(`wdhint_${b.dataset.hint}`);
        if (hEl) hEl.classList.toggle("show");
      });
    });

    document.getElementById("gradeQuizBtn").addEventListener("click", gradeQuiz);
    document.getElementById("retryWrongBtn").addEventListener("click", () => renderQuiz(true));
    document.getElementById("resetQuizBtn").addEventListener("click", () => {
      questionStatus = new Array(WEBDEV_QUIZ.length).fill(null);
      scoreBadge.textContent = `In Progress (0 / ${WEBDEV_QUIZ.length})`;
      renderQuiz(false);
    });
  }

  function gradeQuiz() {
    const blocks = Array.from(quizMount.querySelectorAll(".q-block"));
    blocks.forEach((blk) => {
      const idx = parseInt(blk.dataset.qidx, 10);
      const item = WEBDEV_QUIZ[idx];
      const fb = document.getElementById(`wdfb_${idx}`);
      blk.classList.remove("is-right", "is-wrong");

      const picked = blk.querySelector(`input[name="wdq_${idx}"]:checked`);
      const ok = Boolean(picked && parseInt(picked.value, 10) === item.ans);

      questionStatus[idx] = ok;
      blk.classList.add(ok ? "is-right" : "is-wrong");
      fb.innerHTML = `${ok ? "<strong>\u2713 Correct!</strong> " : "<strong>\u2717 Incorrect.</strong> "}${esc(item.exp)}`;
      fb.classList.add("show");
    });

    const totalCorrect = questionStatus.filter((v) => v === true).length;
    const totalWrong = questionStatus.filter((v) => v === false).length;
    scoreBadge.textContent = `Score: ${totalCorrect} / ${WEBDEV_QUIZ.length}`;
    const retryBtn = document.getElementById("retryWrongBtn");
    if (retryBtn) retryBtn.classList.toggle("is-hidden", totalWrong === 0);
  }

  if (startBtn && quizMount && startPanel) {
    startBtn.addEventListener("click", () => {
      scoreBadge.textContent = `In Progress (0 / ${WEBDEV_QUIZ.length})`;
      renderQuiz(false);
    });
  }
})();
