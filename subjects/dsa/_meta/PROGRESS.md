# DSA Unit 1 — Build Progress & Syllabus Mapping

**Subject:** Data Science and Analytics (DSA) — **IT Branch Only**
**Unit:** Unit 1 — Representation of Data & Storage Foundations
**Syllabus:** Representation of Data: Integers and Floating Point Representation, Character Encoding & Character Sets (ASCII & UTF variants). Introduction to Data Storage – Types (Binary/Text), Hardware - Magnetic, Optical and Flash Disks, File Formats. Data Encoding & Aggregation.
**Target Files:** `subjects/dsa/unit-1.html` + `subjects/dsa/assets/unit1-interactive.js`

## Syllabus-to-Part Mapping & Teaching Order

| Part | Anchor | Syllabus Topics Covered | Status |
|---|---|---|---|
| Overview | `#unit-overview` | Syllabus mapping, teaching order, study plan, notation box (KB vs KiB) | verified |
| Part 0 | `#part-0` | Prerequisite Refresher: Bits, Bytes, Binary, Octal & Hexadecimal Conversions (`E0.1`, `E0.2`) | verified |
| Part 1 | `#part-1` | Integer Representation: Unsigned, Sign-Magnitude, 1's & 2's Complement, Overflow & Endianness (`E1.1`, `E1.2`) | verified |
| Part 2 | `#part-2` | Floating-Point Representation: Fixed-Point limits, IEEE 754 Single/Double Precision, Special Values & Precision Bugs (`E2.1`, `E2.2`) | verified |
| Part 3 | `#part-3` | Character Sets & Character Encoding: ASCII, Extended ASCII / Mojibake, Unicode & UTF-8 / UTF-16 / UTF-32 (`E3.1`, `E3.2`) | verified |
| Part 4 | `#part-4` | Introduction to Data Storage Types: Binary vs. Text Storage, Memory Hierarchy & Precision/Size Trade-offs (`E4.1`, `E4.2`) | verified |
| Part 5 | `#part-5` | Storage Hardware: Magnetic (HDD/Tape), Optical (CD/DVD/Blu-ray) & Flash SSD (NAND SLC–QLC, TRIM, Wear Leveling) (`E5.1`, `E5.2`) | verified |
| Part 6 | `#part-6` | File Formats: CSV/TSV, JSON/JSONL, XML vs. Avro/Protobuf & Columnar Parquet/ORC/HDF5 (`E6.1`, `E6.2`) | verified |
| Part 7 | `#part-7` | Data Encoding (RLE, Dictionary, Delta, Base64 + Label/One-Hot/Target Feature Encoding) & Data Aggregation (Mean/Median/Var, Split-Apply-Combine, Rolling, Holistic vs. Distributive, Simpson/Avg-of-Avg Trap) (`E7.1`, `E7.2`) | verified |
| Part 8 | `#part-8` | Printable Unit 1 Cheat Sheet & Verified Runnable Reference Code | verified |
| Part 9 | `#part-9` | 6 Practice Problems (`P1`–`P6`, answers hidden behind Reveal) | verified |
| Part 10 | `#part-10` | 10-Mark Exam Question Bank (18 collapsible model scaffolds) | verified |
| Part 11 | `#part-11` | Unit 1 Quiz (25 MCQs + 8 fresh numericals behind `"Start Quiz"`) | verified |
| Registry & Docs | `index.html`, `subjects/dsa/index.html`, `README.md` | Registered strictly under IT branch (`subjects: ["cns", "dsa"]`) | verified |

---

# DSA Unit 2 — Build Progress & Syllabus Mapping

**Subject:** Data Science and Analytics (DSA) — **IT Branch Only**
**Unit:** Unit 2 — History, Taxonomy, Business Models, Reporting vs. Analysis, Collection, Variables & Design of Experiments
**Syllabus:** History & Evolution of Data Science, Taxonomy. Objectives & Applications of Data Analytics. Data Driven Business Models and Challenges. Analysis vs Reporting. Data sources, data collection and feature extraction. Types of Variables, Design of experiments.
**Target Files:** `subjects/dsa/unit-2.html` + `subjects/dsa/assets/unit2-interactive.js`

