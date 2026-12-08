# final_year_BE

**Live Site:** [https://be-cse27.vercel.app/](https://be-cse27.vercel.app/)

A clean, distraction-free **Final Year B.E. Study Hub** designed for 10-mark university exam preparation—teaching every unit from absolute zero with plain-English explanations, formal definitions, inline SVG diagrams, line-by-line solved numericals (`Given → Formula → Working → Answer → Verification`), exam answer scaffolds, and interactive unit quizzes.

---

## Repository Structure & Navigation

```text
final_year_BE/
├── index.html                        # Root Portal (Branches + Interview Section)
├── mock-exam.html                    # Timed Mixed-Unit Mock Exam & Spaced-Repetition Mistake Vault (707 Qs)
├── manifest.json                     # PWA Web App Manifest (Offline Standalone Install)
├── sw.js                             # Offline Service Worker Cache Layer
├── README.md
├── assets/
│   ├── icon.svg                      # Vector PWA & Favicon Mark
│   ├── css/
│   │   ├── hub.css                   # Shared CSS for Subject Hub Pages
│   │   ├── study-neutral.css         # Shared CSS for CC, IoT, Interview, Summary & PYQs
│   │   ├── study-dsa.css             # Shared CSS for DSA Units 1–5
│   │   ├── study-cns.css             # Shared CSS for CNS Units 1–5
│   │   └── study-tools.css           # Global Search, Formulas, Pomodoro & Annotation UI Styles
│   ├── data/
│   │   ├── formula-sheets.js         # Quick-Reference Formula Sheets (window.SITE_FORMULA_SHEETS)
│   │   ├── syllabus-data.js          # Verbatim Course Syllabi (window.SITE_SYLLABUS_DATA for Alt+S Drawer)
│   │   ├── quiz-bank.js              # Unified 707-Question Bank Across All 22 Quizzes
│   │   └── search-index.js           # Static Indexed Entries Across All 32 Pages
│   └── js/
│       ├── annotate.js               # Site-Wide Pen, Highlighter, Eraser & Annotation Overlay
│       ├── page-shell.js             # Shared Theme, Collapsible Sidebar, Scroll-Spy, Progress & Branch Links
│       ├── site-tools.js             # Global Ctrl+K Search, Alt+F Formulas, Pomodoro Timer & Quiz Enhancer
│       ├── sql-sandbox.js            # Offline Pure-JS Relational SQL Engine & Playground (JOINs/CTEs/Windows)
│       └── unit-quiz.js              # Shared Practice Reveal, Recall Toggle, Code Copy & Quiz Runner/Grader
├── interview/                        # Technical Interview Prep Guides
│   ├── web-dev.html                  # Web Development SDE Interview Playbook (13 Parts, 40 Q&As)
│   ├── sql-dbms.html                 # SQL & DBMS Interview Playbook (13 Parts, Solved SQL & 40 Q&As)
│   └── assets/
│       ├── webdev-interactive.js     # 40-Q Web Dev Interview Self-Test Quiz Engine
│       └── sqldbms-interactive.js    # 40-Q SQL & DBMS Interview Self-Test Quiz Engine
└── subjects/
    ├── cns/
    │   ├── index.html                # CNS Subject Hub (Syllabus + Units 1–5 + Revision Summary)
    │   ├── syllabus.html             # Complete Official Verbatim Syllabus (Units 1–5)
    │   ├── unit-1.html               # Unit 1: Intro, Number Theory, Classical, Feistel, DES, 3DES, Modes, LFSR
    │   ├── unit-2.html               # Unit 2: AES, PKC, Diffie-Hellman, Knapsack, RSA, Primality, ElGamal, ECC, Rabin
    │   ├── unit-3.html               # Unit 3: MAC/HMAC/CMAC, Hash/Birthday, SHA-2/3, Signatures, DSS/DSA, KDC, X.509
    │   ├── unit-4.html               # Unit 4: Internet & Side-Channel Attacks (L2–L7, Phishing, SPA/DPA, Bellcore)
    │   ├── unit-5.html               # Unit 5: AppSec, Pentesting, AuthZ/SSO, Biometrics, HOTP/TOTP, OAuth/OIDC, TLS, PGP
    │   ├── summary.html              # Complete Revision Summary (Units 1–5 + Master Formulas/Comparisons/56 Diagrams)
    │   ├── assets/
    │   │   ├── syllabus-interactive.js # Copy-Exact-Syllabus Handler
    │   │   ├── unit1-interactive.js
    │   │   ├── unit2-interactive.js
    │   │   ├── unit3-interactive.js
    │   │   ├── unit4-interactive.js
    │   │   ├── unit5-interactive.js
    │   │   └── summary-interactive.js
    │   └── _meta/
    │       ├── COVERAGE.md           # Full syllabus & source-unit coverage inventory (375 items)
    │       ├── PROGRESS.md           # Unit 1–5 & Summary build status
    │       ├── SUMMARY-AUDIT.md      # Cross-unit discrepancy & verification audit log
    │       └── VERIFICATION.md       # Numerical & cryptographic verification outputs
    └── dsa/                          # Data Science & Analytics (IT Branch Only — Syllabus & Units 1–5)
        ├── index.html                # DSA Subject Hub
        ├── syllabus.html             # Complete Official Verbatim Syllabus (Units 1–5)
        ├── unit-1.html               # Unit 1: Representation, ASCII/UTF, Binary/Text, Hardware, File Formats, Encoding & Aggregation
        ├── unit-2.html               # Unit 2: History, Taxonomy, Business Models, Analysis vs. Reporting, Sources, Variables & DoE
        ├── unit-3.html               # Unit 3: Data Operations, Anomalies, OGD & Kaggle Case Studies & Python Libraries
        ├── unit-4.html               # Unit 4: Analytics Methods, 17 Visualization Chart Types, Power BI & Tableau
        ├── unit-5.html               # Unit 5: Data Engineering Architecture, ETL/ELT, Streams, CDC/SCD & Apache NiFi/Kafka/Spark/Airflow
        ├── assets/
        │   ├── syllabus-interactive.js # Copy-Exact-Syllabus Handler
        │   ├── unit1-interactive.js  # Practice Reveal, Copy Code & 33-Q Quiz
        │   ├── unit2-interactive.js  # Practice Reveal, Copy Code & 33-Q Quiz
        │   ├── unit3-interactive.js  # Practice Reveal, Copy Code & 33-Q Quiz
        │   ├── unit4-interactive.js  # Practice Reveal, Copy Code & 33-Q Quiz
        │   └── unit5-interactive.js  # Practice Reveal, Copy Code & 33-Q Quiz
        └── _meta/
            ├── PROGRESS.md
            └── VERIFICATION.md
    └── cc/                           # Cloud Computing (IT Branch — Syllabus, Units 1–5 & Summary)
        ├── index.html                # CC Subject Hub (Syllabus + Units 1–5 + Complete Summary Live)
        ├── syllabus.html             # Complete Official Verbatim Syllabus (Units 1–5)
        ├── summary.html              # Complete One-Go Exam Summary (Units 1–5 + Desktop Collapsible Panel)
        ├── unit-1.html               # Unit 1: Computing Trends, History, Business Drivers, Cloud Stack & Migration
        ├── unit-2.html               # Unit 2: Models, Properties, Standards & Introduction to AWS/GCP/Azure
        ├── unit-3.html               # Unit 3: IaaS, Virtualization, Hypervisors, Provisioning & Cloud Storage
        ├── unit-4.html               # Unit 4: PaaS, SOA, SaaS Multi-Tenancy, GAE/PythonAnywhere/DO & Web Services
        ├── unit-5.html               # Unit 5: SLAs, Billing, Scaling Economics, Data Ops, Private/Public, Security & Green Cloud
        ├── assets/
        │   ├── syllabus-interactive.js # Copy-Exact-Syllabus Handler
        │   ├── summary-interactive.js # Pre-Exam Progress Tracker & 15 Active Recall Toggle
        │   ├── unit1-interactive.js  # Practice Reveal & 33-Q Quiz
        │   ├── unit2-interactive.js  # Practice Reveal & 33-Q Quiz
        │   ├── unit3-interactive.js  # Practice Reveal & 33-Q Quiz
        │   ├── unit4-interactive.js  # Practice Reveal & 33-Q Quiz
        │   └── unit5-interactive.js  # Practice Reveal & 33-Q Quiz
        └── _meta/
            ├── PROGRESS.md
            └── VERIFICATION.md
    └── iot/                          # Internet of Things (IT & AIDS Branches — Syllabus, Units 1–5, Summary & PYQs)
        ├── index.html                # IoT Subject Hub (Dynamic IT / AIDS Breadcrumbs & Progress)
        ├── syllabus.html             # Complete Official Verbatim Syllabus (Units 1–5)
        ├── summary.html              # Complete One-Go Exam Summary (Units 1–5 + 15 Recall Cards)
        ├── pyq.html                  # Solved University PYQs (13 Questions, Unit Tags, Diagrams & Arduino Code)
        ├── unit-1.html               # Unit 1: Intro, Architecture, Design Principles, Applications, Sensing & WSN
        ├── unit-2.html               # Unit 2: Motion/Environmental/Chemical/Physical/Perception Sensors & Actuators
        ├── unit-3.html               # Unit 3: Networking, Gateways, Wireless & Data Protocols, M2M & Interop
        ├── unit-4.html               # Unit 4: Arduino Programming, Raspberry Pi, Python IoT & RESTful Server APIs
        ├── unit-5.html               # Unit 5: SDN, Cloud/Fog/XaaS, Energy/QoS/QoE, Storage/Analytics & Industry 4.0
        ├── assets/
        │   ├── syllabus-interactive.js # Copy-Exact-Syllabus Handler
        │   ├── pyq-interactive.js     # Unit Filter (U1–U5), Practiced Tracker & Code Copy Engine
        │   ├── summary-interactive.js # Progress & 15 Active Recall Toggle Engine
        │   ├── unit1-interactive.js  # Practice Reveal & 33-Q Quiz
        │   ├── unit2-interactive.js  # Practice Reveal & 33-Q Quiz
        │   ├── unit3-interactive.js  # Practice Reveal & 33-Q Quiz
        │   ├── unit4-interactive.js  # Practice Reveal & 33-Q Quiz
        │   └── unit5-interactive.js  # Practice Reveal & 33-Q Quiz
        └── _meta/
            ├── PROGRESS.md
            └── VERIFICATION.md
```

```text
Home (index.html)
  ├── Branches
  │     ├── IT (Information Technology)
  │     │     ├── CNS (subjects/cns/index.html) — Units 1–5 + Complete Revision Summary
  │     │     ├── DSA (subjects/dsa/index.html) — Data Science & Analytics (Units 1–5 Complete)
  │     │     ├── CC (subjects/cc/index.html) — Cloud Computing (Units 1–5 Complete)
  │     │     └── IoT (subjects/iot/index.html) — Internet of Things (Units 1–5, Summary & Solved PYQs)
  │     ├── CSE (Computer Science & Engineering)
  │     │     └── CNS (subjects/cns/index.html) — Units 1–5 + Complete Revision Summary
  │     └── AIDS (Artificial Intelligence & Data Science)
  │           ├── CNS (subjects/cns/index.html) — Units 1–5 + Complete Revision Summary
  │           └── IoT (subjects/iot/index.html) — Internet of Things (Units 1–5, Summary & Solved PYQs)
  └── Interview
        ├── Web Development (interview/web-dev.html) — Fresher SDE & Fintech Interview Prep
        └── SQL & DBMS (interview/sql-dbms.html) — Fresher SDE & Enterprise SQL Interview Prep
```

---

## Tech Stack

- **Pure Static HTML5 + CSS3 + Vanilla JavaScript** (zero build step, Vercel free-tier static deployment, works identically online and offline via local `index.html` or installable PWA via `manifest.json` + `sw.js`).
- **Site-Wide Study Tools (`assets/js/site-tools.js`, `assets/js/page-shell.js`, `assets/js/unit-quiz.js`, `assets/data/search-index.js`, `assets/data/formula-sheets.js`, `assets/data/syllabus-data.js`):** Instant **`Ctrl + K` / `/`** global search across all pages, **`Alt + F`** quick Formula & Cheat-Sheet Drawer, **`Alt + S`** / **`Syllabus`** in-page Verbatim Syllabus Drawer (highlights the current unit without leaving your scroll spot), persistent Pomodoro study timer pill (`cns_pomo_v1`), automatic **20m Timed / Shuffle / Mistake Vault** hooks inside all 22 quizzes, shared `page-shell.js` & `unit-quiz.js` modules, and **`mock-exam.html`** (`707`-question cross-subject Timed Mock Exam & Spaced-Repetition Mistake Vault).
- **Offline Live SQL Query Playground (`assets/js/sql-sandbox.js` in `interview/sql-dbms.html#sql-playground`):** Pure-JS relational SQL engine supporting Multi-JOINs, Self-JOINs, `WITH` CTEs, Correlated Subqueries, `GROUP BY + HAVING`, Window Functions (`DENSE_RANK`, `ROW_NUMBER`, cumulative `SUM() OVER`), `CASE WHEN`, `UNION`, and DML resettable fintech sample tables.
- **Site-Wide Drawing & Annotation Overlay (`assets/js/annotate.js` + `assets/css/study-tools.css`):** Enables Pen, Highlighter, Stroke Eraser (in a compact, minimizable, draggable right-side studio dock toggled via **`Alt + A`** — when minimized, displays only Pen/Highlighter/Eraser + color swatches while remaining draggable — with **`P`/`H`/`E`** tool hotkeys, **`Shift + Drag`** straight/axis-snapped line mode, `Esc` exit, live color-tinted SVG cursors, and **Left-Click Hold to draw & Right-Click Hold to erase** shortcuts), Undo/Redo, 2-step Clear, Visibility toggle, 4 preset swatches (`Black`, `Green`, `Blue`, `Red`) + custom color picker and opacity slider across all pages, anchoring strokes, minimized state, and dock coordinates in `localStorage`.
- Shared Dark/Light theme preference (`cns_theme`) and responsive desktop/mobile collapsible navigation side panel (`site_sidebar`) via `localStorage`, plus Print/PDF-ready stylesheets.

---

## Current Subject Coverage

### Interview — Web Development (`interview/web-dev.html` + `interview/assets/webdev-interactive.js`)
- **Beginner-Friendly Deep-Core Fresher SDE Playbook** crafted for campus & enterprise/fintech interviews (e.g., NAV Funds, Jaipur) under the **Interview** section on `index.html`.
- **Overview + Part 1:** Client vs. Server Architecture & Full Tech Stack Separation (Untrusted Client vs. Single Source of Truth SVG, 10-Dimension Comparison Table, Complete Execution-Zone Matrix separating Pure Client / Edge-Proxy / Pure Server / Data-Tier / Build-Time & Hybrid SSR tools, MPA vs. CSR vs. SSR vs. SSG, `curl` bypass & `VITE_` leak traps)
- **Part 2:** Browser Internals (URL-to-Pixels DNS/TCP 3-way/TLS 1.3/DOM+CSSOM SVG, Reflow vs Paint vs GPU `transform`/`opacity` Compositing, Event Delegation `e.target.closest()`, CSS Specificity `(A,B,C,D)`, `border-box`, Positioning, Cookies vs `localStorage` vs `sessionStorage`)
- **Part 3:** Core JavaScript Internals & Event Loop (Creation vs Execution Phases & TDZ, Lexical Scope Chain & `var`/`let` Loop Closures, 4 `this` Precedence Rules & Arrow lexical `this`, Prototypal Inheritance, Coercion & `structuredClone`, Microtask `Promise`/`async-await` vs Macrotask Event Loop SVG, Promise Combinators & runnable `debounce()`)
- **Part 4:** React Internals & Hooks Mechanics (O(n) VDOM Reconciliation & Shifting Array Index `key` bug, Immutability `Object.is` & Batching `prev => prev + 1`, Hooks Call-Order Linked-List rule, Render + `useEffect` `AbortController` Cleanup SVG & Cheat Table)
- **Part 5:** HTTP Mechanics, REST APIs & CORS (HTTP/1.1 HoL vs HTTP/2 Multiplexing, Idempotency + `Idempotency-Key` retry guard on `POST`, Complete Status Codes & `401` vs `403`, Middleware pipeline, Cursor vs `OFFSET` Pagination, CORS Preflight `OPTIONS` & `Allow-Credentials`)
- **Part 6:** Authentication, Financial Security & Threat Defenses (Base64 Encoding vs Salted `bcrypt`/`Argon2` Hashing vs AES/RSA Encryption, Stateful `HttpOnly` Sessions vs Short Access JWT + Refresh Rotation SVG, 6 Production Defenses: Parameterized `SQLi`, `XSS` + CSP, `CSRF` `SameSite`, SQL **IDOR/BOLA** Ownership Checks, User Enumeration + `429` Rate Limit, MitM `HTTPS`/`HSTS`)
- **Part 7:** Caching, Real-Time, Performance & Mini-Designs (`Cache-Control: no-cache` `ETag 304` vs `no-store`, Redis Cache-Aside + Stampede Guard SVG, Polling vs SSE vs WebSockets, Core Web Vitals `LCP`/`INP`/`CLS`, plus Multi-User Investor Portal & 3.5T Base62 URL Shortener `301`/`302` walkthroughs)
- **Parts 8–9:** Top 35 Core Fresher Q&As (`details.qa-card`) + 35-Question Interactive Self-Test Quiz (`WEBDEV_QUIZ`)

### Interview — SQL & DBMS (`interview/sql-dbms.html` + `interview/assets/sqldbms-interactive.js`)
- **Beginner-Friendly Fresher SQL & Database Playbook** tailored for enterprise & financial rounds (e.g., NAV Funds, Jaipur) alongside Web Development on `index.html`.
- **Overview + Part 1:** SQL Command Families, `DELETE` vs `TRUNCATE` vs `DROP`, Keys Hierarchy & SQL Constraints Table, Anomalies & Step-by-Step Normalization (`1NF -> 2NF -> 3NF` real schema split) + Diagram
- **Part 2:** SQL Execution Order, Aggregations & `NULL` Traps (`FROM -> LIMIT` SVG, `WHERE` vs `HAVING`, `UNION` vs `UNION ALL`, 4 Solved Queries `A1–A4`: Multi-Aggregate, Conditional `CASE WHEN` Pivot, Wildcard/Date Range, `COALESCE`)
- **Part 3:** Mastering JOINs, Nested Subqueries & CTEs (Visual JOIN & Anti-Join SVG + 5 Solved Queries `J1–J5`: 3-Table Chain, Zero-Inclusive `LEFT JOIN`, Ledger Reconciliation `FULL OUTER JOIN`, Non-Correlated vs Correlated Nesting, `EXCEPT/NOT EXISTS`)
- **Part 4:** Window Functions & 16 Classic Coding Patterns (`ROW_NUMBER` vs `RANK` vs `DENSE_RANK` SVG + Queries `1–16`: 2nd/Nth Salary 3 ways + Correlated Count, Find/Delete Duplicates, Employee > Manager, Top 3 Dept, Running Investor Ledger Sum, 3-Day Rising Streak `LAG`, Latest Record, Share `%` Float Fix, Moving Avg)
- **Part 5:** Transactions, `ACID`, Isolation & Deadlocks (USD 500 Transfer Atomicity/Isolation, Dirty/Non-Repeatable/Phantom Reads, Isolation Levels table, Deadlock sorted lock ordering SVG, Pessimistic `FOR UPDATE` vs Optimistic Version Locks)
- **Part 6:** Indexing, Views, Stored Procedures, Triggers & NoSQL (Clustered vs Non-Clustered Index, Leftmost Prefix, Materialized Views, Real T-SQL Transaction `sp_TransferFunds` Stored Procedure + `AFTER UPDATE` Audit Trigger code & SQL vs NoSQL)
- **Parts 7–8:** Top 25 Crisp Fresher Q&As (`details.qa-card`) + 30-Question Interactive Self-Test Quiz (`SQLDBMS_QUIZ`)

### Cloud Computing — IT Branch (`subjects/cc/`)
- **Subject Hub (`subjects/cc/index.html`):** Registered strictly under the **IT** branch in `index.html`.
- **Unit 1 (`subjects/cc/unit-1.html` + `assets/unit1-interactive.js`):**
  - Clean minimal layout (no analogies, comprehensive formal definitions, monochrome/single-accent technical diagrams).
  - **Part 1:** Recent Trends in Computing — Parallel, Distributed, Cluster, Grid, Utility, Virtualization, Containers/Microservices, Edge/Fog, Serverless/FaaS, Green Computing (`E1.1`)
  - **Part 2:** History & Evolution of Cloud Computing — 1961 Mainframe/Utility → 1972 VM/370 → 1990s VPN/Overcapacity → 1999 SaaS → 2006–2011 AWS/GAE/Azure/NIST → 2013+ Docker/K8s/Serverless/AI (`E2.1`)
  - **Part 3:** Business Drivers for Adopting Cloud Computing — CapEx-to-OpEx shift, Economies of Scale, Elasticity vs. Over/Under-Provisioning, Agility, Global Reach, DR, Focus & 3-Year TCO / Diurnal Elasticity Numericals (`E3.1`–`E3.2`)
  - **Part 4:** Cloud Computing Architecture & Cloud Stack — NIST SP 800-145 Definition & 5 Actors, 5-Layer Cloud Stack + Cross-Cutting Governance Plane, Side-by-Side Traditional On-Premises Comparison & Multi-AZ Parallel Availability Numerical (`E4.1`)
  - **Part 5:** Services Provided at Various Levels — Bare Metal, IaaS, PaaS, FaaS, SaaS, Cross-Cutting IAM/KMS & Shared Responsibility Matrix (`E5.1`)
  - **Part 6:** Migration to Cloud — Assessment, 7 Rs Strategies (`Rehost`, `Replatform`, `Repurchase`, `Refactor`, `Relocate`, `Retire`, `Retain`), 5-Phase Migration Lifecycle, Strangler Fig Incremental Cutover, Offline vs. Online CDC, Risks & 60 TB WAN Transfer Time Numerical (`E6.1`–`E6.2`)
  - **Parts 7–10:** Printable Revision Summary & Quick Sheet, 6 Verified Practice Problems (`P1–P6` Reveal), 16 Ten-Mark Exam Scaffolds (`Q1–Q16`), and 33-Question Interactive Quiz (`25 MCQs + 8 verified numericals`) behind `"Start Unit 1 Quiz"`
- **Unit 2 (`subjects/cc/unit-2.html` + `assets/unit2-interactive.js`):**
  - **Part 0:** Prerequisite Refresher (linking Unit 1 virtualization, layered stack & series vs. parallel availability)
  - **Part 1:** Distributed vs. Cloud Computing & Cloud vs. Cluster vs. Grid Computing — Topologies SVG, 7-axis matrix & Amdahl's Law Speedup Numerical (`E1.1`)
  - **Part 2:** Cloud Properties, NIST Five Essential Characteristics, Statistical Multiplexing SVG, Pros/Cons & 50 TB Data Egress Bill Shock Audit (`E2.1`)
  - **Part 3:** Cloud Service Models (`IaaS`, `PaaS`, `SaaS`, `CaaS`, `FaaS`, `DBaaS`, `XaaS`), Abstraction-vs-Control SVG & IaaS/PaaS/FaaS Cost Break-Even Numerical (`E3.1`)
  - **Part 4:** Deployment Models (`Public`, `Private`, `Community`, `Hybrid`, `Multi-Cloud`), Topologies SVG & Hybrid Cloud Bursting Economics (`E4.1`)
  - **Part 5:** Cloud Service Providers (Regions, AZs, Edge PoPs SVG) & Introduction to AWS, Microsoft Azure & GCP with Cross-Platform Service Matrix & Workload Case (`E5.1`)
  - **Part 6:** Open Cloud Standards (`NIST SP 800-145/500-292`, `DMTF OVF/CIMI`, `SNIA CDMI`, `OGF OCCI`, `OASIS TOSCA/SAML`, `IEEE P2301/2302`, `CNCF OCI/K8s/S3`), Interoperability Stack SVG & Zero-Lock-In Design Case (`E6.1`)
  - **Parts 7–10:** Printable Cheat Sheet, 6 Verified Practice Problems (`P1–P6` Reveal), 16 Ten-Mark Exam Scaffolds (`Q1–Q16`), and 33-Question Interactive Quiz (`25 MCQs + 8 verified numericals`) behind `"Start Unit 2 Quiz"`
- **Unit 3 (`subjects/cc/unit-3.html` + `assets/unit3-interactive.js`):**
  - **Part 0:** Prerequisite Refresher (linking Units 1–2 IaaS boundary, multiplexing & Availability Zones)
  - **Part 1:** IaaS & Compute/Storage Cloud Architecture — API Gateway, Placement Scheduler, IMDS (`169.254.169.254`), Distributed Storage Ring SVG & Host VM Capacity Numerical (`E1.1`)
  - **Part 2:** Virtualization Approaches, Hypervisors, Machine Images & Resource Virtualization — CPU Rings, Full/Para/VT-x/Containers, Type-1 vs Type-2 SVG, `GVA->GPA->HPA`/EPT/Ballooning/VXLAN & Live Migration Freeze Pause Numerical (`E2.1`)
  - **Part 3:** Provisioning Servers, Storage, Network & VMs — IaC Pipeline SVG, CoW cloning, `cloud-init`, VPC Subnets/Security Groups/NACLs & Thin Provisioning Overcommit Numerical (`E3.1`)
  - **Part 4:** Data Storage & Storage as a Service (`STaaS`) — Block vs File vs Object SVG, 11-nines durability & 3× Replication vs `(10,4)` Erasure Coding Disk Savings Numerical (`E4.1`)
  - **Part 5:** Provider Case Study — AWS (`Nitro/EC2 Spot/EBS gp3/S3`), GCP (`KVM Live Migration/Custom/PD/GCS`) & Azure (`Fault-Update Domains/Ultra Disk/Blob`) + Cost Optimization Numerical (`E5.1`)
  - **Parts 6–9:** Printable Cheat Sheet, 6 Verified Practice Problems (`P1–P6` Reveal), 16 Ten-Mark Exam Scaffolds (`Q1–Q16`), and 33-Question Interactive Quiz (`25 MCQs + 8 verified numericals`) behind `"Start Unit 3 Quiz"`
- **Unit 4 (`subjects/cc/unit-4.html` + `assets/unit4-interactive.js`):**
  - **Part 0:** Prerequisite Refresher (linking Units 1–3 IaaS boundary, Nitro VMs, and storage/VPC abstractions)
  - **Part 1:** PaaS & Service-Oriented Architecture (`SOA`) — PaaS vs IaaS Stack & ESB Architecture SVG, 4 PaaS Flavors, SOA vs Microservices Matrix & Sequential vs Parallel ESB Latency Numerical (`E1.1`)
  - **Part 2:** Cloud Platform & Application Management & Pricing Models — Git Buildpacks, 12-Factor Rules, Blue-Green vs Canary Releases, Fixed/Metered/Freemium Pricing & Dyno vs Metered Auto-Scale Numerical (`E2.1`)
  - **Part 3:** Provider Overviews — Google App Engine (Standard vs Flex), PythonAnywhere, DigitalOcean (Droplets/App Platform/Spaces/DOKS), Abstraction Ladder SVG & Workload Matching Case (`E3.1`)
  - **Part 4:** Software as a Service (`SaaS`) & Multi-Tenancy — Syllabus `(PaaS)` Typo Clarification, Silo vs Bridge vs Pool with RLS Diagram SVG & 1,000-Tenant Cost Reduction Numerical (`E4.1`)
  - **Part 5:** Web Services on Cloud & API Gateways — SOAP/WSDL, REST/OpenAPI, GraphQL, gRPC HTTP/2+Protobuf, Cloud API Gateway Architecture SVG & Protocol Wire Bandwidth Numerical (`E5.1`)
  - **Parts 6–9:** Printable Cheat Sheet, 6 Verified Practice Problems (`P1–P6` Reveal), 16 Ten-Mark Exam Scaffolds (`Q1–Q16`), and 33-Question Interactive Quiz (`25 MCQs + 8 verified numericals`) behind `"Start Unit 4 Quiz"`
- **Unit 5 (`subjects/cc/unit-5.html` + `assets/unit5-interactive.js`):**
  - **Part 0:** Prerequisite Refresher (linking Units 1–4 availability math, CapEx/OpEx & hybrid tenancy boundaries)
  - **Part 1:** Cloud Service Management, SLAs (`SLI`/`SLO`/`SLA`/`Error Budget`), Billing & FinOps (`Showback`/`Chargeback`) — Governance Loop SVG & SLA Breach Credit Numerical (`E1.1`)
  - **Part 2:** Hardware Scaling & Economies of Scale ("Benefitting Enormously") — Stepped vs. Elastic SVG, Berkeley 5–7× Economics, Compute/Data/Queue Scalability & Fixed-vs-Elastic Numerical (`E2.1`)
  - **Part 3:** Managing Data (`ACID`/`BASE`/Sharding/Envelope KMS/Data Gravity), Looking at Data (Telemetry Trio + ELT Warehouses) & Choosing Private vs. Public Clouds — Break-Even VM Numerical (`E3.1`)
  - **Part 4:** Overview of Security & Trust in Cloud — Zero-Trust Defense Architecture SVG, Confidential Computing Enclaves, BYOK HSM Custody, IMDSv2 & `SOC 2`/`ISO 27001` Attestations (`E4.1`)
  - **Part 5:** Sustainability Issues with Cloud Computing — Power Flow PUE SVG, GPU Thermal Density, Water (`WUE`), Scope 3 E-Waste, FinOps=GreenOps & PUE `2.0->1.12` Carbon Numerical (`E5.1`)
  - **Parts 6–9:** Printable Cheat Sheet, 6 Verified Practice Problems (`P1–P6` Reveal), 16 Ten-Mark Exam Scaffolds (`Q1–Q16`), and 33-Question Interactive Quiz (`25 MCQs + 8 verified numericals`) behind `"Start Unit 5 Quiz"`
- **Complete One-Go Exam Summary (`subjects/cc/summary.html` + `assets/summary-interactive.js`):**
  - Clean minimal monochrome + single-accent layout with a **responsive collapsible side panel on desktop & mobile** (`site_sidebar`), deep scannable bullet coverage across Units 1–5 suitable even for first-time learners (`6,554` words), **16 inline SVG architecture diagrams**, **20 comparison matrices**, 12-formula Numerical Playbook, 10-Mark Exam Answer Blueprint, and 15 Active Recall cards (`Reveal All` / `Hide All`).
- **Complete Official Verbatim Syllabus (`subjects/cc/syllabus.html` + `assets/syllabus-interactive.js`):** Word-for-word 5-unit syllabus (`U1`–`U5`), with copy-ready verbatim transcript block, `cc_syl_done` revision tracker, Print/PDF formatting, annotation support (`Alt+A`), and direct chapter & summary jump links.

### Internet of Things (IoT) — IT & AI Branches (`subjects/iot/`)
- **Subject Hub (`subjects/iot/index.html`):** Registered under both **IT** and **AIDS** branches in `index.html` with dynamic `?branch=` breadcrumb rewriting.
- **Unit 1 (`subjects/iot/unit-1.html` + `assets/unit1-interactive.js`):**
  - Built in the Cloud Computing (`CC`) format: clean monochrome + single-accent layout (`--accent`), beginner-friendly plain English without boxed analogies or multi-colored callout cards, rich unboxed formal definitions, `.metric-block` equations, `.exam-notes` 10-mark strategy footers, 6-topic completion tracker (`iot_u1_done`), and desktop/mobile collapsible side panel (`site_sidebar`).
  - **Unit Overview:** Syllabus map, Essential Hardware Terms & Units reference (`Analog/Digital`, `ADC`, `GPIO`, `V/mA/mAh`, `MCU vs. SBC`), and Standard Unit 1 Quantitative Formulas.
  - **Part 1:** Introduction to IoT, 7 Core Characteristics, Physical vs. Logical Design & Smart Streetlight Closed-Loop Case (`E1.1` + `Fig 1.1` SVG).
  - **Part 2:** IoT Architectural Overview — 3-Layer, 5-Layer & Cisco 7-Level Models, Edge vs. Cloud Filtering & `86.40 GB -> 28.80 MB` (`99.97%` savings) Numerical (`E2.1` + `Fig 2.1` SVG).
  - **Part 3:** IoT Design Principles, 4 Needed Technical Capabilities, Signed Dual-Bank OTA & Battery Duty-Cycling Numerical (`2.95 days -> 170.38 days`, `E3.1` + `Fig 3.1` SVG).
  - **Part 4:** Real-World IoT Applications across 7 Domains (Smart Home, City, Precision Agriculture, IoMT Healthcare, Smart Grid AMI, RFID Cold-Chain, IIoT) + Smart Greenhouse Case (`E4.1` + `Fig 4.1` SVG).
  - **Part 5:** Sensing & Actuation — Transducers, Active/Passive & Analog/Digital Sensors, Accuracy vs. Precision, Actuators & Drivers, Nyquist Sampling & 10-bit vs. 12-bit ADC Numerical (`4.88 mV` vs. `0.81 mV`, `E5.1` + `Fig 5.1` SVG).
  - **Part 6:** IoT vs. Wireless Sensor Networks (WSN) — Multi-hop Local Sink vs. Bidirectional Global IP Cloud, 9-Axis Comparison Matrix & Forest WSN vs. City Grid Case (`E6.1` + `Fig 6.1` SVG).
  - **Parts 7–10:** Printable Cheat Sheet (6 cards), 6 Verified Reveal Practice Problems (`P1–P6`), 16 Ten-Mark Exam Scaffolds (`Q1–Q16`), and 33-Question Interactive Quiz (`25 MCQs + 8 verified numericals`) behind `"Start Unit 1 Quiz (33 Questions)"`.
- **Unit 2 (`subjects/iot/unit-2.html` + `assets/unit2-interactive.js`):**
  - **Part 0:** Prerequisite Refresher (linking Unit 1 transducers, ADC bit quantization, Nyquist rate & GPIO driver + flyback rules).
  - **Part 1:** Motion Sensors — GPS/GNSS, indoor UWB/BLE, MEMS Accelerometer tilt, Magnetometer azimuth, Gyroscope drift & 9-DOF IMU Complementary Fusion Numerical (`30.00°`, `13.02°`, `30.0°` drift, `E1.1` + `Fig 1.1` SVG).
  - **Part 2:** Environmental Sensors — NTC, PT100 RTD, Type-K Thermocouple, LM35/DS18B20, Capacitive `%RH` Humidity & MEMS Barometer + PT100 (`130.8 Ω`) & Altitude (`400 m`) Numerical (`E2.1` + `Fig 2.1` SVG).
  - **Part 3:** Chemical Sensors — Water Quality (`pH`, `TDS/EC`, `Turbidity NTU`, `DO`) & Gas Detection (`MQ MOS`, `Electrochemical`, `NDIR`) + Divider & Heater Drain Numerical (`R_0=40k`, `R_s=2.5k`, `12.5 hrs`, `pH 4 = +177.48 mV`, `E3.1` + `Fig 3.1` SVG).
  - **Part 4:** Physical Sensors — Proximity (`Ultrasonic`, `Inductive`, `Capacitive`, `Laser ToF`), Smoke (`Photoelectric` vs. `Ionization`), Water Level & Reed Switches + Ultrasonic Tank Volume Numerical (`85 cm` gap, `115 cm / 57.5%`, `2,300 L`, `E4.1` + `Fig 4.1` SVG).
  - **Part 5:** Perception Sensors — Optical (`LDR`, `Photodiode/BH1750`, `CMOS`), Infrared (`PIR Fresnel`, `38 kHz Active IR`, `Thermopile`) & Auditory Microphones + LDR Dusk/Noon Divider Numerical (`1.00 V` vs. `3.00 V`, `E5.1` + `Fig 5.1` SVG).
  - **Part 6:** IoT Actuators — DC Motor + H-Bridge, Servo `50 Hz PWM`, Stepper Microstepping, Linear Lead-Screw Actuator, Relays (`EMR COM/NO/NC` vs. `SSR`) & Solenoids + Flyback Diode Math (`400` pulses/90°, `7.5%` duty, `7.20 V`, `E6.1` + `Fig 6.1` SVG).
  - **Parts 7–10:** Printable Cheat Sheet (6 cards), 6 Verified Reveal Practice Problems (`P1–P6`), 16 Ten-Mark Exam Scaffolds (`Q1–Q16`), and 33-Question Interactive Quiz (`25 MCQs + 8 verified numericals`) behind `"Start Unit 2 Quiz (33 Questions)"`.
- **Unit 3 (`subjects/iot/unit-3.html` + `assets/unit3-interactive.js`):**
  - **Part 0:** Prerequisite Refresher (linking Units 1–2 communication vs. data protocol separation, WSN IP bridges & telemetry budgets).
  - **Part 1:** Basics of Networking — Star vs. Mesh Topologies, `TCP` vs. `UDP`, `IPv4` vs. `IPv6`, and `6LoWPAN` compression + single-frame `250 kbps` TX time Numerical (`87.5%` header savings, `3.39 ms`, `E1.1` + `Fig 1.1` SVG).
  - **Part 2:** Devices & Gateways — RFC 7228 Classes `0/1/2`, 6 Smart Gateway roles (Translation, TLS Offload, Edge Rules, Offline Buffering, Aggregation, OTA Cache) & `24-hr` `50-node` `36.86 MB` Flash Buffer Numerical (`E2.1` + `Fig 2.1` SVG).
  - **Part 3:** Communication Protocols — `NFC` (`13.56 MHz`), `BLE` (`GATT` / Channels 37–39), `Wi-Fi`, `ZigBee` (`802.15.4` Mesh), and `LoRaWAN` (`CSS SF7–SF12` / Classes A–C) + EU868 `1%` duty-cycle limit Numerical (`600` SF7 vs. `24` SF12 pkts/hr, `E3.1` + `Fig 3.1` SVG).
  - **Part 4:** Data Protocols — `MQTT` (`QoS 0/1/2`, `LWT`, `2 B` header), `AMQP` (Exchanges/Queues), `CoAP` (`UDP REST`, `4 B` header, `CON/NON/Observe`), and `XMPP` (`XML`/`EXI`) + `MQTT` vs. `HTTP` `90.0%` Bandwidth Savings Numerical (`E4.1` + `Fig 4.1` SVG).
  - **Part 5:** Machine-to-Machine (`M2M`) — ETSI 3-Domain Model, Vertical Silos vs. Horizontal IoT Cloud & `1.44 GB -> 57.6 MB` (`96.0%` savings) Cellular Batching Numerical (`E5.1` + `Fig 5.1` SVG).
  - **Part 6:** Interoperability in IoT — Technical, Syntactic, Semantic (`W3C WoT`, `IPSO 3303`, `oneM2M`, `Matter`) & Organizational tiers + Multi-Vendor ICU Fix Case (`E6.1` + `Fig 6.1` SVG).
  - **Parts 7–10:** Printable Cheat Sheet (6 cards), 6 Verified Reveal Practice Problems (`P1–P6`), 16 Ten-Mark Exam Scaffolds (`Q1–Q16`), and 33-Question Interactive Quiz (`25 MCQs + 8 verified numericals`) behind `"Start Unit 3 Quiz (33 Questions)"`.
- **Unit 4 (`subjects/iot/unit-4.html` + `assets/unit4-interactive.js`):**
  - **Part 0:** Prerequisite Refresher (linking Units 1–3 MCU vs. SBC boundary, `5 V`/`3.3 V` GPIO limits & `HTTP` REST bandwidth vs. `MQTT`).
  - **Part 1:** Introduction to Arduino Programming — ATmega328P Architecture, `setup()`/`loop()` Lifecycle, Digital I/O & `8-bit` `490 Hz` PWM + LED Resistor (`200 Ω` / `220 Ω`) & PWM (`60.0%` / `3.00 V`) Numerical (`E1.1` + `Fig 1.1` SVG).
  - **Part 2:** Integration of Sensors & Actuators with Arduino — `10-bit` ADC (`0–1023`), `HC-SR04` `pulseIn()`, `I2C`/`SPI`, `L298N` H-Bridge, Relay Optocouplers & `DHT11`/`LCD` + `ADC 768` (`3.75 V`) & `1,500 µs` (`25.5 cm`) Numerical (`E2.1` + `Fig 2.1` SVG).
  - **Part 3:** Introduction to Raspberry Pi — Broadcom `BCM2711` Quad-Core SoC, `Raspberry Pi OS`, MicroSD `EXT4` Boot, Headless SSH/VNC & `40-Pin` `3.3 V` GPIO Header + `5 V -> 3.00 V` Voltage Divider Numerical (`2.2 kΩ / 3.3 kΩ`, `E3.1` + `Fig 3.1` SVG).
  - **Part 4:** Implementation of IoT Systems & Connecting RPi to the Internet — `eth0`/`wlan0`, `wpa_supplicant`/`nmcli`, DHCP vs. Static IP, `NTP` Clock Sync, SSH/SFTP & 30-Day Local Flash Budget (`411.84 MB`, `E4.1` + `Fig 4.1` SVG).
  - **Part 5:** Running Python Programs on Raspberry Pi — `gpiozero`, `venv`, `smbus2`/`spidev`, `ADS1115` `16-bit` I2C ADC, `Flask` & `systemd` Auto-Start Services + `ADS1115 16,000` (`2.00 V`) & `0.10%` CPU Duty Numerical (`E5.1` + `Fig 5.1` SVG).
  - **Part 6:** Connecting with Server Components — Request-Response Client-Server Architecture, Stateless REST Principles, HTTP Verbs (`GET/POST/PUT/DELETE`), JSON Payloads, Status Codes & API Auth + `99.92%` REST Bandwidth Savings (`17.28 MB/d -> 14.40 KB/d`) Numerical (`E6.1` + `Fig 6.1` SVG).
  - **Parts 7–10:** Printable Cheat Sheet (6 cards), 6 Verified Reveal Practice Problems (`P1–P6`), 16 Ten-Mark Exam Scaffolds (`Q1–Q16`), and 33-Question Interactive Quiz (`25 MCQs + 8 verified numericals`) behind `"Start Unit 4 Quiz (33 Questions)"`.
- **Unit 5 (`subjects/iot/unit-5.html` + `assets/unit5-interactive.js`):**
  - **Part 0:** Prerequisite Refresher (linking Units 1–4 edge filtering, sleep duty cycling & REST/MQTT pipelines to SDN and Industry 4.0).
  - **Part 1:** Introduction to SDN — Decoupled Control vs. Data Planes, Central Controller, Northbound REST & Southbound OpenFlow (`Packet-In/FlowMod`) + Setup Latency (`2.9 ms` vs. `0.4 ms`) & Control Overhead (`0.24%`) Numerical (`E1.1` + `Fig 1.1` SVG).
  - **Part 2:** Cloud Architectures for IoT & Everything as a Service (`XaaS`) — 5 Cloud Ingestion Stages, Device Shadow, Edge–Fog–Cloud Stack & `IaaS/PaaS/SaaS/SenaaS/DaaS/AaaS` + `98.75%` Fog WAN Bandwidth Saved (`1,728.0 GB/d -> 21.6 GB/d`) Numerical (`E2.1` + `Fig 2.1` SVG).
  - **Part 3:** Energy Efficiency, `QoS` & `QoE` — Cross-Layer Power Conservation, Objective QoS Metrics (`Latency`, `Jitter`, `PDR`), Subjective `QoE` (`MOS 1–5`) + `38.74x` Sleep Battery Gain (`161.42 d`) & `99.5%` PDR Numerical (`E3.1` + `Fig 3.1` SVG).
  - **Part 4:** Unstructured vs. Structured Data Storage, Searching & Data Analytics — SQL/Time-Series vs. S3 Object Lakes, Time B-Tree/Geohash Search, Stream vs. Batch & 4 Analytics Tiers + `648.0 MB` Structured vs. `9.00 GB` Unstructured (`13.89x`) Numerical (`E4.1` + `Fig 4.1` SVG).
  - **Part 5:** Introduction to Industry 4.0 & Industrial IoT (`IIoT`) — Revolutions 1.0–4.0, 9 Pillars, Digital Twins, Consumer IoT vs. `IIoT` (`OPC UA`/`Modbus`/`TSN`) + CNC `OEE` (`68.4%`) Numerical (`E5.1` + `Fig 5.1` SVG).
  - **Part 6:** IIoT Applications Across 6 Domains — Factories & Assembly Lines, Food Cold-Chain (`HACCP`), Healthcare (`IoMT`), Power Plants (`PMU`), Inventory & CNN Vision QC, Plant Safety (`H2S`/UWB) & OT Zero-Trust + `3.0-Month` ROI Payback Numerical (`USD 120,000/yr` net, `E6.1` + `Fig 6.1` SVG).
  - **Parts 7–10:** Printable Cheat Sheet (6 cards), 6 Verified Reveal Practice Problems (`P1–P6`), 16 Ten-Mark Exam Scaffolds (`Q1–Q16`), and 33-Question Interactive Quiz (`25 MCQs + 8 verified numericals`) behind `"Start Unit 5 Quiz (33 Questions)"`.
- **Complete One-Go Exam Summary (`subjects/iot/summary.html` + `assets/summary-interactive.js`):**
  - Self-contained one-page pre-exam synthesis spanning **Units 1–5** in beginner-friendly bullet points, **10 inline SVG diagrams**, **9 comparison tables**, **12 verified numerical formula templates**, a **4-step 10-mark exam writing blueprint**, **15 active recall cards** (`Reveal All` / `Hide All` + Print/PDF auto-expand), `iot_sum_done` unit review tracker, dynamic `?branch=` linking, and responsive desktop/mobile collapsible sidebar (`site_sidebar`).
- **Complete Official Verbatim Syllabus (`subjects/iot/syllabus.html` + `assets/syllabus-interactive.js`):** Word-for-word 5-unit syllabus exactly as shared (`U1`–`U5`), with copy-ready verbatim transcript block, `iot_syl_done` revision tracker, Print/PDF formatting, annotation support (`Alt+A`), and direct chapter & PYQ jump links.
- **Solved University PYQs (`subjects/iot/pyq.html` + `assets/pyq-interactive.js`):**
  - Complete 10-mark exam solutions for **13 Previous Year University Questions** explicitly tagged with syllabus unit labels (`(Unit 1)` through `(Units 3, 4 & 5)`), backed by **11 inline monochrome+accent SVG diagrams** (including LoRaWAN layers/MAC frame format, ETSI + 6 canonical M2M/IoT levels, ZigBee ZC/ZR/ZED mesh, SDN energy routing, Analytics ladder, and an Arduino UNO + breadboard `10 kΩ` DHT11 temperature circuit + C++ sketch), structured comparison tables, `iot_pyq_done` progress tracking, unit-by-unit filtering, and code-copy buttons.

### Data Science & Analytics — IT Branch (`subjects/dsa/`)
- **Subject Hub (`subjects/dsa/index.html`):** Registered strictly under the **IT** branch in `index.html`.
- **Unit 1 (`subjects/dsa/unit-1.html` + `assets/unit1-interactive.js`):**
  - **Part 0:** Bits, Bytes, Nibbles, Decimal/Binary/Octal/Hex conversions (`E0.1`–`E0.2`)
  - **Part 1:** Integer Representation — Unsigned, Sign-Magnitude, 1's &amp; 2's Complement, Overflow Detection &amp; Big/Little-Endian (`E1.1`–`E1.2`)
  - **Part 2:** Floating-Point Representation — Fixed-Point limits, IEEE 754 Single (32-bit) &amp; Double (64-bit), Special Values (`±∞`, `NaN`, Subnormal), Precision Pitfalls (`E2.1`–`E2.2`)
  - **Part 3:** Character Sets &amp; Encodings — ASCII, Extended ASCII / Mojibake, Unicode Code Points, UTF-8 / UTF-16 / UTF-32 Comparison &amp; Bit Packing (`E3.1`–`E3.2`)
  - **Part 4:** Data Storage Types — Binary vs. Text Storage &amp; Computer Memory Hierarchy (`E4.1`–`E4.2`)
  - **Part 5:** Storage Hardware — Magnetic (HDD/Tape, Seek + Rotation + Transfer), Optical (CD/DVD/Blu-ray laser physics), Flash SSD (NAND SLC–QLC, Write Amplification, Wear Leveling, TRIM) (`E5.1`–`E5.2`)
  - **Part 6:** File Formats — CSV/TSV, JSON/JSONL, XML, Avro/Protobuf vs. Columnar Parquet/ORC (Column Pruning + Predicate Pushdown) &amp; HDF5 (`E6.1`–`E6.2`)
  - **Part 7:** Data Encoding (RLE, Dictionary, Delta, Base64 + Label/One-Hot/Target Feature Encoding) &amp; Data Aggregation (Split–Apply–Combine, Distributive/Algebraic/Holistic aggregates, Rolling Windows, Mean-of-Means Trap) (`E7.1`–`E7.2`)
  - **Parts 8–11:** Printable Cheat Sheet + Verified Python Reference Code, 6 Reveal Practice Problems (`P1–P6`), 18 Ten-Mark Exam Scaffolds (`Q1–Q18`), and 33-Question Quiz (`25 MCQs + 8 verified numericals`) behind `"Start Quiz"`
- **Unit 2 (`subjects/dsa/unit-2.html` + `assets/unit2-interactive.js`):**
  - **Part 0:** Prerequisite Refresher (linking Unit 1 formats/encodings/aggregations to Population vs. Sample & Hypotheses, `E0`)
  - **Part 1:** History & Evolution of Data Science (Tukey 1962 → KDD 1989 → Cleveland 2001 → Conway 2010 → Big Data/Deep Learning/GenAI) & Taxonomy (4 Analytics Maturity Levels + DS vs. DA vs. DE vs. MLE Venn Roles, `E1.1`–`E1.2`)
  - **Part 2:** Objectives & Industry Applications, 5 Data-Driven Business Models (Data-as-a-Service, Insights-as-a-Service, Analytics-Enabled Platform, AI Product, Free-for-Data/Ads), Data Monetization (Direct/Indirect) & 6 Core Challenges (Garbage-In/Garbage-Out, Silos, Leakage, Cold Start, Drift, GDPR/DPDP Privacy), Analytics ROI (`E2.1`–`E2.2`)
  - **Part 3:** Analysis vs. Reporting (Car Dashboard Speedometer vs. Mechanic Engine Check, Funnel Conversion & Diagnostic Drill-Downs, KPI & Vanity Metric Traps, `E3.1`–`E3.2`)
  - **Part 4:** Data Sources (Internal/External/Primary/Secondary), Data Collection (APIs, Web Scraping, IoT Sensors, Logs, Surveys & Sampling Bias) & Feature Extraction (Temporal/Cyclical, Domain Ratios, Bag of Words & TF-IDF, `E4.1`–`E4.2`)
  - **Part 5:** Types of Variables — Qualitative vs. Quantitative (Discrete/Continuous), Stevens' 4 NOIR Measurement Scales (Nominal, Ordinal, Interval, Ratio), Modeling Roles (Predictor `X`, Target `Y`, Control, Confounder) & Simpson's Paradox (`E5.1`–`E5.2`)
  - **Part 6:** Design of Experiments (DoE) — 3 Pillars (Randomization, Replication, Blocking), CRD vs. RCBD vs. `2^k` Factorial, A/B Testing (`H₀`/`H₁`, Type I `α`, Type II `β`, Power `1−β`, MDE `Δ`, Sample Size Formula `n = 2·((Zα/2 + Zβ)·σ/Δ)²`, Two-Proportion Z-Test & Failure Modes, `E6.1`–`E6.2`)
  - **Parts 7–10:** Printable Cheat Sheet + Verified Python Reference Code, 6 Reveal Practice Problems (`P1–P6`), 18 Ten-Mark Exam Scaffolds (`Q1–Q18`), and 33-Question Quiz (`25 MCQs + 8 verified numericals`) behind `"Start Quiz"`
- **Unit 3 (`subjects/dsa/unit-3.html` + `assets/unit3-interactive.js`):**
  - **Part 0:** Prerequisite Refresher (linking Units 1–2 + Mean, Median, Quartiles `Q₁/Q₃`, `IQR`, Variance & SD, `E0`)
  - **Part 1:** Data Operations — Relational Merge Joins (Inner/Left/Right/Outer), Reshape (`melt`/`stack`), Pivot vs. `pivot_table()`, Aggregation, Mapping (`map`/`replace`), Feature & Training Augmentation (SMOTE/Leakage rule), and Binning (Equal-Width vs. Equal-Frequency Quantiles vs. Domain Cutoffs, `E1.1`–`E1.2`)
  - **Part 2:** Dealing with Anomalies I — Curse of Dimensionality (Feature Selection vs. PCA), Zero/Near-Zero Variance Thresholding, and Outlier Detection/Handling (Tukey IQR Fences, Standard Z-Score Masking Trap, Modified Z-Score/MAD, Winsorization, `E2.1`–`E2.2`)
  - **Part 3:** Dealing with Anomalies II — Missing Value Mechanisms (`MCAR`/`MAR`/`MNAR`, Median/Mean/Interpolation/KNN Imputation), Feature Scaling (Min-Max, Z-Score, Robust, MaxAbs) & Translation (`x' = x + c`, Variance invariance & Positive Log-Offset Shift, `E3.1`–`E3.2`)
  - **Part 4:** Real-World Case Studies — Open Govt. Data (`data.gov.in` NDSAP OGD cleaning pipeline: spelling alignment, removing `"Total"` summary rows) & Kaggle Competitions (Public vs. Private Leaderboard, Leak-Free Train/Test Scaling & `np.log1p`, `E4.1`–`E4.2`)
  - **Part 5:** Introduction to Python Libraries — `NumPy` (`ndarray`, vectorization, broadcasting, `axis=0/1`), `Pandas` (`Series`, `DataFrame`, inclusive `loc` vs. exclusive `iloc`), and `Matplotlib` (`Figure`/`Axes` OO API plots, `E5.1`–`E5.2`)
  - **Parts 6–9:** Printable Cheat Sheet + Verified NumPy/Pandas Python Reference Code, 6 Reveal Practice Problems (`P1–P6`), 18 Ten-Mark Exam Scaffolds (`Q1–Q18`), and 33-Question Quiz (`25 MCQs + 8 verified numericals`) behind `"Start Quiz"`
- **Unit 4 (`subjects/dsa/unit-4.html` + `assets/unit4-interactive.js`):**
  - **Part 0:** Prerequisite Refresher (linking Units 2–3 + Cleveland–McGill visual accuracy channels & Truncated Y-axis lie derivation, `E0`)
  - **Part 1:** Data Analytics Methods — Single-Variate (Mean/Median Skewness & Kurtosis), Bivariate (Covariance, Pearson `r`, `R²`, OLS Trendlines), and Multi-Variate Analysis (Heatmaps/Multicollinearity, PCA, Small Multiples, `E1.1`–`E1.2`)
  - **Part 2:** Comparison, Distribution & Composition Charts — Bar & Column, Histogram vs. Pareto (80/20 Cumulative %), Line & Trend lines, Area/Stacked Area, Pies & Donuts (`E2.1`–`E2.2`)
  - **Part 3:** Relationship, Distribution & Hierarchy Charts — Scatter & Bubble (`r ∝ √Z` vs radius lie), Box & Whisker (`5-number summary`), Tree Maps & Sunbursts (`E3.1`–`E3.2`)
  - **Part 4:** Specialized Business & Financial Charts — Waterfall (Bridge), Funnel Drop-Offs, Radar (Spider) & Stock OHLC Candlesticks + Complete 17-Chart Selection Matrix (`E4.1`–`E4.2`)
  - **Part 5:** Introduction to Power BI (Power Query M, Star Schema, VertiPaq Import vs. DirectQuery, Dynamic DAX Measures vs. Columns) & Tableau (Dimensions vs. Measures, Blue Discrete vs. Green Continuous Pills, Shelves/Marks, LOD `FIXED/INCLUDE/EXCLUDE`, `.hyper` Extracts, `E5.1`–`E5.2`)
  - **Parts 6–9:** Printable Cheat Sheet + Verified Python Reference Code, 6 Reveal Practice Problems (`P1–P6`), 18 Ten-Mark Exam Scaffolds (`Q1–Q18`), and 33-Question Quiz (`25 MCQs + 8 verified numericals`) behind `"Start Quiz"`
- **Unit 5 (`subjects/dsa/unit-5.html` + `assets/unit5-interactive.js`):**
  - **Part 0:** Prerequisite Refresher (linking Units 1 & 3 + Ingestion Throughput & Daily Storage Sizing, `E0`)
  - **Part 1:** Overview of Data Engineering Architecture — OLTP vs. Data Warehouse vs. Data Lake vs. Lakehouse (Schema-on-Write vs. Schema-on-Read & Delta/Iceberg ACID), Lambda vs. Kappa, and Bronze/Silver/Gold Medallion Architecture (`E1.1`–`E1.2`)
  - **Part 2:** Establishing Data Pipelines — ETL vs. ELT, Staging, Dependency Orchestration, Idempotency & SLA Bottleneck analysis (`E2.1`–`E2.2`)
  - **Part 3:** Data Streams — Bounded vs. Unbounded, Event vs. Processing Time, Watermarks, Tumbling/Sliding/Session Windows, At-Most/At-Least/Exactly-Once Delivery, Backpressure & RF Storage Sizing (`E3.1`–`E3.2`)
  - **Part 4:** Tracking Change — Change Data Capture (Query Polling, Triggers, WAL Log-Based CDC / Debezium) & Kimball Slowly Changing Dimensions (SCD Types 0–4 with Surrogate Keys, `E4.1`–`E4.2`)
  - **Part 5:** Introduction to Apache Stack — Apache NiFi (`FlowFiles`, Backpressure, Data Provenance), Apache Kafka (Topics, Partitions, Consumer Groups, KRaft), Apache Spark (`RDD`/DataFrames, Catalyst RAM DAG, Lazy Evaluation) & Apache Airflow (Python DAGs, Operators, Orchestrator vs. Compute rule, `E5.1`–`E5.2`)
  - **Parts 6–9:** Printable Cheat Sheet + Verified Python Reference Code, 6 Reveal Practice Problems (`P1–P6`), 18 Ten-Mark Exam Scaffolds (`Q1–Q18`), and 33-Question Quiz (`25 MCQs + 8 verified numericals`) behind `"Start Quiz"`
- **Complete Official Verbatim Syllabus (`subjects/dsa/syllabus.html` + `assets/syllabus-interactive.js`):** Word-for-word 5-unit syllabus (`U1`–`U5`), with copy-ready verbatim transcript block, `dsa_syl_done` revision tracker, Print/PDF formatting, annotation support (`Alt+A`), and direct chapter & quiz jump links.

### Cryptography & Network Security — Subject Hub (`subjects/cns/index.html`)
- Live unit completion meters aggregated from browser `localStorage`, direct unit launchers preserving `?branch=`, and one-click access to the Complete Revision Summary and Official Verbatim Syllabus.

### Cryptography & Network Security — Official Verbatim Syllabus (`subjects/cns/syllabus.html` + `assets/syllabus-interactive.js`)
- Word-for-word 5-unit syllabus (`U1`–`U5`) with dynamic branch breadcrumb/switcher (`IT`, `CSE`, `AIDS`), copy-ready verbatim transcript block, `cns_syl_done` revision tracker, Print/PDF formatting, annotation support (`Alt+A`), and direct chapter & summary jump links.

### Cryptography & Network Security — Complete Revision Summary (`subjects/cns/summary.html` + `assets/summary-interactive.js`)
- **Bullet-first complete revision across Units 1–5** (~13.3%–14.4% concise target length per unit; 100% concept & formula coverage verified against all source pages in `subjects/cns/_meta/COVERAGE.md`).
- **5 Selected Representative Numericals per Unit** (25 worked capsules) + all **81 10-Mark Exam Bank Scaffold Links** (`Q1–Q9` in U1; `Q1–Q18` in U2–U5).
- **10 Cross-Unit Master Sections:** Master Formula & Constants Sheet (`#master-formulas`), Master Comparison Tables (`#master-comparisons`), Algorithms at a Glance (`#master-algorithms`), Attacks & Failure Catalogue (`#master-attacks`), Protocol Flow One-Liners (`#master-flows`), Cross-Unit Connections Map SVG (`#master-connections`), Glossary A–Z & Acronyms (`#master-glossary`), Complete Diagram Index listing all **56 SVG figures** (`#master-diagrams`), 18 Interactive Rapid-Fire Recall Cards (`#master-recall`), and persistent Last-Minute Exam Checklist (`#master-checklist`).

### Cryptography & Network Security — Unit 1 (`subjects/cns/unit-1.html` + `assets/unit1-interactive.js`)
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

### Cryptography & Network Security — Unit 2 (`subjects/cns/unit-2.html` + `assets/unit2-interactive.js`)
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

### Cryptography & Network Security — Unit 3 (`subjects/cns/unit-3.html` + `assets/unit3-interactive.js`)
- **Unit Overview & Roadmap:** Syllabus-to-part mapping, study order, live progress bar, consistent notation box
- **Part 0:** Prerequisite Refresher (links to Units 1 & 2, subgroup order `g = h^((p-1)/q) mod p`, `E0`)
- **Part 1:** Message Authentication, MACs, HMAC & CMAC (`ipad = 0x36`, `opad = 0x5C`, length-extension defense, CBC-MAC variable-length forgery, `E1`–`E3`)
- **Part 2:** Hash Functions & Cryptographic Hash Functions (Preimage/2nd-Preimage/Collision properties & hierarchy, Birthday Paradox `1.177·2^(n/2)`, Merkle-Damgård padding boundary trap, `E4`–`E6`)
- **Part 3:** Secure Hash Algorithm (MD5 → SHA-1 → SHA-224/256/384/512 → SHA-3/Keccak Sponge, `Ch`/`Maj`/`Σ₀`/`Σ₁` single-round compression trace, `E7`–`E9`)
- **Part 4:** Digital Signatures (5 properties, Direct vs. Arbitrated signatures, MAC vs. Digital Signature, RSA, ElGamal, Schnorr, Hash-then-Sign & Sign-then-Encrypt, `E10`–`E12`)
- **Part 5:** Digital Signature Standard — DSS / DSA & ECDSA (FIPS 186 parameters, signing/verification & algebraic correctness proof, ephemeral `k`-reuse key recovery, `E13`–`E15`)
- **Part 6:** Symmetric Key Management & Key Exchange (`N(N-1)/2` vs. KDC `N`, Needham-Schroeder 5-step protocol & replay fix, Kerberos overview, Station-to-Station & Perfect Forward Secrecy, `E16`–`E17`)
- **Part 7:** Public-Key Management, Certificates & X.509 PKI (4 public-key schemes, X.509 certificate structure & offline CA check, CRL/OCSP, hybrid Sign+Encrypt key transport, `E18`–`E19`)
- **Part 8:** Unit 3 Printable Revision Cheat Sheet + verified runnable reference snippet
- **Part 9:** 5 Practice Problems (`Reveal`) & 6 Interactive Widgets (Real SHA-256 + Avalanche, HMAC-SHA256, Birthday Strength Calculator, DSA Sign/Verify, `k`-Reuse Key Extractor, Key-Explosion & Protocol Animator)
- **Part 10:** 10-Mark Exam Question Bank (18 collapsible model scaffolds)
- **Part 11:** Unit 3 Interactive Quiz (25 MCQs + 8 fresh verified numericals behind `"Start Quiz"`, hints & retry-wrong mode)

### Cryptography & Network Security — Unit 4 (`subjects/cns/unit-4.html` + `assets/unit4-interactive.js`)
- **Unit Overview & Roadmap:** Syllabus-to-part mapping, OSI/TCP-IP layer attack matrix, study plan, live progress bar
- **Part 0:** Prerequisite Refresher (links to Units 1–3, protocol encapsulation & trust boundaries, `E0`)
- **Part 1:** Sniffers, ARP Poisoning & MAC Flooding (promiscuous NIC, CAM table exhaustion math, DAI + DHCP Snooping, Port Security, `E1`–`E2`)
- **Part 2:** Spoofing & Denial of Service (IP/MAC/Email spoofing, TCP SYN Flood & SYN Cookies, UDP Reflection-Amplification, BCP 38, Slowloris, `E3`–`E4`)
- **Part 3:** DNS Attacks (Cache Poisoning, Kaminsky Attack, DNSSEC `RRSIG`/`DS` trust chain, Port Randomization, DoH/DoT, Hijacking vs. Tunneling, `E5`–`E6`)
- **Part 4:** Session Hijacking & HTTP Attacks (Prediction, Fixation, Sniffing, HTTP Request Smuggling `CL.TE`, CRLF Splitting, Clickjacking & XSS mitigations, `E7`–`E8`)
- **Part 5:** CSRF & SQL Injection (Confused Deputy, Synchronizer Token + `SameSite`, AST boundary failure & Prepared Statements, `E9`–`E10`)
- **Part 6:** Social Engineering & Phishing (Cialdini's 6 triggers, Pretexting/Baiting/Tailgating, Spear/Whaling/Vishing/Smishing/BEC, SPF + DKIM + DMARC, origin-bound FIDO2 WebAuthn, `E11`–`E12`)
- **Part 7:** Side-Channel Attacks (Timing, SPA/DPA Power, Cache Timing/AES-NI, EM/Acoustic, Bellcore RSA-CRT Fault Factorization, Montgomery Ladder, RSA Blinding, `E13`–`E15`)
- **Part 8:** Unit 4 Printable Revision Cheat Sheet + verified defensive reference snippet (`constantTimeEqual` & Prepared Query binder)
- **Part 9:** 5 Practice Problems (`P1`–`P5`, `Reveal`) & 6 Defensive Simulators (Layer-2 DAI/CAM, DDoS/SYN Backlog, DNS Risk/DNSSEC, SQL AST/CSRF Checker, Email Auth/Session Entropy, Side-Channel SPA & Bellcore Fault Lab)
- **Part 10:** 10-Mark Exam Question Bank (18 collapsible model scaffolds)
- **Part 11:** Unit 4 Interactive Quiz (25 MCQs + 8 fresh verified numericals behind `"Start Quiz"`, hints & retry-wrong mode)

### Cryptography & Network Security — Unit 5 (`subjects/cns/unit-5.html` + `assets/unit5-interactive.js`)
- **Unit Overview & Roadmap:** Full syllabus-to-part mapping across all 5 units
- **Part 0:** Prerequisite Refresher (hybrid cryptography linking Units 1–4, `E0`)
- **Part 1:** Application Security & Penetration Testing (SSDLC, STRIDE, SAST vs. DAST, 5-phase Pentest lifecycle, Rules of Engagement, Black/Gray/White Box, VA vs. Pentest, `E1`–`E2`)
- **Part 2:** Authorization & Single Sign-On (AuthN vs. AuthZ, DAC/MAC/RBAC/ABAC, Kerberos vs. Web SSO, SAML 2.0 SP-Initiated assertions, `E3`)
- **Part 3:** Biometrics & OTP (physiological/behavioral traits, FAR/FRR/EER trade-offs, HOTP RFC 4226 `0x7FFFFFFF` Dynamic Truncation, TOTP RFC 6238, `E4`–`E6`)
- **Part 4:** Open Authentication Standards (OAuth 2.0 roles, Authorization Code + PKCE `S256`, OIDC signed JWT ID Tokens, SAML vs. OAuth vs. OIDC, `E7`–`E8`)
- **Part 5:** Overview of SSL / TLS (Record & Handshake sub-layers, TLS 1.2 `2-RTT` CBC vs. TLS 1.3 `1-RTT` ECDHE PFS + AEAD, key derivation, `E9`–`E10`)
- **Part 6:** Overview of Pretty Good Privacy — PGP (5 Services, Sign → Compress → Hybrid Encrypt → Radix-64/Base64 + CRC-24, Public/Private Key Rings, Web of Trust, `E11`–`E12`)
- **Part 7:** Unit 5 Printable Revision Cheat Sheet + verified RFC 4226 / RFC 7636 runnable Node snippet
- **Part 8:** 5 Practice Problems (`P1`–`P5`, `Reveal`) & 6 Interactive Protocol Labs (STRIDE Planner, Biometrics Explorer, Live RFC 4226/6238 HOTP/TOTP Generator, PKCE `S256`/JWT Inspector, SSL/TLS Record Calculator, PGP Radix-64 & Web of Trust)
- **Part 9:** 10-Mark Exam Question Bank (18 collapsible model scaffolds)
- **Part 10:** Unit 5 Interactive Quiz (25 MCQs + 8 fresh verified numericals behind `"Start Quiz"`, hints & retry-wrong mode)
