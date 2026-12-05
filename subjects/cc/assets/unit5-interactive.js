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
      q: "1. In Cloud Service Management, how are SLI, SLO, and SLA different from each other?",
      hint: "Compare a live measured number vs. an internal team goal vs. a legal bill-credit contract.",
      options: [
        "SLAs are casual developer chats while SLIs are monthly tax bills",
        "SLI is a live measured metric (such as uptime or speed), SLO is a stricter internal team goal, and SLA is the formal contract paying bill credits back if uptime drops too low",
        "SLO always sets a lower uptime target than the public SLA",
        "All three terms refer to identical CPU clock speed limits"
      ],
      ans: 1,
      exp: "Teams keep their internal SLO tighter than the public SLA so alarms fire early before the company owes SLA credits."
    },
    {
      type: "mcq",
      q: "2. Why do Site Reliability Engineering (SRE) teams track an Error Budget (100% minus SLO)?",
      hint: "It settles arguments between shipping new code fast and keeping servers stable.",
      options: [
        "It forces engineers to shut down cloud regions every midnight",
        "It sets the allowed downtime for a release cycle: spare budget allows teams to ship features fast, while zero budget pauses new launches until stability recovers",
        "It automatically refunds monthly staff salaries",
        "It replaces TLS certificates with plain unencrypted logins"
      ],
      ans: 1,
      exp: "An Error Budget gives developers and ops engineers one shared number to balance fast updates against system reliability."
    },
    {
      type: "mcq",
      q: "3. If a cloud outage breaks a 99.95% SLA and causes USD 500,000 in lost store sales, what does a standard cloud SLA pay back?",
      hint: "Check whether cloud SLAs refund cloud invoice fees or lost retail business revenue.",
      options: [
        "Full cash repayment of all USD 500,000 in lost customer store sales",
        "Tiered Service Credits (such as 10% to 100%) subtracted from that monthly cloud bill, never indirect lost business revenue",
        "Two free physical server racks shipped to the company office",
        "Free lifetime fiber internet connections across all offices"
      ],
      ans: 1,
      exp: "Standard cloud SLAs cap payouts to future credits against the affected cloud service bill, not lost business revenue."
    },
    {
      type: "mcq",
      q: "4. What is the difference between Showback and Chargeback in Cloud Billing and Accounting?",
      hint: "Showing each department its bill to raise awareness vs. charging its real budget.",
      options: [
        "Showback blocks resource tags while Chargeback blocks monitoring",
        "Showback shows each department its tagged cloud bill to raise cost awareness without moving money, while Chargeback deducts real budget from each department",
        "Both options permanently freeze all developer servers at month end",
        "Chargeback removes all cloud invoices permanently"
      ],
      ans: 1,
      exp: "Many companies start with Showback to build clean team tagging before turning on real Chargeback budget deductions."
    },
    {
      type: "mcq",
      q: "5. What are the three repeating steps of Cloud FinOps cost management?",
      hint: "See where money goes -> trim waste and lock discounts -> automate checks in pipelines.",
      options: [
        "Reboot, Format, Shutdown",
        "Inform (tag bills and spike alerts), Optimize (remove idle waste and buy commitments), and Operate (automate budget rules inside CI/CD pipelines)",
        "Encrypt, Decrypt, Erase",
        "Order, Unbox, Depreciate"
      ],
      ans: 1,
      exp: "FinOps builds ongoing cost ownership across engineering, finance, and leadership teams through Inform, Optimize, and Operate."
    },
    {
      type: "mcq",
      q: "6. How does Cloud Scalability differ from Cloud Elasticity?",
      hint: "Think about shrinking servers back down automatically when traffic drops.",
      options: [
        "Elasticity means waiting 6 weeks for a server delivery truck",
        "Scalability is a system's ability to handle growth by adding capacity, while Elasticity adds automatic growth AND automatic shrinking to match live demand",
        "Scalability forbids adding extra servers side by side",
        "Both terms mean buying fixed servers once a year"
      ],
      ans: 1,
      exp: "Elasticity prevents paying for empty servers by automatically shutting extra capacity down once traffic cools off."
    },
    {
      type: "mcq",
      q: "7. Why does buying physical servers in steps (Traditional Hardware Scaling) cause both idle waste and crash risk?",
      hint: "Hardware arrives in big chunks after 6-to-16-week shipping waits.",
      options: [
        "Physical machines vanish overnight whenever web traffic slows down",
        "Servers arrive in big expensive steps that sit mostly idle off-peak (~15% usage), yet sudden spikes fill capacity faster than 8-week order delays can react",
        "Office server racks shrink down to zero power automatically in seconds",
        "Desktop computers auto-scale globally over DNS"
      ],
      ans: 1,
      exp: "Stepped hardware buying cannot follow quick daily or viral traffic swings without wasting idle capacity or running out at peaks."
    },
    {
      type: "mcq",
      q: "8. According to UC Berkeley cloud economics ('Benefitting Enormously'), what three drivers make mega-datacenters (50,000+ servers) 5x to 7x cheaper per unit than medium private rooms?",
      hint: "Bulk electricity and custom hardware, shared workload packing (~70%), and admin automation.",
      options: [
        "Charging customers extra fees for every BIOS update",
        "Bulk power and custom hardware discounts, mixing unrelated workloads (Statistical Multiplexing lifting use from ~15% to ~70%), and automation reaching 1:10,000+ hosts per engineer",
        "Turning off backups and removing all network firewalls",
        "Placing servers inside expensive downtown skyscraper basements"
      ],
      ans: 1,
      exp: "Bulk purchasing, smooth shared utilization across time zones, and extreme automation drive down cost per virtual machine."
    },
    {
      type: "mcq",
      q: "9. Which scaling pattern protects a database from crashing when 100,000 webhook events arrive in 3 seconds?",
      hint: "Park incoming bursts inside a durable waiting line so workers write steadily.",
      options: [
        "Deleting primary keys from every SQL table",
        "Queue-Based Load Leveling (storing spikes in Amazon SQS or Kafka so autoscaling workers drain writes safely at a steady database speed)",
        "Running slow SQL queries directly inside DNS resolvers",
        "Spinning server cooling fans twice as fast"
      ],
      ans: 1,
      exp: "Message queues decouple sudden request bursts from stateful databases so workers process queued items without overload."
    },
    {
      type: "mcq",
      q: "10. In Cloud Data Management, why do global shopping catalogs often pick Eventual Consistency (BASE) over strict Strong Consistency (ACID)?",
      hint: "Compare fast sub-10 ms local page loads against waiting on worldwide server agreement.",
      options: [
        "ACID databases cannot store text strings",
        "Waiting for cross-continent agreement on every catalog view slows down page loads and breaks during link drops, while showing a briefly stale item count is harmless",
        "Eventual consistency disables HTTPS encryption",
        "BASE guarantees zero stale reads globally in 1 nanosecond"
      ],
      ans: 1,
      exp: "Catalog browsing favors fast local availability (BASE), whereas money transfers and checkout locks still use strict ACID consistency."
    },
    {
      type: "mcq",
      q: "11. What does 'Data Gravity' mean when teams plan analytics or AI jobs over huge petabyte storage lakes?",
      hint: "High outbound transfer fees and days of slow copying pull compute toward the data.",
      options: [
        "Hard drives grow physically heavier after storing large files",
        "Huge datasets attract compute jobs to run inside the same cloud region because copying petabytes across clouds causes steep egress fees and slow delays",
        "Gravity pulls network switches downward off server racks",
        "Databases automatically shrink files down to zero bytes"
      ],
      ans: 1,
      exp: "Running analytics compute in the exact cloud region holding petabyte object lakes avoids slow internet transfers and hefty egress bills."
    },
    {
      type: "mcq",
      q: "12. When 'Looking at Data' for live system health (Observability), which three signals work together?",
      hint: "Event records + Golden Signals gauges + request tracking IDs across services.",
      options: [
        "BIOS menus, Keyboard clicks, and Printer queues",
        "Structured Logs, Time-Series Metrics (Latency, Traffic, Errors, Saturation), and Distributed Traces (OpenTelemetry)",
        "Only FTP folder listings",
        "Thick disks, Thin disks, and Swap files"
      ],
      ans: 1,
      exp: "Logs explain exact errors, Metrics alert on Golden Signal slowdowns, and Traces show which microservice hop caused a delay."
    },
    {
      type: "mcq",
      q: "13. How does a modern Cloud ELT pipeline differ from a traditional ETL pipeline?",
      hint: "Save cheap raw files in an Object Data Lake first, then transform with cloud SQL later.",
      options: [
        "ELT forces engineers to delete raw logs before inspecting them",
        "ELT loads raw JSON or Parquet files straight into cheap cloud Data Lakes first and reshapes them on demand with SQL engines, avoiding rigid upfront bottlenecks",
        "ETL runs only inside browser memory caches",
        "ELT forbids running SQL queries on stored tables"
      ],
      ans: 1,
      exp: "Cheap object storage plus scalable cloud warehouses like BigQuery and Snowflake make saving raw data first far more flexible."
    },
    {
      type: "mcq",
      q: "14. When comparing Private Cloud vs. Public Cloud costs, what workload favors Private Cloud (or Reserved Public Capacity)?",
      hint: "Look at steady 24/7 utilization above the break-even VM count.",
      options: [
        "Wild unpredictable viral spikes averaging only 12% server use",
        "Predictable 24/7 baseline workloads running well past the break-even VM count (~70%+ steady usage) or strict air-gapped security rules",
        "A temporary 2-week student hackathon prototype",
        "Delivering static website videos worldwide through edge caches"
      ],
      ans: 1,
      exp: "Continuous high usage spreads fixed private hardware costs below on-demand rates, whereas spiky loads waste idle private servers."
    },
    {
      type: "mcq",
      q: "15. What single mistake causes the majority of preventable public cloud data leaks?",
      hint: "Customer-controlled permission settings under the Shared Responsibility Model.",
      options: [
        "Solar flares breaking undersea fiber optic cables",
        "Leaving cloud storage buckets publicly readable or granting wide-open wildcard IAM permissions",
        "CPU factory manufacturing cracks",
        "DNS record timers exceeding 5 minutes"
      ],
      ans: 1,
      exp: "Customers own their storage ACLs and IAM policies under the Shared Responsibility Model, making misconfiguration the top breach source."
    },
    {
      type: "mcq",
      q: "16. What extra protection do Confidential Computing Enclaves (AMD SEV-SNP, Intel TDX, AWS Nitro Enclaves) provide beyond disk and network encryption?",
      hint: "Locking data in CPU memory so not even cloud admins can read live RAM.",
      options: [
        "They turn off firewalls across public internet links",
        "They lock and encrypt active RAM pages right inside the CPU chip so even rogue hypervisors or cloud admins cannot read live data in memory",
        "They shrink stored video files by 99%",
        "They remove login passwords from web apps"
      ],
      ans: 1,
      exp: "Confidential Computing protects data while it is actively IN USE in RAM through hardware-verified encrypted memory enclaves."
    },
    {
      type: "mcq",
      q: "17. How do BYOK / External Key Management (HYOK) give customers stronger legal and technical trust?",
      hint: "Ask who holds the master unlocking key and can revoke it at any moment.",
      options: [
        "They save plain master passwords inside public Git repositories",
        "They keep master wrapping keys inside customer-owned HSMs so the customer can revoke cloud decryption access instantly anytime",
        "They turn off AES encryption on storage drives",
        "They broadcast encryption keys inside plain HTTP headers"
      ],
      ans: 1,
      exp: "Holding master keys in an external customer HSM ensures mathematical ownership over cloud-stored records."
    },
    {
      type: "mcq",
      q: "18. How does turning on IMDSv2 (requiring an HTTP PUT session token + IP hop limit 1) block SSRF attacks on cloud servers?",
      hint: "Stops simple one-step HTTP GET web proxies from reaching 169.254.169.254.",
      options: [
        "It blocks all HTTPS TLS 1.3 web traffic",
        "It requires a secret session token via HTTP PUT that simple GET-based SSRF bugs fail, while hop-limit 1 keeps packets inside the host",
        "It upgrades VM SSD speeds automatically",
        "It replaces the Linux kernel with BIOS assembly"
      ],
      ans: 1,
      exp: "Session tokens plus hop-limit 1 stop SSRF web bugs from stealing temporary IAM credentials off the instance metadata IP."
    },
    {
      type: "mcq",
      q: "19. Which independent audit report checks whether a cloud provider's security controls worked properly across 6 to 12 continuous months rather than just one day?",
      hint: "Compare Type 1 point-in-time vs. Type 2 sustained testing.",
      options: [
        "USB-C Hardware Stamp",
        "SOC 2 Type II Audit Report",
        "Plaintext HTTP Cookie Notice",
        "CPU Clock Speed Benchmark"
      ],
      ans: 1,
      exp: "SOC 2 Type II tests real operational security controls over multi-month periods, complementing ISO 27001, 27017, and 27018."
    },
    {
      type: "mcq",
      q: "20. What is Power Usage Effectiveness (PUE), and how do green clouds compare against older office server rooms?",
      hint: "Divide Total Building Power by IT Server Power (a perfect score is 1.0).",
      options: [
        "IT Equipment Power divided by Total Power (values over 5.0 are best)",
        "Total Facility Power divided by IT Equipment Power: efficient clouds score 1.10 to 1.15 while older server rooms waste energy at 1.8 to 2.2",
        "Total Water Liters multiplied by RAM Gigabytes",
        "Monthly Cloud Bill divided by Active Users"
      ],
      ans: 1,
      exp: "A PUE of 1.12 means only 12% overhead goes to cooling and batteries, whereas a PUE of 2.00 doubles the total electricity bill."
    },
    {
      type: "mcq",
      q: "21. Why do dense modern AI and GPU clusters create harder sustainability problems than older CPU servers?",
      hint: "Extreme 40-100+ kW rack heat plus heavy evaporative cooling water draw (WUE).",
      options: [
        "AI GPUs use 0 watts of electrical power",
        "Dense 40 to 100+ kW AI racks exceed normal air cooling, forcing liquid cooling pipes and heavy freshwater evaporation (high WUE) on crowded power grids",
        "AI GPUs never create any heat while training models",
        "GPUs run strictly inside mobile phone web browsers"
      ],
      ans: 1,
      exp: "High GPU power density pushes datacenters toward liquid cooling and siting near abundant clean power and water."
    },
    {
      type: "mcq",
      q: "22. How does Jevons Paradox tie Cloud FinOps cost cleanup directly to GreenOps sustainability?",
      hint: "One-click cloud servers make it easy to leave forgotten idle VMs running 24/7.",
      options: [
        "Deleting unused servers increases total datacenter electricity use",
        "Effortless cloud provisioning encourages forgotten zombie VMs and extra backups, so FinOps cleanup cuts wasted money, electricity, and Scope 3 hardware waste together",
        "Powering off idle servers creates extra CO2",
        "Compressing files doubles physical hard-drive heat"
      ],
      ans: 1,
      exp: "Shrinking oversized VMs, scaling to zero off-peak, and expiring old snapshots lowers monthly bills and carbon pollution at once."
    },
    {
      type: "mcq",
      q: "23. What does 'Scope 3 Embodied Carbon' measure in cloud sustainability reports?",
      hint: "Pollution made while mining chips and building servers before they even power on.",
      options: [
        "Only monthly electricity bills from building air conditioners",
        "Pollution created while mining rare metals, making silicon chips, shipping server racks, and recycling 3-to-5-year-old hardware",
        "User mouse clicks inside web browsers",
        "HTTP 404 page-not-found server responses"
      ],
      ans: 1,
      exp: "Clean hydro electricity cannot erase chip-making carbon unless servers stay busy longer and hardware lifespans extend."
    },
    {
      type: "mcq",
      q: "24. How do Spatial and Temporal Carbon-Aware Scheduling lower emissions for flexible AI training jobs?",
      hint: "Moving heavy AI jobs to cooler hydro power places vs. waiting for sunny/windy hours.",
      options: [
        "Both forbid moving batch jobs between cloud datacenters",
        "Spatial shifting moves jobs to clean hydro or wind regions, while Temporal shifting delays non-urgent jobs until local solar or wind power peaks",
        "Spatial turns off TLS keys; Temporal deletes SQL backups",
        "Both require technicians to carry servers by hand weekly"
      ],
      ans: 1,
      exp: "Picking greener regions (Spatial) and greener grid hours (Temporal) cuts batch AI emissions sharply without code rewrites."
    },
    {
      type: "mcq",
      q: "25. Why does moving cloud workloads onto modern ARM processors (such as AWS Graviton or GCP Axion) help both budgets and sustainability?",
      hint: "More compute work per watt combined with shared server packing.",
      options: [
        "ARM processors burn 5x more cooling power per core",
        "Energy-efficient ARM chips draw fewer watts per task while cloud workload mixing packs tasks onto fewer active physical servers",
        "ARM CPUs remove HTTPS encryption keys",
        "ARM chips prevent apps from running in containers"
      ],
      ans: 1,
      exp: "ARM server chips deliver strong performance per watt, multiplying the gains of low cloud PUE and high server utilization."
    },

    /* --- 8 FRESH VERIFIED QUANTITATIVE NUMERICAL QUESTIONS --- */
    {
      type: "num",
      q: "26. [Numerical] A cloud service promises 99.9% uptime over a 30-day month (43,200 minutes). Calculate the maximum allowed outage time (error budget) in MINUTES (exact decimal, e.g. 43.2).",
      hint: "43,200 x (1 - 0.999).",
      ans: ["43.2", "43.2min", "43.20"],
      exp: "43,200 minutes x 0.001 = 43.2 minutes maximum allowed monthly downtime."
    },
    {
      type: "num",
      q: "27. [Numerical] After an outage breaks the SLA, a customer earns a 15% service credit on a USD 10,000 monthly compute bill. Calculate the FINAL payable monthly bill in USD.",
      hint: "10,000 - (10,000 x 0.15).",
      ans: ["8500", "8,500", "8500.0", "usd8500"],
      exp: "Credit = USD 1,500 -> Final payable bill = 10,000 - 1,500 = USD 8,500."
    },
    {
      type: "num",
      q: "28. [Numerical] Fixed peak-sized hardware costs USD 4,000/month, while Elastic Cloud Auto-Scaling bills only USD 1,400/month for the exact same traffic bursts. Calculate the exact PERCENTAGE (%) cost savings.",
      hint: "((4,000 - 1,400) / 4,000) x 100.",
      ans: ["65", "65%", "65.0"],
      exp: "(2,600 / 4,000) x 100 = 65% monthly compute savings."
    },
    {
      type: "num",
      q: "29. [Numerical] A Private Cloud costs a flat USD 9,000/month, while matching Public Cloud VMs cost USD 75.00/VM/month running 24/7. At how many continuous VMs do both options cost the exact same (BREAK-EVEN)?",
      hint: "9,000 / 75.",
      ans: ["120", "120vms", "120.0"],
      exp: "9,000 / 75 = 120 continuous VMs reach exact break-even cost."
    },
    {
      type: "num",
      q: "30. [Numerical] A datacenter draws 6,600 kW of total grid power while sending 5,500 kW directly to IT compute and storage racks. Calculate the Facility PUE (exact decimal).",
      hint: "PUE = Total Facility Power / IT Equipment Power.",
      ans: ["1.2", "1.20"],
      exp: "6,600 kW / 5,500 kW = 1.20 PUE."
    },
    {
      type: "num",
      q: "31. [Numerical] A FinOps cleanup script spots and deletes USD 1,250/month worth of unattached storage disks and forgotten snapshots. Calculate TOTAL YEARLY cost savings in USD.",
      hint: "1,250 x 12.",
      ans: ["15000", "15,000", "15000.0", "usd15000"],
      exp: "USD 1,250/month x 12 months = USD 15,000 saved per year."
    },
    {
      type: "num",
      q: "32. [Numerical] Older air chillers and battery losses waste an extra 200 kW nonstop across an entire 8,760-hour year at USD 0.10/kWh. Calculate total YEARLY wasted electricity cost in USD.",
      hint: "200 kW x 8,760 hrs x 0.10.",
      ans: ["175200", "175,200", "175200.0", "usd175200"],
      exp: "200 x 8,760 = 1,752,000 kWh/yr -> x USD 0.10/kWh = USD 175,200 yearly overhead cost."
    },
    {
      type: "num",
      q: "33. [Numerical] A cloud datacenter emits 240 metric tons of CO2 per year while delivering 600 MWh of yearly IT compute energy. Calculate Carbon Usage Effectiveness (CUE = CO2 tons / IT MWh) as an exact decimal.",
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
