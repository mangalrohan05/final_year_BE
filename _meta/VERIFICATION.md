# CNS Unit 3 — Verification Log

All calculations, bit manipulations, hashes, MACs, signatures, and protocol values were verified by running Node.js (`verify_u3.js` using exact `BigInt` modular arithmetic and cross-checked against Node built-in `crypto`).

| Example / ID | Topic | Inputs | Verified Result | Script / Method | Status |
|---|---|---|---|---|---|
| `E0a, E0b` | DSA Subgroup Generator | `(p=23,q=11,h=2)` and `(p=103,q=17,h=3)` | `g=4` (`4^11≡1 mod 23`); `g=8` (`8^17≡1 mod 103`) | `verify_u3.js` (`modPow`) | PASS |
| `E1` | HMAC-SHA256 & Padding | Key=`"KEY"`, Msg=`"MSG"` | `K^+ ^ ipad = 7d 73 6f 36...`, `opad = 17 19 05 5c...`, inner=`fd4ed5e6...`, final=`3685b83e76c8315a6a8b9efda646072b6ba21e720b13f916c09e94fbcf593b18` | `verify_u3.js` vs `crypto.createHmac` | PASS |
| `E2` | 8-bit CBC-MAC Forgery | `E(x)=(5x+17)&0xFF`, `X1=0x10` | `T1=0x61`, forged `X2=X1^T1=0x71`, `MAC(X1||X2)=0x61=T1` | `verify_u3.js` | PASS |
| `E3` | HMAC Security & Replay Case | Naive `H(K||M)` vs `HMAC(K,M)` + Nonce | Length-extension blocked by outer pass; replay stopped by fresh nonce/seq | Protocol analysis | PASS |
| `E4` | Birthday Paradox | 23-person room; `n=32,64,128,160,256`-bit digests | `P(23)=50.73%`; 50% collision `k ≈ 7.72e4, 5.06e9, 2.17e19, 1.42e24, 4.01e38` | `verify_u3.js` | PASS |
| `E5` | SHA-256 / MD Padding | `L=1000` bits and boundary `L=448` bits | `L=1000 -> 471 zeros (3 blocks)`; `L=448 -> 511 zeros (2 blocks)` | `verify_u3.js` | PASS |
| `E6` | Collision vs Preimage Hierarchy | Identity compression trick on 512-bit boundary | Collision-resistant implies 2nd-preimage; need not imply preimage | Formal proof & counterexample | PASS |
| `E7` | SHA-512 Padding Boundaries | `L=900` bits and boundary `L=896` bits | `L=900 -> 1019 zeros (2 blocks)`; `L=896 -> 1023 zeros (2 blocks)` | `verify_u3.js` | PASS |
| `E8` | SHA-256 Round `t=0` Trace | Input `"abc"` (`H0..H7`, `K[0]=0x428a2f98`) | `W[0]=0x61626380`, `S1=0x3587272b`, `Ch=0x1f85c98c`, `T1=0x54da50e8`, `S0=0xce20b47e`, `Maj=0x3a6fe667`, `T2=0x08909ae5`, `a'=0x5d6aebcd`, `e'=0xfa2a4622` | `verify_u3.js` (`sha256Bytes`) | PASS |
| `E9` | Full SHA-256 Test Vector | Input `"abc"` (FIPS 180-4) | `ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad` | `verify_u3.js` vs `crypto.createHash` | PASS |
| `E10` | ElGamal Signature | `p=19, g=2, x=5, h=7, k=5` | `y=13, r=13, k⁻¹=11 mod 18, s=10`; `y^r·r^s mod 19 = 14 = 2^7` | `verify_u3.js` | PASS |
| `E11` | Schnorr Signature | `p=23, q=11, g=4, x=3, k=5, e=7` | `y=18, r=12, s=4`; `g^4 · 18^(-7) mod 23 = 12 = r` | `verify_u3.js` | PASS |
| `E12` | Textbook RSA Existential Forgery & Arbitrated Sig | Arbitrary `S` yields `M=S^e mod n` + Arbiter flow | Hash-then-Sign prevents chosen-signature message forgery | Proof trace | PASS |
| `E13` | DSA Complete Trace | `p=23, q=11, g=4, x=6, h=5, k=3` | `y=2, r=7, s=1, w=1, u1=5, u2=7, v=7=r` | `verify_u3.js` | PASS |
| `E14` | DSA Larger Prime | `p=103, q=17, g=8, x=5, h=9, k=7` | `y=14, r=4, s=9, w=2, u1=1, u2=8, v=4=r` | `verify_u3.js` | PASS |
| `E15` | DSA `k`-Reuse Key Recovery | `q=11, r=7, (h1=5,s1=1), (h2=9,s2=6)` | Recovers `k = 3`, Private Key `x = 6` | `verify_u3.js` | PASS |
| `E16` | Key Explosion & Needham-Schroeder | `N=500` users + 5-step replay / timestamp fix | Pairwise `124,750` vs `500` KDC keys; `T` defeats Step 3 replay | Arithmetic & protocol trace | PASS |
| `E17` | STS Authenticated Diffie-Hellman | `p=23, g=5, a=6, b=15, nA=55, eA=3, dA=27, mA=9` | `A=8, B=19, K=2`, `SA=4`, `4^3 mod 55 = 9` | `verify_u3.js` | PASS |
| `E18` | X.509 CA Certificate Verification | `nCA=55, eCA=7, dCA=23, hCert=14` | `SigCA=49`, `49^7 mod 55 = 14 = hCert` | `verify_u3.js` | PASS |
| `E19` | Hybrid Key Transport (`Sign + Encrypt`) | `Ks=7, (nA=33,eA=3,dA=7), (nB=55,eB=7,dB=23)` | `S=28 (<55), C=52`, decrypt `52^23=28`, verify `28^3=7` | `verify_u3.js` | PASS |
| `P1–P5` | Practice Problems | 5 independent numerical problems | `P1: 76`, `P2: 1023 zeros / 3 blks`, `P3: 0x7e/0x5f`, `P4: r=8,s=5,v=8`, `P5: k=5,x=9` | `verify_u3.js` | PASS |
| `QN1–QN8` | Unit 3 Quiz Numericals | 8 fresh numericals (`N=200 -> 19900`, etc.) | `0x77`, `47`, `2`, `12`, `8`, `3`, `7`, `19900` | `verify_u3.js` | PASS |

