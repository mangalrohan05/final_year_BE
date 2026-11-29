# CNS Unit 3 — Build Progress & Syllabus Mapping

**Subject:** Cryptography and Network Security (CNS)
**Unit:** Unit 3 — Message Authentication, Digital Signature, Key Management, Key Exchange, Hash Function, Cryptographic Hash Function, Secure Hash Algorithm, Digital Signature Standard
**Target File:** `cns-unit3.html` + `unit3-interactive.js` (mirroring existing `cns.html` & `cns-unit2.html` architecture)

## Syllabus-to-Part Mapping & Teaching Order

| Part | File / Anchor | Syllabus Topics Covered | Status |
|---|---|---|---|
| Overview | `cns-unit3.html#unit-overview` | Unit overview, syllabus mapping, notation box, study plan | verified |
| Part 0 | `cns-unit3.html#part-0` | Prerequisite refresher (Unit 1 & 2 links, subgroup order $q$, CBC chaining, DLP) | verified |
| Part 1 | `cns-unit3.html#part-1` | Message Authentication (reqs, 3 functions, MAC, HMAC `ipad`/`opad`, CMAC/CBC-MAC) | verified |
| Part 2 | `cns-unit3.html#part-2` | Hash Function & Cryptographic Hash Function (properties, Birthday Paradox, Merkle-Damgård) | verified |
| Part 3 | `cns-unit3.html#part-3` | Secure Hash Algorithm (MD5→SHA-1→SHA-256/512→SHA-3 Sponge, deep round mechanics) | verified |
| Part 4 | `cns-unit3.html#part-4` | Digital Signature (Direct/Arbitrated, MAC vs Sig, RSA/ElGamal/Schnorr, Hash-then-Sign) | verified |
| Part 5 | `cns-unit3.html#part-5` | Digital Signature Standard (DSA parameters, sign/verify proof, `k`-reuse attack, ECDSA) | verified |
| Part 6 | `cns-unit3.html#part-6` | Symmetric Key Management & Key Exchange (KDC, Needham-Schroeder, Kerberos overview, STS/DHE/PFS) | verified |
| Part 7 | `cns-unit3.html#part-7` | Asymmetric Key Management & Certificates (PK Authority, CA, X.509 format, CRL/OCSP, hybrid transport) | verified |
| Part 8 | `cns-unit3.html#part-8` | Unit 3 Printable Cheat Sheet (formulas, constants, comparison tables, runnable reference code) | verified |
| Part 9 | `cns-unit3.html#part-9` | 5 Practice Problems (`Reveal`) + 6 Interactive Client-Side Widgets | verified |
| Part 10 | `cns-unit3.html#part-10` | 10-Mark Exam Question Bank (18 collapsible model scaffolds) | verified |
| Part 11 | `cns-unit3.html#part-11` | Unit 3 Quiz (25 MCQs + 8 fresh numericals behind "Start Quiz") | verified |
| Nav/Docs | `index.html`, `cns.html`, `cns-unit2.html`, `README.md` | Multi-unit navigation tabs, branch links, documentation | verified |

---

# CNS Unit 4 — Build Progress & Syllabus Mapping

**Subject:** Cryptography and Network Security (CNS)
**Unit:** Unit 4 — Security Attacks on Internet: HTTP Attacks, DNS Attacks, CSRF Attacks, Sniffers, ARP poisoning and MAC Flooding, Denial of Service, Session Hijacking, Social Engineering. SQL Injection, Phishing, Spoofing. Side-channel attacks.
**Target File:** `cns-unit4.html` + `unit4-interactive.js`

| Part | Anchor | Syllabus Topics Covered | Status |
|---|---|---|---|
| Overview | `#unit-overview` | Unit overview, OSI/TCP-IP layer attack map, study plan, notation box | verified |
| Part 0 | `#part-0` | Prerequisite refresher (links to Units 1–3, encapsulation & trust boundaries, `E0`) | verified |
| Part 1 | `#part-1` | Sniffers, ARP Poisoning & MAC Flooding (Layer-2 mechanisms, CAM math, DAI/802.1X, `E1`–`E2`) | verified |
| Part 2 | `#part-2` | Spoofing & Denial of Service (IP/Email spoofing, SYN flood/cookies, DDoS amplification, BCP 38, `E3`–`E4`) | verified |
| Part 3 | `#part-3` | DNS Attacks (Resolution, Cache Poisoning, Kaminsky, DNSSEC chain linking Unit 3, `E5`–`E6`) | verified |
| Part 4 | `#part-4` | Session Hijacking & HTTP Attacks (Fixation, Prediction, Request Smuggling, Clickjacking, XSS mitigation, `E7`–`E8`) | verified |
| Part 5 | `#part-5` | CSRF Attacks & SQL Injection (Confused Deputy, Synchronizer Token/`SameSite`, Prepared Statements, `E9`–`E10`) | verified |
| Part 6 | `#part-6` | Social Engineering & Phishing (Cialdini principles, Spear/Whaling/BEC, SPF/DKIM/DMARC, FIDO2, `E11`–`E12`) | verified |
| Part 7 | `#part-7` | Side-Channel Attacks (Timing, SPA/DPA Power, Cache, EM, Bellcore RSA-CRT Fault, Blinding, `E13`–`E15`) | verified |
| Part 8 | `#part-8` | Unit 4 Printable Cheat Sheet & defensive runnable reference snippet | verified |
| Part 9 | `#part-9` | 5 Practice Problems (`P1`–`P5`, Reveal) + 6 Interactive Defensive Labs | verified |
| Part 10 | `#part-10` | 10-Mark Exam Question Bank (18 collapsible scaffolds) | verified |
| Part 11 | `#part-11` | Unit 4 Interactive Quiz (25 MCQs + 8 fresh numericals behind `"Start Quiz"`) | verified |

