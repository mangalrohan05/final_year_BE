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

---

# DSA Unit 2 — Numerical & Code Verification Log

Verified via `verify_dsa_u2.js` using Node.js v24.20.0 and Python 3.

| ID | Topic | Inputs | Verified Output | Status |
|---|---|---|---|---|
| `E2.1` | Churn Analytics ROI | `50,000` subs, churn `5%→4%`, `$12/mo`, cost `$24k/yr` | Saved `500/mo`, gross benefit `$72,000/yr`, Net `$48,000/yr`, **ROI = `200%`** | PASS |
| `E3.1` | Segmented Funnel Analysis | `20,000→4,000→1,000`; Mobile `400/12k`, Desktop `600/8k` | Overall `20% / 25% / 5.00%`; Mobile `3.33%` vs Desktop `7.50%` | PASS |
| `E4.1` | TF-IDF Extraction | `N=10` docs, 5-word Doc1 (`data` df=10, `python` df=5, `cloud` df=1) | `"data" = 0.0000`, `"python" = 0.0602`, `"cloud" = 0.4000` | PASS |
| `E5.2` | Confounder / Simpson Paradox | X (`80/90` Mild, `20/50` Sev) vs Y (`9/10` Mild, `42/100` Sev) | Y wins both Mild (`90% > 88.9%`) & Severe (`42% > 40%`) yet loses aggregate (`46.4% < 71.4%`) | PASS |
| `E6.1` | Sample Size Per Group | `σ = $20`, `Δ = $4`, `Z_α/2=1.96`, `Z_β=0.84` | `n = 392` per group (`784` total) | PASS |
| `E6.2` | A/B Two-Proportion Z-Test | Control `100/1000` (`10%`) vs Treatment `130/1000` (`13%`) | `+3%` abs / `+30%` rel, `p_pool=0.115`, `SE=0.01427`, `Z=2.1027 (> 1.96 → Reject H₀)` | PASS |
| `P1–P6` | Practice Problems | NOIR, TF-IDF `N=100`, `σ=15 Δ=5`, `160/2000 vs 200/2000`, `2⁴` | TF-IDF `0.25`; Sample size `142/grp`; `Z=2.21 (>1.96)`; Factorial `16` runs | PASS |
| `Q26–Q33` | Quiz Numericals | Fresh data per quiz prompt | ROI `300%`; Conv `5%`; TF-IDF `0.6`; Median `2`; `2⁵=32`; `n=1568/grp`; Pooled `0.20`; Rel lift `25%` | PASS |


---

# DSA Unit 3 — Numerical & Code Verification Log

Verified via `verify_dsa_u3.py` and Python 3.13.15 using `numpy 2.5.5`, `pandas 3.1.1`, and `matplotlib 3.11.2`.

