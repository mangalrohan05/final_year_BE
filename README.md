# final_year_BE

**Live Site:** [https://be-cse27.vercel.app/](https://be-cse27.vercel.app/)

A clean, distraction-free **Final Year B.E. Study Hub** designed for university exam preparation (10-mark answer depth, beginner-friendly symbol guides, diagrams, line-by-line solved numericals, and end-of-unit interactive quizzes).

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

- **Pure Static HTML5 + CSS3 + Vanilla JavaScript** (zero build step, instant Vercel static deployment, works both online on Vercel and offline via local `index.html`).
- Shared Dark/Light theme preference via `localStorage` (`cns_theme`) and Print/PDF-ready stylesheets.

---

## Current Subject Coverage

### Cryptography & Network Security (`cns.html`)
- **Unit 1 (Live):**
  - `1.0` Beginner's Guide to CNS Symbols & Notation
  - `1.1` Introduction to Cryptography, OSI X.800 Security Architecture & Attack Models
  - `1.2` Classical Cryptosystems (Additive, Multiplicative, Affine, Playfair, Hill, Vigenère, OTP, Transposition + KPA Numericals)
  - `1.3` Block Ciphers & Feistel Cipher Structure (with invertibility proof & trace)
  - `1.4` Data Encryption Standard (DES — Bit-level pipeline, S-Box `S1` table, Key Schedule, Complementation, Weak Keys, Differential/Linear Cryptanalysis)
  - `1.5` Double DES (Meet-in-the-Middle Attack) & Triple DES (EDE, Sweet32)
  - `1.6` Block Cipher Modes of Operation (ECB, CBC, CFB, OFB, CTR + Error Propagation & CTR Numerical)
  - `1.7` Stream Ciphers & LFSR-Based Stream Ciphers (15-cycle trace, Golomb balance & `2m`-bit Cryptanalysis)
  - `1.8` Abstract Algebra & Number Theory (Groups, Rings, Integral Domains, Finite Fields `GF(p)` / `GF(2ⁿ)`)
  - `1.9` Modular Inverse, Extended Euclidean Algorithm (Bézout's Identity) & Linear Congruences
  - `1.10` Fermat's Little Theorem, Euler's Phi-Function `φ(n)` & Euler's Theorem (with pseudoprime & non-coprime traps)
  - **Unit 1 Quiz:** 15 conceptual and numerical questions with instant grading and explanations.
