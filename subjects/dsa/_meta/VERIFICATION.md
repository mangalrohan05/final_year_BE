# DSA Unit 1 — Numerical & Code Verification Log

Verified via `verify_dsa_u1.js` using Node.js v24.20.0. All examples, practice problems, and quiz numericals use independent calculation and buffer/binary verification.

| ID | Topic | Inputs | Verified Output | Status |
|---|---|---|---|---|
| `E0.1` | Decimal to Bin/Oct/Hex | `156` | Binary `10011100`, Octal `234`, Hex `9C` | PASS |
| `E0.2` | Binary/Hex Fractions to Dec | `110101.101₂`, `2F.4₁₆` | `53.625`, `47.25` | PASS |
| `E1.1` | 8-bit Signed & 2's Comp Sub | `+45`, `-45`, `29 - 45` | Sign-Mag `10101101`, 1's `11010010`, 2's `11010011`; `29+(-45) = 11110000 = -16` | PASS |
| `E1.2` | 8-bit Overflow & Endianness | `95+60`, `-70+(-80)`, `0x2A4F9C01` | `95+60` wraps to `10011011` (`-101`); `-70-80` wraps to `01101010` (`+106`); BE `2A 4F 9C 01` vs LE `01 9C 4F 2A` | PASS |
| `E2.1` | IEEE 754 Single Encode | `-18.625` | `S=1`, `Exp=10000011` (`131`), `Mant=00101010000000000000000`, Hex `0xC1950000` | PASS |
| `E2.2` | IEEE 754 Single Decode | `0x42288000` | `S=0`, `Exp=132 (e=5)`, Mant `1.01010001₂`, Decimal `42.125` | PASS |
| `E3.1` | UTF-8 & UTF-16BE Encoding | `'A'` (`U+0041`), `'₹'` (`U+20B9`), `'😀'` (`U+1F600`) | `'A'`: UTF-8 `41` (1B); `'₹'`: UTF-8 `E2 82 B9` (3B); `'😀'`: UTF-8 `F0 9F 98 80` (4B), UTF-16BE `D8 3D DE 00` | PASS |
| `E3.2` | UTF-8 Decode & Dataset Size | `E0 A4 85`; 1M chars (800k ASCII, 150k 3B, 50k 4B) | Decodes `'अ'` (`U+0905`); Sizes: UTF-8 `1,450,000 B`, UTF-16 `2,100,000 B`, UTF-32 `4,000,000 B` | PASS |
| `E4.1` | Binary vs Text Size & Hex | Int `1234567`; 1M Float64 vals | Int: `"1234567"` = 7B vs `0x0012D687` = 4B; 1M floats: 19 MB text vs 8 MB binary (`2.375x`) | PASS |
| `E5.1` | HDD Access Time & IOPS | `7200 RPM`, `8.5 ms` seek, `64 KB` @ `160 MB/s` | Full rot `8.3333 ms`, Avg rot `4.1667 ms`, Xfer `0.40 ms`, Total `13.0667 ms`, `76.53 IOPS` | PASS |
| `E5.2` | Flash Cell P/E Endurance | `1 TB` SSD, `WA=1.5` (SLC 60k, TLC 3k, QLC 900) | TBW: SLC `40,000 TB`, TLC `2,000 TB`, QLC `600 TB` | PASS |
| `E6.1` | CSV Row vs Parquet Col I/O | `10M` rows, `20` cols (`200 B/row`), query 2 cols (`0.5B + 4B`) | CSV `2,000 MB` vs Parquet `45 MB` (`44.44x` less I/O) | PASS |
| `E7.1` | RLE, Base64 & One-Hot | `AAAAABBBCCDDDDDDDDDD`, `"DSA"` | RLE `5A3B2C10D` (20B→9B, `55.0%` saved); Base64 `"RFNB"` | PASS |
| `E7.2` | GroupBy & Global Mean Trap | Dept A `[40,50,60]`, Dept B `[80,90,90,100,100,80,90]` | `meanA=50`, `meanB=90`, naive avg `70` (WRONG); true mean `78`, median `85`, pop var `396`, pop SD `19.8997` | PASS |
| `P1–P6` | Practice Problems | `-37`, `13.375`, `0xC19A0000`, `"Hi€"`, `10k RPM`, `5M rows`, `XXXXXYYYYYYZZ`, `"IT1"` | P1 `11011011`/`0xDB`; P2 `0x41560000`/`-19.25`; P3 `48 69 E2 82 AC` (5B); P4 `8.64 ms`; P5 `600 vs 15 MB (40x)`; P6 `5X6Y2Z` / `"SVQx"` | PASS |
| `Q26–Q33` | Quiz Numericals | Fresh parameters | `-54 -> 11001010`; `75+65 -> -116`; `0x41C80000 -> 25`; `-6.5 -> Exp 129`; `"Data₹1🔥" -> 12B`; `5400 RPM -> 5.56 ms`; `90B Base64 -> 120 chars`; `(60*4+90*6)/10 -> 78` | PASS |