| ID | Topic | Inputs | Verified Output | Status |
|---|---|---|---|---|
| `E0` | Stats & Quartile Refresher | `[45, 65, 65, 70, 75, 75, 95]` | `x̄=70.0`, `Median=70.0`, `Q₁=65.0`, `Q₃=75.0`, `IQR=10.0`, `s²=225.0`, `s=15.0` | PASS |
| `E1.1` | Merge, Map & Pivot Table | `Orders` (5 rows) × `Customers` (3 rows) on `cust_id` | Inner `4` rows, Left `5` rows (`1 NaN`), Pivot `Mumbai(0, 1200)`, `Pune(400, 800)` | PASS |
| `E1.2` | Equal-Width vs Quantile Binning | `[12, 15, 18, 22, 24, 29, 31, 40]`, `k=4` + outlier `100` | Equal-width `[3,2,2,1]` vs Quantile `[2,2,2,2]`; with `100`: `[7,0,0,1]` | PASS |
| `E2.1` | IQR vs Z vs Modified Z Masking | `[20, 24, 24, 25, 26, 28, 30, 30, 200]` | Upper fence `39.0` flags `200`; `Std Z=2.8242 (<3, missed!)`; `Mod Z=58.6815 (MAD=2)` | PASS |
| `E2.2` | Variance Threshold & Winsorize | `f_const`, `f_low=[0..0,1]`, `f_rich=[10..60]`, `τ=0.20` | Pop vars `0.0`, `0.1389`, `291.6667` → keep ONLY `f_rich`; Winsorize `200→39.0` | PASS |
| `E3.1` | Missing Imputation & Interp | `[24, 26, NaN, 28, 30, 180]`; `[10, NaN, NaN, 25]` | Mean `57.6` vs Median `28.0`; `ffill=[10,10,10,25]` vs Interp `[10,15,20,25]` | PASS |
| `E3.2` | Scaling & Translation Variance | `[10..50]`, shift `+10`; `[-3,-1,0,5]` shift `+4` | MinMax `[0,.25,.5,.75,1]`, `Z [-1.4142..1.4142]`, Robust `[-1,-.5,0,.5,1]`, `Var(X+10)=200` | PASS |
| `E4.1` | OGD India Crop + Rain Pipeline | `Orissa/Odisha`, `"Total"` row, missing Karnataka rain | `Karnataka` rain imputed `1250.0`, clean Yields `2.5, 2.0, 2.0 t/ha` | PASS |
| `E4.2` | Kaggle Leak-Free & `log1p` | `Train=[200,300,400]`, `Test=[500]`; `y=99` | Train-fit scaled `Test = 1.50`; `math.log1p(99) = 4.6052` | PASS |
| `E5.1` | NumPy Axes & Broadcasting | `[[10,100],[20,200],[30,300]]` | `axis=0 mean=[20,200]`, `axis=1 sum=[110,220,330]`, centered row0 `[-10,-100]` | PASS |
| `E5.2` | Pandas `loc`/`iloc` + Matplotlib | `Series([10..40], idx=[100..103])`, `fig, ax = plt.subplots()` | `loc[100:101].sum()=30`, `iloc[1:3].sum()=50`; OO PNG `9,104` bytes | PASS |
| `P1–P6` | Practice Problems | Join counts, `[5..20]`, `[10..45]`, `[10,14,NaN,16,100]`, `[15..35]+50`, `(2,3)` array | `P1` `2/3/4`; `P2` `[2,2,2]`; `P3` `22.0`; `P4` `35 vs 15`; `P5` `0.5/75/50`; `P6` `[5,7,9]/[4,10]` | PASS |
| `Q26–Q33` | Quiz Numericals | Fresh parameters per quiz prompt | Width `15`; Fence `60`; MinMax `0.5`; `Z=3`; Robust `1`; Var `25`; Interp `16`; `iloc sum=50` | PASS |


---

# DSA Unit 4 — Numerical & Code Verification Log

Verified via `verify_dsa_u4.py` and Python 3.13.15 using `numpy 2.5.5`, `pandas 3.1.1`, and `matplotlib 3.11.2`.