---

# CNS Unit 4 — Verification Log

All quantitative calculations, probability bounds, protocol traces, timing/fault math, and defensive checks for Unit 4 were verified via Node.js (`verify_u4.js` using exact `BigInt` modular arithmetic and integer GCD).

| Example / ID | Topic | Inputs | Verified Result | Script / Method | Status |
|---|---|---|---|---|---|
| `E1` | CAM Table MAC Flooding Capacity | `8,192` CAM entries, `2,000` fps, `64`-byte Ethernet frame | Fills in `4.096` s (`1.024 Mbps`) | `verify_u4.js` | PASS |
| `E2` | ARP Poisoning vs. DAI | Gratuitous ARP reply claiming gateway IP; DAI bound check | Unbound MAC-IP pair dropped against DHCP Snooping table | Protocol trace | PASS |
| `E3` | SYN Flood Backlog Saturation | `1024`-slot backlog, `75` s timeout, `500` SYN/s | Min sustain `13.65 SYN/s` (`~6.55 kbps`); `500/s` fills in `2.048 s` | `verify_u4.js` | PASS |
| `E4` | DNS Reflection Amplification | `64`-byte request, `3200`-byte response, `20 Mbps` uplink | Amplification factor `50×`; victim load `1,000 Mbps` (`1 Gbps`) | `verify_u4.js` | PASS |
| `E5` | DNS Cache Poisoning Probability | `TXID=65,536`, `Ports=64,512`, `k=500` guesses | Fixed port `0.763%`; Port-rand space `4,227,858,432`, `P=1.183e-7` | `verify_u4.js` | PASS |
| `E6` | Kaminsky Attack vs. DNSSEC | Random nonce subdomain query bypasses cached TTL | Stopped by DNSSEC `RRSIG` / `DS` signature validation | Protocol trace | PASS |
| `E7` | Session Token Entropy Work | `32`-bit @ `100k/s` vs `128`-bit @ `1M/s` | `32`-bit avg `21,474.8 s` (`5.97 hr`); `128`-bit avg `5.39e24 yr` | `verify_u4.js` | PASS |
| `E8` | `CL.TE` HTTP Request Smuggling & Session Fixation | Proxy uses `Content-Length`, Backend uses `Transfer-Encoding` | Header desync neutralized via strict HTTP/2 & ambiguous-header rejection | Conceptual trace | PASS |
| `E9` | CSRF Ambient Cookie vs. Synchronizer Token | Cross-origin state-changing request vs. per-session random CSRF token | Missing/mismatched hidden form/header token rejected (`403 Forbidden`) | Defense trace | PASS |
| `E10` | SQL Injection Boundary vs. Prepared Statements | Untrusted input parsed inside concatenated SQL string vs. bound parameter | Parameterized driver treats input strictly as scalar data literal | Defense trace | PASS |
| `E11` | BEC & Spear-Phishing Header Inspection | Lookalike domain (`paypa1` / wrong SPF+DKIM domain) | DMARC policy fails both SPF alignment and DKIM signature match | Auth trace | PASS |
| `E12` | AiTM OTP Proxy vs. FIDO2 WebAuthn | Legacy 6-digit OTP vs. Origin-bound FIDO2 challenge | FIDO2 signs TLS origin domain, rejecting phishing proxy mismatch | Protocol check | PASS |
| `E13` | Side-Channel SPA / Timing Trace | Trace `[Init=1, SM, S, SM, SM]`, `M=2, n=55` | Recovers binary `11011₂ = d = 27`; `2^27 mod 55 = 18` | `verify_u4.js` | PASS |
| `E14` | Bellcore RSA-CRT Fault Attack | `p=7, q=11, n=77, e=13, d=37, M=15, sq'=6` | `S_good=71`, `S_fault=50`, `S_fault^13 mod 77=29`, `gcd(14, 77)=7=p` | `verify_u4.js` | PASS |
| `E15` | RSA Cryptographic Blinding | `n=55, e=3, d=27, M=9, r=3` | `r⁻¹=37`, `M'=23`, `S'=12`, unblinded `S=4 == 9^27 mod 55` | `verify_u4.js` | PASS |
| `P1–P5` | Unit 4 Practice Problems | CAM `4096/1600`, Amp `4000/20`, DNS `1024/65536`, `2^24/4096`, Bellcore `n=55` | `2.56 s`, `200× / 1000 Mbps`, `1.5625%`, `4096/2048 s`, `gcd=5` | `verify_u4.js` | PASS |
| `QN1–QN8` | Unit 4 Fresh Quiz Numericals | `16384/2048`, `2048/256`, `2800/40`, `16+15`, `10^6/(2*500)`, `10101₂`, `2⁻¹ mod 33`, `n=143, Sf=15, e=7, M=5` | `8`, `8`, `70`, `31`, `1000`, `21`, `17`, `11` | `verify_u4.js` | PASS |

