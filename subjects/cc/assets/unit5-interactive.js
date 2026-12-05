/* ==========================================================================
   CLOUD COMPUTING UNIT 5 — PRACTICE REVEAL & 33-QUESTION QUIZ ENGINE
   Pure client-side static JS (no external deps, works offline via file:// and Vercel)
   ========================================================================== */
(function () {
  "use strict";

  /* 1. PRACTICE ANSWER REVEAL */
  document.addEventListener("click", (e) => {
    const revealBtn = e.target.closest("[data-reveal-target]");
    if (revealBtn) {
      const target = document.getElementById(revealBtn.dataset.revealTarget);
      if (!target) return;
      const shown = target.classList.toggle("is-revealed");
      revealBtn.textContent = shown ? "Hide Answer" : "Reveal Answer";
    }
  });

  /* 2. UNIT 5 QUIZ (25 CONCEPTUAL MCQs + 8 FRESH NUMERICALS = 33 QUESTIONS) */
  const CC_U5_QUIZ = [
    {
      type: "mcq",
      q: "1. Within Cloud Service Management, how do SLI, SLO, and SLA differ structurally?",
      hint: "Evaluate metric measurement vs. internal engineering threshold vs. commercial penalty contract.",
      options: [
        "SLAs are informal internal developer chats while SLIs are legal invoices",
        "SLI is an exact measured probe metric (e.g., latency/uptime), SLO is the stricter internal reliability target, and SLA is the external legal contract awarding service credits upon breach",
        "SLO always guarantees lower uptime than SLA",
        "All three represent identical CPU clock multipliers"
      ],
      ans: 1,
      exp: "Organizations set tighter internal SLOs ahead of public SLAs so reliability issues trigger alarms before financial credit breaches occur."
    },
    {
      type: "mcq",
      q: "2. What operational purpose does an Error Budget (100% minus SLO) serve for site reliability engineering (SRE) teams?",
      hint: "Balances deployment velocity against reliability stability.",
      options: [
        "Forces daily physical shutdown of cloud regions",
        "Defines permissible outage tolerance within a cycle: healthy unspent budget allows agile feature releases, whereas exhausted budget halts non-urgent launches until stability recovers",
        "Automatically refunds employee payroll",
        "Replaces encryption certificates with plaintext passwords"
      ],
      ans: 1,
      exp: "Error budgets replace endless arguments between dev speed and ops stability with an objective quantitative release gate."
    },
    {
      type: "mcq",
      q: "3. If a public cloud provider breaches its 99.95% SLA uptime promise and causes USD 500,000 in customer retail cart losses, what financial compensation does a standard cloud SLA pay out?",
      hint: "Compare invoice service credits against consequential business revenue damages.",
      options: [
        "Full cash reimbursement of all USD 500,000 lost customer retail revenue",
        "Tiered Service Credits (e.g., 10% to 100%) applied strictly against the affected monthly cloud service invoice—never indirect business revenue damages",
        "Double physical hardware racks shipped free",
        "Lifetime free global dark fiber leases"
      ],
      ans: 1,
      exp: "Standard cloud SLAs cap remedies exclusively at future service billing credits against affected cloud service fees."
    },
    {
      type: "mcq",
      q: "4. Distinguish Showback from Chargeback within Enterprise Cloud Billing & Accounting:",
      hint: "Informational visibility dashboards vs. direct departmental budget ledger debits.",
      options: [
        "Showback bans tagging whereas Chargeback bans monitoring",
        "Showback reports cloud spend visibility per team tag to shape behavior without transferring money, whereas Chargeback directly debits internal business-unit budgets per consumed usage",
        "Both freeze all developer VMs permanently at month end",
        "Chargeback eliminates invoices completely"
      ],
      ans: 1,
      exp: "Many enterprises adopt Showback first to build tag hygiene before enabling automated financial Chargeback."
    },
    {
      type: "mcq",
      q: "5. What are the three iterative lifecycle phases of Cloud FinOps governance?",
      hint: "Visibility -> Rightsizing/Commitments -> Continuous automation.",
      options: [
        "Reboot, Format, Shutdown",
        "Inform (tag cost visibility & alerts), Optimize (delete idle waste, commitments), and Operate (automate guardrails inside CI/CD pipelines)",
        "Encrypt, Decrypt, Erase",
        "Purchase, Ship, Depreciate"
      ],
      ans: 1,
      exp: "FinOps embeds financial accountability continuously across engineering, finance, and leadership."
    },
    {
      type: "mcq",
      q: "6. Contrast Scalability with Elasticity in cloud hardware architecture:",
      hint: "Evaluate bidirectional scale-down symmetry tracked against real-time demand.",
      options: [
        "Elasticity handles 6-week physical server shipping delays",
        "Scalability measures structural capability to handle growth smoothly, whereas Elasticity adds automated bi-directional scale-out AND scale-in tracking real-time traffic tightly",
        "Scalability forbids adding peer servers horizontally",
        "Both terms mean fixed annual CapEx procurement"
      ],
      ans: 1,
      exp: "Elasticity specifically minimizes wasted idle charges by shrinking provisioned capacity automatically when traffic subsides."
    },
    {
      type: "mcq",
      q: "7. Why does Traditional On-Premises Stepped Hardware Procurement systematically suffer simultaneous idle waste and outage cliff risk?",
      hint: "Server procurement arrives in lumpy discrete 6-to-16-week CapEx increments.",
      options: [
        "Physical servers vanish overnight whenever HTTP requests drop",
        "Hardware purchases arrive in large fixed stepped blocks—leaving unused depreciation sitting idle off-peak (~15% utilization) while sudden surges exhaust capacity faster than 8-week purchase lead times can react",
        "Traditional racks dynamically scale-to-zero in milliseconds",
        "Desktop PCs auto-provision over BGP"
      ],
      ans: 1,
      exp: "Stepped acquisition cannot follow rapid diurnal or viral bursts without massive costly peak over-provisioning."
    },
    {
      type: "mcq",
      q: "8. According to Berkeley cloud economics ('Benefitting Enormously'), what three structural drivers allow mega-datacenters (50,000+ servers) to undercut medium private clusters by 5x–7x?",
      hint: "Wholesale utilities/ODM hardware, fleet multiplexing utilization (~70%), and admin labor ratio.",
      options: [
        "Charging customers extra for BIOS upgrades manually",
        "Wholesale power & custom ODM silicon discounts, global multi-tenant Statistical Multiplexing boosting fleet fill (~15% -> ~70%), and SRE automation scaling labor ratios up to 1:10,000+ hosts",
        "Eliminating disk backups and firewalls cleanly",
        "Placing servers strictly inside urban skyscraper basements"
      ],
      ans: 1,
      exp: "Centralized bulk purchasing, uncorrelated demand smoothing, and high automation combine to drop unit compute costs dramatically."
    },
    {
      type: "mcq",
      q: "9. Which scaling pattern protects a downstream relational database from collapsing when 100,000 burst webhook events arrive simultaneously within 3 seconds?",
      hint: "Asynchronously decouple ingress receipt from fixed-rate database writes.",
      options: [
        "Disabling primary key constraints permanently",
        "Queue-Based Load Leveling (buffering bursts inside Amazon SQS / Kafka so autoscaling worker consumers drain writes cleanly at controlled database TPS)",
        "Running single-threaded SQL queries directly inside DNS resolvers",
        "Doubling BIOS fan speed manually"
      ],
      ans: 1,
      exp: "Message queues decouple sudden ingress spikes from stateful write capacity so workers drain queued traffic steadily without DB exhaustion."
    },
    {
      type: "mcq",
      q: "10. Within Distributed Cloud Data Management, why do global e-commerce catalogs often choose Eventual Consistency (BASE) over strict Linearizable Strong Consistency (ACID)?",
      hint: "Contrast sub-10ms cross-continent local reads against multi-region synchronous consensus round-trips.",
      options: [
        "ACID databases prohibit indexing strings",
        "Waiting for cross-continent synchronous quorum commits on every catalog read hurts user tail latency and availability during partitions, whereas brief stale inventory displays are tolerable",
        "Eventual consistency disables HTTPS encryption",
        "BASE guarantees zero stale reads globally in 1 nanosecond"
      ],
      ans: 1,
      exp: "Per PACELC/CAP tradeoffs, non-financial read-heavy views favor low-latency local availability, reserving ACID strictly for checkout debits/ledgers."
    },
    {
      type: "mcq",
      q: "11. What phenomenon does 'Data Gravity' describe when architecting analytics or ML pipelines over petabyte cloud storage lakes?",
      hint: "Egress fees and multi-day WAN transfer physics pull processing toward massive stores.",
      options: [
        "Magnetic hard drives growing heavier physically after writing bytes",
        "Large accumulated datasets attract compute applications and analytics services to run inside the same cloud region because transferring massive volumes across clouds incurs severe latency and egress charges",
        "Gravity pulls network switches closer to ceilings",
        "Databases automatically compress themselves to zero bytes"
      ],
      ans: 1,
      exp: "Bringing stateless compute engines into the home region of petabyte Object Lakes eliminates slow WAN transfers and costly internet egress bills."
    },
    {
      type: "mcq",
      q: "12. Under the Practice of 'Looking at Data' via Operational Observability, which three complementary signals track distributed microservice health?",
      hint: "Event records + numeric aggregates (Golden Signals) + request journey correlation IDs.",
      options: [
        "BIOS settings, Keyboard clicks, and Printer queues",
        "Structured Logs, Time-Series Metrics (Latency, Traffic, Errors, Saturation), and Distributed Traces (OpenTelemetry)",
        "Only FTP directory listings",
        "Thick volumes, Thin volumes, and Swap partitions"
      ],
      ans: 1,
      exp: "Logs clarify specific event faults, Metrics detect system saturation/SLA breaches rapidly, and Traces pinpoint slow cross-service hops."
    },
    {
      type: "mcq",
      q: "13. Contrast Cloud ELT pipelines against traditional ETL pipelines when inspecting unstructured big data:",
      hint: "Store cheap raw data inside Object Data Lakes before running SQL transformations cleanly.",
      options: [
        "ELT forces deleting raw logs prior to analysis",
        "ELT loads raw JSON/Parquet directly into cheap cloud Data Lakes/Warehouses first and transforms schemas lazily via elastic SQL queries, avoiding brittle upfront transformation bottlenecks",
        "ETL requires HTTP GET browser caches exclusively",
        "ELT prohibits SQL queries"
      ],
      ans: 1,
      exp: "Cheap scalable Object Storage plus elastic cloud SQL compute (BigQuery/Snowflake) makes storing raw formats first vastly more flexible."
    },
    {
      type: "mcq",
      q: "14. When quantitatively choosing between Private Cloud fixed infrastructure and Public Cloud On-Demand VMs, what utilization profile shifts financial advantage strongly toward Private Cloud (or Reserved Public Capacity)?",
      hint: "Evaluate steady 24/7 base saturation relative to the Break-Even VM threshold.",
      options: [
        "Wild unpredictable viral spikes averaging 12% utilization overall",
        "Predictable steady 24/7 baseline workloads running cleanly past the break-even capacity threshold (~70%+ sustained utilization) or strict sovereign air-gap mandates",
        "Temporary 2-week student hackathon prototypes",
        "Global multi-continent static CDN asset streaming"
      ],
      ans: 1,
      exp: "Continuous high utilization amortizes fixed private capital below on-demand rates, whereas variable workloads waste fixed idle capacity."
    },
    {
      type: "mcq",
      q: "15. Statistically, what single root cause accounts for the majority of preventable enterprise public cloud data leaks?",
      hint: "Customer-side configuration errors under the Shared Responsibility Model.",
      options: [
        "Solar flares corrupting underwater optical fiber cables",
        "Customer misconfiguration of Object Storage bucket ACLs (leaving buckets publicly readable) and overly permissive wildcard IAM roles",
        "Hypervisor silicon manufacturing cracks",
        "DNS TTL timeouts exceeding 5 minutes"
      ],
      ans: 1,
      exp: "Access misconfigurations and overly broad static credentials represent customer-controlled risks under the Shared Responsibility boundary."
    },
    {
      type: "mcq",
      q: "16. What unique protection does Hardware Confidential Computing (AMD SEV-SNP, Intel TDX, AWS Nitro Enclaves) add beyond standard Encryption-at-Rest and TLS?",
      hint: "Protects active plaintext application data IN USE inside host RAM.",
      options: [
        "Eliminates firewalls across public networks",
        "Encrypts active VM/enclave memory pages directly in CPU silicon so even compromised hypervisors or malicious cloud root admins cannot inspect live plaintext RAM",
        "Compresses video files by 99%",
        "Disables authentication checks cleanly"
      ],
      ans: 1,
      exp: "Confidential Computing protects sensitive workloads in-use through hardware-attested encrypted memory enclaves."
    },
    {
      type: "mcq",
      q: "17. How does BYOK / External Key Management (HYOK) strengthen Customer Cloud Trust against unauthorized subpoena or insider access?",
      hint: "Who retains unilateral cryptographic power to revoke root master wrapping keys?",
      options: [
        "Stores plaintext master passwords inside public Git commits",
        "Keeps root wrapping keys inside customer-managed HSMs so customers can instantaneously revoke cloud decryption capability at any moment",
        "Deletes AES encryption algorithms from storage clusters",
        "Broadcasts DEKs over plaintext HTTP headers"
      ],
      ans: 1,
      exp: "Envelope encryption paired with external customer HSM custody enforces mathematical sovereignty over cloud-stored records."
    },
    {
      type: "mcq",
      q: "18. How does mandatory IMDSv2 (session token HTTP PUT + IP hop limit 1) mitigate SSRF attacks against cloud compute instances?",
      hint: "Stops unauthenticated single-step HTTP GET forwarding to 169.254.169.254.",
      options: [
        "Blocks HTTPS TLS 1.3 permanently",
        "Forces a pre-flight HTTP PUT session token request rejected by naive GET SSRF proxies while IP hop-limit 1 prevents packets from escaping container bridges",
        "Upgrades VM SSDs automatically",
        "Replaces Linux kernels with BIOS assembly"
      ],
      ans: 1,
      exp: "Session tokens + hop limits block SSRF proxies from extracting temporary IAM instance-profile credentials off the metadata IP."
    },
    {
      type: "mcq",
      q: "19. Which independent audit attestation specifically examines operational security control effectiveness over a sustained 6-to-12-month observation window rather than a single day snapshot?",
      hint: "Distinguish Type 1 vs Type 2 reports.",
      options: [
        "USB-C Hardware Stamp",
        "SOC 2 Type II Audit Report",
        "Plaintext HTTP Cookie Banner",
        "CPU Clock Benchmark"
      ],
      ans: 1,
      exp: "SOC 2 Type II verifies continuous sustained adherence to Trust Services Criteria across multi-month audit periods alongside ISO 27001/27017/27018."
    },
    {
      type: "mcq",
      q: "20. What does Power Usage Effectiveness (PUE) equal, and what separates an efficient cloud facility from a wasteful server room?",
      hint: "Compare Total Facility Energy against IT Server Energy (perfect ideal = 1.0).",
      options: [
        "IT Equipment Power / Total Power (higher than 5.0 is best)",
        "Total Facility Power / IT Equipment Power: efficient liquid/economizer clouds approach PUE 1.10–1.15 whereas legacy server rooms often waste power at PUE 1.8–2.2",
        "Total Water Liters x RAM Gigabytes",
        "Monthly Invoice USD / Active Users"
      ],
      ans: 1,
      exp: "A PUE of 1.12 means only 12% cooling/UPS overhead sits atop core server work, whereas 2.00 doubles total electricity bills."
    },
    {
      type: "mcq",
      q: "21. Why do dense modern AI/GPU training clusters create acute cloud sustainability challenges beyond legacy CPU racks?",
      hint: "Evaluate extreme single-rack kW density + water-evaporative cooling tower stress (WUE).",
      options: [
        "GPUs consume 0 watts of electrical energy",
        "Dense 40–100+ kW AI racks surpass air cooling capacity, forcing liquid loops and massive evaporative water draws (high WUE) alongside fossil grid bottlenecks",
        "AI GPUs never generate heat",
        "GPUs run strictly inside mobile browser tabs"
      ],
      ans: 1,
      exp: "High thermal density drives liquid cooling investments and forces siting clusters near abundant zero-carbon energy and sustainable cooling water sources."
    },
    {
      type: "mcq",
      q: "22. Explain how Jevons Paradox relates Cloud FinOps cost hygiene directly to Cloud Sustainability ('GreenOps'):",
      hint: "Easy zero-friction capacity encourages orphaned zombie VMs and unneeded replication.",
      options: [
        "Deleting unused VMs permanently increases datacenter electricity consumption",
        "Zero-friction elasticity causes sprawling idle zombie servers and stale unarchived snapshots, so FinOps waste cleanup reduces wasted electrical draw and Scope 3 hardware footprint simultaneously",
        "Turning servers off increases CO2 emissions",
        "Object compression doubles physical storage heat"
      ],
      ans: 1,
      exp: "Rightsizing idle VMs, scaling to zero off-peak, and expiring stale snapshots cuts financial spend and carbon emissions together."
    },
    {
      type: "mcq",
      q: "23. What constitutes 'Scope 3 Embodied Carbon' within cloud server lifecycle sustainability audits?",
      hint: "Upstream manufacturing & end-of-life hardware recycling footprint outside live grid kWh.",
      options: [
        "Only runtime monthly electricity bills from air conditioners",
        "Greenhouse gases emitted during mining rare earths, fabricating advanced semiconductors, shipping server racks, and recycling 3–5 year obsolete hardware",
        "User mouse clicks inside web browsers",
        "HTTP 404 client error headers"
      ],
      ans: 1,
      exp: "Even zero-carbon hydro electricity cannot erase embodied hardware emissions unless fleet utilization rises and server lifespans extend cleanly."
    },
    {
      type: "mcq",
      q: "24. Contrast Spatial vs. Temporal Carbon-Aware Workload Shifting for delay-tolerant cloud batch ML pipelines:",
      hint: "Moving geography cleanly vs. shifting clock timing to green solar/wind peaks.",
      options: [
        "Both forbid moving containers across datacenters",
        "Spatial shifting routes batch jobs to hydro/wind-abundant grid regions, whereas Temporal shifting pauses low-priority jobs until local midday solar/wind surplus minimizes fossil grid dispatch",
        "Spatial turns off encryption; Temporal deletes SQL databases",
        "Both force human manual server moves weekly"
      ],
      ans: 1,
      exp: "Combining spatial geography choice with temporal scheduling aligns heavy batch AI runs dynamically with low-carbon grid windows."
    },
    {
      type: "mcq",
      q: "25. Why does migrating multi-tenant corporate servers onto modern ARM cloud processors (e.g., AWS Graviton / GCP Axion) improve both FinOps and sustainability metrics?",
      hint: "Higher performance-per-watt under consolidated multi-tenant pooling.",
      options: [
        "ARM chips consume 5x higher cooling wattage per core",
        "Custom energy-efficient ARM silicon lowers watts drawn per sustained instruction cleanly while cloud statistical multiplexing packs workloads tightly onto fewer active sockets",
        "ARM CPUs eliminate HTTPS TLS keys",
        "ARM prevents containerized microservices"
      ],
      ans: 1,
      exp: "ARM server silicon delivers major compute-per-watt gains, compounding cloud PUE and utilization efficiency."
    },

    /* --- 8 FRESH VERIFIED QUANTITATIVE NUMERICAL QUESTIONS --- */
    {
      type: "num",
      q: "26. [Numerical] A cloud service promises 99.9% availability across a standard 30-day month (43,200 minutes). Compute maximum permitted outage downtime (error budget) in MINUTES (exact decimal e.g. 43.2).",
      hint: "43,200 x (1 - 0.999).",
      ans: ["43.2", "43.2min", "43.20"],
      exp: "43,200 minutes x 0.001 = 43.2 minutes maximum permitted monthly downtime."
    },
    {
      type: "num",
      q: "27. [Numerical] Following an unscheduled outage, a cloud customer verifies breach of SLA and earns a 15% service credit applied against a USD 10,000 monthly compute invoice. Compute NET payable monthly bill in USD.",
      hint: "10,000 - (10,000 x 0.15).",
      ans: ["8500", "8,500", "8500.0", "usd8500"],
      exp: "Credit = USD 1,500 -> Net payable invoice = 10,000 - 1,500 = USD 8,500."
    },
    {
      type: "num",
      q: "28. [Numerical] Peak-sized fixed hardware costs USD 4,000/month, whereas Elastic Cloud Auto-Scaling bills strictly USD 1,400/month across identical traffic bursts. Compute exact PERCENTAGE (%) cost savings.",
      hint: "((4,000 - 1,400) / 4,000) x 100.",
      ans: ["65", "65%", "65.0"],
      exp: "(2,600 / 4,000) x 100 = 65% monthly compute spend savings."
    },
    {
      type: "num",
      q: "29. [Numerical] A Private Cloud deployment incurs a fixed USD 9,000/month operating expense, whereas equivalent Public Cloud VMs bill USD 75.00/VM/month continuously. At how many continuous VMs do both options reach exact BREAK-EVEN?",
      hint: "9,000 / 75.",
      ans: ["120", "120vms", "120.0"],
      exp: "9,000 / 75 = 120 continuous VMs reach exact cost parity."
    },
    {
      type: "num",
      q: "30. [Numerical] A datacenter draws 6,600 kW total grid power at utility meters while delivering 5,500 kW directly to IT compute/storage racks. Compute Facility PUE (exact decimal).",
      hint: "PUE = Total Facility Power / IT Equipment Power.",
      ans: ["1.2", "1.20"],
      exp: "6,600 kW / 5,500 kW = 1.20 PUE."
    },
    {
      type: "num",
      q: "31. [Numerical] A FinOps governance script identifies and deletes USD 1,250/month worth of orphaned unattached block volumes and forgotten snapshots. Compute TOTAL ANNUAL cost savings in USD.",
      hint: "1,250 x 12.",
      ans: ["15000", "15,000", "15000.0", "usd15000"],
      exp: "USD 1,250/month x 12 months = USD 15,000 saved annually."
    },
    {
      type: "num",
      q: "32. [Numerical] Legacy air chillers and UPS losses waste an extra 200 kW continuously across an entire 8,760-hour year billed at USD 0.10/kWh. Compute total ANNUAL wasted electricity spend in USD.",
      hint: "200 kW x 8,760 hrs x 0.10.",
      ans: ["175200", "175,200", "175200.0", "usd175200"],
      exp: "200 x 8,760 = 1,752,000 kWh/yr -> x USD 0.10/kWh = USD 175,200 annual overhead cost."
    },
    {
      type: "num",
      q: "33. [Numerical] A cloud facility emits 240 metric tons of CO2 annually while delivering 600 MWh of annual IT compute energy. Compute Carbon Usage Effectiveness (CUE = CO2 tons / IT MWh) as an exact decimal.",
      hint: "240 / 600.",
      ans: ["0.4", "0.40"],
      exp: "CUE = 240 tCO2 / 600 MWh = 0.40 tCO2 per IT MWh."
    }
  ];

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  const startPanel = document.getElementById("quizStartPanel");
  const startBtn = document.getElementById("startQuizBtn");
  const quizMount = document.getElementById("quizMount");
  const scoreBadge = document.getElementById("score-cc-unit-5");
  let questionStatus = new Array(CC_U5_QUIZ.length).fill(null);

  function renderQuiz(onlyWrong) {
    const indices = [];
    for (let i = 0; i < CC_U5_QUIZ.length; i++) {
      if (!onlyWrong || questionStatus[i] === false) indices.push(i);
    }
    if (indices.length === 0) return;

    let html = "";
    indices.forEach((idx) => {
      const item = CC_U5_QUIZ[idx];
      html += `<div class="q-block" data-qidx="${idx}">`;
      html += `<div class="q-text">${esc(item.q)}</div>`;
      if (item.type === "mcq") {
        html += `<div class="q-opts">`;
        item.options.forEach((opt, oIdx) => {
          html += `<label class="q-opt"><input type="radio" name="ccu5q_${idx}" value="${oIdx}" /><span>${esc(opt)}</span></label>`;
        });
        html += `</div>`;
      } else {
        html += `<input class="q-input" type="text" id="ccu5num_${idx}" placeholder="Enter exact value..." autocomplete="off" />`;
      }
      html += `<div style="margin-top:0.5rem;"><button type="button" class="btn hint-btn" data-hint="${idx}" style="font-size:0.78rem; padding:0.24rem 0.58rem;">\uD83D\uDCA1 Show Hint</button></div>`;
      html += `<div class="q-hint" id="ccu5hint_${idx}">${esc(item.hint)}</div>`;
      html += `<div class="q-feedback" id="ccu5fb_${idx}"></div>`;
      html += `</div>`;
    });

    html += `
      <div class="quiz-actions">
        <button class="btn btn-primary" id="gradeQuizBtn" type="button">Check All Answers</button>
        <button class="btn is-hidden" id="retryWrongBtn" type="button">Retry Wrong Questions</button>
        <button class="btn" id="resetQuizBtn" type="button">Restart Full Quiz</button>
      </div>
    `;

    quizMount.innerHTML = html;
    quizMount.classList.remove("is-hidden");
    startPanel.classList.add("is-hidden");

    quizMount.querySelectorAll(".hint-btn").forEach((b) => {
      b.addEventListener("click", () => {
        const hEl = document.getElementById(`ccu5hint_${b.dataset.hint}`);
        if (hEl) hEl.classList.toggle("show");
      });
    });

    document.getElementById("gradeQuizBtn").addEventListener("click", gradeQuiz);
    document.getElementById("retryWrongBtn").addEventListener("click", () => renderQuiz(true));
    document.getElementById("resetQuizBtn").addEventListener("click", () => {
      questionStatus = new Array(CC_U5_QUIZ.length).fill(null);
      scoreBadge.textContent = `In Progress (0 / ${CC_U5_QUIZ.length})`;
      renderQuiz(false);
    });
  }

  function gradeQuiz() {
    const blocks = Array.from(quizMount.querySelectorAll(".q-block"));
    blocks.forEach((blk) => {
      const idx = parseInt(blk.dataset.qidx, 10);
      const item = CC_U5_QUIZ[idx];
      const fb = document.getElementById(`ccu5fb_${idx}`);
      blk.classList.remove("is-right", "is-wrong");

      let ok = false;
      if (item.type === "mcq") {
        const picked = blk.querySelector(`input[name="ccu5q_${idx}"]:checked`);
        ok = Boolean(picked && parseInt(picked.value, 10) === item.ans);
      } else {
        const raw = (document.getElementById(`ccu5num_${idx}`)?.value || "").trim();
        const norm = raw.toLowerCase().replace(/[\s,]+/g, "");
        ok = item.ans.some((a) => norm === a.toLowerCase().replace(/[\s,]+/g, ""));
      }

      questionStatus[idx] = ok;
      blk.classList.add(ok ? "is-right" : "is-wrong");
      fb.innerHTML = `${ok ? "<strong>\u2713 Correct!</strong> " : "<strong>\u2717 Incorrect.</strong> "}${esc(item.exp)}`;
      fb.classList.add("show");
    });

    const totalCorrect = questionStatus.filter((v) => v === true).length;
    const totalWrong = questionStatus.filter((v) => v === false).length;
    scoreBadge.textContent = `Score: ${totalCorrect} / ${CC_U5_QUIZ.length}`;
    const retryBtn = document.getElementById("retryWrongBtn");
    if (retryBtn) retryBtn.classList.toggle("is-hidden", totalWrong === 0);
  }

  if (startBtn && quizMount && startPanel) {
    startBtn.addEventListener("click", () => {
      scoreBadge.textContent = `In Progress (0 / ${CC_U5_QUIZ.length})`;
      renderQuiz(false);
    });
  }
})();
