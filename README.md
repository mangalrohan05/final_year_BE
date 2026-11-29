# final_year_BE

**Live Site:** [https://be-cse27.vercel.app/](https://be-cse27.vercel.app/)

A clean, distraction-free **Final Year B.E. Study Hub** designed for 10-mark university exam preparation—teaching every unit from absolute zero with plain-English explanations, formal definitions, inline SVG diagrams, line-by-line solved numericals (`Given → Formula → Working → Answer → Verification`), exam answer scaffolds, and interactive unit quizzes.

---

## Navigation Structure

```text
Home (index.html) — Branches
  ├── IT (Information Technology)
  │     └── CNS (cns.html?branch=it) — Cryptography & Network Security
  ├── CSE (Computer Science & Engineering)
  │     └── (Subjects coming soon)
  ├── AIDS (Artificial Intelligence & Data Science)
  │     └── CNS (cns.html?branch=aids) — Cryptography & Network Security
  └── More branches (ECE, EEE, MECH, CIVIL — coming soon)
```

---

## Tech Stack

- **Pure Static HTML5 + CSS3 + Vanilla JavaScript** (zero build step, Vercel free-tier static deployment, works identically online and offline via local `index.html`).
- Shared Dark/Light theme preference via `localStorage` (`cns_theme`) and Print/PDF-ready stylesheets.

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
