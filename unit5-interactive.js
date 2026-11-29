/* ==========================================================================
   CNS UNIT 5 — INTERACTIVE PROTOCOL LABS, RFC CRYPTO, PROGRESS & 33-Q QUIZ
   Pure client-side static JS (no external deps, works offline via file:// and Vercel)
   ========================================================================== */
(function () {
  "use strict";

  function utf8Bytes(str) {
    if (typeof TextEncoder !== "undefined") return Array.from(new TextEncoder().encode(str));
    const arr = [];
    for (let i = 0; i < str.length; i++) arr.push(str.charCodeAt(i) & 0xff);
    return arr;
  }

  // RFC 3174 SHA-1 (used inside RFC 4226 HOTP & RFC 6238 TOTP)
  function sha1Bytes(bytes) {
    const bitLen = bytes.length * 8;
    const padded = Array.from(bytes);
    padded.push(0x80);
    while ((padded.length % 64) !== 56) padded.push(0x00);
    const hi = Math.floor(bitLen / 0x100000000);
    const lo = bitLen >>> 0;
    for (let i = 3; i >= 0; i--) padded.push((hi >>> (i * 8)) & 0xff);
    for (let i = 3; i >= 0; i--) padded.push((lo >>> (i * 8)) & 0xff);
    let H = [0x67452301, 0xefcdab89, 0x98badcfe, 0x10325476, 0xc3d2e1f0];
    const rotl = (x, n) => ((x << n) | (x >>> (32 - n))) >>> 0;
    for (let off = 0; off < padded.length; off += 64) {
      const W = new Array(80);
      for (let t = 0; t < 16; t++) {
        W[t] = ((padded[off + 4 * t] << 24) | (padded[off + 4 * t + 1] << 16) | (padded[off + 4 * t + 2] << 8) | padded[off + 4 * t + 3]) >>> 0;
      }
      for (let t = 16; t < 80; t++) W[t] = rotl(W[t - 3] ^ W[t - 8] ^ W[t - 14] ^ W[t - 16], 1);
      let [a, b, c, d, e] = H;
      for (let t = 0; t < 80; t++) {
        let f, k;
        if (t < 20) { f = ((b & c) | ((~b) & d)) >>> 0; k = 0x5a827999; }
        else if (t < 40) { f = (b ^ c ^ d) >>> 0; k = 0x6ed9eba1; }
        else if (t < 60) { f = ((b & c) | (b & d) | (c & d)) >>> 0; k = 0x8f1bbcdc; }
        else { f = (b ^ c ^ d) >>> 0; k = 0xca62c1d6; }
        const temp = (rotl(a, 5) + f + e + k + W[t]) >>> 0;
        e = d; d = c; c = rotl(b, 30); b = a; a = temp;
      }
      H = [(H[0] + a) >>> 0, (H[1] + b) >>> 0, (H[2] + c) >>> 0, (H[3] + d) >>> 0, (H[4] + e) >>> 0];
    }
    const out = [];
    H.forEach((v) => { for (let i = 3; i >= 0; i--) out.push((v >>> (i * 8)) & 0xff); });
    return out;
  }

  function hmacSha1Bytes(keyBytes, msgBytes) {
    let K = Array.from(keyBytes);
    if (K.length > 64) K = sha1Bytes(K);
    while (K.length < 64) K.push(0x00);
    const ipad = K.map((b) => b ^ 0x36);
    const opad = K.map((b) => b ^ 0x5c);
    return sha1Bytes(opad.concat(sha1Bytes(ipad.concat(Array.from(msgBytes)))));
  }

  // FIPS 180-4 SHA-256 (used in RFC 7636 PKCE S256)
  const K256 = [
    0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,
    0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,
    0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,
    0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,
    0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,
    0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,
    0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,
    0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2
  ];
  const H256_INIT = [0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19];
  const rotr = (x, n) => (x >>> n) | (x << (32 - n));

  function sha256Bytes(bytes) {
    const bitLen = bytes.length * 8;
    const padded = Array.from(bytes);
    padded.push(0x80);
    while ((padded.length % 64) !== 56) padded.push(0x00);
    const hi = Math.floor(bitLen / 0x100000000);
    const lo = bitLen >>> 0;
    for (let i = 3; i >= 0; i--) padded.push((hi >>> (i * 8)) & 0xff);
    for (let i = 3; i >= 0; i--) padded.push((lo >>> (i * 8)) & 0xff);
    let H = H256_INIT.slice();
    for (let off = 0; off < padded.length; off += 64) {
      const W = new Array(64);
      for (let t = 0; t < 16; t++) W[t] = ((padded[off+4*t]<<24)|(padded[off+4*t+1]<<16)|(padded[off+4*t+2]<<8)|padded[off+4*t+3]) >>> 0;
      for (let t = 16; t < 64; t++) {
        const s0 = (rotr(W[t-15],7) ^ rotr(W[t-15],18) ^ (W[t-15]>>>3)) >>> 0;
        const s1 = (rotr(W[t-2],17) ^ rotr(W[t-2],19) ^ (W[t-2]>>>10)) >>> 0;
        W[t] = (W[t-16] + s0 + W[t-7] + s1) >>> 0;
      }
      let [a, b, c, d, e, f, g, h] = H;
      for (let t = 0; t < 64; t++) {
        const S1 = (rotr(e,6) ^ rotr(e,11) ^ rotr(e,25)) >>> 0;
        const ch = ((e & f) ^ ((~e) & g)) >>> 0;
        const temp1 = (h + S1 + ch + K256[t] + W[t]) >>> 0;
        const S0 = (rotr(a,2) ^ rotr(a,13) ^ rotr(a,22)) >>> 0;
        const maj = ((a & b) ^ (a & c) ^ (b & c)) >>> 0;
        const temp2 = (S0 + maj) >>> 0;
        h = g; g = f; f = e; e = (d + temp1) >>> 0;
        d = c; c = b; b = a; a = (temp1 + temp2) >>> 0;
      }
      H = [a, b, c, d, e, f, g, h].map((v, i) => (H[i] + v) >>> 0);
    }
    const out = [];
    H.forEach((v) => { for (let i = 3; i >= 0; i--) out.push((v >>> (i * 8)) & 0xff); });
    return out;
  }

  function bytesToBase64(bytes, urlSafeNoPad) {
    let bin = "";
    bytes.forEach((b) => { bin += String.fromCharCode(b); });
    let b64 = btoa(bin);
    if (urlSafeNoPad) b64 = b64.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
    return b64;
  }

  /* --------------------------------------------------------------------------
     1. TOPIC PROGRESS TRACKER ("MARK AS DONE")
     -------------------------------------------------------------------------- */
  const PROG_KEY = "cns_u5_progress_v1";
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
    const textEl = document.getElementById("u5ProgressText");
    const fillEl = document.getElementById("u5ProgressFill");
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
     3. SIX INTERACTIVE PROTOCOL & SECURITY LABS
     -------------------------------------------------------------------------- */

  // 3.1 STRIDE & Pentest Risk Planner
  (function initStrideLab() {
    const btn = document.getElementById("stRunBtn");
    const out = document.getElementById("stOut");
    if (!btn || !out) return;

    const CONTROLS = {
      S: "Spoofing -> Enforce Strong AuthN (OIDC + FIDO2 WebAuthn), DKIM, Mutual TLS.",
      T: "Tampering -> Enforce HMAC/Signatures, Prepared SQL, strict TLS Record AEAD.",
      R: "Repudiation -> Maintain tamper-evident signed audit logs (Digital Signatures).",
      I: "Info Disclosure -> TLS 1.3 transport, encryption at rest, suppress stack traces.",
      D: "Denial of Service -> Rate limits, bounded queues, SYN Cookies, Anycast scrubbing.",
      E: "Elevation of Privilege -> Server-side RBAC/ABAC on every route + Least Privilege."
    };

    function run() {
      const cat = document.getElementById("stCat").value;
      const L = Math.max(1, Math.min(5, parseInt(document.getElementById("stL").value, 10) || 1));
      const I = Math.max(1, Math.min(5, parseInt(document.getElementById("stI").value, 10) || 1));
      const box = document.getElementById("stBox").value;
      const score = L * I;
      const sev = score >= 16 ? "CRITICAL" : score >= 10 ? "HIGH" : score >= 5 ? "MEDIUM" : "LOW";
      out.textContent = [
        `STRIDE Category: ${CONTROLS[cat]}`,
        `Risk Score (L=${L} x I=${I}) = ${score} / 25  ->  Priority: ${sev}`,
        `Testing Scope Mode (${box}): ${box === "White" ? "Full source SAST + architecture trace (deepest coverage)" : box === "Gray" ? "Staging accounts + API specs (optimal speed/depth balance)" : "External unauthenticated surface only (simulates outsider view)"}`,
        `Mandatory Precondition: Signed Authorization + Rules of Engagement (RoE) contract.`
      ].join("\n");
    }
    btn.addEventListener("click", run);
    run();
  })();

  // 3.2 Biometrics FAR / FRR Benchmark Explorer
  (function initBioLab() {
    const btn = document.getElementById("bioRunBtn");
    const out = document.getElementById("bioOut");
    if (!btn || !out) return;

    function run() {
      const G = parseInt(document.getElementById("bioG").value, 10);
      const FR = parseInt(document.getElementById("bioFR").value, 10);
      const I = parseInt(document.getElementById("bioI").value, 10);
      const FA = parseInt(document.getElementById("bioFA").value, 10);
      if ([G, FR, I, FA].some((v) => Number.isNaN(v) || v < 0) || G < 1 || I < 1 || FR > G || FA > I) {
        out.textContent = "Enter valid non-negative counts (FR <= Genuine, FA <= Imposter).";
        return;
      }
      const frr = (FR / G) * 100;
      const far = (FA / I) * 100;
      const rec = far > frr
        ? "FAR > FRR -> Raising matching threshold (stricter) reduces false imposter entries."
        : Math.abs(far - frr) < 0.05
          ? "Operating near Equal Error Rate (EER: FAR ≈ FRR)."
          : "FRR > FAR -> System prioritizes strict security over convenience; check sensor alignment / liveness.";
      out.textContent = [
        `False Rejection Rate (FRR) = (${FR} / ${G}) * 100 = ${frr.toFixed(2)}%`,
        `False Acceptance Rate (FAR) = (${FA} / ${I}) * 100 = ${far.toFixed(2)}%`,
        `Guidance: ${rec}`
      ].join("\n");
    }
    btn.addEventListener("click", run);
    run();
  })();

  // 3.3 Live RFC 4226 / 6238 HOTP & TOTP Generator (Real HMAC-SHA1 Dynamic Truncation)
  (function initOtpLab() {
    const btn = document.getElementById("otpRunBtn");
    const out = document.getElementById("otpOut");
    if (!btn || !out) return;

    function run() {
      const key = document.getElementById("otpKey").value;
      const mode = document.getElementById("otpMode").value;
      let val = parseInt(document.getElementById("otpVal").value, 10);
      if (Number.isNaN(val) || val < 0) {
        out.textContent = "Enter non-negative integer counter or Unix timestamp.";
        return;
      }
      let T = val;
      let windowInfo = `HOTP Event Counter C = ${T}`;
      if (mode === "totp") {
        if (val === 0) {
          val = Math.floor(Date.now() / 1000);
          document.getElementById("otpVal").value = val;
        }
        T = Math.floor(val / 30);
        const rem = 30 - (val % 30);
        windowInfo = `TOTP Time t=${val} (X=30s) -> Counter T = ${T} (${rem}s remaining in window)`;
      }
      const cBytes = new Array(8).fill(0);
      let cBig = BigInt(T);
      for (let i = 7; i >= 0; i--) {
        cBytes[i] = Number(cBig & 0xffn);
        cBig >>= 8n;
      }
      const hs = hmacSha1Bytes(utf8Bytes(key), cBytes);
      const hex = hs.map((b) => b.toString(16).padStart(2, "0")).join("");
      const offset = hs[19] & 0x0f;
      const raw4 = hs.slice(offset, offset + 4).map((b) => b.toString(16).padStart(2, "0")).join("");
      const code31 = (((hs[offset] & 0x7f) << 24) | ((hs[offset + 1] & 0xff) << 16) | ((hs[offset + 2] & 0xff) << 8) | (hs[offset + 3] & 0xff)) >>> 0;
      const otp = String(code31 % 1000000).padStart(6, "0");
      out.textContent = [
        windowInfo,
        `HMAC-SHA1(K, C) (20 bytes) : ${hex}`,
        `Dynamic Offset (HS[19]&0xF): ${offset}  ->  4 Bytes HS[${offset}..${offset + 3}] = 0x${raw4}`,
        `Masked 31-bit (& 0x7FFFFFFF): ${code31.toLocaleString()} (0x${code31.toString(16).padStart(8, "0")})`,
        `6-Digit OTP (mod 1,000,000): ${otp}`
      ].join("\n");
    }
    btn.addEventListener("click", run);
    document.getElementById("otpMode")?.addEventListener("change", (e) => {
      if (e.target.value === "totp") document.getElementById("otpVal").value = 1700000055;
      else document.getElementById("otpVal").value = 0;
      run();
    });
    run();
  })();

  // 3.4 OAuth 2.0 PKCE S256 & Sample JWT Inspector
  (function initPkceLab() {
    const btn = document.getElementById("pkceRunBtn");
    const out = document.getElementById("pkceOut");
    if (!btn || !out) return;

    function run() {
      const verifier = document.getElementById("pkceIn").value;
      const hash = sha256Bytes(utf8Bytes(verifier));
      const challenge = bytesToBase64(hash, true);
      const sampleHdr = bytesToBase64(utf8Bytes('{"alg":"RS256","typ":"JWT"}'), true);
      const samplePay = bytesToBase64(utf8Bytes('{"iss":"https://idp.edu","sub":"stu_104","aud":"portal_app","exp":1790000000}'), true);
      out.textContent = [
        `PKCE code_verifier (${verifier.length} chars): ${verifier}`,
        `SHA-256 Digest + Base64URL (S256 challenge): ${challenge}`,
        `  -> Note: Length ${verifier.length >= 43 && verifier.length <= 128 ? "VALID RFC 7636 length (43-128)" : "OUTSIDE RFC 7636 recommended 43-128 range!"}`,
        ``,
        `Sample OIDC ID Token Structure (Header.Payload.Sig):`,
        `  ${sampleHdr}.${samplePay}.<CA_or_IdP_RS256_Signature>`
      ].join("\n");
    }
    btn.addEventListener("click", run);
    run();
  })();

  // 3.5 SSL/TLS Record Size Calculator
  (function initTlsLab() {
    const btn = document.getElementById("tlsRunBtn");
    const out = document.getElementById("tlsOut");
    if (!btn || !out) return;

    function run() {
      const data = parseInt(document.getElementById("tlsMsg").value, 10);
      const mac = parseInt(document.getElementById("tlsMac").value, 10);
      const ver = document.getElementById("tlsVer").value;
      if (Number.isNaN(data) || data < 1) {
        out.textContent = "Enter positive application data byte count.";
        return;
      }
      if (ver === "1.3") {
        const tag = 16;
        const innerType = 1; // TLS 1.3 encrypted ContentType byte
        const total = 5 + data + innerType + tag;
        out.textContent = [
          `TLS 1.3 Record (1-RTT ECDHE PFS + AEAD AES-GCM — ZERO CBC Padding!):`,
          `  5B Header + ${data}B AppData + 1B Inner ContentType + 16B AEAD Auth Tag = ${total} wire bytes`,
          `  Security: RSA key transport & record compression permanently removed.`
        ].join("\n");
      } else {
        const expIv = ver === "1.2" ? 16 : 0;
        const prePad = data + mac;
        const pad = 16 - (prePad % 16);
        const cipher = prePad + pad;
        const total = 5 + expIv + cipher;
        out.textContent = [
          `TLS ${ver} AES-128-CBC Record (${data}B AppData + ${mac}B MAC = ${prePad}B pre-pad):`,
          `  Mandatory CBC Padding = 16 - (${prePad} mod 16) = ${pad} bytes (total cipher = ${cipher}B = ${cipher / 16} AES blocks)`,
          `  Wire Length = 5B Header + ${expIv}B ExplicitIV + ${cipher}B Cipher = ${total} bytes`
        ].join("\n");
      }
    }
    btn.addEventListener("click", run);
    run();
  })();

  // 3.6 PGP Radix-64, ZIP & Web of Trust Calculator
  (function initPgpLab() {
    const btn = document.getElementById("pgpRunBtn");
    const out = document.getElementById("pgpOut");
    if (!btn || !out) return;

    function run() {
      const txt = document.getElementById("pgpTxt").value || "PGP";
      const kb = parseFloat(document.getElementById("pgpKB").value);
      const zipPct = parseFloat(document.getElementById("pgpZip").value);
      const wot = document.getElementById("pgpWot").value;
      const r64 = bytesToBase64(utf8Bytes(txt), false);
      const zipRatio = (!Number.isNaN(zipPct) && zipPct > 0) ? (zipPct / 100) : 0.5;
      const afterZip = (!Number.isNaN(kb) ? kb : 120) * zipRatio;
      const finalKb = (afterZip * 4) / 3;
      const trustStatus = wot === "1m"
        ? "KEY MARGINAL / NOT YET VALIDATED (Default PGP needs 1 Complete OR 2 Marginal trusted introducers!)"
        : "KEY VALIDATED (Web of Trust legitimacy threshold satisfied offline without a root CA!)";
      out.textContent = [
        `Radix-64 Text Check: "${txt}" -> "${r64}"`,
        `Pipeline Sizing (${kb} KB raw -> ${zipPct}% ZIP ratio = ${afterZip.toFixed(1)} KB -> Radix-64 x4/3 = ${finalKb.toFixed(1)} KB)`,
        `Strict Order: Sign(PR_A) -> ZIP Compress -> Encrypt(K_s, PU_B) -> Radix-64`,
        `Web of Trust Verdict: ${trustStatus}`
      ].join("\n");
    }
    btn.addEventListener("click", run);
    run();
  })();

  /* --------------------------------------------------------------------------
     4. PART 10 UNIT 5 COMPREHENSIVE QUIZ (25 MCQs + 8 FRESH NUMERICALS = 33 Qs)
     -------------------------------------------------------------------------- */
  const UNIT5_QUIZ = [
    // --- 25 FRESH CONCEPTUAL MCQs ---
    {
      type: "mcq",
      q: "1. In the STRIDE threat modeling framework, what does the letter 'E' represent, and which control mitigates it?",
      hint: "Focuses on bypassing authorization levels (e.g., regular user acting as admin).",
      options: [
        "Exfiltration — stopped by HTTP compression",
        "Elevation of Privilege — mitigated by strict server-side RBAC/ABAC authorization and Least Privilege",
        "Entropy Loss — solved by Base64",
        "Ethernet Flooding — fixed by Radix-64"
      ],
      ans: 1,
      exp: "STRIDE maps to Spoofing, Tampering, Repudiation, Information Disclosure, Denial of Service, and Elevation of Privilege."
    },
    {
      type: "mcq",
      q: "2. What critical pre-engagement document establishes legal authorization, explicit IP/URL boundaries, and safe limits before any Penetration Test begins?",
      hint: "Signed agreement protecting both tester and organization.",
      options: [
        "JWT Access Token",
        "Written Authorization & Rules of Engagement (RoE)",
        "X.509 CRL file",
        "SAML Assertion"
      ],
      ans: 1,
      exp: "Explicit signed permission and Rules of Engagement define scope, testing windows, allowed checks, and escalation contacts."
    },
    {
      type: "mcq",
      q: "3. Compare SAST vs. DAST in Application Security:",
      hint: "Static source/binary code review vs. dynamic runtime HTTP/API probing.",
      options: [
        "SAST tests live deployed sites externally; DAST reads raw source code",
        "SAST inspects source/bytecode statically without running the app (white-box); DAST probes a running application externally (black-box)",
        "Both strictly require physical smartcards",
        "DAST replaces all server-side validation"
      ],
      ans: 1,
      exp: "SAST finds structural coding flaws early in CI/CD, while DAST tests live runtime configuration, headers, and endpoints."
    },
    {
      type: "mcq",
      q: "4. How does Penetration Testing fundamentally differ from a routine Vulnerability Assessment (VA)?",
      hint: "Breadth inventory scan vs. manual risk validation.",
      options: [
        "VA uses manual business-logic chaining; Pentesting only pings ports",
        "VA performs broad automated scanning to catalog potential issues; Penetration Testing validates real exploitability and chained business impact under RoE",
        "Pentesting disables all firewalls permanently",
        "There is zero difference between VA and Pentesting"
      ],
      ans: 1,
      exp: "VA maximizes breadth using scanners; Penetration Testing adds deep manual verification and risk prioritization."
    },
    {
      type: "mcq",
      q: "5. Which Pentest visibility mode gives testers partial documentation, architecture notes, or low-privilege test accounts to simulate an insider or speed deep business-logic coverage?",
      hint: "Between opaque Black Box and full-source White Box.",
      options: [
        "Clear Box",
        "Gray Box",
        "Blind Box",
        "Zero-Knowledge Box"
      ],
      ans: 1,
      exp: "Gray-box testing pairs partial system context and test accounts to uncover deep authorization flaws efficiently."
    },
    {
      type: "mcq",
      q: "6. Distinguish Authentication (AuthN) from Authorization (AuthZ):",
      hint: "Proving identity vs. checking permissions on a resource.",
      options: [
        "AuthN checks permission matrices; AuthZ checks fingerprints",
        "AuthN verifies WHO the user/principal is; AuthZ evaluates policies determining WHAT resources and actions that identity is permitted to access",
        "AuthZ happens before AuthN always",
        "Both mean identical single-step password hashing"
      ],
      ans: 1,
      exp: "Identity login establishes Authentication; access control rules enforce Authorization afterward."
    },
    {
      type: "mcq",
      q: "7. Which access control model evaluates dynamic contextual attributes (user department, resource tag, time-of-day, client IP posture) to grant or deny access?",
      hint: "Goes beyond static role lists to policy attributes.",
      options: [
        "DAC (Discretionary Access Control)",
        "RBAC (Role-Based Access Control)",
        "ABAC (Attribute-Based Access Control)",
        "MAC (Mandatory Access Control)"
      ],
      ans: 2,
      exp: "ABAC evaluates rules combining subject, resource, action, and environment attributes."
    },
    {
      type: "mcq",
      q: "8. In a SAML 2.0 SP-Initiated Single Sign-On workflow, which party signs the XML SAML Assertion that grants login into the Service Provider?",
      hint: "Who verifies the user's password/MFA centrally?",
      options: [
        "The user's web browser signs it using cookies",
        "The Identity Provider (IdP) signs the assertion with its private key PR_IdP",
        "The SMTP mail relay signs it",
        "The switch CAM table generates it"
      ],
      ans: 1,
      exp: "The Service Provider validates the XML Assertion's signature offline using the pre-configured IdP certificate (`PU_IdP`)."
    },
    {
      type: "mcq",
      q: "9. What security trade-off occurs in a Biometric system if an administrator raises the matching similarity threshold τ to make verification stricter?",
      hint: "Look at Fig 3.1A as τ moves rightward.",
      options: [
        "Both FAR and FRR rise simultaneously",
        "FAR (False Acceptance Rate) decreases, while FRR (False Rejection Rate) increases",
        "FAR increases, while FRR decreases",
        "EER drops to zero automatically"
      ],
      ans: 1,
      exp: "Tighter threshold τ rejects more imposters (lower FAR) at the cost of falsely rejecting more genuine users (higher FRR)."
    },
    {
      type: "mcq",
      q: "10. When benchmarking two Biometric scanners, what does a LOWER Equal Error Rate (EER / Crossover Error Rate) signify?",
      hint: "Compare two devices at the point where FAR equals FRR.",
      options: [
        "Worse matching accuracy",
        "Higher overall biometric accuracy and better separation between genuine and imposter distributions",
        "Shorter RSA keys",
        "Higher power consumption"
      ],
      ans: 1,
      exp: "Lower EER means fewer false acceptances and false rejections simultaneously at the calibrated crossover point."
    },
    {
      type: "mcq",
      q: "11. Why are biometrics unsuitable to store raw in plaintext databases or serve as a user's sole revocable password?",
      hint: "Consider what happens if a fingerprint database leaks once!",
      options: [
        "Fingerprints change every week",
        "Compromised raw biometric traits cannot be reset or re-issued for life—requiring salted/cancelable templates and liveness detection",
        "Biometrics run over UDP/53",
        "Sensors lack floating-point arithmetic"
      ],
      ans: 1,
      exp: "Unlike passwords or private keys, biological traits are permanent; systems protect templates and pair biometrics with possession factors."
    },
    {
      type: "mcq",
      q: "12. How does TOTP (RFC 6238) differ from HOTP (RFC 4226)?",
      hint: "What input counter moves into the HMAC engine?",
      options: [
        "HOTP uses a moving event counter C; TOTP computes counter T from discrete Unix time steps (typically X = 30 seconds)",
        "TOTP relies strictly on SMS towers",
        "HOTP uses RSA instead of HMAC",
        "TOTP never clears the MSB sign bit"
      ],
      ans: 0,
      exp: "TOTP replaces event counter synchronization with wall-clock time steps `T = floor((t - t0)/X)`."
    },
    {
      type: "mcq",
      q: "13. In OAuth 2.0, what are the four standardized protocol roles?",
      hint: "Owner, App, Token Issuer, and API host.",
      options: [
        "Client, KDC, TGS, Arbiter",
        "Resource Owner, Client, Authorization Server, Resource Server",
        "Root CA, Registrar, Stub Resolver, Proxy",
        "Browser, Switch, Gateway, Firewall"
      ],
      ans: 1,
      exp: "Resource Owner grants permission to Client via Authorization Server tokens honored by the Resource Server API."
    },
    {
      type: "mcq",
      q: "14. Why is PKCE (`code_verifier` + `S256 code_challenge`) mandatory in modern OAuth 2.0 Authorization Code flows?",
      hint: "What if another app on mobile or network intercepts the redirect URI authorization code?",
      options: [
        "It encrypts the user's static password",
        "Even if an attacker intercepts the authorization `code` on redirect, exchanging it at `/token` fails without the original high-entropy `code_verifier` hashing to `code_challenge`",
        "It forces XML instead of JSON",
        "It removes TLS requirements"
      ],
      ans: 1,
      exp: "PKCE binds the initial authorization request cryptographically to the back-channel `/token` exchange."
    },
    {
      type: "mcq",
      q: "15. What specific addition turns OAuth 2.0 into OpenID Connect (OIDC) for federated user login authentication?",
      hint: "Look at the standardized three-part signed token returned when `scope=openid` is requested.",
      options: [
        "SAML XML assertions",
        "A signed JWT ID Token (`Header.Payload.Signature`) carrying verified user identity claims (`iss`, `sub`, `aud`, `exp`, `nonce`)",
        "ARP Reply tables",
        "Radix-64 email attachments"
      ],
      ans: 1,
      exp: "OAuth 2.0 covers delegated API authorization; OIDC layers identity authentication on top via signed ID Tokens."
    },
    {
      type: "mcq",
      q: "16. Between which two layers of the classic TCP/IP networking stack does SSL/TLS operate?",
      hint: "Creates HTTPS, SMTPS, and IMAPS directly above reliable TCP streams.",
      options: [
        "Between Physical and Data Link layers",
        "Between the Transport Layer (TCP) and Application Layer (HTTP/SMTP)",
        "Inside IP Network routing tables only",
        "Below ARP"
      ],
      ans: 1,
      exp: "SSL/TLS sits directly above TCP, transparently securing application-layer byte streams."
    },
    {
      type: "mcq",
      q: "17. Which two SSL/TLS sub-layers execute connection setup vs. per-packet bulk symmetric encryption and integrity?",
      hint: "Think of initial certificate verification vs. ongoing packet wrapping.",
      options: [
        "ARP and DNSSEC",
        "Handshake Protocol (setup/certs/keys) and Record Protocol (fragmentation, MAC/AEAD, symmetric encryption)",
        "SYN Cookie and BCP 38",
        "SAST and DAST"
      ],
      ans: 1,
      exp: "The Handshake (plus ChangeCipherSpec/Alert) negotiates parameters and keys, while the Record Protocol protects every data packet."
    },
    {
      type: "mcq",
      q: "18. Why did TLS 1.3 (RFC 8446) remove static RSA Key Transport and CBC record compression?",
      hint: "Check Perfect Forward Secrecy and padding/compression side channels.",
      options: [
        "Because RSA cannot verify certificates",
        "To enforce Perfect Forward Secrecy (ECDHE only), remove CBC/POODLE/CRIME vulnerabilities, and cut handshake setup to 1-RTT",
        "Because TLS 1.3 uses plaintext passwords",
        "To switch from TCP to ARP"
      ],
      ans: 1,
      exp: "TLS 1.3 allows only AEAD ciphers (`AES-GCM`, `ChaCha20-Poly1305`) with ephemeral key exchange (`ECDHE`/`DHE`)."
    },
    {
      type: "mcq",
      q: "19. What are the exact five core services provided by Pretty Good Privacy (PGP)?",
      hint: "Auth, Secrecy, Size Reduction, ASCII Email Encoding, and Splitting.",
      options: [
        "Routing, Switching, NAT, DHCP, ARP",
        "Authentication (Digital Signature), Confidentiality (Hybrid Session Key), Compression (ZIP), Email Compatibility (Radix-64), and Segmentation",
        "SAST, DAST, IAST, RoE, STRIDE",
        "TOTP, HOTP, OIDC, PKCE, SAML"
      ],
      ans: 1,
      exp: "OpenPGP/PGP combines those five modular services seamlessly for files and email."
    },
    {
      type: "mcq",
      q: "20. In PGP, why MUST ZIP compression happen AFTER signing and BEFORE symmetric encryption?",
      hint: "What happens when attempting to ZIP-compress high-entropy ciphertext?",
      options: [
        "Encrypted ciphertext looks random and cannot compress—while signing first avoids dependence on compression variants during verification",
        "Symmetric keys expire before ZIP runs",
        "Radix-64 deletes ZIP headers",
        "Public keys cannot sign raw plaintext"
      ],
      ans: 0,
      exp: "Sign(PR_A, H(M)) → Compress(M || Sig) → Encrypt(K_s, Z) preserves both high compression ratio and portable signature verification."
    },
    {
      type: "mcq",
      q: "21. Why does PGP apply Radix-64 (Base64 + CRC-24) encoding to binary encrypted messages?",
      hint: "Think about legacy 7-bit ASCII SMTP email servers.",
      options: [
        "To halve file sizes before sending",
        "To convert arbitrary 8-bit binary ciphertext/signatures cleanly into printable ASCII characters tolerated by legacy mail relays",
        "To replace SHA-256 hashing",
        "To verify X.509 CAs"
      ],
      ans: 1,
      exp: "Radix-64 maps 3 binary bytes to 4 printable 6-bit ASCII characters plus a 24-bit CRC error check."
    },
    {
      type: "mcq",
      q: "22. How does PGP establish trust in another person's public key compared to HTTPS/TLS X.509 certificates?",
      hint: "Central certificate hierarchy vs. peer key signing.",
      options: [
        "PGP mandates a single global Root CA inside every switch",
        "PGP uses a decentralized Web of Trust where users sign peer keys and compute Key Legitimacy from configured Owner Trust weights",
        "PGP distributes private keys publicly",
        "HTTPS also uses Web of Trust instead of CAs"
      ],
      ans: 1,
      exp: "In PGP's Web of Trust, trust flows through user-signed peer introductions tracked inside local Public Key Rings."
    },
    {
      type: "mcq",
      q: "23. How are keys stored safely inside a user's PGP Private Key Ring on disk?",
      hint: "Protects private keys against local file theft.",
      options: [
        "Plaintext JSON without encryption",
        "Encrypted with a symmetric cipher derived from a salted hash of the user's passphrase (and indexed by 64-bit Key ID)",
        "Posted inside public DNS TXT records",
        "Stored inside Base64 without keys"
      ],
      ans: 1,
      exp: "Passphrase protection guarantees stolen private-key ring files remain unusable without knowing the user's passphrase."
    },
    {
      type: "mcq",
      q: "24. What error is caused by requesting `response_type=token` (OAuth Implicit Flow) in a modern single-page app instead of Auth Code + PKCE?",
      hint: "Where does the Access Token sit in Implicit Flow?",
      options: [
        "Tokens leak directly inside browser URL `#fragment` history/logs without back-channel PKCE proof",
        "Tokens automatically use 4096-bit DES",
        "PKCE blocks HTTPS TLS 1.3",
        "It deletes SAML IdPs"
      ],
      ans: 0,
      exp: "Modern OAuth 2.1 deprecates Implicit Flow completely in favor of Authorization Code Flow + PKCE (`S256`)."
    },
    {
      type: "mcq",
      q: "25. Which statement accurately maps Unit 5 standards to their cryptographic or security foundation?",
      hint: "Match OTP, OIDC, TLS 1.3, and PGP cleanly.",
      options: [
        "HOTP → Dynamic Truncated HMAC; OIDC → Signed JWT + OAuth 2.0; TLS 1.3 → ECDHE PFS + AEAD; PGP → Sign-Compress-Encrypt + Radix-64",
        "HOTP → Bellcore CRT; TLS 1.3 → RC4; PGP → Root CA only",
        "PKCE → 6-digit SMS OTP; SAML → Binary Base64 CBC",
        "Biometrics EER → HTTP CL.TE desync"
      ],
      ans: 0,
      exp: "All four pairings reflect standard RFC designs taught across Unit 5."
    },

    // --- 8 FRESH VERIFIED NUMERICALS (verified in verify_u5.js) ---
    {
      type: "num",
      q: "26. (Numerical — Biometrics FRR) In a biometric test, 500 genuine user attempts resulted in 15 false rejections. Enter the False Rejection Rate (FRR) as a percentage (number only, e.g., 3).",
      hint: "FRR (%) = (15 / 500) × 100.",
      ans: ["3", "3%", "3.0", "3.0%"],
      exp: "FRR = (15 / 500) × 100% = 3%."
    },
    {
      type: "num",
      q: "27. (Numerical — Biometrics FAR) Out of 2,000 imposter attempts against a face scanner, 10 imposters were wrongly granted access. Enter the False Acceptance Rate (FAR) as a percentage (e.g., 0.5).",
      hint: "FAR (%) = (10 / 2000) × 100.",
      ans: ["0.5", "0.5%", ".5"],
      exp: "FAR = (10 / 2,000) × 100% = 0.5%."
    },
    {
      type: "num",
      q: "28. (Numerical — HOTP Offset) In RFC 4226 Dynamic Truncation, suppose the final 20th HMAC-SHA1 byte is HS[19] = 0x47. What integer byte offset (0–15) is extracted for the 4-byte slice?",
      hint: "Take the lower 4 bits: HS[19] & 0x0F.",
      ans: ["7"],
      exp: "0x47 & 0x0F = 7 (since hex low nibble is 7)."
    },
    {
      type: "num",
      q: "29. (Numerical — HOTP 31-Bit Truncation) A 4-byte HMAC slice equals 0x81234567. After masking out the sign bit (& 0x7FFFFFFF), convert to decimal and enter the 6-digit OTP (mod 10⁶). Hint: 0x01234567 = 19,088,743.",
      hint: "Clear bit 31 (0x81 -> 0x01), yielding decimal 19,088,743, then keep the last 6 digits (0-padded)!",
      ans: ["088743", "88743"],
      exp: "0x81234567 & 0x7FFFFFFF = 0x01234567 = 19,088,743. Reducing mod 1,000,000 gives 088743."
    },
    {
      type: "num",
      q: "30. (Numerical — TOTP Window Counter) With epoch start t₀ = 0 and step X = 30 seconds, compute the TOTP integer counter T = floor(t / 30) at Unix time t = 1,800,095 seconds.",
      hint: "Divide 1,800,095 by 30 and take the floor integer.",
      ans: ["60003", "60,003"],
      exp: "1,800,095 = (60,003 × 30) + 5, so floor(1,800,095 / 30) = 60,003."
    },
    {
      type: "num",
      q: "31. (Numerical — PGP Radix-64 Chars) How many printable ASCII characters are produced when 300 binary bytes of encrypted PGP output are Radix-64 (Base64) encoded?",
      hint: "Every 3 binary bytes expand into 4 ASCII characters: (300 / 3) × 4.",
      ans: ["400"],
      exp: "(300 / 3) × 4 = 100 × 4 = 400 ASCII characters."
    },
    {
      type: "num",
      q: "32. (Numerical — PGP Compressed Output Size) After ZIP compression shrinks an email down to 45 KB, PGP applies Radix-64 encoding (4/3 expansion). What is the final email size in KB?",
      hint: "45 × (4 / 3).",
      ans: ["60", "60kb"],
      exp: "45 KB × (4 / 3) = 15 × 4 = 60 KB."
    },
    {
      type: "num",
      q: "33. (Numerical / Encoding — Radix-64) Encode the 3-character ASCII string \"CNS\" ('C'=67=01000011₂, 'N'=78=01001110₂, 'S'=83=01010011₂) into its 4-character Base64 / Radix-64 string.",
      hint: "Split 24 bits into four 6-bit groups: 010000(16='Q'), 110100(52='0'), 111001(57='5'), 010011(19='T').",
      ans: ["q05t", "Q05T"],
      exp: "01000011 01001110 01010011 -> [16='Q', 52='0', 57='5', 19='T'] -> Q05T."
    }
  ];

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  const startPanel = document.getElementById("quizStartPanel");
  const startBtn = document.getElementById("startQuizBtn");
  const quizMount = document.getElementById("quizMount");
  const scoreBadge = document.getElementById("score-unit-5");
  let questionStatus = new Array(UNIT5_QUIZ.length).fill(null);

  function renderQuiz(onlyWrong) {
    const indices = [];
    for (let i = 0; i < UNIT5_QUIZ.length; i++) {
      if (!onlyWrong || questionStatus[i] === false) indices.push(i);
    }
    if (indices.length === 0) return;

    let html = "";
    indices.forEach((idx) => {
      const item = UNIT5_QUIZ[idx];
      html += `<div class="q-block" data-qidx="${idx}">`;
      html += `<div class="q-text">${esc(item.q)}</div>`;
      if (item.type === "mcq") {
        html += `<div class="q-opts">`;
        item.options.forEach((opt, oIdx) => {
          html += `<label class="q-opt"><input type="radio" name="u5q_${idx}" value="${oIdx}" /><span>${esc(opt)}</span></label>`;
        });
        html += `</div>`;
      } else {
        html += `<input class="q-input" type="text" id="u5num_${idx}" placeholder="Enter exact answer..." autocomplete="off" />`;
      }
      html += `<div style="margin-top:0.55rem;"><button type="button" class="btn hint-btn" data-hint="${idx}" style="font-size:0.78rem; padding:0.25rem 0.6rem;">💡 Show Hint</button></div>`;
      html += `<div class="q-hint" id="u5hint_${idx}">${esc(item.hint)}</div>`;
      html += `<div class="q-feedback" id="u5fb_${idx}"></div>`;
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
        const hEl = document.getElementById(`u5hint_${b.dataset.hint}`);
        if (hEl) hEl.classList.toggle("show");
      });
    });

    document.getElementById("gradeQuizBtn").addEventListener("click", gradeQuiz);
    document.getElementById("retryWrongBtn").addEventListener("click", () => renderQuiz(true));
    document.getElementById("resetQuizBtn").addEventListener("click", () => {
      questionStatus = new Array(UNIT5_QUIZ.length).fill(null);
      scoreBadge.textContent = "In Progress (0 / 33)";
      renderQuiz(false);
    });
  }

  function gradeQuiz() {
    const blocks = Array.from(quizMount.querySelectorAll(".q-block"));
    blocks.forEach((blk) => {
      const idx = parseInt(blk.dataset.qidx, 10);
      const item = UNIT5_QUIZ[idx];
      const fb = document.getElementById(`u5fb_${idx}`);
      blk.classList.remove("is-right", "is-wrong");

      let ok = false;
      if (item.type === "mcq") {
        const picked = blk.querySelector(`input[name="u5q_${idx}"]:checked`);
        ok = Boolean(picked && parseInt(picked.value, 10) === item.ans);
      } else {
        const raw = (document.getElementById(`u5num_${idx}`)?.value || "").trim();
        // Preserve case-sensitivity check ONLY if needed, else case-insensitive normalized match
        const norm = raw.toLowerCase().replace(/[\s,]+/g, "");
        ok = item.ans.some((a) => norm === a.toLowerCase().replace(/[\s,]+/g, ""));
      }

      questionStatus[idx] = ok;
      blk.classList.add(ok ? "is-right" : "is-wrong");
      fb.innerHTML = `${ok ? "<strong>✓ Correct!</strong> " : "<strong>✗ Incorrect.</strong> "}${esc(item.exp)}`;
      fb.classList.add("show");
    });

    const totalCorrect = questionStatus.filter((v) => v === true).length;
    const totalWrong = questionStatus.filter((v) => v === false).length;
    scoreBadge.textContent = `Score: ${totalCorrect} / ${UNIT5_QUIZ.length}`;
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
