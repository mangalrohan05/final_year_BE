/* ==========================================================================
   CNS UNIT 4 — INTERACTIVE DEFENSIVE LABS, PROGRESS TRACKER & 33-Q QUIZ
   Pure client-side static JS (no external deps, works offline via file:// and Vercel)
   ========================================================================== */
(function () {
  "use strict";

  function mod(a, m) { return ((a % m) + m) % m; }
  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { [a, b] = [b, a % b]; } return a; }
  function modPow(base, exp, m) {
    let res = 1n, b = ((BigInt(base) % BigInt(m)) + BigInt(m)) % BigInt(m), e = BigInt(exp), M = BigInt(m);
    while (e > 0n) { if (e & 1n) res = (res * b) % M; b = (b * b) % M; e >>= 1n; }
    return Number(res);
  }
  function modInv(a, m) {
    let oldR = m, r = mod(a, m), oldS = 0, s = 1;
    while (r !== 0) {
      const q = Math.floor(oldR / r);
      [oldR, r] = [r, oldR - q * r];
      [oldS, s] = [s, oldS - q * s];
    }
    return oldR === 1 ? mod(oldS, m) : null;
  }

  /* --------------------------------------------------------------------------
     1. TOPIC PROGRESS TRACKER ("MARK AS DONE")
     -------------------------------------------------------------------------- */
  const PROG_KEY = "cns_u4_progress_v1";
  let doneMap = {};
  try {
    doneMap = JSON.parse(localStorage.getItem(PROG_KEY) || "{}") || {};
  } catch (_) {
    doneMap = {};
  }

  function refreshProgressUI() {
    const checks = Array.from(document.querySelectorAll(".part-done-check"));
    let count = 0;
    checks.forEach((cb) => {
      const id = cb.dataset.partId;
      const isDone = Boolean(doneMap[id]);
      cb.checked = isDone;
      cb.closest(".done-toggle")?.classList.toggle("is-done", isDone);
      if (isDone) count += 1;
    });
    const total = checks.length;
    const pct = total > 0 ? Math.round((count / total) * 100) : 0;
    const textEl = document.getElementById("u4ProgressText");
    const fillEl = document.getElementById("u4ProgressFill");
    if (textEl) textEl.textContent = `${count} / ${total} parts (${pct}%)`;
    if (fillEl) fillEl.style.width = `${pct}%`;
  }

  document.addEventListener("change", (e) => {
    if (e.target.classList.contains("part-done-check")) {
      doneMap[e.target.dataset.partId] = e.target.checked;
      try { localStorage.setItem(PROG_KEY, JSON.stringify(doneMap)); } catch (_) {}
      refreshProgressUI();
    }
  });
  refreshProgressUI();

  /* --------------------------------------------------------------------------
     2. COPY CODE & PRACTICE ANSWER REVEAL
     -------------------------------------------------------------------------- */
  document.addEventListener("click", (e) => {
    const revealBtn = e.target.closest("[data-reveal-target]");
    if (revealBtn) {
      const target = document.getElementById(revealBtn.dataset.revealTarget);
      if (!target) return;
      const shown = target.classList.toggle("is-revealed");
      revealBtn.textContent = shown ? "Hide Answer" : "Reveal Answer";
      return;
    }

    const copyBtn = e.target.closest(".copy-code-btn");
    if (copyBtn) {
      const codeEl = copyBtn.closest(".code-wrap")?.querySelector("code");
      if (!codeEl) return;
      if (navigator.clipboard) navigator.clipboard.writeText(codeEl.textContent).catch(() => {});
      copyBtn.textContent = "Copied ✓";
      setTimeout(() => { copyBtn.textContent = "Copy Code"; }, 1200);
    }
  });

  /* --------------------------------------------------------------------------
     3. SIX INTERACTIVE DEFENSIVE WIDGETS
     -------------------------------------------------------------------------- */

  // 3.1 Layer-2 CAM / ARP / DAI Simulator
  (function initL2Lab() {
    const btn = document.getElementById("l2RunBtn");
    const out = document.getElementById("l2Out");
    if (!btn || !out) return;

    function run() {
      const cam = parseInt(document.getElementById("l2Cam").value, 10);
      const rate = parseInt(document.getElementById("l2Rate").value, 10);
      const mode = document.getElementById("l2Mode").value;
      if (Number.isNaN(cam) || Number.isNaN(rate) || cam < 1 || rate < 1) {
        out.textContent = "Enter positive integer CAM size and frame rate.";
        return;
      }
      const sec = cam / rate;
      const mbps = (rate * 64 * 8) / 1e6;
      const protectedState = mode === "hardened";
      out.textContent = [
        `Switch CAM Capacity: ${cam.toLocaleString()} entries | Flood Rate: ${rate.toLocaleString()} frames/s (64B min frame)`,
        `Unprotected Exhaustion Time: ${sec.toFixed(3)} s (${mbps.toFixed(3)} Mbps link load)`,
        `Port Security Status: ${protectedState ? "ENABLED (max 2 MACs/port) -> Excess spoofed MACs dropped before filling CAM!" : "DISABLED -> Switch fails open, acting like hub (passive sniffer sees unicast!)"}`,
        `DAI + DHCP Snooping:  ${protectedState ? "ACTIVE -> Forged ARP Reply claiming gateway IP fails binding check and is dropped!" : "INACTIVE -> Host ARP cache overwritten with attacker MAC!"}`
      ].join("\n");
    }
    btn.addEventListener("click", run);
    run();
  })();

  // 3.2 DDoS Amplification & SYN Backlog Calculator
  (function initDosLab() {
    const btn = document.getElementById("dosRunBtn");
    const out = document.getElementById("dosOut");
    if (!btn || !out) return;

    function run() {
      const q = parseFloat(document.getElementById("dosQ").value);
      const t = parseFloat(document.getElementById("dosT").value);
      const req = parseFloat(document.getElementById("dosReq").value);
      const resp = parseFloat(document.getElementById("dosResp").value);
      const up = parseFloat(document.getElementById("dosUp").value);
      if ([q, t, req, resp, up].some((v) => Number.isNaN(v) || v <= 0)) {
        out.textContent = "Enter positive numeric parameters.";
        return;
      }
      const minSyn = q / t;
      const bwKbps = (minSyn * 60 * 8) / 1000;
      const amp = resp / req;
      const victimMbps = up * amp;
      out.textContent = [
        `TCP SYN Backlog (${q} slots, ${t}s timeout):`,
        `  Min sustain rate to saturate queue = ${minSyn.toFixed(2)} SYN/s (~${bwKbps.toFixed(2)} kbps)`,
        `  With SYN Cookies ENABLED           = 0 backlog bytes allocated on SYN (queue immunity!)`,
        ``,
        `UDP Reflection-Amplification (${req}B req -> ${resp}B resp):`,
        `  Amplification Factor = ${amp.toFixed(1)}x`,
        `  Victim Ingress Flood = ${up} Mbps * ${amp.toFixed(1)} = ${victimMbps.toFixed(1)} Mbps`,
        `  Root Defense         = ISP BCP 38 Ingress Filtering + Disable Open Resolvers / Anycast`
      ].join("\n");
    }
    btn.addEventListener("click", run);
    run();
  })();

  // 3.3 DNS Poisoning Risk & DNSSEC Checker
  (function initDnsLab() {
    const btn = document.getElementById("dnsRunBtn");
    const out = document.getElementById("dnsOut");
    if (!btn || !out) return;

    function run() {
      const k = parseInt(document.getElementById("dnsK").value, 10);
      const mode = document.getElementById("dnsMode").value;
      if (Number.isNaN(k) || k < 1 || k > 65535) {
        out.textContent = "Enter spoofed packet burst k between 1 and 65535.";
        return;
      }
      const pFixed = (k / 65536) * 100;
      const totalRand = 65536 * 64512;
      const pRand = k / totalRand;
      if (mode === "fixed") {
        out.textContent = `Fixed Port Mode: Space = 65,536 -> ${k}/65536 = ${pFixed.toFixed(3)}% per query (VULNERABLE to Kaminsky subdomain race).`;
      } else if (mode === "rand") {
        out.textContent = `RFC 5452 Port Randomization: Space = 4,227,858,432 -> ${k} guesses = ${pRand.toExponential(3)} per query (~64,512x safer than fixed port, though still unsigned).`;
      } else {
        out.textContent = [
          `DNSSEC Active (Port Randomization + Cryptographic Signatures):`,
          `  Guess probability dropped to ${pRand.toExponential(3)} AND forged UDP replies fail RRSIG verification!`,
          `  Chain Check: Root Trust Anchor -> .com DS hash -> example.com DNSKEY -> RRSIG over A/NS records.`,
          `  Result: Forged cache injection rejected (SERVFAIL). Pair with DoH/DoT for client privacy.`
        ].join("\n");
      }
    }
    btn.addEventListener("click", run);
    run();
  })();

  // 3.4 Prepared Statement AST Boundary & CSRF Policy Checker
  (function initWebLab() {
    const btn = document.getElementById("webRunBtn");
    const out = document.getElementById("webOut");
    if (!btn || !out) return;

    function run() {
      const val = document.getElementById("sqliIn").value;
      const sameSite = document.getElementById("csrfSame").value;
      const tok = document.getElementById("csrfTok").value;
      const hasMetaChars = /['";\-]|--/.test(val);
      const csrfOk = tok === "valid" && (sameSite === "Lax" || sameSite === "Strict");
      out.textContent = [
        `[SQL Query Boundary Inspector]`,
        `  Unsafe Concatenation Pattern : SELECT id FROM users WHERE email = '${val}'` + (hasMetaChars ? "  [WARNING: Quotes/delimiters in input can alter SQL AST!]" : "  [No SQL delimiters]"),
        `  Safe Prepared Statement Plan : Template compiled FIRST -> "SELECT id FROM users WHERE email = $1"`,
        `                                 Bound scalar Param $1   -> Literal(${JSON.stringify(val)})  [AST locked; quotes harmless!]`,
        ``,
        `[CSRF Policy Evaluation]`,
        `  Cookie SameSite=${sameSite}, Synchronizer Token=${tok.toUpperCase()}`,
        `  Posture Verdict: ${csrfOk ? "PROTECTED — Cross-site POST lacks valid secret token AND SameSite suppresses ambient cookie." : "AT RISK — Add strict Synchronizer CSRF Token + SameSite=Lax/Strict (and avoid state changes via GET)."}`
      ].join("\n");
    }
    btn.addEventListener("click", run);
    run();
  })();

  // 3.5 Email Auth (SPF/DKIM/DMARC) & Session Entropy Lab
  (function initMailLab() {
    const btn = document.getElementById("mailRunBtn");
    const out = document.getElementById("mailOut");
    if (!btn || !out) return;

    function run() {
      const bits = parseInt(document.getElementById("tokBits").value, 10);
      const rate = parseFloat(document.getElementById("tokRate").value);
      const auth = document.getElementById("mailAuth").value;
      if (Number.isNaN(bits) || Number.isNaN(rate) || bits < 8 || rate <= 0) {
        out.textContent = "Enter valid entropy bits (>=8) and positive guess rate.";
        return;
      }
      const space = Math.pow(2, bits);
      const avgSec = space / (2 * rate);
      const avgHr = avgSec / 3600;
      const avgYr = avgSec / (365.25 * 86400);
      const timeTxt = avgYr > 1 ? `${avgYr.toExponential(3)} years` : `${avgHr.toFixed(2)} hours (${avgSec.toFixed(1)} s)`;
      const mailTxt = auth === "pass"
        ? "SPF Pass + Valid DKIM RSA Signature + Aligned Domain -> DMARC PASS (Deliver, plus protect accounts with origin-bound FIDO2)."
        : "SPF Fail + DKIM Signature Missing/Mismatch -> DMARC p=reject quarantines/drops spoofed BEC email before reaching user!";
      out.textContent = [
        `Session Entropy Check (${bits}-bit token @ ${rate.toLocaleString()} guesses/s):`,
        `  Total Space   = 2^${bits} = ${space < 1e7 ? space.toLocaleString() : space.toExponential(3)}`,
        `  Avg Guess Time = ${timeTxt}  ->  ${bits >= 128 ? "STRONG CSPRNG STANDARD" : "TOO WEAK (Increase to >= 128 bits + rotate on login!)"}`,
        ``,
        `Email Authentication Pipeline:`,
        `  ${mailTxt}`
      ].join("\n");
    }
    btn.addEventListener("click", run);
    run();
  })();

  // 3.6 Side-Channel SPA Decoder & Bellcore Fault Lab
  (function initScaLab() {
    const btn = document.getElementById("scaRunBtn");
    const out = document.getElementById("scaOut");
    if (!btn || !out) return;

    function run() {
      const tokens = document.getElementById("spaSeq").value.split(",").map((s) => s.trim().toUpperCase()).filter(Boolean);
      const valid = tokens.length > 0 && tokens.every((t) => t === "S" || t === "SM");
      const [n, e, M, Sf] = document.getElementById("faultPreset").value.split(",").map(Number);

      let spaLine;
      if (!valid) {
        spaLine = "Enter comma-separated S (Square only) and SM (Square+Multiply) tokens (e.g., SM,S,SM,SM).";
      } else {
        const bin = "1" + tokens.map((t) => (t === "SM" ? "1" : "0")).join("");
        const dec = parseInt(bin, 2);
        spaLine = [
          `SPA Trace [Init=1, ${tokens.join(", ")}] -> Binary ${bin} -> Recovered Secret Exponent d = ${dec}`,
          `Verify Sample: 2^${dec} mod 55 = ${modPow(2, dec, 55)}`,
          `Mitigation: Montgomery Ladder executes identical (S + M) every bit, flattening timing & power trace.`
        ].join("\n");
      }

      const fOut = modPow(Sf, e, n);
      const diff = Math.abs(fOut - M);
      const g = gcd(diff, n);
      const other = n / g;
      out.textContent = [
        `[1. SPA / Timing Trace Bit Reconstruction]`,
        spaLine,
        ``,
        `[2. Bellcore RSA-CRT Fault Factorization (n=${n}, e=${e}, M=${M}, Faulty Sig=${Sf})]`,
        `  S_fault^e mod n = ${Sf}^${e} mod ${n} = ${fOut}`,
        `  gcd(|${fOut} - ${M}|, ${n}) = gcd(${diff}, ${n}) = ${g}  ->  Modulus factored: ${n} = ${g} x ${other}!`,
        `  Fix: Verify (S_crt^e mod n) == M inside hardware BEFORE returning any signature.`
      ].join("\n");
    }
    btn.addEventListener("click", run);
    run();
  })();

  /* --------------------------------------------------------------------------
     4. PART 11 UNIT 4 COMPREHENSIVE QUIZ (25 MCQs + 8 FRESH NUMERICALS = 33 Qs)
     -------------------------------------------------------------------------- */
  const UNIT4_QUIZ = [
    // --- 25 FRESH CONCEPTUAL & DEFENSIVE MCQs ---
    {
      type: "mcq",
      q: "1. What happens inside an Ethernet switch when a MAC Flooding attack overflows its CAM table?",
      hint: "Think about how an Ethernet switch behaves when a destination MAC is missing from its table.",
      options: [
        "All Ethernet ports permanently power off",
        "The switch fails open and floods frames across all VLAN ports like a hub, allowing passive sniffers to capture unicast traffic",
        "All TCP traffic automatically upgrades to TLS 1.3",
        "The router deletes DNS records"
      ],
      ans: 1,
      exp: "When CAM memory is full, unknown destination MACs cannot be learned and unicast frames flood out every port in the broadcast domain."
    },
    {
      type: "mcq",
      q: "2. Which switch security pair specifically prevents ARP Poisoning by validating incoming ARP packets against a trusted IP-to-MAC lease table?",
      hint: "Two cooperating Layer-2 switch features built around DHCP bindings.",
      options: [
        "VLAN Trunking and Spanning Tree Protocol",
        "Dynamic ARP Inspection (DAI) paired with DHCP Snooping",
        "ICMP Echo and Traceroute",
        "Reverse DNS and HTTP/2"
      ],
      ans: 1,
      exp: "DHCP Snooping records valid IP-MAC-Port bindings and DAI checks every untrusted ARP Reply against that table before forwarding."
    },
    {
      type: "mcq",
      q: "3. Which Layer-3 countermeasure implemented at ISP/network edges stops bots from emitting packets with forged source IP addresses?",
      hint: "RFC / Best Current Practice checking whether source IP actually belongs behind the incoming interface.",
      options: [
        "BCP 38 / Unicast Reverse Path Forwarding (uRPF) ingress filtering",
        "Enabling directed IP broadcasts",
        "Setting SameSite=None on cookies",
        "Disabling SYN Cookies"
      ],
      ans: 0,
      exp: "BCP 38 ingress filtering (and uRPF) drops outbound packets whose source IP does not match the customer's allocated network prefix."
    },
    {
      type: "mcq",
      q: "4. How do SYN Cookies defend a TCP server during a SYN Flood?",
      hint: "Where does the server encode state instead of reserving a TCB slot in kernel memory?",
      options: [
        "By blocking all port 443 traffic temporarily",
        "By saving connection parameters cryptographically inside the SYN-ACK Initial Sequence Number (ISN) and allocating zero backlog state until final ACK arrives",
        "By sending ICMP redirects back to the client",
        "By running RSA decryption on every SYN packet"
      ],
      ans: 1,
      exp: "Stateless SYN Cookies preserve backlog availability because forged SYN packets never return the third handshake ACK carrying Hash(secret)+1."
    },
    {
      type: "mcq",
      q: "5. What characterizes a Layer-7 Slowloris DoS attack compared to a volumetric UDP reflection flood?",
      hint: "Notice bandwidth consumed vs. server connection slots held open.",
      options: [
        "It consumes terabits of ISP link bandwidth using Memcached",
        "It sends partial, slowly spaced HTTP headers over many open connections to exhaust web server worker/socket pools with minimal bandwidth",
        "It overflows switch CAM tables at Layer 2",
        "It sends oversized 70-KB IP fragments"
      ],
      ans: 1,
      exp: "Slowloris ties up thread-per-connection servers at very low bitrates; event-driven reverse proxies and header timeouts mitigate it."
    },
    {
      type: "mcq",
      q: "6. Why was Dan Kaminsky's 2008 DNS Cache Poisoning technique far faster than classic cache poisoning?",
      hint: "How did Kaminsky avoid waiting 24 hours for a cached record TTL to expire?",
      options: [
        "It broke AES-256 keys inside DNSSEC",
        "It queried randomized nonexistent subdomains to bypass cached TTLs and overwrite the parent zone NS glue record repeatedly",
        "It switched DNS from port 53 to port 22",
        "It disabled TCP checksums"
      ],
      ans: 1,
      exp: "Random subdomain labels force fresh authoritative lookups continuously, allowing repeated TXID/port race attempts to inject bogus NS delegation."
    },
    {
      type: "mcq",
      q: "7. What exact security guarantee does DNSSEC provide, and what does it NOT provide?",
      hint: "Compare RRSIG signatures vs. transport encryption like DoH/DoT.",
      options: [
        "Encrypts DNS queries cleanly, providing zero origin authentication",
        "Provides cryptographic origin authentication and integrity via RRSIG/DS signatures, while queries remain plaintext (needing DoT/DoH for privacy)",
        "Blocks all HTTP SQL injection",
        "Eliminates the need for HTTPS TLS certificates"
      ],
      ans: 1,
      exp: "DNSSEC signs DNS resource records against tampering and cache poisoning; DoT/DoH separately encrypt queries in transit."
    },
    {
      type: "mcq",
      q: "8. Why can a site remain vulnerable to Session Fixation even when its session IDs use 256-bit cryptographically random tokens?",
      hint: "Think about WHAT happens to the session ID before vs. right after successful authentication.",
      options: [
        "256-bit tokens expire in 1 millisecond",
        "If the server accepts a pre-login token provided to the user and fails to rotate to a newly issued Session ID upon login, the pre-login token becomes authenticated",
        "HttpOnly breaks random number generators",
        "TLS disables random cookies"
      ],
      ans: 1,
      exp: "Always regenerate a brand-new Session ID immediately on login or privilege elevation so any pre-authentication token becomes invalid."
    },
    {
      type: "mcq",
      q: "9. Which cookie attribute instructs the browser to prevent client-side JavaScript (such as XSS) from reading `document.cookie`?",
      hint: "Choose carefully between Secure, HttpOnly, and SameSite.",
      options: [
        "Domain=*",
        "HttpOnly",
        "Max-Age=9999",
        "SameSite=None"
      ],
      ans: 1,
      exp: "`HttpOnly` blocks script access via `document.cookie`, limiting session-token theft even if DOM XSS occurs."
    },
    {
      type: "mcq",
      q: "10. What root bug enables HTTP/1.1 CL.TE Request Smuggling between a reverse proxy and an origin server?",
      hint: "Look at the two competing HTTP headers defining message body length.",
      options: [
        "Disagreement over whether `Content-Length` or `Transfer-Encoding: chunked` governs message boundaries when both appear",
        "Missing gzip compression on CSS files",
        "Sending 404 responses on GET queries",
        "Using ECDSA certificates instead of RSA"
      ],
      ans: 0,
      exp: "Strict HTTP parsing (`RFC 9112` rejecting ambiguous `CL+TE` messages) and upgrading proxy-origin links to binary HTTP/2 eliminate desync."
    },
    {
      type: "mcq",
      q: "11. Why does setting `HttpOnly` on a session cookie NOT prevent a Cross-Site Request Forgery (CSRF) attack?",
      hint: "Does CSRF need JavaScript to read the cookie value?",
      options: [
        "Because `HttpOnly` forces GET requests only",
        "Because CSRF never reads the cookie string—it relies on the browser automatically attaching ambient cookies (even `HttpOnly` ones) to cross-site HTTP requests",
        "Because `HttpOnly` disables TLS",
        "Because browsers remove `HttpOnly` on POST forms"
      ],
      ans: 1,
      exp: "Browsers still transmit `HttpOnly` cookies automatically unless protected by `SameSite=Lax/Strict`, Synchronizer CSRF Tokens, and Origin checks."
    },
    {
      type: "mcq",
      q: "12. Which combination provides comprehensive protection against CSRF while keeping legitimate user forms functional?",
      hint: "One HTTP-cookie defense plus one session-bound unguessable token.",
      options: [
        "Disabling HTTPS and shortening cookie names",
        "SameSite cookie attribute (Lax/Strict) + per-session CSPRNG Synchronizer Token verified server-side + avoiding state-changing GET routes",
        "Base64 encoding usernames inside URL query strings",
        "Relying solely on User-Agent header matching"
      ],
      ans: 1,
      exp: "Synchronizer Tokens unguessable under Same-Origin Policy combined with `SameSite` cookies form standard defense-in-depth against CSRF."
    },
    {
      type: "mcq",
      q: "13. Why is a Parameterized Query (Prepared Statement) fundamentally superior to naive string-character blocklists for stopping SQL Injection?",
      hint: "Consider when SQL syntax parsing occurs relative to reading user input.",
      options: [
        "Prepared statements delete all SQL tables after reading",
        "The database compiles the fixed SQL syntax tree BEFORE binding user input strictly as a typed scalar data value, making syntax modification impossible",
        "Blocklists run too fast for CPU caches",
        "Prepared statements encrypt the hard disk"
      ],
      ans: 1,
      exp: "Compile-then-bind guarantees strict separation between SQL code structure and untrusted parameter data."
    },
    {
      type: "mcq",
      q: "14. Which defense prevents Clickjacking (UI Redressing) from embedding sensitive buttons inside an invisible third-party `<iframe>`?",
      hint: "Modern Content Security Policy replacement for `X-Frame-Options`.",
      options: [
        "CORS `Access-Control-Allow-Origin: *`",
        "CSP `frame-ancestors 'none'` (or `'self'`) alongside `X-Frame-Options: DENY`",
        "Setting cookie `Path=/`",
        "Enabling DNS recursion"
      ],
      ans: 1,
      exp: "`frame-ancestors` instructs the browser not to render the protected page inside unauthorized parent frames."
    },
    {
      type: "mcq",
      q: "15. How do Blind SQL Injection techniques differ conceptually from classic error-based SQL Injection?",
      hint: "What does the attacker observe when raw SQL results/errors are suppressed on screen?",
      options: [
        "Blind SQLi modifies Layer-2 ARP tables",
        "When database errors and rows are hidden, Blind SQLi infers boolean bits indirectly via true/false page differences or conditional query timing delays",
        "Blind SQLi requires physical smartcard hardware",
        "Blind SQLi only affects static HTML files without databases"
      ],
      ans: 1,
      exp: "Even hiding database errors does not cure SQL concatenation; only Prepared Statements remove the parser injection flaw itself."
    },
    {
      type: "mcq",
      q: "16. What distinguishes Spear Phishing / Whaling from generic bulk Phishing?",
      hint: "Consider research effort and target selection.",
      options: [
        "Spear phishing uses UDP amplification",
        "Spear phishing crafts tailored lures using researched details about a specific victim/company (`Whaling` targets senior executives)",
        "Spear phishing only targets network switches",
        "Bulk phishing always relies on dropped USB drives"
      ],
      ans: 1,
      exp: "Targeted personalization sharply raises victim trust, making BEC policies and phishing-resistant MFA essential."
    },
    {
      type: "mcq",
      q: "17. In email authentication, what specific role does DKIM (DomainKeys Identified Mail) fulfill alongside SPF?",
      hint: "Remember Unit 3 Digital Signatures applied inside email headers!",
      options: [
        "Limits switch CAM table size",
        "Attaches a cryptographic digital signature (verified against DNS TXT public key) proving header/body integrity and authentic signing domain across forwards",
        "Encrypts DNS packets over TCP 853",
        "Randomizes user passwords daily"
      ],
      ans: 1,
      exp: "SPF authorizes sender IPs (which can break on forwarding), whereas DKIM cryptographically signs headers and body; DMARC enforces alignment between both and `From:`."
    },
    {
      type: "mcq",
      q: "18. Why do FIDO2 / WebAuthn security keys defeat real-time Adversary-in-the-Middle (AiTM) phishing proxies where 6-digit SMS/TOTP codes fail?",
      hint: "What URL metadata does the user's honest browser include inside the FIDO2 cryptographic challenge?",
      options: [
        "FIDO2 keys emit 10,000-bit symmetric pads",
        "The browser cryptographically binds the signed assertion to the exact TLS origin domain—so a lookalike proxy domain fails signature origin check automatically",
        "FIDO2 disables JavaScript globally",
        "SMS messages never arrive over HTTPS"
      ],
      ans: 1,
      exp: "Even if the user visits a pixel-identical phishing proxy, FIDO2 verifies the browser's genuine origin and refuses to sign for the wrong domain."
    },
    {
      type: "mcq",
      q: "19. Why does Kocher's Timing Attack threaten non-constant-time token or signature verification (`a === b` early return)?",
      hint: "How does byte comparison behave on mismatch at index 0 vs. mismatch at index 10?",
      options: [
        "Early-return comparison leaks how many prefix characters matched via tiny average runtime differences across repeated queries",
        "Looping consumes more RAM than CPU",
        "HTTP compresses timing headers",
        "Constant-time checks expose keys in DNS"
      ],
      ans: 0,
      exp: "Bitwise XOR-OR accumulation checks all bytes regardless of mismatch position, keeping runtime invariant."
    },
    {
      type: "mcq",
      q: "20. Contrast Simple Power Analysis (SPA) vs. Differential Power Analysis (DPA) in physical side-channel attacks:",
      hint: "Single trace visual inspection vs. noisy statistical correlation across thousands of traces.",
      options: [
        "SPA requires 100,000 traces; DPA needs only 1 trace",
        "SPA reads distinct operations (like RSA Square vs. Multiply) directly from one or few power waveforms, while DPA uses statistical averaging/correlation across many traces to extract AES/DES subkeys",
        "DPA targets email headers; SPA targets ARP tables",
        "Both strictly require root SSH passwords"
      ],
      ans: 1,
      exp: "SPA breaks non-uniform branching at a glance; DPA defeats even constant-time AES tables unless masked/noise-hardened."
    },
    {
      type: "mcq",
      q: "21. How does the Montgomery Ladder defend elliptic-curve and RSA exponentiation against timing and SPA side-channel leakage?",
      hint: "Look at what operations run during BOTH bit=0 and bit=1 steps.",
      options: [
        "By skipping all `0` bits completely",
        "By executing the exact same sequence of operations in every bit iteration regardless of whether the secret bit is `0` or `1`",
        "By sending private keys over HTTP GET",
        "By lowering key length to 16 bits"
      ],
      ans: 1,
      exp: "Uniform regular execution eliminates the timing and power difference between secret `0` and `1` bits."
    },
    {
      type: "mcq",
      q: "22. How does RSA Cryptographic Blinding (`M' = M · r^e mod n`) defeat chosen-ciphertext timing or DPA attacks?",
      hint: "Can the attacker predict intermediate bits inside the chip if `r` is fresh and secret per signature?",
      options: [
        "It hides the server's public key `e`",
        "Multiplying input `M` by random `r^e` decorrelates internal hardware computations from the attacker's known message, while multiplying output by `r⁻¹` recovers the exact result",
        "It splits RSA into two DES rounds",
        "It validates DHCP bindings"
      ],
      ans: 1,
      exp: "Randomizing inputs per invocation stops statistical correlation and chosen-input timing models."
    },
    {
      type: "mcq",
      q: "23. What hardware vulnerability allows AES T-table implementations in multi-tenant cloud VMs to leak keys across virtual machines?",
      hint: "Two processes share the same CPU L1/L3 cache memory.",
      options: [
        "MAC Flooding",
        "Shared CPU Cache-Timing attacks (such as Flush+Reload or Prime+Probe) observing key-indexed lookup latencies — solved by hardware AES-NI",
        "HTTP Request Smuggling",
        "DNS Tunneling"
      ],
      ans: 1,
      exp: "Key-dependent memory accesses populate distinguishable cache lines; constant-time AES-NI hardware instructions execute without key-dependent table lookups."
    },
    {
      type: "mcq",
      q: "24. What single software check stops the Bellcore RSA-CRT Fault Attack before any corrupted signature leaks modulus factors?",
      hint: "Verify the public operation right before emitting the CRT signature!",
      options: [
        "Recompute and verify `S^e mod n == M` internally before returning `S` (abort if mismatch)",
        "Switch from RSA-2048 to RSA-1024",
        "Transmit `p` and `q` inside TLS headers",
        "Use early-exit comparison on signature bytes"
      ],
      ans: 0,
      exp: "Checking `(S_crt^e mod n) === M` takes one tiny public exponentiation `e` and prevents faulty CRT outputs from ever leaving the chip."
    },
    {
      type: "mcq",
      q: "25. Which statement accurately pairs Internet Attacks with their PRIMARY defense?",
      hint: "Match Layer-2, Layer-4, Naming, Application, and Hardware correctly.",
      options: [
        "ARP Poisoning → HttpOnly; SQLi → BCP 38; SYN Flood → Prepared Statements",
        "ARP Poisoning → DAI; SYN Flood → SYN Cookies; DNS Poisoning → DNSSEC; SQLi → Prepared Statements; Side-Channel → Constant-Time + Blinding",
        "MAC Flooding → SameSite; CSRF → AES-NI; Timing Attack → Port Security",
        "Phishing → Switch CAM limit; DoS → CRL"
      ],
      ans: 1,
      exp: "Every layer relies on its specific defense-in-depth boundary: DAI (L2), SYN Cookies (L4), DNSSEC (DNS), Prepared Statements (DB), Constant-Time + Blinding (Side-Channel)."
    },

    // --- 8 FRESH VERIFIED NUMERICALS (verified in verify_u4.js) ---
    {
      type: "num",
      q: "26. (Numerical — MAC Flooding) An unprotected switch CAM table holds 16,384 entries. If a burst emits 2,048 spoofed MAC frames/second, how many seconds does it take to fill the CAM table?",
      hint: "Time = CAM Capacity / Frame Rate.",
      ans: ["8", "8s"],
      exp: "t_fill = 16,384 / 2,048 = 8 seconds."
    },
    {
      type: "num",
      q: "27. (Numerical — SYN Flood Saturation) A server reserves 2,048 half-open SYN backlog slots. At a flood rate of 256 spoofed SYNs/second, in how many seconds does an empty backlog queue fill completely?",
      hint: "Divide queue size by SYN arrival rate.",
      ans: ["8", "8s"],
      exp: "2,048 / 256 = 8 seconds until SYN backlog exhaustion (prevented by SYN Cookies)."
    },
    {
      type: "num",
      q: "28. (Numerical — DDoS Amplification) An open UDP reflector returns 2,800-byte packets in reply to 40-byte spoofed requests. If bots upload at 10 Mbps, how many Mbps flood the victim?",
      hint: "First find amplification factor A = 2800 / 40, then multiply by 10 Mbps.",
      ans: ["700", "700mbps"],
      exp: "Amplification A = 2800 / 40 = 70×; Victim flood = 10 Mbps × 70 = 700 Mbps."
    },
    {
      type: "num",
      q: "29. (Numerical — DNS Entropy) A recursive DNS resolver pairs a 16-bit Transaction ID with 32,768 (= 2¹⁵) randomized UDP source ports. What is the TOTAL combined bits of guessing entropy per query?",
      hint: "Logarithmic spaces add: 2^16 × 2^15 = 2^(?).",
      ans: ["31", "31bits"],
      exp: "16 bits (TXID) + 15 bits (Ports) = 31 total bits of entropy (~2.15 billion combinations)."
    },
    {
      type: "num",
      q: "30. (Numerical — Token Brute-Force) A legacy 6-digit numeric session PIN (1,000,000 possible values) is tested at 500 guesses/second. How many seconds does an AVERAGE (50%) search take?",
      hint: "Average = Space / (2 × Rate).",
      ans: ["1000", "1000s"],
      exp: "t_avg = 1,000,000 / (2 × 500) = 1,000,000 / 1,000 = 1,000 seconds (~16.7 minutes)."
    },
    {
      type: "num",
      q: "31. (Numerical — SPA Side-Channel) An RSA device starts from leading MSB 1 and emits four power steps [S, SM, S, SM] (where S = bit 0, SM = bit 1). Enter the DECIMAL secret exponent d.",
      hint: "Combine leading 1 + bits [0, 1, 0, 1] into 5-bit binary 10101₂.",
      ans: ["21"],
      exp: "Binary 10101₂ = 16 + 0 + 4 + 0 + 1 = 21."
    },
    {
      type: "num",
      q: "32. (Numerical — RSA Blinding Inverse) To blind an RSA signature modulo n = 33, a device picks fresh random blinding factor r = 2. Compute the unblinding inverse r⁻¹ mod 33.",
      hint: "Find positive integer u such that 2·u ≡ 1 (mod 33) (note 33 + 1 = 34).",
      ans: ["17"],
      exp: "2 × 17 = 34 = 1×33 + 1 ≡ 1 (mod 33), so r⁻¹ mod 33 = 17."
    },
    {
      type: "num",
      q: "33. (Numerical — Bellcore Fault Attack) An RSA-CRT signer with public key (e = 7, n = 143) signs M = 5 under a transient CRT fault, producing corrupted signature S_f = 15 (so 15⁷ mod 143 = 115). Compute gcd(|115 - 5|, 143) to recover a prime factor of 143.",
      hint: "Compute gcd(110, 143) via Euclid's algorithm.",
      ans: ["11"],
      exp: "143 = 1×110 + 33; 110 = 3×33 + 11; 33 = 3×11 + 0 -> gcd(110, 143) = 11 (recovering factors 11 × 13 = 143!)."
    }
  ];

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  const startPanel = document.getElementById("quizStartPanel");
  const startBtn = document.getElementById("startQuizBtn");
  const quizMount = document.getElementById("quizMount");
  const scoreBadge = document.getElementById("score-unit-4");
  let questionStatus = new Array(UNIT4_QUIZ.length).fill(null);

  function renderQuiz(onlyWrong) {
    const indices = [];
    for (let i = 0; i < UNIT4_QUIZ.length; i++) {
      if (!onlyWrong || questionStatus[i] === false) indices.push(i);
    }
    if (indices.length === 0) return;

    let html = "";
    indices.forEach((idx) => {
      const item = UNIT4_QUIZ[idx];
      html += `<div class="q-block" data-qidx="${idx}">`;
      html += `<div class="q-text">${esc(item.q)}</div>`;
      if (item.type === "mcq") {
        html += `<div class="q-opts">`;
        item.options.forEach((opt, oIdx) => {
          html += `<label class="q-opt"><input type="radio" name="u4q_${idx}" value="${oIdx}" /><span>${esc(opt)}</span></label>`;
        });
        html += `</div>`;
      } else {
        html += `<input class="q-input" type="text" id="u4num_${idx}" placeholder="Enter exact answer..." autocomplete="off" />`;
      }
      html += `<div style="margin-top:0.55rem;"><button type="button" class="btn hint-btn" data-hint="${idx}" style="font-size:0.78rem; padding:0.25rem 0.6rem;">💡 Show Hint</button></div>`;
      html += `<div class="q-hint" id="u4hint_${idx}">${esc(item.hint)}</div>`;
      html += `<div class="q-feedback" id="u4fb_${idx}"></div>`;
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
        const hEl = document.getElementById(`u4hint_${b.dataset.hint}`);
        if (hEl) hEl.classList.toggle("show");
      });
    });

    document.getElementById("gradeQuizBtn").addEventListener("click", gradeQuiz);
    document.getElementById("retryWrongBtn").addEventListener("click", () => renderQuiz(true));
    document.getElementById("resetQuizBtn").addEventListener("click", () => {
      questionStatus = new Array(UNIT4_QUIZ.length).fill(null);
      scoreBadge.textContent = "In Progress (0 / 33)";
      renderQuiz(false);
    });
  }

  function gradeQuiz() {
    const blocks = Array.from(quizMount.querySelectorAll(".q-block"));
    blocks.forEach((blk) => {
      const idx = parseInt(blk.dataset.qidx, 10);
      const item = UNIT4_QUIZ[idx];
      const fb = document.getElementById(`u4fb_${idx}`);
      blk.classList.remove("is-right", "is-wrong");

      let ok = false;
      if (item.type === "mcq") {
        const picked = blk.querySelector(`input[name="u4q_${idx}"]:checked`);
        ok = Boolean(picked && parseInt(picked.value, 10) === item.ans);
      } else {
        const raw = (document.getElementById(`u4num_${idx}`)?.value || "").trim().toLowerCase().replace(/[\s,]+/g, "");
        ok = item.ans.some((a) => raw === a.toLowerCase().replace(/[\s,]+/g, ""));
      }

      questionStatus[idx] = ok;
      blk.classList.add(ok ? "is-right" : "is-wrong");
      fb.innerHTML = `${ok ? "<strong>✓ Correct!</strong> " : "<strong>✗ Incorrect.</strong> "}${esc(item.exp)}`;
      fb.classList.add("show");
    });

    const totalCorrect = questionStatus.filter((v) => v === true).length;
    const totalWrong = questionStatus.filter((v) => v === false).length;
    scoreBadge.textContent = `Score: ${totalCorrect} / ${UNIT4_QUIZ.length}`;
    const retryBtn = document.getElementById("retryWrongBtn");
    if (retryBtn) retryBtn.classList.toggle("is-hidden", totalWrong === 0);
  }

  if (startBtn && quizMount && startPanel) {
    startBtn.addEventListener("click", () => {
      scoreBadge.textContent = "In Progress (0 / 33)";
      renderQuiz(false);
    });
  }
})();
