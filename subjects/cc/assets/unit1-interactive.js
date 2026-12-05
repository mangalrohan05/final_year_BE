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
      q: "1. Which characteristic cleanly distinguishes Cluster Computing from Grid Computing?",
      hint: "Compare hardware homogeneity, network span, and administrative ownership.",
      options: [
        "Cluster Computing spans unrelated continents over slow WANs; Grid Computing sits in one rack",
        "Cluster Computing couples homogeneous nodes on a fast local LAN under single ownership, whereas Grid Computing federates heterogeneous, geographically distributed systems under separate domains",
        "Grid Computing requires Type-1 hypervisors while Cluster Computing forbids OS kernels",
        "Neither model supports parallel execution"
      ],
      ans: 1,
      exp: "Clusters unify identical local LAN nodes via one scheduler; Grids bridge diverse independent wide-area machines via middleware."
    },
    {
      type: "mcq",
      q: "2. How do OS Containers achieve substantially higher density and millisecond startup compared to Hardware Virtual Machines?",
      hint: "Think about whether each container boots its own full guest kernel.",
      options: [
        "Containers delete networking sockets completely",
        "Containers share the single host OS kernel using Linux namespaces and cgroups rather than booting duplicate full guest kernels per instance",
        "Containers require dedicated physical bare-metal BIOS per app",
        "Containers bypass RAM allocation completely"
      ],
      ans: 1,
      exp: "Sharing the host OS kernel eliminates duplicate guest OS memory overhead and BIOS/kernel boot delays."
    },
    {
      type: "mcq",
      q: "3. Why do IoT and autonomous telemetry workloads integrate Edge / Fog Computing ahead of centralized Cloud regions?",
      hint: "Evaluate WAN round-trip latency and raw sensor bandwidth.",
      options: [
        "Central clouds prohibit HTTPS traffic",
        "Local pre-processing cuts round-trip response latency below 10 ms and filters redundant raw sensor traffic before expensive WAN uploads",
        "Edge hardware always offers larger disk pools than hyperscalers",
        "Edge nodes remove all authentication needs"
      ],
      ans: 1,
      exp: "Processing real-time inference or anomaly filters near the source satisfies tight latency constraints and minimizes backhaul congestion."
    },
    {
      type: "mcq",
      q: "4. Under Serverless / Function-as-a-Service (FaaS), how are customers billed and what happens during zero incoming traffic?",
      hint: "Think about scale-to-zero execution.",
      options: [
        "Flat annual CapEx lease per dedicated physical chassis",
        "Fine-grained billing strictly per invocation duration and allocated memory, scaling automatically down to zero cost during idle periods",
        "Fixed hourly VM billing even when requests equal zero",
        "Only per GB of relational SQL indexes"
      ],
      ans: 1,
      exp: "FaaS providers spin ephemeral micro-environments only when triggered and eliminate idle compute charges."
    },
    {
      type: "mcq",
      q: "5. Which 1961 computer scientist formalized the prediction at MIT that computation would eventually operate as a metered public utility?",
      hint: "Co-organizer of early AI & time-sharing foundations.",
      options: ["Linus Torvalds", "John McCarthy", "Edgar Codd", "Tim Berners-Lee"],
      ans: 1,
      exp: "John McCarthy predicted in 1961 that computation could become organized as a public utility comparable to telephone systems."
    },
    {
      type: "mcq",
      q: "6. Which 1972 milestone introduced practical Type-1 hardware virtualization partitioning single physical hardware into isolated multi-OS guest VMs?",
      hint: "Developed on System/370 mainframes.",
      options: [
        "AWS Elastic Compute Cloud",
        "IBM VM/370 Hypervisor",
        "Docker Engine 1.0",
        "OpenStack Nova"
      ],
      ans: 1,
      exp: "IBM CP-40 and VM/370 proved that multiple isolated virtual machines could run concurrently atop one physical host."
    },
    {
      type: "mcq",
      q: "7. Which commercial cloud milestone in 2006 popularized external self-service utility Object Storage and pay-per-hour virtual servers via APIs?",
      hint: "Two foundational services: S3 and EC2.",
      options: [
        "Salesforce multi-tenant CRM",
        "Amazon Web Services launching S3 and EC2",
        "NASA OpenStack release",
        "Kubernetes v1.0 release"
      ],
      ans: 1,
      exp: "AWS launched S3 and EC2 publicly in 2006, establishing the modern commercial utility IaaS market."
    },
    {
      type: "mcq",
      q: "8. What primary financial transformation makes Cloud Computing attractive to fast-growing startups?",
      hint: "Compare upfront sunk facility spending against variable revenue-aligned operating billing.",
      options: [
        "Converting predictable operating expenses into multi-million upfront Capital Expenditure",
        "Converting heavy upfront Capital Expenditure (CapEx) into flexible consumption-based Operational Expenditure (OpEx)",
        "Requiring physical depreciation schedules on private power transformers",
        "Mandating fixed 5-year leases for every CPU core"
      ],
      ans: 1,
      exp: "OpEx billing avoids locking scarce startup capital into fixed server hardware before product demand is verified."
    },
    {
      type: "mcq",
      q: "9. What severe operational risk occurs on-premises when infrastructure capacity is provisioned strictly for average load rather than peak traffic?",
      hint: "What happens to incoming customer requests during a 4x flash sale spike?",
      options: [
        "Over-provisioning idle waste",
        "Under-provisioning failures: dropped connections, high tail latency, and HTTP 503 outages during surges",
        "Automatic transition to Serverless pricing",
        "Zero electricity consumption"
      ],
      ans: 1,
      exp: "Sizing fixed servers for average traffic leaves zero headroom for sudden spikes, degrading availability and losing customer revenue."
    },
    {
      type: "mcq",
      q: "10. When might running steady 100%-utilized 24/7 static workloads in the public cloud on purely On-Demand pricing become MORE expensive over 5 years than owned infrastructure?",
      hint: "Think about high continuous utilization without Reserved commitments or auto-scaling.",
      options: [
        "During variable weekend burst traffic",
        "When continuous 24/7 flat workloads gain zero benefit from elasticity yet pay continuous On-Demand retail rates and heavy egress charges",
        "Whenever shutting idle test servers down every night",
        "Whenever utilizing managed SaaS CRM"
      ],
      ans: 1,
      exp: "Maximum TCO savings come from elasticity, right-sizing, or Reserved/Savings commitments; unoptimized 24/7 On-Demand instances can erode cloud savings."
    },
    {
      type: "mcq",
      q: "11. According to NIST SP 800-145, which five essential characteristics formally define Cloud Computing?",
      hint: "Self-service, network access, pooling, elasticity, metering.",
      options: [
        "Single-tenancy, Manual cabling, Fixed CapEx, LAN-only access, Flat pricing",
        "On-demand self-service, Broad network access, Resource pooling, Rapid elasticity, Measured service",
        "Dedicated hardware only, Zero virtualization, Offline tape backups, Custom ASICs, Fixed capacity",
        "GPL licensing, Peer-to-peer routing, Thick clients, Manual provisioning, Static leasing"
      ],
      ans: 1,
      exp: "NIST SP 800-145 explicitly lists these five essential properties alongside three service models and four deployment models."
    },
    {
      type: "mcq",
      q: "12. Within the NIST Cloud Reference Architecture, which actor performs service Intermediation, Aggregation, and Arbitrage between Consumers and Providers?",
      hint: "Acts as a multi-cloud value-added intermediary.",
      options: ["Cloud Carrier", "Cloud Auditor", "Cloud Broker", "Hypervisor"],
      ans: 2,
      exp: "A Cloud Broker enhances, bundles, or dynamically routes workloads across one or more Cloud Providers on a Consumer's behalf."
    },
    {
      type: "mcq",
      q: "13. Which NIST Reference Architecture actor ensures physical fiber connectivity and wide-area SLA transport between Cloud Consumers and Cloud Providers?",
      hint: "Telecom and network transport provider.",
      options: ["Cloud Auditor", "Cloud Carrier", "Platform Engineer", "Container Runtime"],
      ans: 1,
      exp: "The Cloud Carrier provides network transport links, telecom MPLS backbones, and dedicated fiber interconnects."
    },
    {
      type: "mcq",
      q: "14. Across the 5-Layer Cloud Stack, which layer houses Type-1 Hypervisors, Software-Defined Storage (SDS), and Software-Defined Networking (SDN)?",
      hint: "Sits directly above Physical Hardware and below the IaaS API Control Plane.",
      options: [
        "Application Layer (SaaS)",
        "Virtualization & Resource Pooling Layer",
        "End-User Presentation Tier",
        "Enterprise ERP Layer"
      ],
      ans: 1,
      exp: "Layer 2 (Virtualization & Resource Abstraction) slices bare-metal CPUs, disks, and networks into logically isolated pools."
    },
    {
      type: "mcq",
      q: "15. Contrast resource utilization between Traditional On-Premises Silos and Virtualized Cloud Pooling:",
      hint: "Static dedicated silos vs multiplexed multi-tenant hosts.",
      options: [
        "On-premises achieves 95% utilization whereas Cloud sits below 5%",
        "Traditional silos commonly average ~10–20% due to peak sizing per app, whereas multi-tenant cloud resource pooling reaches ~60–80%+",
        "Both architectures sit strictly at 50% fixed utilization",
        "Virtualization reduces CPU utilization by preventing sharing"
      ],
      ans: 1,
      exp: "Multiplexing diverse customer demand curves across shared hosts eliminates single-application peak-overprovisioning waste."
    },
    {
      type: "mcq",
      q: "16. At the Infrastructure-as-a-Service (IaaS) stack level, which group of services is directly exposed to Consumer DevOps teams?",
      hint: "Think EC2, EBS, S3, and VPC.",
      options: [
        "Pre-built commercial HR & Payroll suites only",
        "Virtual machines, elastic block/object storage, virtual private networks, load balancers & firewall groups",
        "Only browser spreadsheets and email UIs",
        "Only unmanaged datacenter concrete foundations"
      ],
      ans: 1,
      exp: "IaaS provides programmable virtualized compute, storage, and networking primitives while consumers configure OS, runtimes, and apps."
    },
    {
      type: "mcq",
      q: "17. When deploying applications on Platform-as-a-Service (PaaS), which critical operational tasks shift off the Consumer onto the Cloud Provider?",
      hint: "Compare IaaS vs PaaS.",
      options: [
        "All IAM role assignments and customer data ownership",
        "Host virtualization, guest OS security patching, language runtime updates, and managed database replication/backups",
        "Writing proprietary domain business code",
        "Choosing user access RBAC lists"
      ],
      ans: 1,
      exp: "PaaS removes OS and runtime maintenance so developers focus purely on source code and data schemas."
    },
    {
      type: "mcq",
      q: "18. Under the Shared Responsibility Model across IaaS, PaaS, and SaaS, which security duties NEVER transfer away from the Cloud Consumer?",
      hint: "Access permissions and sensitive data classification.",
      options: [
        "Physical datacenter perimeter biometric locks",
        "Identity & Access Management (IAM least-privilege roles), endpoint configuration (such as bucket ACLs), and data classification/ownership",
        "Server rack cooling and generator fuel maintenance",
        "Firmware security inside underlying hyperscaler network switches"
      ],
      ans: 1,
      exp: "Providers secure infrastructure 'of' the cloud; Consumers remain permanently responsible for security 'in' the cloud—especially IAM policies and data protection."
    },
    {
      type: "mcq",
      q: "19. Among the 7 Rs of Cloud Migration, what exact technical action characterizes 'Replatform' (Lift, Tinker, and Shift)?",
      hint: "Neither raw VM lift-shift nor complete microservices rewrite.",
      options: [
        "Shutting down obsolete apps completely",
        "Applying minor targeted cloud optimizations (such as switching self-managed MySQL to managed RDS) without rewriting core application architecture",
        "Buying an unrelated commercial SaaS product",
        "Leaving servers permanently on-premises"
      ],
      ans: 1,
      exp: "Replatforming retains core application code while substituting high-effort operational components for managed cloud equivalents."
    },
    {
      type: "mcq",
      q: "20. An audit identifies a custom 2011 internal ticketing script that can be replaced immediately by subscribing to Jira or ServiceNow. Which 'R' migration strategy applies?",
      hint: "Drop custom software and buy commercial SaaS.",
      options: ["Rehost", "Repurchase (Drop-and-Shop)", "Refactor", "Relocate"],
      ans: 1,
      exp: "Repurchasing replaces legacy bespoke software with commercial cloud SaaS subscriptions."
    },
    {
      type: "mcq",
      q: "21. A legacy retail monolith experiences 20x holiday checkout surges and must scale individual microservices independently. Which 'R' strategy fits best?",
      hint: "Highest engineering effort yielding true cloud-native elasticity.",
      options: ["Retire", "Retain", "Refactor / Re-architect", "Rehost unchanged"],
      ans: 2,
      exp: "Refactoring restructures coupled monoliths into elastic microservices, containers, or serverless functions."
    },
    {
      type: "mcq",
      q: "22. How does the Strangler Fig migration pattern cut risk compared to a Big-Bang Cutover?",
      hint: "Look at how API gateways route endpoints progressively.",
      options: [
        "It erases on-premises databases before building cloud replacements",
        "It routes traffic incrementally path-by-path via an API gateway onto new cloud microservices while old routes remain intact until fully retired",
        "It prohibits database replication",
        "It requires all 500 microservices to launch simultaneously at midnight"
      ],
      ans: 1,
      exp: "Strangler Fig shrinks blast radius and enables safe rollback per endpoint while modernizing incrementally."
    },
    {
      type: "mcq",
      q: "23. When migrating an active 5 TB transactional database to the cloud with under 60 seconds of acceptable cutover downtime, which data mechanism works best?",
      hint: "Bulk copy followed by continuous transaction log streaming.",
      options: [
        "Emailing zipped CSV dumps manually",
        "Initial full snapshot load combined with continuous Online Change Data Capture (CDC) streaming live changes until brief DNS cutover",
        "Shutting the production store down for 4 days",
        "Re-typing records manually into forms"
      ],
      ans: 1,
      exp: "CDC captures live writes asynchronously while transferring baseline data, leaving only seconds of catch-up lag at final switchover."
    },
    {
      type: "mcq",
      q: "24. During Cloud Landing Zone setup (Phase 2 of Migration), why must architects carefully audit VPC CIDR IP ranges beforehand?",
      hint: "Think about hybrid VPN / Direct Connect peering with on-premises subnets.",
      options: [
        "CIDR blocks determine electricity voltages",
        "Overlapping IP ranges between cloud VPCs and on-premises corporate LANs break private VPN routing and hybrid connectivity",
        "Browsers forbid CIDR blocks in SaaS logins",
        "Subnet ranges limit object storage durability"
      ],
      ans: 1,
      exp: "Non-overlapping IPv4 CIDR allocation is essential before establishing Site-to-Site VPNs or Direct Connect links."
    },
    {
      type: "mcq",
      q: "25. Which open architecture mitigation directly reduces long-term Cloud Vendor Lock-In during Refactoring migrations?",
      hint: "Choose portable abstractions over proprietary-only APIs.",
      options: [
        "Hardcoding proprietary single-vendor database APIs everywhere",
        "Packaging workloads in standard OCI Docker containers, Kubernetes orchestration, Terraform IaC, and open engines like PostgreSQL/Kafka",
        "Avoiding automated CI/CD completely",
        "Manual console clicks without templates"
      ],
      ans: 1,
      exp: "Open container standards and Infrastructure-as-Code templates keep workloads portable across providers."
    },

    // --- 8 FRESH VERIFIED NUMERICALS (Q26 - Q33) ---
    {
      type: "num",
      q: "26. [Numerical] A company runs 12 dedicated fixed servers continuously for 24 hours/day to meet peak bursts, though average daily workload equals only 3 servers across 24 hours. Calculate average server utilization percentage (%).",
      hint: "Utilization = (Useful server-hours / Total provisioned server-hours) x 100.",
      ans: ["25", "25%", "25.0", "25.0%"],
      exp: "Useful = 3 x 24 = 72 server-hrs; Provisioned = 12 x 24 = 288 server-hrs; Utilization = (72 / 288) x 100 = 25%."
    },
    {
      type: "num",
      q: "27. [Numerical] An elastic application runs 20 instances for 6 peak hours/day and 8 instances for the remaining 18 hours/day at a metered rate of USD 0.25 per instance-hour. Compute total daily compute bill (in USD, enter number only).",
      hint: "Total instance-hours = (20 x 6) + (8 x 18), then multiply by 0.25.",
      ans: ["66", "66.0", "66.00"],
      exp: "Instance-hours = 120 + 144 = 264 hrs/day; Daily Bill = 264 x 0.25 = USD 66."
    },
    {
      type: "num",
      q: "28. [Numerical] Assuming 8,760 hours per year (365 days x 24 hrs), how many total HOURS of downtime per year are permitted under a 99.0% availability SLA?",
      hint: "Downtime hours = 8,760 x (1 - 0.99).",
      ans: ["87.6", "87.60"],
      exp: "1 - 0.99 = 0.01 unavailability -> 8,760 x 0.01 = 87.6 hours/year."
    },
    {
      type: "num",
      q: "29. [Numerical] Two independent Availability Zones each guarantee 99.0% (0.99) uptime individually. If an app runs active-active in parallel across both zones, what is combined percentage availability (enter exact %, e.g. 99.xx)?",
      hint: "Parallel A = 1 - (1 - 0.99)^2.",
      ans: ["99.99", "99.99%"],
      exp: "Parallel failure occurs only if both fail simultaneously: 0.01 x 0.01 = 0.0001 -> 1 - 0.0001 = 0.9999 = 99.99%."
    },
    {
      type: "num",
      q: "30. [Numerical] Calculate transfer time in HOURS to upload a 10 TB dataset (10 x 10^12 bytes) over a 1 Gbps (10^9 bps) network link running at 80% effective efficiency (round to 2 decimals).",
      hint: "Bits = 8 x 10^13; Effective bps = 8 x 10^8 bps; Seconds = 100,000 s -> divide by 3,600.",
      ans: ["27.78", "27.77"],
      exp: "8e13 bits / 8e8 bps = 100,000 seconds -> 100,000 / 3,600 = 27.78 hours."
    },
    {
      type: "num",
      q: "31. [Numerical] Virtualization server consolidation merges 60 underutilized single-app physical servers onto pooled physical hosts at a clean 5:1 consolidation ratio (requiring only 12 physical hosts). What percentage hardware server count reduction (%) is achieved?",
      hint: "Saved hosts = 60 - 12 = 48 hosts out of 60.",
      ans: ["80", "80%", "80.0"],
      exp: "Reduction = ((60 - 12) / 60) x 100 = (48 / 60) x 100 = 80%."
    },
    {
      type: "num",
      q: "32. [Numerical] A cloud datacenter consumes 15 MW total facility power (including cooling and power distribution), out of which 10 MW reaches actual IT server compute equipment. Calculate its Power Usage Effectiveness (PUE).",
      hint: "PUE = Total Facility Power / IT Equipment Power.",
      ans: ["1.5", "1.50"],
      exp: "PUE = 15 MW / 10 MW = 1.50 (closer to 1.0 indicates higher energy efficiency)."
    },
    {
      type: "num",
      q: "33. [Numerical] A 3-year On-Premises TCO totals USD 150,000. Equivalent Cloud OpEx costs USD 3,000/month across 36 months. Compute percentage TCO savings (%) achieved by adopting the cloud model.",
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