| Part | Anchor | Syllabus Topics Covered | Status |
|---|---|---|---|
| Overview | `#unit-overview` | Syllabus mapping, teaching order, notation (NOIR, Z, TF-IDF) | verified |
| Part 0 | `#part-0` | Prerequisite Refresher: Population vs Sample, Null/Alt Hypotheses (`E0`) | verified |
| Part 1 | `#part-1` | History & Evolution (1962 Tukey → KDD → Cleveland → AI) + 4-Tier Taxonomy & Venn (`E1.1`–`E1.2`) | verified |
| Part 2 | `#part-2` | Objectives, Domain Apps, 5 Data-Driven Business Models, Value Flywheel, GIGO/Bias/GDPR/DPDP (`E2.1`–`E2.2`) | verified |
| Part 3 | `#part-3` | Reporting vs Analysis (Push vs Pull, Vanity Metric Trap, Segmented Funnel Diagnosis) (`E3.1`–`E3.2`) | verified |
| Part 4 | `#part-4` | Data Sources (Internal/External, Primary/Secondary), Collection & Feature Extraction + TF-IDF (`E4.1`–`E4.2`) | verified |
| Part 5 | `#part-5` | Types of Variables (Discrete/Continuous, NOIR Scales, Roles & Confounding / Simpson Paradox) (`E5.1`–`E5.2`) | verified |
| Part 6 | `#part-6` | Design of Experiments (Fisher's 3 Pillars, CRD/RCBD/2ᵏ Factorial, α/β Power, Sample Size & Two-Prop Z-Test) (`E6.1`–`E6.2`) | verified |
| Part 7 | `#part-7` | Printable Unit 2 Cheat Sheet & Verified Runnable Python Code | verified |
| Part 8 | `#part-8` | 6 Practice Problems (`P1`–`P6`, answers hidden behind Reveal) | verified |
| Part 9 | `#part-9` | 10-Mark Exam Question Bank (18 collapsible model scaffolds) | verified |
| Part 10 | `#part-10` | Unit 2 Quiz (25 MCQs + 8 fresh verified numericals behind `"Start Quiz"`) | verified |


---

# DSA Unit 3 — Build Progress & Syllabus Mapping

**Subject:** Data Science and Analytics (DSA) — **IT Branch Only**
**Unit:** Unit 3 — Data Operations, Dealing with Anomalies, OGD/Kaggle Case Studies & Python Libraries
**Syllabus:** Data Operations – Merge, Reshape, Pivot, Aggregation, Mapping, Augmentation, Binning. Dealing with Anomalies - Dimensionality, Variance, Outliers, Missing Values, Scaling and Translation. Case studies on datasets from Open Govt. Data (OGD) and Kaggle platforms. Introduction to Python libraries – numpy, pandas, matplotlib.
**Target Files:** `subjects/dsa/unit-3.html` + `subjects/dsa/assets/unit3-interactive.js`

| Part | Anchor | Syllabus Topics Covered | Status |
|---|---|---|---|
| Overview | `#unit-overview` | Syllabus mapping, teaching order, notation box (`μ`, `σ`, `IQR`, `Z`, `X'`, shapes) | verified |
| Part 0 | `#part-0` | Prerequisite Refresher: linking Unit 1/2 + Mean, Median, Quartiles, IQR, Variance & SD (`E0`) | verified |
| Part 1 | `#part-1` | Data Operations: Merge (Joins), Reshape (`melt`/`stack`), Pivot & `pivot_table`, Aggregation, Mapping, Augmentation & Binning (`E1.1`–`E1.2`) | verified |
| Part 2 | `#part-2` | Dealing with Anomalies I: Curse of Dimensionality, Variance Thresholding & Outliers (IQR, Z-Score, Modified Z, Winsorization) (`E2.1`–`E2.2`) | verified |
| Part 3 | `#part-3` | Dealing with Anomalies II: Missing Values (`MCAR`/`MAR`/`MNAR`, Imputation), Scaling (Min-Max, Z-Score, Robust, MaxAbs) & Translation (`E3.1`–`E3.2`) | verified |
| Part 4 | `#part-4` | Case Studies: Open Govt. Data (`data.gov.in` OGD) & Kaggle Platforms — Messiness, Leakage Prevention & Pipelines (`E4.1`–`E4.2`) | verified |
| Part 5 | `#part-5` | Introduction to Python Libraries: `NumPy` (`ndarray`, vectorization, broadcasting), `Pandas` (`Series`, `DataFrame`), `Matplotlib` (OO API plots) (`E5.1`–`E5.2`) | verified |
| Part 6 | `#part-6` | Printable Unit 3 Cheat Sheet & Verified Runnable Python Script | verified |
| Part 7 | `#part-7` | 6 Practice Problems (`P1`–`P6`, hidden behind Reveal) | verified |
| Part 8 | `#part-8` | 10-Mark Exam Question Bank (18 collapsible model scaffolds `Q1`–`Q18`) | verified |
| Part 9 | `#part-9` | Unit 3 Quiz (25 MCQs + 8 fresh verified numericals behind `"Start Quiz"`) | verified |
| Registry & Docs | `index.html`, `subjects/dsa/index.html`, `unit-1.html`, `unit-2.html`, `README.md` | Unit 3 registered strictly under IT branch + unit cross-tabs updated | verified |


---

# DSA Unit 4 — Build Progress & Syllabus Mapping

**Subject:** Data Science and Analytics (DSA) — **IT Branch Only**
**Unit:** Unit 4 — Data Analytics & Visualization, 17 Chart Types & BI Platforms (Power BI & Tableau)
**Syllabus:** Data Analytics & Visualization – Single and Multi-variate methods. Data Visualization: Bar & Column charts, Histograms & Pareto charts, Line charts & trend lines, Area charts, Pies & Donuts, Scatter plots & Bubble charts, Box & Whisker charts, Tree Maps & Sunbursts, Waterfall & Funnel charts, Radar & Stock charts. Introduction to PowerBI and Tableau.
**Target Files:** `subjects/dsa/unit-4.html` + `subjects/dsa/assets/unit4-interactive.js`

| Part | Anchor | Syllabus Topics Covered | Status |
|---|---|---|---|
| Overview | `#unit-overview` | Syllabus mapping, teaching order, notation box (`Cov`, `r`, `R²`, `ŷ`, `θ`, `OHLC`) | verified |
| Part 0 | `#part-0` | Prerequisite Refresher: linking Units 2–3 + Visual Encoding Channels & Truncated-Axis Lie (`E0`) | verified |
| Part 1 | `#part-1` | Single-Variate (Univariate), Bivariate & Multi-Variate Analytics: Skewness, Covariance, Pearson `r`, OLS Trendline (`E1.1`–`E1.2`) | verified |
| Part 2 | `#part-2` | Comparison, Distribution & Composition Charts: Bar & Column, Histogram & Pareto (80/20), Line & Trendline, Area, Pie & Donut (`E2.1`–`E2.2`) | verified |
| Part 3 | `#part-3` | Relationship, Spread & Hierarchy Charts: Scatter & Bubble (`r ∝ √Z`), Box & Whisker, Treemap & Sunburst (`E3.1`–`E3.2`) | verified |
| Part 4 | `#part-4` | Specialized Business & Financial Charts: Waterfall, Funnel, Radar (Spider) & Stock OHLC/Candlestick + 17-Chart Selection Matrix (`E4.1`–`E4.2`) | verified |
| Part 5 | `#part-5` | Introduction to Power BI (Power Query, Star Schema, DAX Columns vs Measures, DirectQuery) & Tableau (Dimensions/Measures, Blue/Green Pills, Shelves, LOD) (`E5.1`–`E5.2`) | verified |
| Part 6 | `#part-6` | Printable Unit 4 Cheat Sheet & Verified Runnable Python Script | verified |
| Part 7 | `#part-7` | 6 Practice Problems (`P1`–`P6`, hidden behind Reveal) | verified |
| Part 8 | `#part-8` | 10-Mark Exam Question Bank (18 collapsible model scaffolds `Q1`–`Q18`) | verified |
| Part 9 | `#part-9` | Unit 4 Quiz (25 MCQs + 8 fresh verified numericals behind `"Start Quiz"`) | verified |
| Registry & Docs | `index.html`, `subjects/dsa/index.html`, `unit-1.html`, `unit-2.html`, `unit-3.html`, `README.md` | Unit 4 registered strictly under IT branch + unit cross-tabs updated | verified |


---

# DSA Unit 5 — Build Progress & Syllabus Mapping

**Subject:** Data Science and Analytics (DSA) — **IT Branch Only**
**Unit:** Unit 5 — Data Engineering Architecture, ETL/ELT Pipelines, Streams, Tracking Change & Apache Ecosystem
**Syllabus:** Overview of Data Engineering - Architecture. Establishing Data pipelines – Extract-transform-load pipelines. Data streams. Tracking change. Introduction to Apache Nifi, Kafka, Spark and AirFlow.
**Target Files:** `subjects/dsa/unit-5.html` + `subjects/dsa/assets/unit5-interactive.js`

| Part | Anchor | Syllabus Topics Covered | Status |
|---|---|---|---|
| Overview | `#unit-overview` | Syllabus mapping, teaching order, notation box (`λ`, `B`, `RF`, `SCD`, `DAG`) | verified |
| Part 0 | `#part-0` | Prerequisite Refresher: linking Units 1 & 3 + Throughput, Bandwidth & Storage Sizing (`E0`) | verified |
| Part 1 | `#part-1` | Overview of Data Engineering Architecture: OLTP vs Warehouse vs Data Lake vs Lakehouse, Lambda vs Kappa, Medallion Bronze/Silver/Gold (`E1.1`–`E1.2`) | verified |
| Part 2 | `#part-2` | Establishing Data Pipelines: ETL vs. ELT, Staging, Dependency Orchestration, Idempotency & Backfills (`E2.1`–`E2.2`) | verified |
| Part 3 | `#part-3` | Data Streams: Bounded vs Unbounded, Event vs Processing Time, Watermarks, Tumbling/Sliding/Session Windows, Delivery Guarantees & Backpressure (`E3.1`–`E3.2`) | verified |
| Part 4 | `#part-4` | Tracking Change: Change Data Capture (Timestamp Polling, Triggers, WAL Log-Based CDC) & Slowly Changing Dimensions (SCD Types 0–4) (`E4.1`–`E4.2`) | verified |
| Part 5 | `#part-5` | Apache Big-Data Ecosystem: Apache NiFi (FlowFiles/Provenance), Apache Kafka (Topics/Partitions/Consumer Groups), Apache Spark (RDD/DAG/Lazy Eval) & Apache Airflow (Python DAGs/Operators) (`E5.1`–`E5.2`) | verified |
| Part 6 | `#part-6` | Printable Unit 5 Cheat Sheet & Verified Runnable Python Script | verified |
| Part 7 | `#part-7` | 6 Practice Problems (`P1`–`P6`, hidden behind Reveal) | verified |
| Part 8 | `#part-8` | 10-Mark Exam Question Bank (18 collapsible model scaffolds `Q1`–`Q18`) | verified |
| Part 9 | `#part-9` | Unit 5 Quiz (25 MCQs + 8 fresh verified numericals behind `"Start Quiz"`) | verified |
| Registry & Docs | `index.html`, `subjects/dsa/index.html`, `unit-1..4.html`, `README.md` | Unit 5 registered strictly under IT branch + complete Units 1–5 cross-tabs | verified |