| ID | Topic | Inputs | Verified Output | Status |
|---|---|---|---|---|
| `E0` | Truncated Y-Axis Lie Factor | `100` vs `105` (true) with baseline `95` | True ratio `1.05× (+5%)` vs Fake bar ratio `2.0× (100% taller!)` | PASS |
| `E1.1` | Covariance, Pearson `r`, OLS & `R²` | `X=[1,2,3,4,5]`, `Y=[50,55,65,70,85]` | `x̄=3.0, ȳ=65.0`, `Cov=21.25`, `r=0.9815`, `R²=0.9633`, `ŷ=8.5x+39.5` | PASS |
| `E1.2` | Right-Skewed Mean vs Median | `[20, 22, 24, 26, 28, 30, 200]` | `Mean=50.0` vs `Median=26.0` (Right Skew pulls Mean right!) | PASS |
| `E2.1` | Pareto 80/20 Table | `[45, 30, 12, 8, 5]` (Total `100`) | Cumulative `[45%, 75%, 87%, 95%, 100%]` | PASS |
| `E2.2` | Pie Angles & Trend Forecast | `[50, 30, 20]` (`Total=100`); `x=6` on `8.5x+39.5` | Angles `[180°, 108°, 72°]`; Forecast `ŷ(6)=90.5` | PASS |
| `E3.1` | Bubble Area vs Radius Distortion | `Z_A=100 (r=10 px)`, `Z_B=400 (4×)` | Honest `r_B=20 px` vs Naive `r_B=40 px` → `16×` visual area distortion | PASS |
| `E3.2` | Box Plot Spread & Treemap Split | Alpha `[40..70]` vs Beta `[20..150]`; `200×100` canvas `60/40` | Both `Med=55`, `IQR=10` vs `40` + outlier `150`; Treemap `120px vs 80px` | PASS |
| `E4.1` | Waterfall Totals & Funnel Drops | `[50, +30, +10, -22, -8]`; `[10k → 5k → 1k → 400]` | Running `[50, 80, 90, 68, 60]`; Step drops `[50%, 80% bottleneck, 60%]` | PASS |
| `E4.2` | Stock OHLC Candle Anatomy | Day 1 `O=100,H=115,L=95,C=110`; Day 2 `O=110,H=112,L=88,C=92` | Day 1 Bull `(10, 5, 5)`; Day 2 Bear `(18, 2, 4)` | PASS |
| `E5.1` | Power BI DAX Measure vs Column | `Laptop (80k, 10k)`, `Mouse (20k, 15k)` | Naive col avg `43.75%` vs True `DIVIDE(SUM,SUM) = 25.0%` | PASS |
| `P1–P6` | Practice Problems | `[1,2,3]/[2,3,7]`, `[50,25,15,10]`, `[120,60,20]`, `50k→450k`, Waterfall, OHLC | `P1 r=0.9449 ŷ(4)=9`; `P2 [50,75,90,100]%`; `P3 [216,108,36]°`; `P4 24px`; `P5 [200,280,230,200]`; `P6 (25,10,10)` | PASS |
| `Q26–Q33` | Quiz Numericals | Fresh data per quiz question | `Cov=2.0`; `Pareto=80%`; `Angle=90°`; `r_B=20px`; `Funnel=4%`; `Waterfall=110`; `UpperWick=10`; `DAX=20%` | PASS |


---

# DSA Unit 5 — Numerical & Code Verification Log

Verified via `verify_dsa_u5.py` and Python 3.13.15. All throughput, pipeline latency, stream windowing, cluster disk, CDC reduction, and Kafka partition calculations passed 100%.

| ID | Topic | Inputs | Verified Output | Status |
|---|---|---|---|---|
| `E0` | Ingestion Rate & Daily Size | `5,000 events/s`, `400 B/event`, `86,400 s` | `2.00 MB/s`, `172.80 GB/day` | PASS |
| `E2.1` | ETL SLA & Bottleneck Speed | `120,000 MB` across `100 / 50 / 200 MB/s` | `20m + 40m + 10m = 70.0 min`; Bottleneck `50 MB/s` | PASS |
| `E3.1` | Sliding Window & Backpressure | `Size=10m, Slide=2m`; `(1200−900)/s` for `60s` | `5 windows/event`; `18,000` queued backlog msgs | PASS |
| `E3.2` | 7-Day Kafka Storage + RF | `10k/s @ 500B` (`5 MB/s`), `604,800s`, `RF=3` | Raw `3,024 GB (3.024 TB)` → RF=3 `9,072 GB (9.072 TB)` | PASS |
| `E4.2` | CDC Bandwidth Reduction | `100M` rows vs `50k` changed (`200 B/row`) | `20,000 MB` vs `10 MB` → `2,000× reduction` | PASS |
| `E5.1` | Kafka Consumer Parallelism | `P = 4 partitions`; Group `2, 4, 6` consumers | Group C `(6c)`: `4` active, `2 IDLE` consumers | PASS |
| `P1–P6` | Practice Problems | `2k/s×250B`, `60GB` ETL, `12m/3m`, SCD2, `40M/80k`, `6p/9c` | `P1 0.5 MB/s, 1.8 GB`; `P2 2000s`; `P3 4 / 6000`; `P4 1 vs 3`; `P5 500x`; `P6 6 / 3` | PASS |
| `Q26–Q33` | Quiz Numericals | Fresh numbers per prompt | `2 MB/s`; `75 min`; `12` win; `3` overlap; `10000` queue; `500x` CDC; `4` SCD2 rows; `4` idle | PASS |
