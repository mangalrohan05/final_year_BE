# final_year_BE

**Live Site:** [https://be-cse27.vercel.app/](https://be-cse27.vercel.app/)

A clean, distraction-free **Final Year B.E. Study Hub** designed for 10-mark university exam preparation—teaching every unit from absolute zero with plain-English explanations, formal definitions, inline SVG diagrams, line-by-line solved numericals (`Given → Formula → Working → Answer → Verification`), exam answer scaffolds, and interactive unit quizzes.

---

## Navigation Structure

```text
Home (index.html) — Branches
  ├── IT (Information Technology)
  │     └── CNS — Unit 1 (cns.html?branch=it) & Unit 2 (cns-unit2.html?branch=it)
  ├── CSE (Computer Science & Engineering)
  │     └── (Subjects coming soon)
  ├── AIDS (Artificial Intelligence & Data Science)
  │     └── CNS — Unit 1 (cns.html?branch=aids) & Unit 2 (cns-unit2.html?branch=aids)
  └── More branches (ECE, EEE, MECH, CIVIL — coming soon)
```

---

## Tech Stack

- **Pure Static HTML5 + CSS3 + Vanilla JavaScript** (zero build step, Vercel free-tier static deployment, works identically online and offline via local `index.html`; shared interactive labs & quiz powered by `unit2-interactive.js`).
- Shared Dark/Light theme preference via `localStorage` (`cns_theme`), local progress tracking (`cns_u2_progress_v1`), and Print/PDF-ready stylesheets.

---

## Current Subject Coverage

### Cryptography & Network Security — Unit 1 (`cns.html`)
- **Beginner's Symbol & Notation Guide**
- **Part 1:** Introduction to Cryptography (5-tuple, security goals, passive vs. active attacks, COA/KPA/CPA/CCA, classification, Kerckhoffs's principle, confusion & diffusion, avalanche effect, unconditional vs. computational security)
- **Part 2:** Mathematical Background (modular arithmetic, Group/Ring/Field hierarchy, `Z₇` vs. `Z₆`, `Zₙ*`, cyclic generators & order, `GF(p)` & `GF(2⁸)`, Euclid GCD, Extended Euclid via both Back-Substitution & Tabular methods, Square-and-Multiply, Fermat's Little Theorem, all 6 Euler Phi rules, Euler's Theorem + proof via permuting coprime residues)
- **Part 3:** Classical Cryptosystems (Caesar, Monoalphabetic `26!`, Playfair build/rules/decrypt, Hill validity/adjugate/KPA, Vigenère + Kasiski, One-Time Pad, Rail Fence, Columnar transposition, Product ciphers)
- **Part 4:** Block Ciphers & Feistel Structure (equations, reversed-key decryption derivation, design parameters, 2-round trace)
- **Part 5:** Data Encryption Standard (DES overview, full 16-round SVG, `f(R, K)` SVG, official S-box `S1` lookup, 28-shift key schedule SVG, EFF 1998/weak keys/complementation/differential/linear analysis)
- **Part 6:** Triple DES (Double DES MITM ~`2⁵⁷` attack, 3DES EDE equations, backward compatibility, 3-key/2-key/1-key options, Sweet32 & NIST deprecation)
- **Part 7:** Modes of Operation (ECB, CBC, CFB, OFB, CTR — each with Enc/Dec formulas, inline SVG diagram, error propagation, parallelism, IV/nonce rules, solved traces, and comparison matrix)
- **Part 8:** Stream Ciphers & LFSR (synchronous vs. self-synchronizing, keystream reuse attack, LFSR taps, primitive polynomials & `2ⁿ - 1` m-sequences, Berlekamp-Massey `2n`-bit break, nonlinear combiner/irregular clocking/filter fixes)
- **Part 9:** 10-Mark Exam Question Bank (mark-allocated answer scaffolds)
- **Part 10:** Unit 1 Interactive Quiz (15 questions hidden behind a `"Start Quiz"` button)

### Cryptography & Network Security — Unit 2 (`cns-unit2.html` + `unit2-interactive.js`)
- **Part 0:** Prerequisite Math Refresher (Chinese Remainder Theorem, primitive roots & order, Discrete Logarithm Problem, quadratic residues & `c^((p+1)/4) mod p`, one-way & trapdoor functions, `E0`)
- **Part 1:** Advanced Encryption Standard — AES / Rijndael (`GF(2⁸)` arithmetic mod `0x11B`, `xtime`, official copyable FIPS-197 S-Box & Inverse S-Box, SubBytes, ShiftRows, MixColumns, AddRoundKey, Key Expansion `RotWord`/`SubWord`/`Rcon`, decryption `InvMixColumns`, AES vs. DES, `E1`–`E5`)
- **Part 2:** Introduction to Public-Key Cryptosystems (confidentiality, authentication, combined flows, 6 requirements, hard problems, PKI/X.509)
- **Part 3:** Diffie-Hellman Key Exchange (discrete-log setup, Man-in-the-Middle attack & SVG diagram, Station-to-Station fixes, `E6`–`E8`)
- **Part 4:** Merkle-Hellman Knapsack Cryptosystem (superincreasing greedy subset-sum solver, modular transform, Shamir/LLL break, `E9`)
- **Part 5:** RSA Cryptosystem (key generation, Euler & CRT correctness proofs, digital signatures, RSA-CRT speedup, Wiener/Håstad/common-modulus/timing attacks & OAEP, `E10`–`E13`)
- **Part 6:** Primality Testing (Trial Division, Fermat test & Carmichael `561`, Miller-Rabin algorithm & error bound `(1/4)^k`, strong liars/witnesses, Solovay-Strassen, AKS, Prime Number Theorem `1 / ln n`, `E14`–`E17`)
- **Part 7:** ElGamal Cryptosystem (probabilistic encryption, `k`-reuse private key break, `2:1` ciphertext expansion, ElGamal signatures, `E18`–`E19`)
- **Part 8:** Elliptic Curves over the Reals (Weierstrass form, non-singularity `4a³ + 27b² ≠ 0`, Chord & Tangent rules, Abelian group properties, `E20`)
- **Part 9:** Elliptic Curves Modulo a Prime (`GF(p)` point enumeration, Hasse's Theorem, Double-and-Add, ECDLP, ECDH, NIST/secp256k1/Curve25519 key comparison, `E21`–`E22`)
- **Part 10:** Generalized & EC ElGamal (group abstraction, Menezes-Vanstone / EC-ElGamal, Koblitz message encoding, `ℤₚ*` vs. `E(𝔽ₚ)` comparison, `E23`)
- **Part 11:** Rabin Cryptosystem (`p ≡ q ≡ 3 (mod 4)`, 4-root CRT decryption, redundancy disambiguation, provable equivalence to factoring, Chosen-Ciphertext oracle break, Rabin vs. RSA, `E24`)
- **Practice Problems & 6 Interactive Widgets** (AES Round 1 Stepper, DH + MITM Simulator, RSA Calculator, Miller-Rabin Tester, Interactive Real-Curve + `GF(17)` EC Explorer, Rabin 4-Roots Demo)
- **Part 12:** 10-Mark Exam Question Bank (18 collapsible scaffolds)
- **Part 13:** Unit 2 Interactive Quiz (25 MCQs + 8 fresh numericals behind `"Start Quiz"` with hints & retry-wrong mode)