---

# CNS Unit 5 — Build Progress & Syllabus Mapping

**Subject:** Cryptography and Network Security (CNS)
**Unit:** Unit 5 — Introduction to Application Security and Penetration Testing. Authorization Mechanisms: Single Sign-On, Biometrics, OTP, Open Authentication Standards. Overview of Secure Sockets Layer (SSL) and Pretty Good Privacy (PGP)
**Target File:** `cns-unit5.html` + `unit5-interactive.js`

| Part | Anchor | Syllabus Topics Covered | Status |
|---|---|---|---|
| Overview | `#unit-overview` | Syllabus mapping, study plan, notation reference | verified |
| Part 0 | `#part-0` | Prerequisite refresher (links to Units 1–4, hybrid crypto & AuthN/AuthZ split, `E0`) | verified |
| Part 1 | `#part-1` | Application Security (SSDLC, STRIDE, SAST/DAST) & Penetration Testing (RoE, phases, boxes, `E1`–`E2`) | verified |
| Part 2 | `#part-2` | Authorization Mechanisms & Single Sign-On (DAC/MAC/RBAC/ABAC, SAML 2.0, Kerberos vs. Web SSO, `E3`) | verified |
| Part 3 | `#part-3` | Biometrics (FAR, FRR, EER) & OTP (HOTP RFC 4226 Dynamic Truncation, TOTP RFC 6238, `E4`–`E6`) | verified |
| Part 4 | `#part-4` | Open Authentication Standards (OAuth 2.0 Roles, Auth Code + PKCE, OIDC ID Token JWT, SAML vs. OIDC, `E7`–`E8`) | verified |
| Part 5 | `#part-5` | Overview of Secure Sockets Layer (SSL/TLS Record, Handshake, TLS 1.2 vs. 1.3, Master Secret, `E9`–`E10`) | verified |
| Part 6 | `#part-6` | Overview of Pretty Good Privacy (PGP 5 Services, Sign-Compress-Encrypt-Radix64, Key Rings, Web of Trust, `E11`–`E12`) | verified |
| Part 7 | `#part-7` | Unit 5 Printable Cheat Sheet & verified HOTP/PKCE reference code | verified |
| Part 8 | `#part-8` | 5 Practice Problems (`P1`–`P5`, Reveal) + 6 Interactive Protocol & Math Labs | verified |
| Part 9 | `#part-9` | 10-Mark Exam Question Bank (18 collapsible scaffolds) | verified |
| Part 10 | `#part-10` | Unit 5 Interactive Quiz (25 MCQs + 8 fresh numericals behind `"Start Quiz"`) | verified |

---

# CNS Complete Revision Summary (`subjects/cns/summary.html` + `assets/summary-interactive.js`) — Progress

| Section | Anchor | Content Scope | Status |
|---|---|---|---|
| Subject Hub &amp; Portal Links | `index.html`, `subjects/cns/index.html`, `unit-1..5.html` | Multi-subject folder layout, branch breadcrumbs (`?branch=`), unit/summary tabs | verified |
| Overview &amp; Tiles | `#sum-overview` | How to use, unit snapshot tiles, reading time (~45–60 min), Print buttons | verified |
| Unit 1 Revision | `#sum-u1` | Parts 1–8 cards + 4 SVGs + 5 examples + Unit formula sheet + 9 Qs (13.3% ratio) | verified |
| Unit 2 Revision | `#sum-u2` | Parts 0–11 cards + 4 SVGs + 5 examples (`E0, E1, E6, E10, E15`) + 18 Qs (13.9% ratio) | verified |
| Unit 3 Revision | `#sum-u3` | Parts 0–7 cards + 4 SVGs + 5 examples (`E1, E5, E10, E13, E15`) + 18 Qs (13.4% ratio) | verified |
| Unit 4 Revision | `#sum-u4` | Parts 0–7 cards + 4 SVGs + 5 examples (`E1, E3, E4, E5, E14`) + 18 Qs (14.2% ratio) | verified |
| Unit 5 Revision | `#sum-u5` | Parts 0–6 cards + 4 SVGs + 5 examples (`E4, E5, E6, E9, E11`) + 18 Qs (14.4% ratio) | verified |
| Cross-Unit Master Sheets | `#master-formulas` .. `#master-checklist` | Master formulas, comparisons, algorithms table, attack catalogue, flows, connections map, A–Z glossary, 56-diagram index, 18 rapid recall cards, checklist | verified |
