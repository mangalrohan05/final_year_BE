/* ==========================================================================
   WEB DEVELOPMENT INTERVIEW — SELF-TEST QUIZ ENGINE (25 INTERVIEW MCQs)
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
      q: "2. Why does for (var i = 0; i < 3; i++) setTimeout(() => console.log(i), 0) output 3, 3, 3 instead of 0, 1, 2?",
      hint: "Function scoping vs per-iteration block binding.",
      options: [
        "setTimeout breaks closures completely",
        "var creates ONE shared function-scoped binding updated to 3 before callbacks run; let creates fresh block scope per loop step",
        "Promises execute after console.log",
        "Event delegation overrides var"
      ],
      ans: 1,
      exp: "All three timeout closures point to the single hoisted var i reference whose final value after loop completion is 3."
    },
    {
      type: "mcq",
      q: "3. Which <script> loading attribute downloads JS in parallel without pausing HTML parsing and guarantees execution order right before DOMContentLoaded?",
      hint: "Used by modern bundled frontend apps.",
      options: ["async", "defer", "nomodule", "blocking default"],
      ans: 1,
      exp: "defer fetches asynchronously in background, preserves declared script order, and runs strictly after HTML parsing completes."
    },
    {
      type: "mcq",
      q: "4. An arrow function is defined inside a user method, and someone invokes fn.call(otherObj). Which value becomes 'this' inside the arrow function?",
      hint: "Arrow functions lack dynamic 'this' bindings.",
      options: [
        "otherObj (from .call)",
        "The global window object",
        "Whatever 'this' existed in the surrounding lexical scope when the arrow function was created",
        "Always null"
      ],
      ans: 2,
      exp: "Arrow functions ignore call/apply/bind and inherit lexical 'this' permanently from their enclosing scope."
    },
    {
      type: "mcq",
      q: "5. During the Browser Critical Rendering Path, which element CSS property stays INSIDE the Render Tree while still taking up invisible layout dimensions?",
      hint: "Contrast display: none vs visibility: hidden.",
      options: ["display: none", "visibility: hidden", "<script> tag", "<meta> tag"],
      ans: 1,
      exp: "display: none omits the node completely from the Render Tree; visibility: hidden omits pixels yet preserves layout box geometry."
    },
    {
      type: "mcq",
      q: "6. Which CSS property animation stays purely inside the GPU Compositor step (avoiding expensive CPU Layout Reflow)?",
      hint: "Avoid box coordinates like width, height, or left.",
      options: ["width & margin", "top & left", "transform & opacity", "padding & font-size"],
      ans: 2,
      exp: "transform and opacity skip Layout and Paint, running smoothly on the GPU Compositor thread at 60fps."
    },
    {
      type: "mcq",
      q: "7. Why did HTTP/3 move from TCP onto QUIC (UDP) despite HTTP/2 already supporting Multiplexing?",
      hint: "Packet loss freezes every HTTP/2 stream sharing one TCP connection.",
      options: [
        "UDP requires TLS zero encryption",
        "To eliminate TCP Head-of-Line blocking so losing a packet in one stream never stalls independent parallel streams",
        "To enable XML over REST",
        "To increase round-trip DNS lookups"
      ],
      ans: 1,
      exp: "In HTTP/2 over TCP, one dropped packet pauses the entire TCP byte stream; QUIC streams isolate packet loss cleanly per stream."
    },
    {
      type: "mcq",
      q: "8. A backend sets Access-Control-Allow-Origin: * alongside Access-Control-Allow-Credentials: true. What does the browser do?",
      hint: "Credentialed cookies cannot pair with wildcard origin.",
      options: [
        "Allows all cookies cleanly across every domain",
        "Blocks JS from reading the cross-origin response—credentialed requests require an explicit origin instead of '*'",
        "Automatically switches POST to GET",
        "Bypassed only when using Edge middleware"
      ],
      ans: 1,
      exp: "Browsers strictly reject '*' when credentials: 'include' / Allow-Credentials: true is active; the exact origin must be echoed."
    },
    {
      type: "mcq",
      q: "9. Which real-time protocol works over plain unidirectional HTTP/HTTPS with auto-reconnect and fits live AI token streams cleanly without WebSocket complexity?",
      hint: "Server -> Client text/event-stream push.",
      options: ["Short Polling", "Server-Sent Events (SSE)", "WebRTC DataChannel", "SOAP"],
      ans: 1,
      exp: "SSE streams events cleanly from Server to Client over regular HTTP using Content-Type: text/event-stream and native EventSource reconnection."
    },
    {
      type: "mcq",
      q: "10. Which Core Web Vital replaced FID (First Input Delay) to evaluate responsiveness across ALL user interactions during a page's entire lifetime?",
      hint: "Measures latency until the next visual frame paints after user clicks/taps.",
      options: ["LCP", "CLS", "INP (Interaction to Next Paint)", "TTFB"],
      ans: 2,
      exp: "INP observes latency across all interactions rather than just the first click, targeting <= 200ms."
    },
    {
      type: "mcq",
      q: "11. Why does using array index as React key={index} cause subtle state corruption in editable lists?",
      hint: "Insert a new row at position 0 and see which DOM input keeps the old text!",
      options: [
        "JSX crashes on integers",
        "When items are inserted/reordered at the front, React matches old index 0's Fiber & DOM state onto the newly shifted item",
        "Indexes disable useEffect",
        "Keys force SSR"
      ],
      ans: 1,
      exp: "React tracks sibling identity by key; shifting indexes pairs stale component state and DOM elements with wrong array records."
    },
    {
      type: "mcq",
      q: "12. Inside React Fiber, which phase is interruptible by urgent user inputs and must remain strictly pure (no DOM writes or API mutations)?",
      hint: "Render Phase vs Commit Phase.",
      options: ["Commit Phase", "Render Phase", "Browser Paint Phase", "Hydration Event Phase"],
      ans: 1,
      exp: "Fiber splits work so the Render Phase (diffing VDOM) can pause/abort without corrupting live DOM, whereas Commit applies mutations synchronously."
    },
    {
      type: "mcq",
      q: "13. When does the cleanup function returned inside React's useEffect(() => { ...; return cleanup; }, [id]) execute?",
      hint: "Not ONLY on unmount!",
      options: [
        "Strictly once when the page closes",
        "Before every re-run of the effect triggered by [id] changing AND once upon component unmount",
        "Before the Render Phase starts",
        "Only if useMemo returns null"
      ],
      ans: 1,
      exp: "Cleanup clears the prior run's timers, sockets, or AbortControllers right before the new effect executes (preventing stale race conditions)."
    },
    {
      type: "mcq",
      q: "14. Component A wraps children inside <AuthContext.Provider value={{ user, login }}>. Why might unrelated consumer cards re-render unnecessarily every time Component A renders?",
      hint: "Object literal identity changes every render + Context re-renders ALL readers.",
      options: [
        "Inline {{ user, login }} creates a brand-new object reference every render, forcing every useContext consumer to re-render",
        "Providers block Virtual DOM diffing",
        "Context works only with class components",
        "StrictMode deletes state"
      ],
      ans: 0,
      exp: "Memoize Context value objects and split rapidly changing state from stable dispatchers to eliminate needless Context subtree renders."
    },
    {
      type: "mcq",
      q: "15. In Next.js App Router, what separates a React Server Component (RSC) from traditional SSR?",
      hint: "Think about what JS ships to the user's browser!",
      options: [
        "SSR runs in PHP; RSC runs in Python",
        "Traditional SSR renders HTML yet STILL downloads component JS for browser hydration; RSC runs strictly on server sending ZERO component JS to the browser bundle",
        "RSC disables Tailwind CSS",
        "SSR forbids async/await"
      ],
      ans: 1,
      exp: "Server Components exclude heavy server-only libraries and component code from client JS bundles completely."
    },
    {
      type: "mcq",
      q: "16. You want an interactive 'use client' <Modal> wrapper to display heavy server-fetched markdown <ArticleBody /> without bundling markdown parsers to browser JS. What pattern solves this cleanly?",
      hint: "Avoid importing ArticleBody inside Modal.tsx!",
      options: [
        "Pass <ArticleBody /> through props/children from a Server Parent: <Modal><ArticleBody /></Modal>",
        "Convert ArticleBody to 'use client' too",
        "Put markdown inside localStorage",
        "Disable Hydration globally"
      ],
      ans: 0,
      exp: "Server Parents render Server children into serialized RSC slots passed safely through Client Component props/children."
    },
    {
      type: "mcq",
      q: "17. What causes a Next.js Hydration Mismatch warning right after SSR HTML loads?",
      hint: "Server HTML vs Client initial VDOM differ.",
      options: [
        "Using next/image",
        "Rendering non-deterministic values unconditionally (like Date.now() or reading window/localStorage during first render) so client JSX mismatches server HTML",
        "Having 2 layout.tsx files",
        "Adding HTTP/3 compression"
      ],
      ans: 1,
      exp: "Hydration expects initial client output to match pre-rendered server HTML identically; defer client-only overrides to useEffect."
    },
    {
      type: "mcq",
      q: "18. Which Next.js strategy serves fast cached pages from CDN edges while quietly regenerating outdated pages in background after a revalidate interval?",
      hint: "Static speed + periodic freshness.",
      options: ["Pure CSR", "ISR (Incremental Static Regeneration)", "Client-side localStorage", "WebSockets"],
      ans: 1,
      exp: "ISR pairs CDN cache speed with timed or tag-based background revalidation without full site rebuilds."
    },
    {
      type: "mcq",
      q: "19. How does Node.js handle thousands of concurrent database/network requests on one JS thread without freezing, and what DOES still freeze it?",
      hint: "libuv OS async I/O vs heavy synchronous CPU loops.",
      options: [
        "Node spawns 10,000 OS threads per user",
        "libuv delegates async network sockets cleanly to OS epoll/kqueue event loops; heavy synchronous CPU tasks (e.g. unchunked crypto/JSON parsing) freeze the solitary Call Stack",
        "V8 skips async callbacks",
        "Express spawns separate browsers"
      ],
      ans: 1,
      exp: "Non-blocking network I/O scales smoothly on one thread via event loops, whereas long synchronous JS loops starve every client."
    },
    {
      type: "mcq",
      q: "20. In Express.js, what special signature lets app.use(...) intercept errors passed via next(err) rather than treating it as normal middleware?",
      hint: "Function arity = 4!",
      options: [
        "(req, res)",
        "(req, res, next)",
        "(err, req, res, next) registered LAST after all routes",
        "app.catchErrors()"
      ],
      ans: 2,
      exp: "Express inspects function parameter count (arity === 4) to route next(err) skips straight to the central error handler."
    },
    {
      type: "mcq",
      q: "21. A valid user logged in with a verified JWT tries calling DELETE /api/admin/users and is blocked because they only hold role='member'. Which HTTP status code applies?",
      hint: "Authenticated cleanly (NOT 401), yet lacks permission!",
      options: ["400 Bad Request", "401 Unauthorized", "403 Forbidden", "409 Conflict"],
      ans: 2,
      exp: "401 indicates missing/invalid authentication identity; 403 means identity is known yet forbidden by authorization rules."
    },
    {
      type: "mcq",
      q: "22. Which HTTP methods are guaranteed to be Idempotent by specification (safe against accidental duplicate side-effects if retried)?",
      hint: "POST creates duplicates every retry; GET, PUT, and DELETE repeat identically.",
      options: ["Only POST", "GET, PUT, and DELETE", "POST and PATCH only", "None"],
      ans: 1,
      exp: "GET reads safely; PUT replaces the same ID cleanly; DELETE leaves the resource deleted cleanly. POST retries risk creating duplicates unless an Idempotency-Key is checked."
    },
    {
      type: "mcq",
      q: "23. During JWT Login + Refresh Rotation, what triggers 'Token Reuse Detection' to revoke an entire user session family?",
      hint: "Either the legitimate client or an attacker already rotated the refresh token once!",
      options: [
        "Access token expired after 15 minutes",
        "A client submits a Refresh Token that was ALREADY previously rotated/spent—proving potential token theft!",
        "JWT payload exceeded 500 bytes",
        "Client switched dark mode"
      ],
      ans: 1,
      exp: "Seeing an old spent Refresh Token re-presented after rotation signals stolen token replay, prompting immediate revocation of all issued tokens in that chain."
    },
    {
      type: "mcq",
      q: "24. Why does OAuth 2.0 Authorization Code + PKCE require sending code_challenge upfront and proving code_verifier later at token exchange?",
      hint: "Prevents an attacker intercepting the temporary redirect ?code= in public SPAs or mobile apps.",
      options: [
        "To eliminate HTTPS TLS certificates",
        "So an attacker intercepting only the redirect authorization code cannot swap it for tokens without possessing the secret code_verifier generated locally",
        "To embed passwords inside URL query parameters",
        "To disable CORS"
      ],
      ans: 1,
      exp: "PKCE binds the authorization redirect code cryptographically to the originating client's secret verifier."
    },
    {
      type: "mcq",
      q: "25. Which defense stops Cross-Site Request Forgery (CSRF) even though cookies marked HttpOnly still attach automatically to cross-site POST requests?",
      hint: "HttpOnly hides cookies from JS (XSS); another attribute/token stops automatic cross-site attachments!",
      options: [
        "localStorage storage",
        "SameSite=Lax/Strict cookie policy paired with Anti-CSRF tokens & Origin header checks",
        "Base64URL JWT payloads",
        "Removing CORS headers"
      ],
      ans: 1,
      exp: "SameSite stops cross-site third-party forms from sending auth cookies silently, while CSRF tokens verify intentional first-party submissions."
    }
  ];

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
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
        html += `<label class="q-opt"><input type="radio" name="webdevq_${idx}" value="${oIdx}" /><span>${esc(opt)}</span></label>`;
      });
      html += `</div>`;
      html += `<div style="margin-top:0.5rem;"><button type="button" class="btn hint-btn" data-hint="${idx}" style="font-size:0.78rem; padding:0.24rem 0.58rem;">💡 Show Hint</button></div>`;
      html += `<div class="q-hint" id="webdevhint_${idx}">${esc(item.hint)}</div>`;
      html += `<div class="q-feedback" id="webdevfb_${idx}"></div>`;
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
        const hEl = document.getElementById(`webdevhint_${b.dataset.hint}`);
        if (hEl) hEl.classList.toggle("show");
      });
    });

    document.getElementById("gradeQuizBtn").addEventListener("click", gradeQuiz);
    document.getElementById("retryWrongBtn").addEventListener("click", () => renderQuiz(true));
    document.getElementById("resetQuizBtn").addEventListener("click", () => {
      questionStatus = new Array(WEBDEV_QUIZ.length).fill(null);
      scoreBadge.textContent = "In Progress (0 / 25)";
      renderQuiz(false);
    });
  }

  function gradeQuiz() {
    const blocks = Array.from(quizMount.querySelectorAll(".q-block"));
    blocks.forEach((blk) => {
      const idx = parseInt(blk.dataset.qidx, 10);
      const item = WEBDEV_QUIZ[idx];
      const fb = document.getElementById(`webdevfb_${idx}`);
      blk.classList.remove("is-right", "is-wrong");

      const picked = blk.querySelector(`input[name="webdevq_${idx}"]:checked`);
      const ok = Boolean(picked && parseInt(picked.value, 10) === item.ans);

      questionStatus[idx] = ok;
      blk.classList.add(ok ? "is-right" : "is-wrong");
      fb.innerHTML = `${ok ? "<strong>✓ Correct!</strong> " : "<strong>✗ Incorrect.</strong> "}${esc(item.exp)}`;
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
      scoreBadge.textContent = "In Progress (0 / 25)";
      renderQuiz(false);
    });
  }
})();
