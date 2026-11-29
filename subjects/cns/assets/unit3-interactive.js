/* ==========================================================================
   CNS UNIT 3 — INTERACTIVE MODULE (VERIFIED CRYPTO, LABS, PROGRESS & 33-Q QUIZ)
   Pure client-side static JS (no external deps, works offline via file:// and Vercel)
   ========================================================================== */
(function () {
  "use strict";

  /* --------------------------------------------------------------------------
     0. SHARED MATH & VERIFIED CRYPTO PRIMITIVES (FROM verify_u3.js)
     -------------------------------------------------------------------------- */
  function mod(a, m) {
    return ((a % m) + m) % m;
  }

  function modPow(base, exp, m) {
    let res = 1n;
    let b = ((BigInt(base) % BigInt(m)) + BigInt(m)) % BigInt(m);
    let e = BigInt(exp);
    const M = BigInt(m);
    while (e > 0n) {
      if (e & 1n) res = (res * b) % M;
      b = (b * b) % M;
      e >>= 1n;
    }
    return Number(res);
  }

  function modInv(a, m) {
    let oldR = m, r = mod(a, m);
    let oldS = 0, s = 1;
    while (r !== 0) {
      const q = Math.floor(oldR / r);
      [oldR, r] = [r, oldR - q * r];
      [oldS, s] = [s, oldS - q * s];
    }
    if (oldR !== 1) return null;
    return mod(oldS, m);
  }

  function utf8Bytes(str) {
    if (typeof TextEncoder !== "undefined") {
      return Array.from(new TextEncoder().encode(str));
    }
    const bytes = [];
    for (let i = 0; i < str.length; i++) {
      bytes.push(str.charCodeAt(i) & 0xff);
    }
    return bytes;
  }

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
    const zeroPadBits = (padded.length - bytes.length - 1) * 8;
    const hi = Math.floor(bitLen / 0x100000000);
    const lo = bitLen >>> 0;
    for (let i = 3; i >= 0; i--) padded.push((hi >>> (i * 8)) & 0xff);
    for (let i = 3; i >= 0; i--) padded.push((lo >>> (i * 8)) & 0xff);

    let H = H256_INIT.slice();
    for (let off = 0; off < padded.length; off += 64) {
      const W = new Array(64);
      for (let t = 0; t < 16; t++) {
        W[t] = ((padded[off + 4 * t] << 24) | (padded[off + 4 * t + 1] << 16) | (padded[off + 4 * t + 2] << 8) | padded[off + 4 * t + 3]) >>> 0;
      }
      for (let t = 16; t < 64; t++) {
        const s0 = (rotr(W[t - 15], 7) ^ rotr(W[t - 15], 18) ^ (W[t - 15] >>> 3)) >>> 0;
        const s1 = (rotr(W[t - 2], 17) ^ rotr(W[t - 2], 19) ^ (W[t - 2] >>> 10)) >>> 0;
        W[t] = (W[t - 16] + s0 + W[t - 7] + s1) >>> 0;
      }
      let [a, b, c, d, e, f, g, h] = H;
      for (let t = 0; t < 64; t++) {
        const S1 = (rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25)) >>> 0;
        const ch = ((e & f) ^ ((~e) & g)) >>> 0;
        const temp1 = (h + S1 + ch + K256[t] + W[t]) >>> 0;
        const S0 = (rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22)) >>> 0;
        const maj = ((a & b) ^ (a & c) ^ (b & c)) >>> 0;
        const temp2 = (S0 + maj) >>> 0;
        h = g; g = f; f = e; e = (d + temp1) >>> 0;
        d = c; c = b; b = a; a = (temp1 + temp2) >>> 0;
      }
      H = [a, b, c, d, e, f, g, h].map((v, i) => (H[i] + v) >>> 0);
    }
    const out = [];
    H.forEach((v) => {
      for (let i = 3; i >= 0; i--) out.push((v >>> (i * 8)) & 0xff);
    });
    return {
      bytes: out,
      hex: out.map((b) => b.toString(16).padStart(2, "0")).join(""),
      bitLen,
      zeroPadBits,
      blocks: padded.length / 64
    };
  }

  function hmacSha256Bytes(keyBytes, msgBytes) {
    let K = Array.from(keyBytes);
    const hashedLongKey = K.length > 64;
    if (hashedLongKey) K = sha256Bytes(K).bytes;
    while (K.length < 64) K.push(0x00);
    const iKeyPad = K.map((b) => b ^ 0x36);
    const oKeyPad = K.map((b) => b ^ 0x5c);
    const inner = sha256Bytes(iKeyPad.concat(Array.from(msgBytes)));
    const outer = sha256Bytes(oKeyPad.concat(inner.bytes));
    const fmtHex = (arr) => arr.slice(0, 6).map((b) => b.toString(16).padStart(2, "0")).join(" ");
    return {
      hashedLongKey,
      kPlusHead: fmtHex(K),
      iPadHead: fmtHex(iKeyPad),
      oPadHead: fmtHex(oKeyPad),
      innerHex: inner.hex,
      hmacHex: outer.hex
    };
  }

  function diffBits(bytesA, bytesB) {
    let diff = 0;
    for (let i = 0; i < bytesA.length; i++) {
      let x = bytesA[i] ^ bytesB[i];
      while (x) {
        diff += x & 1;
        x >>>= 1;
      }
    }
    return diff;
  }

  /* --------------------------------------------------------------------------
     1. TOPIC PROGRESS TRACKER ("MARK AS DONE")
     -------------------------------------------------------------------------- */
  const PROG_KEY = "cns_u3_progress_v1";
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
    const textEl = document.getElementById("u3ProgressText");
    const fillEl = document.getElementById("u3ProgressFill");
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
     2. COPY CODE & PRACTICE ANSWER REVEAL BUTTONS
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
      const txt = codeEl.textContent;
      if (navigator.clipboard) navigator.clipboard.writeText(txt).catch(() => {});
      copyBtn.textContent = "Copied ✓";
      setTimeout(() => { copyBtn.textContent = "Copy Code"; }, 1200);
    }
  });

  /* --------------------------------------------------------------------------
     3. SIX INTERACTIVE CRYPTOGRAPHY WIDGETS
     -------------------------------------------------------------------------- */

  // 3.1 Real SHA-256 Digest, Padding & Avalanche Explorer
  (function initShaWidget() {
    const runBtn = document.getElementById("shaRunBtn");
    const out = document.getElementById("shaOut");
    if (!runBtn || !out) return;

    function runSha() {
      const m1 = document.getElementById("shaMsg1").value;
      const m2 = document.getElementById("shaMsg2").value;
      const r1 = sha256Bytes(utf8Bytes(m1));
      const r2 = sha256Bytes(utf8Bytes(m2));
      const flipped = diffBits(r1.bytes, r2.bytes);
      const pct = ((flipped / 256) * 100).toFixed(1);
      out.textContent = [
        `M1 (${r1.bitLen} bits): 1-bit + ${r1.zeroPadBits} zero bits + 64-bit length => ${r1.blocks} block(s) (${r1.blocks * 512} bits)`,
        `SHA-256(M1): ${r1.hex}`,
        ``,
        `M2 (${r2.bitLen} bits): ${r2.blocks} block(s)`,
        `SHA-256(M2): ${r2.hex}`,
        `Avalanche Effect: ${flipped} / 256 digest bits changed (${pct}%)`
      ].join("\n");
    }

    runBtn.addEventListener("click", runSha);
    runSha();
  })();

  // 3.2 HMAC-SHA256 Calculator
  (function initHmacWidget() {
    const runBtn = document.getElementById("hmacRunBtn");
    const out = document.getElementById("hmacOut");
    if (!runBtn || !out) return;

    function runHmac() {
      const kStr = document.getElementById("hmacKey").value;
      const mStr = document.getElementById("hmacMsg").value;
      const res = hmacSha256Bytes(utf8Bytes(kStr), utf8Bytes(mStr));
      out.textContent = [
        `Key note: ${res.hashedLongKey ? "|K| > 64 bytes -> compressed via SHA-256 first" : "|K| <= 64 bytes -> right-padded with 0x00"}`,
        `K+        (first 6 bytes): ${res.kPlusHead} ...`,
        `K+ ^ ipad (0x36 first 6B): ${res.iPadHead} ...`,
        `Inner SHA-256(S_i || M):   ${res.innerHex}`,
        `K+ ^ opad (0x5C first 6B): ${res.oPadHead} ...`,
        `Final HMAC-SHA256:         ${res.hmacHex}`
      ].join("\n");
    }

    runBtn.addEventListener("click", runHmac);
    runHmac();
  })();

  // 3.3 Birthday Attack & Hash Strength Calculator
  (function initBdayWidget() {
    const runBtn = document.getElementById("bdayRunBtn");
    const out = document.getElementById("bdayOut");
    if (!runBtn || !out) return;

    function runBday() {
      const n = parseInt(document.getElementById("bdayBits").value, 10);
      const p = parseFloat(document.getElementById("bdayProb").value);
      if (Number.isNaN(p) || p <= 0 || p >= 1) {
        out.textContent = "Enter target collision probability strictly between 0.01 and 0.99.";
        return;
      }
      const space = Math.pow(2, n);
      const k = Math.sqrt(2 * space * Math.log(1 / (1 - p)));
      const factor = Math.sqrt(2 * Math.log(1 / (1 - p))).toFixed(4);
      const verdict = n < 128
        ? "UNSAFE (Trivial birthday collision on commodity hardware)"
        : n === 128
          ? "WEAK / BROKEN (MD5 structural flaws + 2^64 boundary)"
          : n === 160
            ? "DEPRECATED (SHA-1 suffered chosen-prefix collisions; retire)"
            : "SECURE (Requires infeasible 2^(n/2) birthday work)";
      out.textContent = [
        `Digest Space N = 2^${n} = ${space.toExponential(3)}`,
        `Formula: k = sqrt(2 * 2^${n} * ln(1 / (1 - ${p}))) = ${factor} * 2^${n / 2}`,
        `Estimated Attempts k for ${(p * 100).toFixed(1)}% Collision: ${k < 1e7 ? Math.ceil(k).toLocaleString() : k.toExponential(4)}`,
        `Preimage Complexity (No Birthday Shortcut): 2^${n} = ${space.toExponential(3)}`,
        `Security Verdict: ${verdict}`
      ].join("\n");
    }

    runBtn.addEventListener("click", runBday);
    runBday();
  })();

  // 3.4 DSS / DSA KeyGen, Sign & Verify Lab
  (function initDsaWidget() {
    const runBtn = document.getElementById("dsaRunBtn");
    const out = document.getElementById("dsaOut");
    if (!runBtn || !out) return;

    function runDsa() {
      const [p, q, g] = document.getElementById("dsaDomain").value.split(",").map(Number);
      const x = parseInt(document.getElementById("dsaX").value, 10);
      const h = parseInt(document.getElementById("dsaH").value, 10);
      const k = parseInt(document.getElementById("dsaK").value, 10);
      if ([x, k].some((v) => Number.isNaN(v) || v < 1 || v >= q) || Number.isNaN(h)) {
        out.textContent = `Enter private key x and nonce k strictly in [1, ${q - 1}].`;
        return;
      }
      const y = modPow(g, x, p);
      const r = modPow(g, k, p) % q;
      const kInv = modInv(k, q);
      if (r === 0 || kInv === null) {
        out.textContent = `Chosen k = ${k} gave r = 0 mod ${q}; choose another k.`;
        return;
      }
      const s = mod(kInv * (h + x * r), q);
      if (s === 0) {
        out.textContent = `Computed s = 0 mod ${q}; choose another k.`;
        return;
      }
      const w = modInv(s, q);
      const u1 = mod(h * w, q);
      const u2 = mod(r * w, q);
      const v = mod(modPow(g, u1, p) * modPow(y, u2, p), p) % q;
      out.textContent = [
        `Domain: p=${p}, q=${q}, g=${g} (check g^q mod p = ${modPow(g, q, p)})`,
        `KeyGen: y = ${g}^${x} mod ${p} = ${y}`,
        `Sign:   r = (${g}^${k} mod ${p}) mod ${q} = ${r}`,
        `        k^-1 mod ${q} = ${kInv}  ->  s = ${kInv}*(${h} + ${x}*${r}) mod ${q} = ${s}`,
        `Verify: w = ${s}^-1 mod ${q} = ${w}  |  u1 = ${u1}  |  u2 = ${u2}`,
        `        v = ((${g}^${u1} * ${y}^${u2}) mod ${p}) mod ${q} = ${v}`,
        `Status: v (${v}) == r (${r}) -> ${v === r ? "SIGNATURE VALID" : "INVALID"}`
      ].join("\n");
    }

    runBtn.addEventListener("click", runDsa);
    runDsa();
  })();

  // 3.5 DSA k-Reuse Private Key Extractor
  (function initKReuseWidget() {
    const runBtn = document.getElementById("krRunBtn");
    const out = document.getElementById("krOut");
    if (!runBtn || !out) return;

    function runKr() {
      const q = parseInt(document.getElementById("krQ").value, 10);
      const r = parseInt(document.getElementById("krR").value, 10);
      const h1 = parseInt(document.getElementById("krH1").value, 10);
      const s1 = parseInt(document.getElementById("krS1").value, 10);
      const h2 = parseInt(document.getElementById("krH2").value, 10);
      const s2 = parseInt(document.getElementById("krS2").value, 10);
      if ([q, r, h1, s1, h2, s2].some(Number.isNaN) || q < 3) {
        out.textContent = "Enter valid integer parameters.";
        return;
      }
      const dH = mod(h1 - h2, q);
      const dS = mod(s1 - s2, q);
      const dSInv = modInv(dS, q);
      const rInv = modInv(r, q);
      if (dS === 0 || dSInv === null || rInv === null) {
        out.textContent = "Distinct signatures (s1 != s2 mod q) and invertible r mod q are required.";
        return;
      }
      const kRec = mod(dH * dSInv, q);
      const xRec = mod((s1 * kRec - h1) * rInv, q);
      out.textContent = [
        `Delta h = (${h1} - ${h2}) mod ${q} = ${dH}`,
        `Delta s = (${s1} - ${s2}) mod ${q} = ${dS}  (inverse mod ${q} = ${dSInv})`,
        `Step 1 — Ephemeral Secret: k = (${dH} * ${dSInv}) mod ${q} = ${kRec}`,
        `Step 2 — r^-1 mod ${q} = ${rInv}`,
        `Step 3 — Private Key:      x = ((${s1}*${kRec} - ${h1}) * ${rInv}) mod ${q} = ${xRec}`
      ].join("\n");
    }

    runBtn.addEventListener("click", runKr);
    runKr();
  })();

  // 3.6 Key-Explosion Counter & Protocol Animator
  (function initKmWidget() {
    const calcBtn = document.getElementById("kmCalcBtn");
    const kmOut = document.getElementById("kmOut");
    const protoSel = document.getElementById("protoSel");
    const stepBtn = document.getElementById("protoStepBtn");
    const resetBtn = document.getElementById("protoResetBtn");
    const protoOut = document.getElementById("protoOut");
    if (!calcBtn || !stepBtn) return;

    function runKm() {
      const N = parseInt(document.getElementById("kmN").value, 10);
      if (Number.isNaN(N) || N < 2) {
        kmOut.textContent = "Enter N >= 2 users.";
        return;
      }
      const mesh = (N * (N - 1)) / 2;
      kmOut.textContent = `For N = ${N.toLocaleString()} users: Direct Pairwise Mesh needs ${mesh.toLocaleString()} permanent secret keys (${(N - 1).toLocaleString()} per user) vs. KDC needs only ${N.toLocaleString()} master keys (1 per user).`;
    }
    calcBtn.addEventListener("click", runKm);
    runKm();

    const PROTOCOLS = {
      ns: [
        "Step 1 (A -> KDC): ID_A || ID_B || N1  (Alice requests fresh session key with Bob + nonce N1).",
        "Step 2 (KDC -> A): E(K_A, [K_s || ID_B || N1 || E(K_B, [K_s || ID_A || T])])  (N1 proves freshness to Alice).",
        "Step 3 (A -> B):   E(K_B, [K_s || ID_A || T])  (Timestamp T added via Denning-Sacco stops stale ticket replay!).",
        "Step 4 (B -> A):   E(K_s, N2)  (Bob sends fresh nonce challenge N2 under K_s).",
        "Step 5 (A -> B):   E(K_s, f(N2))  (Alice proves live possession of K_s -> mutually authenticated!)"
      ],
      pka: [
        "Step 1 (A -> Authority): Request || ID_B || T1",
        "Step 2 (Authority -> A): E(PR_auth, [PU_B || Request || T1])  (Alice verifies signed PU_B).",
        "Step 3 (A -> B):         E(PU_B, [ID_A || N1])  (Alice initiates confidential challenge).",
        "Step 4 (B -> Authority): Request || ID_A || T2",
        "Step 5 (Authority -> B): E(PR_auth, [PU_A || Request || T2])  (Bob fetches verified PU_A).",
        "Step 6 (B -> A):         E(PU_A, [N1 || N2])  (Bob proves identity via N1 and challenges Alice with N2).",
        "Step 7 (A -> B):         E(PU_B, N2)  (Alice proves identity; handshake finished!)"
      ]
    };

    let idx = 1;
    function renderProto() {
      const steps = PROTOCOLS[protoSel.value] || PROTOCOLS.ns;
      const lines = steps.slice(0, idx).map((s, i) => (i === idx - 1 ? `>>> ${s}` : `    ${s}`));
      protoOut.textContent = `[${idx} / ${steps.length} steps displayed]\n` + lines.join("\n");
    }
    stepBtn.addEventListener("click", () => {
      const steps = PROTOCOLS[protoSel.value] || PROTOCOLS.ns;
      idx = idx < steps.length ? idx + 1 : 1;
      renderProto();
    });
    resetBtn.addEventListener("click", () => { idx = 1; renderProto(); });
    protoSel.addEventListener("change", () => { idx = 1; renderProto(); });
    renderProto();
  })();

  /* --------------------------------------------------------------------------
     4. PART 11 UNIT 3 COMPREHENSIVE QUIZ (25 MCQs + 8 FRESH NUMERICALS = 33 Qs)
     -------------------------------------------------------------------------- */
  const UNIT3_QUIZ = [
    // --- 25 FRESH CONCEPTUAL & ANALYTICAL MCQs ---
    {
      type: "mcq",
      q: "1. What security goal is achieved by an unencrypted Message Authentication Code (MAC) appended to a plaintext message?",
      hint: "Does MAC hide message content from passive listeners?",
      options: [
        "Confidentiality and third-party non-repudiation",
        "Data integrity and source authentication (without confidentiality or non-repudiation)",
        "Only traffic-flow confidentiality",
        "Elimination of all replay attacks without nonces"
      ],
      ans: 1,
      exp: "A MAC lets shared-key holders verify origin and intact bits, but does not encrypt content and cannot prove authorship to a neutral third party."
    },
    {
      type: "mcq",
      q: "2. Why is constructing a MAC simply as SHA-256(K || M) broken in practice on Merkle-Damgard hashes?",
      hint: "An attacker knows the final chaining variable equals the digest.",
      options: [
        "SHA-256 pads keys only on odd lengths",
        "An attacker can execute a Length-Extension Attack to compute H(K || M || pad || M') without knowing K",
        "SHA-256 is an invertible Feistel cipher",
        "It leaks key K in plaintext on the first block"
      ],
      ans: 1,
      exp: "Merkle-Damgard emits internal state CV_L directly; setting initial state to H(K||M) lets anyone append another padded block M' without knowing K."
    },
    {
      type: "mcq",
      q: "3. Which exact pair of repeating byte constants does RFC 2104 / FIPS 198 specify for HMAC's ipad and opad?",
      hint: "Inner pad uses binary 00110110 and outer pad uses 01011100.",
      options: [
        "ipad = 0xAA, opad = 0x55",
        "ipad = 0x36, opad = 0x5C",
        "ipad = 0x80, opad = 0x00",
        "ipad = 0x63, opad = 0x1B"
      ],
      ans: 1,
      exp: "HMAC defines ipad as 0x36 repeated to block length b and opad as 0x5C repeated to block length b."
    },
    {
      type: "mcq",
      q: "4. How does CMAC fix the variable-length forgery flaw present in raw CBC-MAC?",
      hint: "Look at how the final block is treated differently from earlier blocks.",
      options: [
        "By appending a 64-bit random salt in plaintext",
        "By XORing derived subkey K₁ or K₂ into the final block before the final block-cipher call",
        "By truncating the AES key to 56 bits",
        "By switching from CBC chaining to ECB mode"
      ],
      ans: 1,
      exp: "CMAC applies subkey K₁ when the last block is complete and K₂ when incomplete (padded), preventing attackers from splicing forged second blocks."
    },
    {
      type: "mcq",
      q: "5. Which security property states: 'Given fixed message x, it is computationally infeasible to find y ≠ x with H(y) = H(x)'?",
      hint: "x is fixed upfront, unlike searching for any arbitrary colliding pair (x, y).",
      options: [
        "Preimage resistance (one-wayness)",
        "Second preimage resistance (weak collision resistance)",
        "Collision resistance (strong collision resistance)",
        "Length-extension resistance"
      ],
      ans: 1,
      exp: "Fixing message x in advance and asking for another distinct input y sharing the exact same digest defines Second Preimage Resistance."
    },
    {
      type: "mcq",
      q: "6. Which formal implication ALWAYS holds for any cryptographic hash function?",
      hint: "Fixing message x and finding a colliding y automatically yields a colliding pair.",
      options: [
        "Preimage resistance implies Collision resistance",
        "Collision resistance implies Second preimage resistance",
        "Collision resistance implies Preimage resistance",
        "Deterministic hashing implies Perfect Secrecy"
      ],
      ans: 1,
      exp: "Every solver for Second Preimage automatically yields a pair (x, y) colliding under H, so Collision Resistance strictly implies Second Preimage Resistance."
    },
    {
      type: "mcq",
      q: "7. Approximately how many hash evaluations are required by a Birthday Attack to find a collision with 50% probability on an n-bit hash?",
      hint: "Square root of the digest space N = 2^n!",
      options: [
        "2^(n - 1)",
        "1.177 · 2^(n / 2)",
        "n · log₂(n)",
        "2^(2n)"
      ],
      ans: 1,
      exp: "Solving 1 - exp(-k(k-1)/(2·2^n)) = 0.5 yields k ≈ sqrt(2 · ln(2) · 2^n) ≈ 1.1774 · 2^(n/2)."
    },
    {
      type: "mcq",
      q: "8. Why did security standards move from 128-bit MD5 and 160-bit SHA-1 to at least 256-bit hashes like SHA-256?",
      hint: "Check both Birthday collision ceiling AND known structural attacks.",
      options: [
        "MD5 cannot hash strings longer than 1000 bytes",
        "128-bit hashes cap birthday resistance at 2⁶⁴ (plus MD5/SHA-1 suffered practical polynomial collision breaks)",
        "SHA-256 automatically encrypts the file with AES",
        "Only 256-bit outputs are supported by RSA"
      ],
      ans: 1,
      exp: "Birthday attacks halve collision strength (128 → 64 bits; 160 → 80 bits), and practical chosen-prefix collision attacks completely broke MD5 and SHA-1."
    },
    {
      type: "mcq",
      q: "9. What happens in SHA-256 padding when a message already has exact bit length L = 448 bits?",
      hint: "The mandatory single '1' bit CANNOT be omitted!",
      options: [
        "Append 0 padding bits and directly write the 64-bit length to finish in 1 block",
        "Skip padding completely and output H(IV)",
        "Append '1' + 511 '0's + 64-bit length, producing 2 full 512-bit blocks (1024 bits total)",
        "Truncate the message to 447 bits"
      ],
      ans: 2,
      exp: "Appending the mandatory '1' reaches bit 449, forcing wrap-around across block 1 into a second 512-bit block ending at length 1024."
    },
    {
      type: "mcq",
      q: "10. Contrast the exact specifications of SHA-512 vs. SHA-256:",
      hint: "Word size doubles from 32 to 64 bits.",
      options: [
        "SHA-512: 512-bit block, 64 rounds; SHA-256: 1024-bit block, 80 rounds",
        "SHA-512: 1024-bit block, 64-bit words, 80 rounds, 128-bit length; SHA-256: 512-bit block, 32-bit words, 64 rounds, 64-bit length",
        "Both use 512-bit blocks and 64 rounds",
        "SHA-512 runs Keccak sponge permutations"
      ],
      ans: 1,
      exp: "SHA-512 processes 1024-bit blocks across 80 rounds on eight 64-bit registers with a 128-bit length field."
    },
    {
      type: "mcq",
      q: "11. Where do SHA-256's initial buffer constants H₀..H₇ and round constants K₀..K₆₃ originate?",
      hint: "Nothing-up-my-sleeve constants derived from prime roots!",
      options: [
        "Random outputs from DES S-boxes",
        "First 32 bits of fractional parts of square roots of first 8 primes (H) and cube roots of first 64 primes (K)",
        "Multiples of π and Euler's e",
        "LFSR primitive polynomial coefficients"
      ],
      ans: 1,
      exp: "NIST selected prime square/cube roots as transparent 'nothing-up-my-sleeve' constants."
    },
    {
      type: "mcq",
      q: "12. In a single SHA-2 compression round, what does Ch(e, f, g) = (e ∧ f) ⊕ (¬e ∧ g) do bitwise?",
      hint: "Its name literally stands for 'Choice'!",
      options: [
        "Computes the parity XOR of all three inputs",
        "Uses each bit of e to choose between the corresponding bit of f (when e=1) or g (when e=0)",
        "Outputs the majority vote of e, f, and g",
        "Performs circular left shift on g"
      ],
      ans: 1,
      exp: "Bitwise Choice acts as a 2-to-1 multiplexer per bit controlled by selector e."
    },
    {
      type: "mcq",
      q: "13. Why is SHA-3 (Keccak) structurally immune to Merkle-Damgard length-extension attacks?",
      hint: "Inspect Fig 3.2: how much of the 1600-bit internal state is output during squeezing?",
      options: [
        "It uses 4096-bit blocks",
        "Its Sponge capacity c bits remain permanently hidden internally and are never emitted directly in the squeezed digest",
        "It embeds a secret HMAC key internally",
        "It hashes messages backward from last bit to first bit"
      ],
      ans: 1,
      exp: "In Keccak-f[1600], only the rate r bits leave the sponge; hidden capacity c preserves secret internal state."
    },
    {
      type: "mcq",
      q: "14. What key security property distinguishes Digital Signatures from symmetric MACs (HMAC/CMAC)?",
      hint: "What happens in front of an independent judge during a dispute?",
      options: [
        "Digital signatures are 100x faster than HMAC",
        "Digital signatures provide public verifiability and non-repudiation",
        "Digital signatures never depend on hash functions",
        "MACs require an X.509 certificate"
      ],
      ans: 1,
      exp: "Because only Alice holds private key PR_A, Alice cannot falsely accuse Bob of forging her signature — enabling third-party non-repudiation."
    },
    {
      type: "mcq",
      q: "15. When both confidentiality AND sender signature are required, why should a sender Sign-then-Encrypt rather than Encrypt-then-Sign?",
      hint: "What can an attacker do to a signature placed on the outside of a ciphertext?",
      options: [
        "Encrypting first breaks RSA padding length",
        "Signing outside ciphertext lets an attacker strip Alice's signature and replace it with the attacker's own signature",
        "Decryption becomes mathematically impossible",
        "Signing second doubles ciphertext size"
      ],
      ans: 1,
      exp: "If S sits outside C = E(PU_B, M), any attacker can strip S, attach Sign(PR_Mallory, C), and claim authorship of the hidden message."
    },
    {
      type: "mcq",
      q: "16. What motivates Arbitrated Digital Signatures over Direct Digital Signatures?",
      hint: "Consider timestamp verification or claimed key loss.",
      options: [
        "Direct signatures cannot verify small digests",
        "A trusted Arbiter validates authenticity, embeds reliable timestamps, and resolves disputes if a user later claims private key compromise",
        "Arbitrated schemes eliminate asymmetric keys entirely",
        "Arbiters bypass hash functions"
      ],
      ans: 1,
      exp: "Arbiters supply impartial real-time attestation and timestamping, closing denial loopholes if a signer later disowns an old private key."
    },
    {
      type: "mcq",
      q: "17. How does Schnorr Signature improve signature efficiency compared to classic ElGamal Signatures?",
      hint: "Check where arithmetic lives and whether k⁻¹ is required during signing!",
      options: [
        "Uses a small order-q subgroup (short 2|q|-bit signatures) and avoids modular inversion during signing",
        "Avoids all modular exponentiation",
        "Uses 64-bit DES blocks",
        "Uses the exact same k for every signature"
      ],
      ans: 0,
      exp: "Schnorr operates inside an order-q subgroup giving compact (e, s) signatures and computes s = k + xe mod q with zero modular inverse during signing."
    },
    {
      type: "mcq",
      q: "18. Which capability does DSA (DSS) purposefully EXCLUDE compared to RSA?",
      hint: "Why was DSA standardized purely as a signature standard?",
      options: [
        "Message authentication",
        "Encryption and Key Transport (DSA is strictly Sign/Verify only)",
        "Hash digestion",
        "Subgroup generation"
      ],
      ans: 1,
      exp: "DSA is specifically designed as a digital signature algorithm only and cannot encrypt data directly."
    },
    {
      type: "mcq",
      q: "19. In DSA verification, which condition confirms that signature (r, s) is genuine?",
      hint: "Check the final check block in Fig 5.1.",
      options: [
        "s^e mod n == H(M)",
        "v == r, where v = ((g^{u₁} · y^{u₂}) mod p) mod q",
        "y^r · r^s mod q == g",
        "u₁ + u₂ == q"
      ],
      ans: 1,
      exp: "Computing w = s⁻¹ mod q, u₁ = hw mod q, u₂ = rw mod q, and v = ((g^{u₁} y^{u₂}) mod p) mod q must reproduce r exactly."
    },
    {
      type: "mcq",
      q: "20. What occurs if a signer reuses the SAME ephemeral nonce k across two distinct messages in DSA, ElGamal, or ECDSA?",
      hint: "Recall E15 and the 2010 PlayStation 3 breach.",
      options: [
        "Verification fails with v ≠ r",
        "An attacker immediately recovers both k and the long-term private key x algebraically",
        "Only confidentiality is weakened slightly",
        "Both ciphertexts become half length"
      ],
      ans: 1,
      exp: "Same k yields identical r; subtracting the two s equations eliminates x to solve k, which immediately exposes private key x."
    },
    {
      type: "mcq",
      q: "21. How many master keys must be provisioned globally for N users under a centralized KDC vs. a full pairwise mesh?",
      hint: "Each user talks only to the KDC directly using 1 permanent key.",
      options: [
        "KDC: N² vs. Mesh: N",
        "KDC: N vs. Mesh: N(N - 1)/2",
        "KDC: 2N vs. Mesh: log₂(N)",
        "Both need N(N - 1)/2"
      ],
      ans: 1,
      exp: "A KDC reduces quadratic key explosion N(N-1)/2 down to linear N permanent master keys."
    },
    {
      type: "mcq",
      q: "22. Which flaw existed in the original 5-step Needham-Schroeder protocol, and how did Denning & Sacco fix it?",
      hint: "Look at Step (3) when an old session key K_s is eventually compromised.",
      options: [
        "Step 1 leaked N₁; fixed by deleting N₁",
        "Bob could not detect an old Step (3) ticket E(K_B, [K_s || ID_A]) replayed later; fixed by adding a trusted Timestamp T inside the ticket",
        "Alice could not verify the KDC; fixed by Diffie-Hellman",
        "Step 5 leaked K_B; fixed with CMAC"
      ],
      ans: 1,
      exp: "Replaying a captured Step (3) ticket containing an old leaked K_s fooled Bob; embedding timestamp T lets Bob reject expired tickets."
    },
    {
      type: "mcq",
      q: "23. What security property does Ephemeral Station-to-Station (STS / DHE) provide that basic static RSA key transport lacks?",
      hint: "Consider what happens if a server's long-term private key leaks next year.",
      options: [
        "Lossless compression",
        "Perfect Forward Secrecy (PFS): past session keys stay safe even if long-term signing/TLS keys later leak",
        "Zero-round-trip authentication without public keys",
        "Deterministic ciphertexts"
      ],
      ans: 1,
      exp: "STS / ECDHE discards ephemeral exponents (a, b) after deriving K, preventing future private-key compromise from decrypting recorded past traffic."
    },
    {
      type: "mcq",
      q: "24. Why are X.509 Certificates preferred over an online Public-Key Authority at internet scale?",
      hint: "Must the CA respond online on every HTTPS page load?",
      options: [
        "Certificates contain the user's private key",
        "Once signed by a CA, any relying party verifies an X.509 certificate locally offline using the CA public key without contacting the CA",
        "X.509 certificates never expire",
        "Public-Key Authorities cannot use RSA"
      ],
      ans: 1,
      exp: "CA signatures turn identity binding into a portable offline credential, eliminating the live central authority bottleneck."
    },
    {
      type: "mcq",
      q: "25. How do Relying Parties check whether a CA-signed X.509 certificate was compromised and revoked prior to its expiration date?",
      hint: "Two standard PKI status checks listed in Fig 7.2.",
      options: [
        "Re-run Diffie-Hellman with the issuer",
        "Inspect the CA's Certificate Revocation List (CRL) or query OCSP / OCSP Stapling",
        "Change the hash to MD5",
        "Check only the Subject Name spelling"
      ],
      ans: 1,
      exp: "Valid signature and date alone do not prove current status; verifiers check CRL or OCSP to ensure the Serial Number was not revoked."
    },

    // --- 8 FRESH VERIFIED NUMERICALS (verified in verify_u3.js) ---
    {
      type: "num",
      q: "26. (Numerical — HMAC ipad XOR) In HMAC-SHA256, if the first byte of padded key K⁺ is ASCII 'A' (0x41), what is the FIRST byte of K⁺ ⊕ ipad (0x36) in hex (e.g., 0x77 or 77)?",
      hint: "0x41 = 0100 0001₂, 0x36 = 0011 0110₂. XOR bitwise!",
      ans: ["77", "0x77"],
      exp: "0x41 ⊕ 0x36 = 01000001₂ ⊕ 00110110₂ = 01110111₂ = 0x77."
    },
    {
      type: "num",
      q: "27. (Numerical — SHA-256 Padding) A message has exact length L = 400 bits. How many '0' padding bits (k_zeros) are appended AFTER the single mandatory '1' bit in SHA-256?",
      hint: "Target length before 64-bit length field is 448 bits. Count 448 - (400 + 1).",
      ans: ["47"],
      exp: "400 message bits + 1 mandatory '1' bit = 401 bits. Remaining zero bits to reach 448: 448 - 401 = 47 zero bits."
    },
    {
      type: "num",
      q: "28. (Numerical — SHA-512 Blocks) A message has exact length L = 896 bits. How many total 1024-bit blocks does SHA-512 process after padding?",
      hint: "Remember SHA-512 needs a 128-bit length field (target 896 mod 1024) AND the mandatory '1' bit cannot be skipped!",
      ans: ["2"],
      exp: "Appending mandatory '1' gives 897 bits > 896, forcing 1023 zero bits + 128-bit length = 2048 bits = 2 full 1024-bit blocks."
    },
    {
      type: "num",
      q: "29. (Numerical — DSA Public Key) Using DSA parameters p = 23, q = 11, g = 4 and private key x = 5, compute public key y = g^x mod p.",
      hint: "Compute 4⁵ = 1024 modulo 23 (note 23 × 44 = 1012).",
      ans: ["12"],
      exp: "y = 4⁵ mod 23 = 1024 mod 23 = 1024 - (23 × 44) = 1024 - 1012 = 12."
    },
    {
      type: "num",
      q: "30. (Numerical — DSA Signing) Given q = 11, r = 3, digest h = 6, private key x = 2, and ephemeral nonce k = 7, find DSA signature component s = k⁻¹(h + x·r) mod q.",
      hint: "First find 7⁻¹ mod 11 (check 7 × 8 = 56 ≡ 1 mod 11), then multiply by (6 + 2×3) mod 11.",
      ans: ["8"],
      exp: "k⁻¹ = 7⁻¹ mod 11 = 8. Inner sum h + xr = 6 + 6 = 12 ≡ 1 (mod 11). Therefore s = 8 × 1 mod 11 = 8."
    },
    {
      type: "num",
      q: "31. (Numerical — ElGamal Signature) Given p = 19, g = 2, private x = 4, hash h = 5, and nonce k = 7 (yielding r = 2⁷ mod 19 = 14), compute ElGamal signature s = k⁻¹(h - x·r) mod 18.",
      hint: "7⁻¹ mod 18 = 13 (since 7×13 = 91 = 5×18 + 1). Evaluate 13 × (5 - 56) mod 18.",
      ans: ["3"],
      exp: "k⁻¹ mod 18 = 13. h - xr = 5 - 4×14 = -51 ≡ 3 (mod 18). Wait: -51 + 54 = 3! Then s = (13 × 3) mod 18 = 39 mod 18 = 3."
    },
    {
      type: "num",
      q: "32. (Numerical — DSA k-Reuse Key Recovery) Over prime q = 11, two DSA signatures share r = 5: h₁ = 8 yields s₁ = 5, and h₂ = 3 yields s₂ = 8. Recover private key x.",
      hint: "First k = (8 - 3)(5 - 8)⁻¹ mod 11 = 5 × 8⁻¹ mod 11 = 2; then solve x = (s₁·k - h₁) · r⁻¹ mod 11.",
      ans: ["7"],
      exp: "Δh = 5, Δs = -3 ≡ 8 (mod 11), 8⁻¹ mod 11 = 7 -> k = 35 mod 11 = 2. Then r⁻¹ = 5⁻¹ mod 11 = 9 -> x = (5×2 - 8)×9 = 18 mod 11 = 7."
    },
    {
      type: "num",
      q: "33. (Numerical — Key Explosion) How many symmetric secret keys are needed for N = 200 users using direct pairwise shared keys WITHOUT a KDC?",
      hint: "Formula: N(N - 1) / 2.",
      ans: ["19900", "19,900"],
      exp: "N(N - 1)/2 = (200 × 199) / 2 = 100 × 199 = 19,900 distinct pairwise secret keys."
    }
  ];

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  const startPanel = document.getElementById("quizStartPanel");
  const startBtn = document.getElementById("startQuizBtn");
  const quizMount = document.getElementById("quizMount");
  const scoreBadge = document.getElementById("score-unit-3");
  let questionStatus = new Array(UNIT3_QUIZ.length).fill(null);

  function renderQuiz(onlyWrong) {
    const indices = [];
    for (let i = 0; i < UNIT3_QUIZ.length; i++) {
      if (!onlyWrong || questionStatus[i] === false) indices.push(i);
    }
    if (indices.length === 0) return;

    let html = "";
    indices.forEach((idx) => {
      const item = UNIT3_QUIZ[idx];
      html += `<div class="q-block" data-qidx="${idx}">`;
      html += `<div class="q-text">${esc(item.q)}</div>`;
      if (item.type === "mcq") {
        html += `<div class="q-opts">`;
        item.options.forEach((opt, oIdx) => {
          html += `<label class="q-opt"><input type="radio" name="u3q_${idx}" value="${oIdx}" /><span>${esc(opt)}</span></label>`;
        });
        html += `</div>`;
      } else {
        html += `<input class="q-input" type="text" id="u3num_${idx}" placeholder="Enter exact answer..." autocomplete="off" />`;
      }
      html += `<div style="margin-top:0.55rem;"><button type="button" class="btn hint-btn" data-hint="${idx}" style="font-size:0.78rem; padding:0.25rem 0.6rem;">💡 Show Hint</button></div>`;
      html += `<div class="q-hint" id="u3hint_${idx}">${esc(item.hint)}</div>`;
      html += `<div class="q-feedback" id="u3fb_${idx}"></div>`;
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
        const hEl = document.getElementById(`u3hint_${b.dataset.hint}`);
        if (hEl) hEl.classList.toggle("show");
      });
    });

    document.getElementById("gradeQuizBtn").addEventListener("click", gradeQuiz);
    document.getElementById("retryWrongBtn").addEventListener("click", () => renderQuiz(true));
    document.getElementById("resetQuizBtn").addEventListener("click", () => {
      questionStatus = new Array(UNIT3_QUIZ.length).fill(null);
      scoreBadge.textContent = "In Progress (0 / 33)";
      renderQuiz(false);
    });
  }

  function gradeQuiz() {
    const blocks = Array.from(quizMount.querySelectorAll(".q-block"));
    blocks.forEach((blk) => {
      const idx = parseInt(blk.dataset.qidx, 10);
      const item = UNIT3_QUIZ[idx];
      const fb = document.getElementById(`u3fb_${idx}`);
      blk.classList.remove("is-right", "is-wrong");

      let ok = false;
      if (item.type === "mcq") {
        const picked = blk.querySelector(`input[name="u3q_${idx}"]:checked`);
        ok = Boolean(picked && parseInt(picked.value, 10) === item.ans);
      } else {
        const raw = (document.getElementById(`u3num_${idx}`)?.value || "").trim().toLowerCase().replace(/[\s,]+/g, "");
        ok = item.ans.some((a) => raw === a.toLowerCase().replace(/[\s,]+/g, ""));
      }

      questionStatus[idx] = ok;
      blk.classList.add(ok ? "is-right" : "is-wrong");
      fb.innerHTML = `${ok ? "<strong>✓ Correct!</strong> " : "<strong>✗ Incorrect.</strong> "}${esc(item.exp)}`;
      fb.classList.add("show");
    });

    const totalCorrect = questionStatus.filter((v) => v === true).length;
    const totalWrong = questionStatus.filter((v) => v === false).length;
    scoreBadge.textContent = `Score: ${totalCorrect} / ${UNIT3_QUIZ.length}`;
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
