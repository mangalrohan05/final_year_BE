(function () {
  "use strict";

  /* ==========================================================================
     1. SHARED MATH & GF(2^8) ENGINE (FIPS-197 COMPLIANT)
     ========================================================================== */
  const mod = (a, n) => ((a % n) + n) % n;

  function modPow(base, exp, m) {
    let res = 1n;
    let b = BigInt(mod(base, m));
    let e = BigInt(exp);
    const modM = BigInt(m);
    while (e > 0n) {
      if (e & 1n) res = (res * b) % modM;
      b = (b * b) % modM;
      e >>= 1n;
    }
    return Number(res);
  }

  function extEuclid(a, b) {
    let r1 = a, r2 = b, s1 = 1, s2 = 0, t1 = 0, t2 = 1;
    const rows = [];
    while (r2 > 0) {
      const q = Math.floor(r1 / r2);
      const r = r1 - q * r2;
      const s = s1 - q * s2;
      const t = t1 - q * t2;
      rows.push({ q, r1, r2, r, s1, s2, s, t1, t2, t });
      r1 = r2; r2 = r; s1 = s2; s2 = s; t1 = t2; t2 = t;
    }
    return { gcd: r1, s: s1, t: t1, inv: mod(t1, a), rows };
  }

  function xtime(a) {
    return ((a << 1) ^ (a & 0x80 ? 0x1b : 0)) & 0xff;
  }

  function gfMul(a, b) {
    let res = 0, aa = a, bb = b;
    for (let i = 0; i < 8; i++) {
      if (bb & 1) res ^= aa;
      aa = xtime(aa);
      bb >>= 1;
    }
    return res;
  }

  function gfInv(a) {
    if (a === 0) return 0;
    for (let i = 1; i < 256; i++) {
      if (gfMul(a, i) === 1) return i;
    }
    return 0;
  }

  const rotl8 = (x, s) => ((x << s) | (x >>> (8 - s))) & 0xff;
  const hex2 = (n) => n.toString(16).padStart(2, "0").toUpperCase();

  // Official FIPS-197 S-box and Inverse S-box computed algebraically
  const SBOX = new Array(256);
  const INV_SBOX = new Array(256);
  for (let i = 0; i < 256; i++) {
    const inv = gfInv(i);
    const s = inv ^ rotl8(inv, 1) ^ rotl8(inv, 2) ^ rotl8(inv, 3) ^ rotl8(inv, 4) ^ 0x63;
    SBOX[i] = s;
    INV_SBOX[s] = i;
  }

  /* ==========================================================================
     2. COPYABLE FIPS-197 S-BOX & INV S-BOX TABLES
     ========================================================================== */
  function renderSboxTable(mountId, tableArr, copyBtnId, label) {
    const mount = document.getElementById(mountId);
    if (!mount) return;

    let html = '<div class="table-scroll"><table class="compact-table"><thead><tr><th>x \\ y</th>';
    for (let c = 0; c < 16; c++) html += `<th>_${c.toString(16).toUpperCase()}</th>`;
    html += "</tr></thead><tbody>";

    for (let r = 0; r < 16; r++) {
      html += `<tr><th>${r.toString(16).toUpperCase()}_</th>`;
      for (let c = 0; c < 16; c++) {
        html += `<td>${hex2(tableArr[r * 16 + c])}</td>`;
      }
      html += "</tr>";
    }
    html += "</tbody></table></div>";
    mount.innerHTML = html;

    const btn = document.getElementById(copyBtnId);
    if (btn) {
      btn.addEventListener("click", () => {
        const lines = [];
        for (let r = 0; r < 16; r++) {
          const row = [];
          for (let c = 0; c < 16; c++) row.push(hex2(tableArr[r * 16 + c]));
          lines.push(row.join(" "));
        }
        const txt = `${label} (FIPS-197):\n` + lines.join("\n");
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(txt).then(() => {
            btn.textContent = "Copied!";
            setTimeout(() => { btn.textContent = `Copy ${label}`; }, 1600);
          }).catch(() => {});
        }
      });
    }
  }

  renderSboxTable("sboxMount", SBOX, "copySboxBtn", "AES S-Box");
  renderSboxTable("invSboxMount", INV_SBOX, "copyInvSboxBtn", "AES Inverse S-Box");

  /* ==========================================================================
     4. PRACTICE PROBLEMS (REVEAL / HIDE ANSWERS)
     ========================================================================== */
  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-reveal-target]");
    if (!btn) return;
    const target = document.getElementById(btn.dataset.revealTarget);
    if (!target) return;
    const shown = target.classList.toggle("is-revealed");
    btn.textContent = shown ? "Hide Answer" : "Reveal Answer";
  });

  /* ==========================================================================
     6. PART 13 UNIT QUIZ (25 MCQs + 8 FRESH NUMERICALS = 33 QUESTIONS)
     ========================================================================== */
  const UNIT2_QUIZ = [
    // --- 25 MCQs ---
    {
      type: "mcq",
      q: "1. Which statement accurately describes the Chinese Remainder Theorem (CRT) condition for simultaneous congruences x ≡ aᵢ (mod mᵢ)?",
      hint: "Look at the relationship required between moduli m₁, m₂, ..., mₖ.",
      options: [
        "All moduli mᵢ must be prime numbers",
        "The moduli mᵢ must be pairwise coprime (gcd(mᵢ, mⱼ) = 1 for i ≠ j)",
        "Every remainder aᵢ must be coprime to M",
        "Only two congruences can be solved together"
      ],
      ans: 1,
      exp: "CRT guarantees a unique solution modulo M = ∏ mᵢ whenever all moduli mᵢ are pairwise coprime."
    },
    {
      type: "mcq",
      q: "2. What is the fundamental architectural difference between AES and DES?",
      hint: "Does AES split blocks into two halves and leave one unchanged per round?",
      options: [
        "AES uses a 16-round Feistel network while DES uses an SPN",
        "AES is a Substitution-Permutation Network (SPN) transforming the full 128-bit state each round, NOT a Feistel cipher",
        "AES uses 64-bit blocks and variable key parity bits",
        "AES uses identical S-boxes to DES"
      ],
      ans: 1,
      exp: "AES (Rijndael) is a Substitution-Permutation Network operating on the full 4×4 byte state matrix every round; unlike Feistel, decryption needs explicit inverse operations."
    },
    {
      type: "mcq",
      q: "3. For AES-128, AES-192, and AES-256, how many rounds and total 32-bit round-key words are generated?",
      hint: "Add initial round key words (4) to Nr × 4 words.",
      options: [
        "10 / 12 / 14 rounds and 40 / 48 / 56 words",
        "10 / 12 / 14 rounds and 44 / 52 / 60 words",
        "12 / 14 / 16 rounds and 44 / 52 / 60 words",
        "8 / 10 / 12 rounds and 32 / 40 / 48 words"
      ],
      ans: 1,
      exp: "AES uses Nr = 10, 12, 14 rounds for 128, 192, 256-bit keys, generating 4(Nr+1) = 44, 52, 60 words."
    },
    {
      type: "mcq",
      q: "4. Which transformation is OMITTED in the final round (Round Nr) of AES encryption?",
      hint: "Leaving it out keeps encryption and decryption cleanly aligned without weakening security.",
      options: ["SubBytes", "ShiftRows", "MixColumns", "AddRoundKey"],
      ans: 2,
      exp: "The final round of AES performs SubBytes → ShiftRows → AddRoundKey, omitting MixColumns (it adds no cryptographic strength at the very end because it is linear and keyless)."
    },
    {
      type: "mcq",
      q: "5. In AES, how is the 16-byte input array mapped into the 4×4 State matrix?",
      hint: "FIPS-197 fills top-to-bottom before moving to the next column.",
      options: ["Row-major order", "Column-major order", "Diagonal order", "Zig-zag Rail Fence order"],
      ans: 1,
      exp: "Bytes 0, 1, 2, 3 fill Column 0 from top to bottom; bytes 4..7 fill Column 1, etc. (column-major order)."
    },
    {
      type: "mcq",
      q: "6. What irreducible polynomial defines byte multiplication in AES's finite field GF(2⁸)?",
      hint: "In hex, it corresponds to 0x11B.",
      options: [
        "x⁸ + x³ + 1",
        "x⁸ + x⁴ + x³ + x + 1 (0x11B)",
        "x⁸ + x⁶ + x + 1",
        "x⁷ + x + 1"
      ],
      ans: 1,
      exp: "AES reduces polynomial products modulo m(x) = x⁸ + x⁴ + x³ + x + 1 (binary 100011011 = 0x11B)."
    },
    {
      type: "mcq",
      q: "7. How is the AES S-box value S(0x00) = 0x63 produced?",
      hint: "0 has no multiplicative inverse; FIPS-197 maps 0 to 0 before the affine XOR with 0x63.",
      options: [
        "By brute-forcing random bytes",
        "0x00 is mapped to its own inverse 0x00, then the affine transform XORs it with constant 0x63",
        "By adding 0x63 modulo 255",
        "By copying DES S-box S1"
      ],
      ans: 1,
      exp: "S-box construction takes multiplicative inverse in GF(2⁸) (defining inv(0)=0) followed by an affine matrix + XOR 0x63, giving S(00) = 63."
    },
    {
      type: "mcq",
      q: "8. Why is AES decryption slower on some embedded chips if implemented straightforwardly, and which matrix inverts MixColumns?",
      hint: "Look at the inverse MixColumns coefficients: they are larger in GF(2^8) than {01, 02, 03}.",
      options: [
        "InvMixColumns uses {0E, 0B, 0D, 09} which needs heavier GF(2⁸) multiplications than {02, 03, 01, 01}",
        "AES decryption uses 20 rounds instead of 10",
        "InvShiftRows cannot be inverted cleanly",
        "InvSubBytes loses 8 parity bits"
      ],
      ans: 0,
      exp: "InvMixColumns multiplies by {0E, 0B, 0D, 09} (requiring multiplications by 9, 11, 13, 14 instead of just 1, 2, 3)."
    },
    {
      type: "mcq",
      q: "9. Which statement about Public-Key (Asymmetric) Cryptography is FALSE?",
      hint: "Think about speed and security guarantees vs symmetric ciphers.",
      options: [
        "It solves the symmetric key-distribution problem over insecure channels",
        "It enables digital signatures and non-repudiation",
        "It is inherently more secure and faster than symmetric encryption like AES",
        "In practice it is paired with symmetric ciphers in hybrid encryption"
      ],
      ans: 2,
      exp: "A common misconception! Public-key crypto is ~1000× slower than AES and not inherently unbreakable—both depend on proper key length."
    },
    {
      type: "mcq",
      q: "10. To achieve BOTH Confidentiality AND Sender Authentication when Alice sends message M to Bob using asymmetric keys, Alice computes:",
      hint: "Sign first with her own private key, then lock for Bob with his public key.",
      options: [
        "E(PU_A, E(PR_B, M))",
        "E(PU_B, E(PR_A, M))",
        "E(PU_B, E(PU_A, M))",
        "E(PR_A, E(PR_B, M))"
      ],
      ans: 1,
      exp: "Alice signs with her Private Key PR_A (authentication) and encrypts with Bob's Public Key PU_B (confidentiality)."
    },
    {
      type: "mcq",
      q: "11. What is the primary vulnerability of textbook (unauthenticated) Diffie-Hellman Key Exchange?",
      hint: "Alice and Bob have no proof of who sent A and B.",
      options: [
        "Weak keys like DES",
        "Man-in-the-Middle (MITM) attack due to lack of peer authentication",
        "Only works for 64-bit messages",
        "Reveals private exponent a directly"
      ],
      ans: 1,
      exp: "Without certificates or digital signatures (like STS protocol), an attacker Eve can intercept A and B and establish separate keys K_AE and K_BE."
    },
    {
      type: "mcq",
      q: "12. Why was the Merkle-Hellman Knapsack cryptosystem abandoned in practice?",
      hint: "What did Adi Shamir prove in 1982 using lattice reduction?",
      options: [
        "Its public keys were too small",
        "Shamir (1982) and LLL lattice reduction algorithms broke the trapdoor in polynomial time",
        "Superincreasing sequences cannot be solved greedily",
        "It could only encrypt prime numbers"
      ],
      ans: 1,
      exp: "Although general subset-sum is NP-complete, the specific modular trapdoor of Merkle-Hellman had hidden mathematical structure broken by Shamir (1982) and LLL."
    },
    {
      type: "mcq",
      q: "13. In RSA, why is random padding such as OAEP mandatory in real-world deployments?",
      hint: "Think about deterministic encryption, small exponents, and C₁·C₂ = (M₁·M₂)^e.",
      options: [
        "To shorten RSA moduli from 2048 to 512 bits",
        "To defeat deterministic ciphertext guessing, small-e attacks, and multiplicative malleability (chosen-ciphertext attacks)",
        "To avoid computing φ(n)",
        "To eliminate the need for prime numbers"
      ],
      ans: 1,
      exp: "Textbook RSA is deterministic and homomorphic (E(M₁)·E(M₂) = E(M₁M₂)); OAEP adds randomness and integrity checks to achieve IND-CCA2 security."
    },
    {
      type: "mcq",
      q: "14. Which statement accurately describes the Fermat Primality Test vs. Carmichael numbers like 561?",
      hint: "561 = 3 × 11 × 17.",
      options: [
        "Fermat's test never fails for any composite number",
        "Carmichael numbers pass a^(n-1) ≡ 1 (mod n) for ALL coprime bases a despite being composite",
        "561 fails for base a = 2",
        "Carmichael numbers are always powers of 2"
      ],
      ans: 1,
      exp: "561 is the smallest Carmichael number: it passes Fermat's test for every base coprime to 561, though non-coprime bases (like a=3) or Miller-Rabin expose it."
    },
    {
      type: "mcq",
      q: "15. After running k independent rounds of the Miller-Rabin primality test on a composite odd integer n (with n passing every round), the probability that n is actually composite is at most:",
      hint: "Each single round errs with probability ≤ 1/4.",
      options: ["(1/2)^k", "(1/4)^k", "1/k", "1 / ln(n)"],
      ans: 1,
      exp: "At least 3/4 of bases in [2..n-2] are witnesses for any odd composite n, so passing k independent rounds reduces false-prime error to ≤ (1/4)^k."
    },
    {
      type: "mcq",
      q: "16. Why does the Deterministic AKS Primality Test (2002) remain rarely used for RSA key generation compared to Miller-Rabin?",
      hint: "Compare theoretical O((log n)^6) polynomial runtime vs practical speed.",
      options: [
        "AKS is probabilistic and sometimes wrong",
        "AKS is much slower in practice than 40–64 rounds of Miller-Rabin (whose error is < 2^-80)",
        "AKS only works on Carmichael numbers",
        "AKS requires factoring n first"
      ],
      ans: 1,
      exp: "AKS proved PRIMES is in P deterministically, but its polynomial constant/degree makes it orders of magnitude slower than Miller-Rabin for 1024–2048 bit primes."
    },
    {
      type: "mcq",
      q: "17. What happens in ElGamal Encryption if Alice reuses the same ephemeral random integer k for two different messages m and m'?",
      hint: "Look at the ratio c₂ / c₂' mod p.",
      options: [
        "Nothing; k only affects c₁",
        "c₁ is identical and c₂/c₂' ≡ m/m' (mod p), revealing m' immediately if m is known!",
        "The private key x becomes 0",
        "Message expansion drops to 1:1"
      ],
      ans: 1,
      exp: "Since y^k is the same blinding factor in both encryptions, dividing c₂ by c₂' cancels y^k and leaves m · (m')⁻¹ mod p."
    },
    {
      type: "mcq",
      q: "18. What is the ciphertext expansion ratio (ciphertext size : plaintext size) of standard ElGamal encryption?",
      hint: "Encryption outputs a pair (c₁, c₂) mod p for one message m mod p.",
      options: ["1 : 1", "2 : 1", "3 : 1", "4 : 1"],
      ans: 1,
      exp: "ElGamal sends two elements (c₁, c₂) ∈ Zₚ × Zₚ for a single message m ∈ Zₚ, giving a 2× expansion factor."
    },
    {
      type: "mcq",
      q: "19. What algebraic condition guarantees that an elliptic curve y² = x³ + ax + b is non-singular (has no cusps or self-intersections)?",
      hint: "Check the discriminant Δ = -16(4a³ + 27b²).",
      options: [
        "a² + b² = 1",
        "4a³ + 27b² ≠ 0",
        "gcd(a, b) = 1",
        "a = 0 and b = 0"
      ],
      ans: 1,
      exp: "Non-singularity requires 4a³ + 27b² ≠ 0 (mod p when over GF(p)), ensuring every point has a well-defined tangent."
    },
    {
      type: "mcq",
      q: "20. On an elliptic curve over the reals, what is the negation -P of a point P = (x, y), and what does P + (-P) equal?",
      hint: "The curve is symmetric across the x-axis; a vertical line hits the point at infinity.",
      options: [
        "-P = (-x, y) and P + (-P) = (0, 0)",
        "-P = (x, -y) and P + (-P) = O (Point at Infinity)",
        "-P = (-x, -y) and P + (-P) = (1, 1)",
        "-P = (y, x) and P + (-P) = O"
      ],
      ans: 1,
      exp: "Reflecting across the x-axis gives -P = (x, -y) (or (x, p - y) mod p), and the vertical line through P and -P intersects at identity O."
    },
    {
      type: "mcq",
      q: "21. What does Hasse's Theorem guarantee about the number of points N on an elliptic curve over finite field GF(p)?",
      hint: "N stays close to p + 1 within a square-root bound.",
      options: [
        "N is always equal to p - 1",
        "|N - (p + 1)| ≤ 2√p",
        "N is always a power of 2",
        "N = p²"
      ],
      ans: 1,
      exp: "Hasse's Theorem bounds the group order as p + 1 - 2√p ≤ N ≤ p + 1 + 2√p."
    },
    {
      type: "mcq",
      q: "22. Why do modern protocols prefer 256-bit ECC over 3072-bit RSA?",
      hint: "Compare subexponential Index Calculus/NFS attacks on factoring vs O(√n) Pollard's rho on ECDLP.",
      options: [
        "ECDLP lacks subexponential attacks (best general attacks take O(√n)), providing ~128-bit security with tiny 256-bit keys",
        "ECC is immune to side-channel timing attacks automatically",
        "RSA cannot sign messages",
        "ECC uses smaller prime moduli than 17 in TLS"
      ],
      ans: 0,
      exp: "Because general attacks on ECDLP (Pollard's rho) take O(2^{n/2}) while Number Field Sieve attacks RSA subexponentially, 256-bit ECC matches 3072-bit RSA security."
    },
    {
      type: "mcq",
      q: "23. In Elliptic Curve ElGamal, with public key Q = dG and message point M, how are ciphertext points (C₁, C₂) formed and decrypted?",
      hint: "Replace exponentiation g^k with scalar multiplication kG, and multiplication with point addition.",
      options: [
        "C₁ = kG, C₂ = M + kQ; decrypt M = C₂ - dC₁",
        "C₁ = dG, C₂ = M + dQ; decrypt M = C₂ - kC₁",
        "C₁ = kQ, C₂ = M + kG; decrypt M = C₂ + dC₁",
        "C₁ = M + G, C₂ = kQ; decrypt M = C₁ - dC₂"
      ],
      ans: 0,
      exp: "Since dC₁ = d(kG) = k(dG) = kQ, subtracting dC₁ from C₂ = M + kQ recovers M."
    },
    {
      type: "mcq",
      q: "24. What is the major operational drawback of raw Rabin Cryptosystem decryption, and how is it fixed?",
      hint: "Squaring mod n = pq is a 4-to-1 function!",
      options: [
        "Encryption is O(n³) slow; fixed via CRT",
        "Decryption yields 4 valid square roots mod n; fixed by appending known redundancy/padding bits to m before squaring",
        "Keys cannot be verified; fixed via certificates",
        "Rabin works only for p ≡ 1 (mod 4)"
      ],
      ans: 1,
      exp: "Rabin decryption produces 4 candidate roots {r, n-r, s, n-s}; adding recognizable redundancy (e.g., repeating last bits or magic tag) identifies the unique true plaintext."
    },
    {
      type: "mcq",
      q: "25. Why is the Rabin Cryptosystem vulnerable to a Chosen-Ciphertext Attack (CCA) if an unpadded decryption oracle is exposed?",
      hint: "Submit c = r² mod n for a random r you picked!",
      options: [
        "The oracle leaks the value of d directly",
        "Attacker picks random x, sends c = x² mod n; if oracle returns a root y with y ≠ ±x (mod n), gcd(x - y, n) factors n with probability 1/2!",
        "Squaring overflows 64-bit registers",
        "Rabin uses a single prime p"
      ],
      ans: 1,
      exp: "If x² ≡ y² (mod n) and x ≢ ±y (mod n), then n | (x-y)(x+y) without dividing either factor—so gcd(x - y, n) yields p or q!"
    },

    // --- 8 FRESH NUMERICALS (NEW NUMBERS, VERIFIED BY NODE) ---
    {
      type: "num",
      q: "26. (Numerical — AES GF(2⁸)) Compute 0x53 × 0x02 in GF(2⁸) modulo 0x11B. Enter two hex digits (e.g. A6).",
      hint: "0x53 in binary is 0101 0011. Check the MSB before shifting left by 1 bit!",
      ans: ["a6", "0xa6"],
      exp: "0x53 = 0101 0011₂ (MSB is 0). Shifting left 1 bit gives 1010 0110₂ = 0xA6 (no XOR with 0x1B needed)."
    },
    {
      type: "num",
      q: "27. (Numerical — CRT) Find the smallest positive integer x such that x ≡ 1 (mod 3), x ≡ 2 (mod 5), and x ≡ 3 (mod 7).",
      hint: "M = 105; M₁ = 35, M₂ = 21, M₃ = 15. Compute x = Σ aᵢ·Mᵢ·Mᵢ⁻¹ mod 105.",
      ans: ["52"],
      exp: "35⁻¹ mod 3 = 2; 21⁻¹ mod 5 = 1; 15⁻¹ mod 7 = 1. x = (1·35·2 + 2·21·1 + 3·15·1) mod 105 = (70 + 42 + 45) mod 105 = 157 mod 105 = 52."
    },
    {
      type: "num",
      q: "28. (Numerical — Diffie-Hellman) Given p = 19, g = 2, Alice's secret a = 4, and Bob's secret b = 5, find the shared secret key K.",
      hint: "First find A = 2⁴ mod 19 = 16, then compute K = A^5 mod 19.",
      ans: ["4"],
      exp: "A = 2⁴ mod 19 = 16 ≡ -3 (mod 19). B = 2⁵ mod 19 = 32 mod 19 = 13. K = (-3)⁵ mod 19 = -243 mod 19 = 4 (19×13 = 247, 247-243=4)."
    },
    {
      type: "num",
      q: "29. (Numerical — RSA) Let p = 5, q = 13, e = 5. Find private key d and then encrypt M = 4. Enter ONLY the ciphertext C = M^e mod n.",
      hint: "n = 65, M = 4, e = 5. Compute 4⁵ mod 65.",
      ans: ["49"],
      exp: "n = 5×13 = 65, φ = 48, d = 5⁻¹ mod 48 = 29. Encrypt M=4: 4²=16, 4³=64≡-1, 4⁵ = 4³·4² ≡ (-1)·16 = -16 ≡ 49 (mod 65)."
    },
    {
      type: "num",
      q: "30. (Numerical — Knapsack) Given private superincreasing sequence w = {1, 3, 5, 11}, m = 25, n = 7, find the 3rd public-key element β₃ (corresponding to w₃ = 5).",
      hint: "βᵢ = (n × wᵢ) mod m.",
      ans: ["10"],
      exp: "β₃ = (7 × 5) mod 25 = 35 mod 25 = 10. (Full public key is {7, 21, 10, 2}.)"
    },
    {
      type: "num",
      q: "31. (Numerical — ElGamal) Let p = 13, g = 2, private x = 4 (so y = 2⁴ mod 13 = 3). Alice encrypts m = 7 using random k = 3. Find ciphertext component c₂ = m·y^k mod 13.",
      hint: "y^k = 3³ mod 13 = 27 mod 13 = 1!",
      ans: ["7"],
      exp: "c₁ = 2³ mod 13 = 8. y^k = 3³ mod 13 = 27 mod 13 = 1. Thus c₂ = (7 × 1) mod 13 = 7."
    },
    {
      type: "num",
      q: "32. (Numerical — Elliptic Curve mod p) On y² = x³ + 2x + 3 over GF(11), double P = (2, 2). Enter ONLY the resulting y-coordinate y₃.",
      hint: "λ = (3(2)² + 2) · (2·2)⁻¹ mod 11 = 14 · 4⁻¹ mod 11 = 3 · 3 = 9; then x₃ = 9² - 4 mod 11 = 0.",
      ans: ["5"],
      exp: "λ = 14 × 3 mod 11 = 42 mod 11 = 9. x₃ = (81 - 2 - 2) mod 11 = 77 mod 11 = 0. y₃ = (9(2 - 0) - 2) mod 11 = 16 mod 11 = 5. (Check: 5² = 25 ≡ 3 = 0³ + 0 + 3 ✓)"
    },
    {
      type: "num",
      q: "33. (Numerical — Rabin) For p = 3, q = 7 (n = 21, both ≡ 3 mod 4), Alice encrypts m = 5 to get c = 25 mod 21 = 4. What is the SMALLEST of the four square roots of 4 mod 21?",
      hint: "Check small integers 1, 2, 3... whose square mod 21 equals 4!",
      ans: ["2"],
      exp: "m_p = 4¹ mod 3 = 1; m_q = 4² mod 7 = 2. Extended Euclid gives roots {2, 19, 5, 16} mod 21 — smallest is 2 (since 2² = 4)."
    }
  ];

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  const startPanel = document.getElementById("quizStartPanel");
  const startBtn = document.getElementById("startQuizBtn");
  const quizMount = document.getElementById("quizMount");
  const scoreBadge = document.getElementById("score-unit-2");
  let questionStatus = new Array(UNIT2_QUIZ.length).fill(null); // null | true | false

  function renderQuiz(onlyWrong) {
    if (!quizMount) return;
    quizMount.innerHTML = "";

    UNIT2_QUIZ.forEach((item, idx) => {
      if (onlyWrong && questionStatus[idx] === true) return;

      const block = document.createElement("div");
      block.className = "q-block";
      block.dataset.qidx = String(idx);

      const title = document.createElement("div");
      title.className = "q-text";
      title.textContent = item.q;
      block.appendChild(title);

      if (item.type === "mcq") {
        const opts = document.createElement("div");
        opts.className = "q-opts";
        item.options.forEach((optText, oIdx) => {
          const label = document.createElement("label");
          label.className = "q-opt";
          const radio = document.createElement("input");
          radio.type = "radio";
          radio.name = `u2-q${idx}`;
          radio.value = String(oIdx);
          const span = document.createElement("span");
          span.textContent = optText;
          label.appendChild(radio);
          label.appendChild(span);
          opts.appendChild(label);
        });
        block.appendChild(opts);
      } else {
        const inp = document.createElement("input");
        inp.type = "text";
        inp.className = "q-input";
        inp.placeholder = "Your answer...";
        block.appendChild(inp);
      }

      const qActions = document.createElement("div");
      qActions.style.marginTop = "0.55rem";
      qActions.style.display = "flex";
      qActions.style.gap = "0.45rem";
      qActions.style.flexWrap = "wrap";

      const hintBtn = document.createElement("button");
      hintBtn.type = "button";
      hintBtn.className = "btn";
      hintBtn.style.padding = "0.25rem 0.6rem";
      hintBtn.style.fontSize = "0.78rem";
      hintBtn.textContent = "Hint";

      const hintBox = document.createElement("div");
      hintBox.className = "q-hint";
      hintBox.textContent = `Hint: ${item.hint}`;

      hintBtn.addEventListener("click", () => hintBox.classList.toggle("show"));
      qActions.appendChild(hintBtn);
      block.appendChild(qActions);
      block.appendChild(hintBox);

      const fb = document.createElement("div");
      fb.className = "q-feedback";
      block.appendChild(fb);

      quizMount.appendChild(block);
    });

    const actions = document.createElement("div");
    actions.className = "quiz-actions";

    const checkBtn = document.createElement("button");
    checkBtn.type = "button";
    checkBtn.className = "btn btn-primary";
    checkBtn.textContent = "Check Answers";
    checkBtn.addEventListener("click", gradeQuiz);

    const retryBtn = document.createElement("button");
    retryBtn.type = "button";
    retryBtn.className = "btn";
    retryBtn.id = "retryWrongBtn";
    retryBtn.textContent = "Retry Wrong Questions";
    retryBtn.addEventListener("click", () => renderQuiz(true));

    const resetBtn = document.createElement("button");
    resetBtn.type = "button";
    resetBtn.className = "btn";
    resetBtn.textContent = "Reset Full Quiz";
    resetBtn.addEventListener("click", () => {
      questionStatus = new Array(UNIT2_QUIZ.length).fill(null);
      if (scoreBadge) scoreBadge.textContent = "Not Graded Yet";
      renderQuiz(false);
    });

    actions.appendChild(checkBtn);
    actions.appendChild(retryBtn);
    actions.appendChild(resetBtn);
    quizMount.appendChild(actions);
  }

  function gradeQuiz() {
    const blocks = quizMount.querySelectorAll(".q-block");
    blocks.forEach((block) => {
      const idx = Number(block.dataset.qidx);
      const item = UNIT2_QUIZ[idx];
      const fb = block.querySelector(".q-feedback");
      let ok = false;
      let expectedText = "";

      if (item.type === "mcq") {
        const chosen = block.querySelector("input[type='radio']:checked");
        ok = Boolean(chosen) && Number(chosen.value) === item.ans;
        expectedText = item.options[item.ans];
      } else {
        const val = (block.querySelector(".q-input")?.value || "").trim().toLowerCase();
        const numVal = Number(val);
        ok = item.ans.some((a) => {
          const norm = String(a).trim().toLowerCase();
          if (val === norm) return true;
          const numA = Number(norm);
          return val !== "" && !Number.isNaN(numVal) && !Number.isNaN(numA) && numVal === numA;
        });
        expectedText = item.ans[0].toUpperCase();
      }

      questionStatus[idx] = ok;
      block.classList.remove("is-right", "is-wrong");
      block.classList.add(ok ? "is-right" : "is-wrong");

      fb.innerHTML = ok
        ? `<strong>Correct!</strong> ${esc(item.exp)}`
        : `<strong>Expected: <code>${esc(expectedText)}</code>.</strong> ${esc(item.exp)}`;
      fb.classList.add("show");
    });

    const totalRight = questionStatus.filter((v) => v === true).length;
    const pct = Math.round((totalRight / UNIT2_QUIZ.length) * 100);
    if (scoreBadge) scoreBadge.textContent = `Score: ${totalRight} / ${UNIT2_QUIZ.length} (${pct}%)`;
  }

  if (startBtn && startPanel && quizMount) {
    startBtn.addEventListener("click", () => {
      startPanel.classList.add("is-hidden");
      quizMount.classList.remove("is-hidden");
      renderQuiz(false);
    });
  }
})();