---

# CNS Unit 5 — Verification Log

All RFC test vectors, bitmasks, FAR/FRR/EER rates, TLS record lengths, PGP Radix-64 conversions, practice problems, and quiz numericals were verified by running Node.js (`verify_u5.js` against Node `crypto`).

| Example / ID | Topic | Inputs | Verified Result | Script / Method | Status |
|---|---|---|---|---|---|
| `E1` | STRIDE Threat Risk Score | Asset risk matrix `L=4, I=5` & authorization controls | Risk score `20` mapped to threat controls | `verify_u5.js` | PASS |
| `E2` | Black vs. White vs. Gray Box Pentest | Scope, SAST/DAST & authorized RoE workflow | Distinct SAST static source + DAST runtime validation | Methodology trace | PASS |
| `E3` | SAML 2.0 SSO & RBAC/ABAC | SP-initiated SSO `AuthnRequest` + signed XML `Assertion` | Signed IdP assertion trusted offline by SP | Protocol trace | PASS |
| `E4` | Biometrics FAR / FRR | `1,000` genuine (`25` rejects), `1,000` imposter (`12` accepts) | `FRR = 2.50%`, `FAR = 1.20%` | `verify_u5.js` | PASS |
| `E5` | RFC 4226 HOTP Truncation | Secret `"12345678901234567890"`, Counter `0` | HMAC-SHA1 `cc93cf18...`, `offset=0`, masked `1284755224`, OTP=`755224` | `verify_u5.js` vs `crypto` | PASS |
| `E6` | RFC 6238 TOTP Window | Unix `t=1700000055`, `X=30`, `t0=0` | `T = 56,666,668`, remaining validity `15 s` | `verify_u5.js` | PASS |
| `E7` | RFC 7636 PKCE `S256` | Verifier `"dBjftJeZ4CVP-mB92K27uhbUJU1p1r_wW1gFWFOEjXk"` | `"E9Melhoa2OwvFrEMTJguCHaoeK1t8URWbuGJSstw-cM"` | `verify_u5.js` vs `crypto` | PASS |
| `E8` | OAuth 2.0 vs. OIDC JWT | Auth Code interception vs. PKCE + JWT `Header.Payload.Sig` | PKCE blocks stolen auth code token exchange | Protocol trace | PASS |
| `E9` | SSL/TLS 1.2 Record Size | `200B` data + `20B` SHA-1 MAC + AES-128-CBC (16B) | `4B` pad → `224B` cipher + `5B` hdr = `229B` (`245B` w/ 16B explicit IV) | `verify_u5.js` | PASS |
| `E10` | TLS 1.2 vs. TLS 1.3 | Deprecated ciphers/RSA transport vs. TLS 1.3 `1-RTT` ECDHE | TLS 1.3 enforces AEAD + PFS + `0-RTT`/`1-RTT` handshake | Spec check | PASS |
| `E11` | PGP Radix-64 & ZIP Size | `"PGP"` ASCII + `120 KB` msg (`50%` ZIP + `4/3` Radix-64) | `"UEdQ"`; `120 KB → 60 KB → 80 KB` | `verify_u5.js` | PASS |
| `E12` | PGP Pipeline & Web of Trust | Sign → Compress → Encrypt order + `Complete`/`Marginal` weights | Signing before ZIP preserves unpadded verify + compression; Trust threshold check | Protocol trace | PASS |
| `P1–P5` | Unit 5 Practice Problems | STRIDE `4×5`, Biometrics `16/800`, HOTP `0x92345678`, TLS pad `160B`, PGP `90KB×0.6` | `20`, `2.0% / 0.5%`, `419896`, `181B` (`16B` pad), `72 KB` | `verify_u5.js` | PASS |
| `QN1–QN8` | Unit 5 Fresh Quiz Numericals | `15/500`, `10/2000`, `0x47&0x0F`, `0x81234567`, `1800095/30`, `300B*4/3`, `45KB*4/3`, `"CNS"` | `3`, `0.5`, `7`, `088743`, `60003`, `400`, `60`, `Q05T` | `verify_u5.js` | PASS |
