/* ==========================================================================
   CLOUD COMPUTING UNIT 1 — PRACTICE REVEAL & 33-QUESTION QUIZ ENGINE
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

  /* 2. UNIT 1 QUIZ (25 CONCEPTUAL MCQs + 8 FRESH NUMERICALS = 33 QUESTIONS) */
  const CC_U1_QUIZ = [
    {
      type: "mcq",
      q: "1. What is the clearest difference between Cluster Computing and Grid Computing?",
      hint: "Compare whether machines are identical or mixed, how close they sit, and who owns them.",
      options: [
        "Cluster Computing connects distant continents over slow internet lines; Grid Computing sits in one rack",
        "Cluster Computing links same-model machines (homogeneous) on a fast local LAN under one owner, while Grid Computing joins mixed computers (heterogeneous) across distant sites under separate owners",
        "Grid Computing requires Type-1 hypervisors while Cluster Computing bans operating systems",
        "Neither model can run tasks in parallel"
      ],
      ans: 1,
      exp: "Clusters join identical local LAN servers under one scheduler; Grids unite diverse wide-area computers using shared coordinator middleware."
    },
    {
      type: "mcq",
      q: "2. How do OS Containers pack more apps on one host and boot in milliseconds compared to Virtual Machines (VMs)?",
      hint: "Think about whether each container needs to boot its own full guest operating system.",
      options: [
        "Containers remove network connections completely",
        "Containers share the single host OS kernel using Linux namespaces and cgroups instead of booting a full separate guest OS per app",
        "Containers need a dedicated physical BIOS chip for each app",
        "Containers skip using RAM memory altogether"
      ],
      ans: 1,
      exp: "Sharing the host OS kernel cuts out duplicate guest OS memory overhead and slow kernel boot delays."
    },
    {
      type: "mcq",
      q: "3. Why do IoT devices and self-driving sensors place Edge / Fog Computing ahead of faraway central cloud regions?",
      hint: "Consider internet round-trip delay and raw sensor upload volume.",
      options: [
        "Central clouds block encrypted HTTPS traffic",
        "Local processing keeps response times below 10 ms and filters extra raw sensor data before costly long-distance WAN uploads",
        "Small edge boxes always hold larger disk arrays than cloud data centers",
        "Edge devices remove the need for user logins"
      ],
      ans: 1,
      exp: "Filtering and reacting near the data source meets tight latency limits and avoids clogging long-distance internet links."
    },
    {
      type: "mcq",
      q: "4. Under Serverless / Function-as-a-Service (FaaS), how are customers billed and what happens when zero traffic arrives?",
      hint: "Think about pay-per-request and automatic scale-to-zero behavior.",
      options: [
        "Fixed yearly upfront fee per physical server box",
        "Metered billing strictly for exact run duration and memory per call, scaling automatically to zero cost when idle",
        "Fixed hourly VM billing even when zero requests arrive",
        "Billed only per gigabyte of SQL database indexes"
      ],
      ans: 1,
      exp: "FaaS providers spin up short-lived environments only when triggered and stop charging completely when requests drop to zero."
    },
    {
      type: "mcq",
      q: "5. Which computer scientist predicted at MIT in 1961 that computing would one day operate like a metered public utility?",
      hint: "Known for early time-sharing and artificial intelligence work at MIT.",
      options: ["Linus Torvalds", "John McCarthy", "Edgar Codd", "Tim Berners-Lee"],
      ans: 1,
      exp: "John McCarthy predicted in 1961 that computation would eventually be organized as a public utility similar to telephone service."
    },
    {
      type: "mcq",
      q: "6. Which 1972 milestone introduced practical Type-1 hardware virtualization, splitting one physical mainframe into isolated guest VMs?",
      hint: "Built by IBM for System/370 mainframes.",
      options: [
        "AWS Elastic Compute Cloud",
        "IBM VM/370 Hypervisor",
        "Docker Engine 1.0",
        "OpenStack Nova"
      ],
      ans: 1,
      exp: "IBM CP-40 and VM/370 proved that multiple isolated virtual machines with separate guest OSes could share one physical host safely."
    },
    {
      type: "mcq",
      q: "7. Which 2006 commercial launch popularized self-service cloud object storage and pay-per-hour virtual servers over web APIs?",
      hint: "Look for the two foundational services named S3 and EC2.",
      options: [
        "Salesforce multi-tenant CRM",
        "Amazon Web Services launching S3 and EC2",
        "NASA OpenStack release",
        "Kubernetes v1.0 release"
      ],
      ans: 1,
      exp: "AWS launched S3 and EC2 publicly in 2006, kicking off modern self-service Infrastructure-as-a-Service (IaaS)."
    },
    {
      type: "mcq",
      q: "8. What major financial benefit attracts startups with limited cash to Cloud Computing?",
      hint: "Compare big upfront equipment purchases against flexible monthly bills.",
      options: [
        "Turning steady monthly bills into multi-million upfront hardware buying costs",
        "Shifting heavy upfront hardware buying cost (CapEx) into flexible usage-based monthly operating bills (OpEx)",
        "Forcing companies to calculate physical power-plant depreciation",
        "Locking teams into fixed 5-year leases for every CPU core"
      ],
      ans: 1,
      exp: "Monthly OpEx billing keeps scarce startup cash free instead of locking it inside physical servers before product demand is proven."
    },
    {
      type: "mcq",
      q: "9. What serious failure happens on local private servers when capacity is sized only for average traffic instead of peak spikes?",
      hint: "Think about what happens to customer requests during a 4x flash sale surge.",
      options: [
        "Over-provisioning idle server waste",
        "Under-provisioning failures: dropped users, high response delays, and HTTP 503 crashes during traffic surges",
        "Automatic switch to zero-cost Serverless billing",
        "Zero server electricity usage"
      ],
      ans: 1,
      exp: "Sizing fixed servers only for average demand leaves no headroom during spikes, causing outages and lost sales."
    },
    {
      type: "mcq",
      q: "10. When can running steady 100%-busy 24/7 workloads in the public cloud on full On-Demand rates cost MORE over 5 years than owning hardware?",
      hint: "Consider nonstop flat usage with zero auto-scaling or multi-year discounts.",
      options: [
        "During short weekend traffic spikes",
        "When nonstop 24/7 flat workloads gain nothing from auto-scaling yet pay continuous retail On-Demand rates plus high outbound data fees (egress)",
        "Whenever shutting idle test servers down every night",
        "Whenever using ready-made SaaS CRM tools"
      ],
      ans: 1,
      exp: "Biggest cloud savings come from elasticity, right-sizing, or Reserved/Savings Plans; unoptimized 24/7 On-Demand VMs can cost more over years."
    },
    {
      type: "mcq",
      q: "11. According to NIST SP 800-145, which five essential traits formally define Cloud Computing?",
      hint: "Self-service, broad internet access, shared pools, rapid scaling, and usage metering.",
      options: [
        "Single-customer hardware, Manual cabling, Fixed CapEx, Office-LAN only, Flat annual price",
        "On-demand self-service, Broad network access, Resource pooling, Rapid elasticity, Measured service",
        "Dedicated bare metal only, Zero virtualization, Offline tape backups, Custom chips, Static sizing",
        "GPL licensing, Peer-to-peer routing, Thick desktop clients, Manual setup tickets, Fixed leases"
      ],
      ans: 1,
      exp: "NIST SP 800-145 defines Cloud Computing using those five core traits plus three service models and four deployment models."
    },
    {
      type: "mcq",
      q: "12. In the NIST Cloud Reference Architecture, which role handles Intermediation (enhancing tools), Aggregation (bundling), and Arbitrage (picking best price)?",
      hint: "Acts as a multi-cloud middleman helping Consumers pick or combine Providers.",
      options: ["Cloud Carrier", "Cloud Auditor", "Cloud Broker", "Hypervisor"],
      ans: 2,
      exp: "A Cloud Broker adds value, bundles services from multiple providers, or routes jobs to the cheapest or fastest cloud provider."
    },
    {
      type: "mcq",
      q: "13. Which NIST Reference Architecture role provides physical fiber cables and wide-area network transport between Consumers and Providers?",
      hint: "Think telecom network and internet carrier.",
      options: ["Cloud Auditor", "Cloud Carrier", "Platform Engineer", "Container Runtime"],
      ans: 1,
      exp: "The Cloud Carrier supplies physical network links, MPLS lines, and private direct fiber connections."
    },
    {
      type: "mcq",
      q: "14. Across the 5-Layer Cloud Stack, which layer holds Type-1 Hypervisors, Software-Defined Storage (SDS), and Software-Defined Networking (SDN)?",
      hint: "Sits directly above physical servers and just below the IaaS API Control Plane.",
      options: [
        "Application Layer (SaaS)",
        "Virtualization & Resource Pooling Layer",
        "End-User Browser Layer",
        "Enterprise ERP Layer"
      ],
      ans: 1,
      exp: "Layer 2 (Virtualization & Resource Pooling) slices raw CPUs, storage racks, and cables into isolated virtual resource pools."
    },
    {
      type: "mcq",
      q: "15. How does average server usage compare between Traditional On-Premises Silos and Shared Multi-Tenant Cloud Pools?",
      hint: "Compare single-app peak boxes against shared multi-customer cloud hosts.",
      options: [
        "On-premises averages 95% usage while Cloud stays below 5%",
        "Traditional single-app servers often average only ~10–20% usage due to peak sizing, while pooled multi-tenant clouds reach ~60–80%+",
        "Both setups stay locked at exactly 50% usage",
        "Virtualization lowers CPU usage by blocking sharing"
      ],
      ans: 1,
      exp: "Sharing hosts safely across many customers' different peak schedules removes single-app idle hardware waste."
    },
    {
      type: "mcq",
      q: "16. At the Infrastructure-as-a-Service (IaaS) layer, which tools do customer DevOps teams control directly?",
      hint: "Think EC2 virtual servers, EBS disks, S3 buckets, and VPC networks.",
      options: [
        "Ready-made commercial HR & Payroll suites only",
        "Virtual machines, elastic block/object storage, virtual private networks (VPCs), load balancers & virtual firewalls",
        "Only browser spreadsheets and email screens",
        "Only raw data-center concrete floors and air conditioners"
      ],
      ans: 1,
      exp: "IaaS hands over programmable virtual compute, storage, and network building blocks while teams install OSes, runtimes, and apps."
    },
    {
      type: "mcq",
      q: "17. When deploying apps on Platform-as-a-Service (PaaS), which daily upkeep tasks shift off the customer onto the Cloud Provider?",
      hint: "Compare what teams stop managing when moving from IaaS to PaaS.",
      options: [
        "All user permissions (IAM) and customer data ownership",
        "Host virtualization, guest OS security patching, language runtime updates, and managed database backups/failover",
        "Writing custom business logic code",
        "Deciding which staff members get admin roles"
      ],
      ans: 1,
      exp: "PaaS automates OS updates, runtime patches, and database backups so developers focus purely on app code and data."
    },
    {
      type: "mcq",
      q: "18. Under the Shared Responsibility Model across IaaS, PaaS, and SaaS, which security duties NEVER transfer away from the Cloud Consumer?",
      hint: "Think user access permissions and protecting sensitive stored data.",
      options: [
        "Physical data-center building guards and door locks",
        "User permissions (IAM least-privilege roles), bucket access settings (ACLs), and protecting sensitive customer data",
        "Server rack cooling fans and backup diesel generators",
        "Firmware inside the cloud vendor's core network switches"
      ],
      ans: 1,
      exp: "Providers secure the infrastructure 'of' the cloud; Customers always own security 'in' the cloud, especially user roles (IAM) and data rules."
    },
    {
      type: "mcq",
      q: "19. Among the 7 Rs of Cloud Migration, what exact action describes 'Replatform' (Lift, Tinker, and Shift)?",
      hint: "Not a raw unchanged VM copy, and not a full microservices rewrite either.",
      options: [
        "Turning off unused old apps permanently",
        "Making small targeted cloud upgrades (like moving self-hosted MySQL to managed RDS) without rewriting core app architecture",
        "Buying a completely different commercial SaaS tool",
        "Leaving servers permanently inside a local office room"
      ],
      ans: 1,
      exp: "Replatforming keeps core application code unchanged while swapping high-effort pieces like self-hosted databases for managed cloud services."
    },
    {
      type: "mcq",
      q: "20. An audit finds an aging 2011 internal helpdesk script that can be replaced immediately by subscribing to Jira or ServiceNow. Which 'R' strategy fits?",
      hint: "Drop old custom software and buy ready-made SaaS.",
      options: ["Rehost", "Repurchase (Drop-and-Shop)", "Refactor", "Relocate"],
      ans: 1,
      exp: "Repurchasing shuts down old custom internal tools and replaces them with ready-made commercial cloud SaaS subscriptions."
    },
    {
      type: "mcq",
      q: "21. A growing store monolith suffers 20x holiday checkout traffic surges and needs each component to scale independently. Which 'R' strategy fits best?",
      hint: "Takes the most engineering work, delivering true cloud-native elasticity.",
      options: ["Retire", "Retain", "Refactor / Re-architect", "Rehost unchanged"],
      ans: 2,
      exp: "Refactoring breaks tightly coupled monoliths into elastic microservices, containers, or serverless functions."
    },
    {
      type: "mcq",
      q: "22. How does the Strangler Fig migration pattern lower risk compared to a Big-Bang Cutover?",
      hint: "Think about how an API gateway moves one web route at a time.",
      options: [
        "It deletes local databases before building cloud replacements",
        "It shifts traffic step-by-step route-by-route through an API gateway onto new cloud services while keeping old routes safe until retired",
        "It bans database syncing during migration",
        "It forces all 500 microservices to switch over together at midnight"
      ],
      ans: 1,
      exp: "Strangler Fig shrinks failure impact and allows instant rollback per endpoint while modernizing gradually."
    },
    {
      type: "mcq",
      q: "23. When moving a live 5 TB transactional database to the cloud with under 60 seconds of downtime allowed, which method works best?",
      hint: "Copy the base snapshot first, then stream live database edits continuously.",
      options: [
        "Emailing zipped CSV files by hand",
        "Full initial snapshot load paired with live Change Data Capture (CDC) streaming ongoing changes until a brief final switchover",
        "Shutting the store database offline for 4 days",
        "Re-typing records manually into web forms"
      ],
      ans: 1,
      exp: "CDC streams live database writes while copying baseline data, leaving only seconds of catch-up lag at final DNS cutover."
    },
    {
      type: "mcq",
      q: "24. During Cloud Landing Zone setup (Phase 2 of Migration), why must engineers check VPC CIDR IP address ranges beforehand?",
      hint: "Think about connecting cloud private networks to office LANs over VPN or Direct Connect.",
      options: [
        "CIDR numbers control server room electricity voltage",
        "Overlapping IP ranges between cloud VPCs and office corporate networks break private VPN routing and hybrid connections",
        "Web browsers block CIDR ranges inside SaaS logins",
        "Subnet ranges limit object storage durability"
      ],
      ans: 1,
      exp: "Non-overlapping IPv4 CIDR ranges are mandatory before linking cloud VPCs with office networks via VPN or Direct Connect."
    },
    {
      type: "mcq",
      q: "25. Which open-standards approach directly reduces long-term Cloud Vendor Lock-In during Refactoring?",
      hint: "Prefer portable industry-standard tools over single-vendor proprietary APIs.",
      options: [
        "Hardcoding single-vendor proprietary database APIs everywhere",
        "Packaging apps in standard OCI Docker containers, Kubernetes, Terraform IaC scripts, and open engines like PostgreSQL or Kafka",
        "Avoiding automated CI/CD testing pipelines",
        "Clicking cloud console menus manually without code templates"
      ],
      ans: 1,
      exp: "Open container formats, Kubernetes, and Infrastructure-as-Code templates keep apps portable across cloud providers."
    },

    // --- 8 FRESH VERIFIED NUMERICALS (Q26 - Q33) ---
    {
      type: "num",
      q: "26. [Numerical] A company runs 12 dedicated fixed servers 24 hours a day to survive rush hours, though average daily work equals only 3 servers across 24 hours. Calculate the average server utilization percentage (%).",
      hint: "Utilization = (Useful server-hours / Total provisioned server-hours) x 100.",
      ans: ["25", "25%", "25.0", "25.0%"],
      exp: "Useful = 3 x 24 = 72 server-hrs; Provisioned = 12 x 24 = 288 server-hrs; Utilization = (72 / 288) x 100 = 25%."
    },
    {
      type: "num",
      q: "27. [Numerical] An elastic web app runs 20 instances for 6 peak hours/day and 8 instances for the other 18 hours/day at USD 0.25 per instance-hour. Compute total daily compute cost (in USD, enter number only).",
      hint: "Total instance-hours = (20 x 6) + (8 x 18), then multiply by 0.25.",
      ans: ["66", "66.0", "66.00"],
      exp: "Instance-hours = 120 + 144 = 264 hrs/day; Daily Bill = 264 x 0.25 = USD 66."
    },
    {
      type: "num",
      q: "28. [Numerical] Using 8,760 hours in a year (365 days x 24 hrs), how many total HOURS of downtime per year are allowed under a 99.0% availability SLA?",
      hint: "Downtime hours = 8,760 x (1 - 0.99).",
      ans: ["87.6", "87.60"],
      exp: "1 - 0.99 = 0.01 failure rate -> 8,760 x 0.01 = 87.6 hours/year."
    },
    {
      type: "num",
      q: "29. [Numerical] Two independent Availability Zones each promise 99.0% (0.99) uptime on their own. If an app runs active-active across both zones at once, what is combined percentage uptime (enter exact %, e.g. 99.xx)?",
      hint: "Parallel availability = 1 - (1 - 0.99)^2.",
      ans: ["99.99", "99.99%"],
      exp: "Outage happens only if both zones fail together: 0.01 x 0.01 = 0.0001 -> 1 - 0.0001 = 0.9999 = 99.99%."
    },
    {
      type: "num",
      q: "30. [Numerical] Calculate upload time in HOURS to transfer a 10 TB dataset (10 x 10^12 bytes) over a 1 Gbps (10^9 bps) network link running at 80% real efficiency (round to 2 decimals).",
      hint: "Bits = 8 x 10^13; Effective speed = 8 x 10^8 bps; Seconds = 100,000 s -> divide by 3,600.",
      ans: ["27.78", "27.77"],
      exp: "8e13 bits / 8e8 bps = 100,000 seconds -> 100,000 / 3,600 = 27.78 hours."
    },
    {
      type: "num",
      q: "31. [Numerical] Virtualization consolidates 60 underused single-app physical servers onto shared hosts at a 5:1 ratio (needing only 12 physical hosts). What percentage of physical servers is saved (%)?",
      hint: "Saved hosts = 60 - 12 = 48 hosts out of 60.",
      ans: ["80", "80%", "80.0"],
      exp: "Reduction = ((60 - 12) / 60) x 100 = (48 / 60) x 100 = 80%."
    },
    {
      type: "num",
      q: "32. [Numerical] A cloud data center draws 15 MW total building power (including cooling and lighting), of which 10 MW powers actual IT compute servers. Calculate its Power Usage Effectiveness (PUE).",
      hint: "PUE = Total Building Power / IT Server Power.",
      ans: ["1.5", "1.50"],
      exp: "PUE = 15 MW / 10 MW = 1.50 (numbers closer to 1.0 mean higher energy efficiency)."
    },
    {
      type: "num",
      q: "33. [Numerical] A 3-year On-Premises setup costs USD 150,000 total. Equivalent Cloud OpEx costs USD 3,000/month across 36 months. Compute percentage TCO savings (%) gained by moving to the cloud.",
      hint: "Cloud = 3,000 x 36 = 108,000 USD; Savings = 42,000 out of 150,000.",
      ans: ["28", "28%", "28.0"],
      exp: "Cloud 3-Yr = USD 108,000; Savings = 150,000 - 108,000 = USD 42,000 -> (42,000 / 150,000) x 100 = 28%."
    }
  ];

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  const startPanel = document.getElementById("quizStartPanel");
  const startBtn = document.getElementById("startQuizBtn");
  const quizMount = document.getElementById("quizMount");
  const scoreBadge = document.getElementById("score-cc-unit-1");
  let questionStatus = new Array(CC_U1_QUIZ.length).fill(null);

  function renderQuiz(onlyWrong) {
    const indices = [];
    for (let i = 0; i < CC_U1_QUIZ.length; i++) {
      if (!onlyWrong || questionStatus[i] === false) indices.push(i);
    }
    if (indices.length === 0) return;

    let html = "";
    indices.forEach((idx) => {
      const item = CC_U1_QUIZ[idx];
      html += `<div class="q-block" data-qidx="${idx}">`;
      html += `<div class="q-text">${esc(item.q)}</div>`;
      if (item.type === "mcq") {
        html += `<div class="q-opts">`;
        item.options.forEach((opt, oIdx) => {
          html += `<label class="q-opt"><input type="radio" name="ccu1q_${idx}" value="${oIdx}" /><span>${esc(opt)}</span></label>`;
        });
        html += `</div>`;
      } else {
        html += `<input class="q-input" type="text" id="ccu1num_${idx}" placeholder="Enter exact value..." autocomplete="off" />`;
      }
      html += `<div style="margin-top:0.5rem;"><button type="button" class="btn hint-btn" data-hint="${idx}" style="font-size:0.78rem; padding:0.24rem 0.58rem;">💡 Show Hint</button></div>`;
      html += `<div class="q-hint" id="ccu1hint_${idx}">${esc(item.hint)}</div>`;
      html += `<div class="q-feedback" id="ccu1fb_${idx}"></div>`;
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
        const hEl = document.getElementById(`ccu1hint_${b.dataset.hint}`);
        if (hEl) hEl.classList.toggle("show");
      });
    });

    document.getElementById("gradeQuizBtn").addEventListener("click", gradeQuiz);
    document.getElementById("retryWrongBtn").addEventListener("click", () => renderQuiz(true));
    document.getElementById("resetQuizBtn").addEventListener("click", () => {
      questionStatus = new Array(CC_U1_QUIZ.length).fill(null);
      scoreBadge.textContent = `In Progress (0 / ${CC_U1_QUIZ.length})`;
      renderQuiz(false);
    });
  }

  function gradeQuiz() {
    const blocks = Array.from(quizMount.querySelectorAll(".q-block"));
    blocks.forEach((blk) => {
      const idx = parseInt(blk.dataset.qidx, 10);
      const item = CC_U1_QUIZ[idx];
      const fb = document.getElementById(`ccu1fb_${idx}`);
      blk.classList.remove("is-right", "is-wrong");

      let ok = false;
      if (item.type === "mcq") {
        const picked = blk.querySelector(`input[name="ccu1q_${idx}"]:checked`);
        ok = Boolean(picked && parseInt(picked.value, 10) === item.ans);
      } else {
        const raw = (document.getElementById(`ccu1num_${idx}`)?.value || "").trim();
        const norm = raw.toLowerCase().replace(/[\s,]+/g, "");
        ok = item.ans.some((a) => norm === a.toLowerCase().replace(/[\s,]+/g, ""));
      }

      questionStatus[idx] = ok;
      blk.classList.add(ok ? "is-right" : "is-wrong");
      fb.innerHTML = `${ok ? "<strong>✓ Correct!</strong> " : "<strong>✗ Incorrect.</strong> "}${esc(item.exp)}`;
      fb.classList.add("show");
    });

    const totalCorrect = questionStatus.filter((v) => v === true).length;
    const totalWrong = questionStatus.filter((v) => v === false).length;
    scoreBadge.textContent = `Score: ${totalCorrect} / ${CC_U1_QUIZ.length}`;
    const retryBtn = document.getElementById("retryWrongBtn");
    if (retryBtn) retryBtn.classList.toggle("is-hidden", totalWrong === 0);
  }

  if (startBtn && quizMount && startPanel) {
    startBtn.addEventListener("click", () => {
      scoreBadge.textContent = `In Progress (0 / ${CC_U1_QUIZ.length})`;
      renderQuiz(false);
    });
  }
})();
