/* ==========================================================================
   CLOUD COMPUTING UNIT 2 — PRACTICE REVEAL & 33-QUESTION QUIZ ENGINE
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

  /* 2. UNIT 2 QUIZ (25 CONCEPTUAL MCQs + 8 FRESH NUMERICALS = 33 QUESTIONS) */
  const CC_U2_QUIZ = [
    {
      type: "mcq",
      q: "1. What architectural additions separate Cloud Computing from general Distributed Computing?",
      hint: "Both span networked nodes, yet Cloud layers business delivery and multi-tenant isolation atop distributed systems.",
      options: [
        "Disabling virtualization and removing remote APIs",
        "Hardware virtualization multi-tenancy, on-demand API self-service, metered utility billing, and contractual SLA delivery",
        "Mandatory use of heterogeneous uncoordinated desktop volunteers only",
        "Restricting connectivity exclusively to single local LAN cables"
      ],
      ans: 1,
      exp: "Distributed systems solve multi-node coordination; Cloud Computing wraps distributed infrastructure in multi-tenant isolation, elastic APIs, and utility metering."
    },
    {
      type: "mcq",
      q: "2. How does a Cluster differ structurally from a Grid in ownership and hardware?",
      hint: "Same rack + identical boxes vs. different universities/organizations.",
      options: [
        "Clusters federate unrelated internet hosts; Grids live in one cabinet",
        "Clusters combine homogeneous LAN nodes under one unified owner, whereas Grids pool heterogeneous, geographically dispersed nodes across independent administrative domains",
        "Grids guarantee sub-millisecond shared-memory access",
        "Clusters disallow Linux operating systems"
      ],
      ans: 1,
      exp: "Clusters unify uniform LAN machines under centralized ownership; Grids bridge diverse cross-institutional systems via middleware."
    },
    {
      type: "mcq",
      q: "3. Which mechanism allows Cloud Providers to maintain 60–80%+ hardware utilization instead of ~15% per customer silo?",
      hint: "Tenant A peaks during banking hours while Tenant B renders video overnight.",
      options: [
        "Forbidding automated scaling",
        "Multi-tenant resource pooling backed by statistical multiplexing of non-overlapping tenant workloads",
        "Installing one dedicated bare-metal machine per HTTP route",
        "Blocking broad network access"
      ],
      ans: 1,
      exp: "Statistical multiplexing aggregates complementary tenant demand peaks onto shared virtualized server pools."
    },
    {
      type: "mcq",
      q: "4. Which NIST characteristic states that consumers provision compute and storage autonomously via APIs/consoles without manual vendor intervention?",
      hint: "Self-service automation.",
      options: [
        "Measured Service",
        "Broad Network Access",
        "On-Demand Self-Service",
        "Vendor Lock-In"
      ],
      ans: 2,
      exp: "On-Demand Self-Service empowers unilateral automated resource provisioning with zero human staff coordination."
    },
    {
      type: "mcq",
      q: "5. What happens technically during 'Noisy-Neighbor' contention in a public multi-tenant cloud?",
      hint: "Think shared host CPU caches, network NICs, or storage IOPS.",
      options: [
        "Physical datacenter HVAC stops completely",
        "One co-located tenant saturates shared physical bus bandwidth, cache, or disk I/O queues on the host machine, degrading sibling VMs",
        "Cloud Billing doubles arbitrarily without API calls",
        "A Private Cloud automatically bursts into a Community Cloud"
      ],
      ans: 1,
      exp: "Heavy I/O or network saturation by a neighboring VM on shared physical hardware can degrade noisy-neighbor latency unless isolated tiers are chosen."
    },
    {
      type: "mcq",
      q: "6. Contrast Horizontal Scaling (Scaling Out) with Vertical Scaling (Scaling Up):",
      hint: "More instances vs. a larger single machine.",
      options: [
        "Horizontal adds more independent VM/container nodes behind a load balancer; Vertical upgrades CPU/RAM specs on an existing node",
        "Horizontal deletes databases; Vertical runs strictly across multiple continents",
        "Vertical offers infinite zero-downtime scale beyond any motherboard limit",
        "Both phrases mean migrating from Public to Private cloud"
      ],
      ans: 0,
      exp: "Scaling out increases instance count horizontally (resilient and virtually unbounded), whereas scaling up hits single-machine hardware limits."
    },
    {
      type: "mcq",
      q: "7. Which cloud disadvantage hits bandwidth-heavy media streaming companies hardest when serving public users straight out of cloud object buckets?",
      hint: "Ingress uploads are free, outbound transfers cost per GB.",
      options: [
        "Physical tape rotation wear",
        "High public internet Data Egress (outbound bandwidth) fees and egress transfer lock-in",
        "Too few hypervisors",
        "Absence of HTTPS encryption"
      ],
      ans: 1,
      exp: "Hyperscalers often bill USD 0.08–0.12/GB on public outbound egress traffic unless offset via CDNs or specialized storage providers."
    },
    {
      type: "mcq",
      q: "8. Across Cloud Service Models, which stack tier lets consumers install custom Linux kernel modules and configure OS firewall sysctl parameters?",
      hint: "Consumers administer the Guest OS directly.",
      options: ["SaaS", "FaaS", "IaaS", "PaaS"],
      ans: 2,
      exp: "Infrastructure as a Service exposes full guest OS administrative authority inside VMs, unlike managed PaaS, FaaS, or SaaS."
    },
    {
      type: "mcq",
      q: "9. Which service category focuses strictly on executing managed OCI containers declaratively without administering Kubernetes master servers?",
      hint: "GKE, EKS, and AKS sit cleanly here.",
      options: ["CaaS (Containers as a Service)", "SaaS", "Grid Computing", "Physical Co-location"],
      ans: 0,
      exp: "CaaS abstracts cluster control-plane management between raw IaaS VMs and high-level PaaS."
    },
    {
      type: "mcq",
      q: "10. What principal technical limitation must engineers mitigate when selecting Serverless FaaS (such as AWS Lambda) for low-latency synchronous APIs?",
      hint: "Spinning up a cold micro-VM container after idle inactivity takes extra milliseconds.",
      options: [
        "Requiring physical HVAC installation per function",
        "Cold-start initialization delays and maximum execution timeout caps per invocation",
        "Manual OS security patching every Tuesday",
        "Paying flat 24/7 idle server rent"
      ],
      ans: 1,
      exp: "Ephemeral FaaS containers undergo cold-start boot latency when scaled from zero and impose strict per-request timeout bounds."
    },
    {
      type: "mcq",
      q: "11. Which cloud deployment model shares infrastructure across a closed federation of hospitals complying jointly with healthcare data protection regulations?",
      hint: "Shared by distinct organizations bound by an identical regulatory or mission goal.",
      options: ["Public Cloud", "Private Cloud", "Community Cloud", "Serverless Grid"],
      ans: 2,
      exp: "A Community Cloud isolates infrastructure cleanly for a bounded group of institutions sharing compliance, policy, or sector missions."
    },
    {
      type: "mcq",
      q: "12. What is 'Cloud Bursting' within a Hybrid Cloud deployment?",
      hint: "Baseline load privately, peak traffic overflowing outward securely.",
      options: [
        "Deleting a Private Cloud permanently during power failure",
        "Running baseline workloads steadily on Private infrastructure while overflowing seasonal traffic spikes automatically onto elastic Public Cloud capacity",
        "Purchasing extra physical bare-metal cabinets exclusively for 10 holiday days",
        "Moving databases inside local browser storage"
      ],
      ans: 1,
      exp: "Cloud Bursting retains predictable baseline workloads privately and leases temporary Public Cloud compute exclusively during overload spikes."
    },
    {
      type: "mcq",
      q: "13. Why do enterprises adopt Multi-Cloud architectures alongside Hybrid Clouds?",
      hint: "Using AWS and GCP together rather than relying on one vendor.",
      options: [
        "Because public clouds ban TCP networking",
        "To eliminate single-vendor lock-in, prevent global single-CSP outage exposure, and combine best-of-breed specialized services",
        "To increase upfront hardware CapEx spending",
        "Because Availability Zones do not exist inside one CSP"
      ],
      ans: 1,
      exp: "Multi-cloud hedges vendor concentration risk and pairs domain strengths (such as GCP BigQuery + AWS EC2 ecosystems)."
    },
    {
      type: "mcq",
      q: "14. Inside any hyperscale Cloud Region, what architectural boundary ensures a localized fire or utility power outage does not take down redundant application instances?",
      hint: "Isolated data-center clusters linked via sub-2ms fiber within the same Region.",
      options: ["Edge PoP Cache", "Availability Zone (AZ)", "Single Rack Switch", "Tenant Subnet ID"],
      ans: 1,
      exp: "Availability Zones occupy separate buildings with independent power substations, cooling plants, and flood planes."
    },
    {
      type: "mcq",
      q: "15. Which flagship Google Cloud Platform service offers a serverless, petabyte-scale columnar SQL analytics warehouse requiring zero cluster VM provisioning?",
      hint: "GCP's crown jewel analytical OLAP engine.",
      options: ["AWS S3", "Azure Entra ID", "Google BigQuery", "Amazon EC2"],
      ans: 2,
      exp: "BigQuery separates storage from serverless Dremel compute slots, scaling petabyte SQL queries automatically."
    },
    {
      type: "mcq",
      q: "16. An enterprise relies heavily on Microsoft Windows Server, Active Directory identities, and .NET applications seeking seamless hybrid licensing. Which CSP and identity system align natively?",
      hint: "Enterprise Microsoft stack + Entra ID.",
      options: [
        "GCP + Cloud Spanner",
        "Microsoft Azure + Microsoft Entra ID (formerly Azure AD)",
        "AWS + Route 53",
        "Globus Toolkit + Grid"
      ],
      ans: 1,
      exp: "Microsoft Azure pairs natively with Entra ID SSO and offers Azure Hybrid Benefit licensing parity for Windows/SQL estates."
    },
    {
      type: "mcq",
      q: "17. Identify the exact cross-provider mapping for Object Storage across AWS, Microsoft Azure, and GCP:",
      hint: "S3 -> Blob -> Cloud Storage.",
      options: [
        "AWS EBS / Azure Managed Disks / GCP Persistent Disk",
        "Amazon S3 / Azure Blob Storage / Google Cloud Storage",
        "AWS Lambda / Azure AKS / GCP BigQuery",
        "AWS RDS / Azure Front Door / GCP VPC"
      ],
      ans: 1,
      exp: "S3, Azure Blob Storage, and Cloud Storage serve as the foundational infinitely scalable HTTP REST object stores on their respective platforms."
    },
    {
      type: "mcq",
      q: "18. Contrast 'Cloud Portability' with 'Cloud Interoperability' under Open Cloud Standards:",
      hint: "Moving workloads cleanly vs. communicating live across platforms.",
      options: [
        "Portability means zero network security; Interoperability means physical disks",
        "Portability allows migrating apps/data across providers without code rewrites; Interoperability enables systems across heterogeneous clouds to exchange data & operations cleanly",
        "Both terms exclusively refer to laptop battery efficiency",
        "Neither relates to open cloud APIs"
      ],
      ans: 1,
      exp: "Portability avoids rewrite friction when shifting clouds; Interoperability standardizes live data/control exchange across cloud boundaries."
    },
    {
      type: "mcq",
      q: "19. Which DMTF standard defines a portable VM appliance package (.ovf / .ova) encapsulating virtual disks and XML descriptors across hypervisors?",
      hint: "Open Virtualization Format.",
      options: ["CDMI", "OVF", "SAML 2.0", "OCCI"],
      ans: 1,
      exp: "DMTF OVF packages VM configuration and disk images in a hypervisor-agnostic format deployable across VMware, KVM, and clouds."
    },
    {
      type: "mcq",
      q: "20. Which SNIA standard specifies a vendor-neutral RESTful data-plane interface for managing cloud object storage, metadata tags, and retention policies?",
      hint: "Cloud Data Management Interface.",
      options: ["CDMI", "TOSCA", "OVF", "EBS"],
      ans: 0,
      exp: "SNIA CDMI defines standard HTTP CRUD operations and storage-capability metadata across disparate object storage platforms."
    },
    {
      type: "mcq",
      q: "21. Which OASIS declarative YAML/XML standard models application topology graphs, component dependencies, and lifecycle operations cleanly across clouds?",
      hint: "Topology and Orchestration Specification for Cloud Applications.",
      options: ["OVF", "TOSCA", "CDMI", "ICMP"],
      ans: 1,
      exp: "OASIS TOSCA describes portable cloud application blueprints independent of single-vendor IaC languages."
    },
    {
      type: "mcq",
      q: "22. What function do OGF's OCCI and DMTF's CIMI serve cleanly across multi-cloud environments?",
      hint: "RESTful infrastructure lifecycle control interfaces.",
      options: [
        "Compressing video MP4 streams",
        "Standardized HTTP REST APIs for creating, monitoring, and managing IaaS compute, storage & network resources across vendors",
        "Assigning Ethernet MAC addresses directly to bare copper",
        "Replacing SQL schemas inside mobile browsers"
      ],
      ans: 1,
      exp: "Both OCCI and CIMI standardize control-plane REST APIs for cross-cloud infrastructure management."
    },
    {
      type: "mcq",
      q: "23. Which modern CNCF open standard ensures Docker/container images build once and run identically across AWS EKS, Azure AKS, GCP GKE, and on-premises servers?",
      hint: "Open Container Initiative.",
      options: [
        "Proprietary AMI snapshots",
        "OCI (Open Container Initiative) Image & Runtime Spec",
        "Token Ring LAN frames",
        "Closed SaaS webhooks"
      ],
      ans: 1,
      exp: "OCI container image formatting guarantees binary runtime portability across all modern container orchestrators."
    },
    {
      type: "mcq",
      q: "24. What role does OASIS SAML 2.0 perform cleanly in Multi-Cloud and Hybrid Cloud enterprise security?",
      hint: "Federated Single Sign-On XML security assertions.",
      options: [
        "Cooling physical server racks",
        "Federated Single Sign-On allowing corporate Identity Providers to issue signed auth tokens accepted across multiple CSPs and SaaS apps",
        "Formatting NVMe SSD blocks",
        "Replacing TCP routing with UDP broadcasts"
      ],
      ans: 1,
      exp: "SAML 2.0 centralizes identity verification cleanly so employees access AWS, Azure, GCP, and SaaS portals with uniform MFA policies."
    },
    {
      type: "mcq",
      q: "25. Within the three AWS, Azure, and GCP platforms, identify the exact globally equivalent Trio for Virtual Network Isolation:",
      hint: "Virtual Private Cloud / Virtual Network.",
      options: [
        "AWS S3 / Azure Blob / GCP GCS",
        "AWS VPC / Azure VNet / GCP VPC",
        "AWS EC2 / Azure SQL / GCP BigQuery",
        "AWS Route 53 / Azure Entra / GCP GKE"
      ],
      ans: 1,
      exp: "VPC (AWS), Virtual Network / VNet (Azure), and Global VPC (GCP) establish software-defined private network boundaries."
    },

    // --- 8 FRESH VERIFIED NUMERICALS (Q26 - Q33) ---
    {
      type: "num",
      q: "26. [Numerical] Applying Amdahl's Law: a workload has an unparallelizable serial fraction s = 20% (0.20) running across P = 4 processor cores. Compute overall speedup factor (e.g., 2.5).",
      hint: "S(4) = 1 / [0.20 + (0.80 / 4)].",
      ans: ["2.5", "2.5x", "2.50", "2.50x"],
      exp: "0.80 / 4 = 0.20 -> denominator = 0.20 + 0.20 = 0.40 -> S(4) = 1 / 0.40 = 2.5x."
    },
    {
      type: "num",
      q: "27. [Numerical] An application transfers 12,000 GB outbound to external internet users per month at USD 0.09/GB. Compute total monthly egress charge in USD (enter number only).",
      hint: "Multiply 12,000 by 0.09.",
      ans: ["1080", "1080.0", "1080.00"],
      exp: "12,000 GB x 0.09 USD/GB = USD 1,080/month."
    },
    {
      type: "num",
      q: "28. [Numerical] A Serverless FaaS endpoint averages USD 2.00 per 1 Million invocations. Compute total monthly execution charge in USD if the API handles 40 Million invocations in one month.",
      hint: "40 x 2.00.",
      ans: ["80", "80.0", "80.00"],
      exp: "40 Million x 2.00 USD/Million = USD 80/month."
    },
    {
      type: "num",
      q: "29. [Numerical] A dedicated PaaS tier costs USD 300/month, while a FaaS equivalent costs USD 2.50 per 1 Million requests. At how many MILLION monthly requests do PaaS and FaaS costs break even?",
      hint: "300 / 2.50.",
      ans: ["120", "120m", "120.0"],
      exp: "300.00 / 2.50 = 120 Million requests/month."
    },
    {
      type: "num",
      q: "30. [Numerical] Under Hybrid Cloud Bursting, a firm rents 100 temporary Public Cloud VMs for 120 peak hours/year at USD 0.15/VM-hour. Compute annual public burst spend in USD.",
      hint: "100 x 120 x 0.15.",
      ans: ["1800", "1800.0", "1800.00"],
      exp: "100 VMs x 120 hrs x 0.15 USD/hr = 12,000 x 0.15 = USD 1,800/year."
    },
    {
      type: "num",
      q: "31. [Numerical] A cloud application links Frontend (0.99), Auth (0.99), and Database (0.99) sequentially in series with zero fallback. Compute composite series availability percentage (round to 2 decimals, e.g. 97.03).",
      hint: "A_series = 0.99 x 0.99 x 0.99 = 0.99^3.",
      ans: ["97.03", "97.03%"],
      exp: "0.99^3 = 0.970299 = 97.03% overall reliability."
    },
    {
      type: "num",
      q: "32. [Numerical] Four unrelated enterprise tenants require 25 peak vCPUs each if run separately (100 vCPUs total). Under Statistical Multiplexing, complementary peaks cap concurrent pool demand at 60 vCPUs. Compute percentage vCPU hardware reduction (%).",
      hint: "((100 - 60) / 100) x 100.",
      ans: ["40", "40%", "40.0"],
      exp: "Pooling saves 40 out of 100 vCPUs = 40% hardware reduction."
    },
    {
      type: "num",
      q: "33. [Numerical] Upgrading a single-zone SLA from 99.9% (525.60 min/yr) to 99.99% (52.56 min/yr) removes how many MINUTES of permitted annual downtime?",
      hint: "525.60 - 52.56.",
      ans: ["473.04"],
      exp: "525.60 - 52.56 = 473.04 fewer downtime minutes per year."
    }
  ];

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  const startPanel = document.getElementById("quizStartPanel");
  const startBtn = document.getElementById("startQuizBtn");
  const quizMount = document.getElementById("quizMount");
  const scoreBadge = document.getElementById("score-cc-unit-2");
  let questionStatus = new Array(CC_U2_QUIZ.length).fill(null);

  function renderQuiz(onlyWrong) {
    const indices = [];
    for (let i = 0; i < CC_U2_QUIZ.length; i++) {
      if (!onlyWrong || questionStatus[i] === false) indices.push(i);
    }
    if (indices.length === 0) return;

    let html = "";
    indices.forEach((idx) => {
      const item = CC_U2_QUIZ[idx];
      html += `<div class="q-block" data-qidx="${idx}">`;
      html += `<div class="q-text">${esc(item.q)}</div>`;
      if (item.type === "mcq") {
        html += `<div class="q-opts">`;
        item.options.forEach((opt, oIdx) => {
          html += `<label class="q-opt"><input type="radio" name="ccu2q_${idx}" value="${oIdx}" /><span>${esc(opt)}</span></label>`;
        });
        html += `</div>`;
      } else {
        html += `<input class="q-input" type="text" id="ccu2num_${idx}" placeholder="Enter exact value..." autocomplete="off" />`;
      }
      html += `<div style="margin-top:0.5rem;"><button type="button" class="btn hint-btn" data-hint="${idx}" style="font-size:0.78rem; padding:0.24rem 0.58rem;">💡 Show Hint</button></div>`;
      html += `<div class="q-hint" id="ccu2hint_${idx}">${esc(item.hint)}</div>`;
      html += `<div class="q-feedback" id="ccu2fb_${idx}"></div>`;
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
        const hEl = document.getElementById(`ccu2hint_${b.dataset.hint}`);
        if (hEl) hEl.classList.toggle("show");
      });
    });

    document.getElementById("gradeQuizBtn").addEventListener("click", gradeQuiz);
    document.getElementById("retryWrongBtn").addEventListener("click", () => renderQuiz(true));
    document.getElementById("resetQuizBtn").addEventListener("click", () => {
      questionStatus = new Array(CC_U2_QUIZ.length).fill(null);
      scoreBadge.textContent = `In Progress (0 / ${CC_U2_QUIZ.length})`;
      renderQuiz(false);
    });
  }

  function gradeQuiz() {
    const blocks = Array.from(quizMount.querySelectorAll(".q-block"));
    blocks.forEach((blk) => {
      const idx = parseInt(blk.dataset.qidx, 10);
      const item = CC_U2_QUIZ[idx];
      const fb = document.getElementById(`ccu2fb_${idx}`);
      blk.classList.remove("is-right", "is-wrong");

      let ok = false;
      if (item.type === "mcq") {
        const picked = blk.querySelector(`input[name="ccu2q_${idx}"]:checked`);
        ok = Boolean(picked && parseInt(picked.value, 10) === item.ans);
      } else {
        const raw = (document.getElementById(`ccu2num_${idx}`)?.value || "").trim();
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
    scoreBadge.textContent = `Score: ${totalCorrect} / ${CC_U2_QUIZ.length}`;
    const retryBtn = document.getElementById("retryWrongBtn");
    if (retryBtn) retryBtn.classList.toggle("is-hidden", totalWrong === 0);
  }

  if (startBtn && quizMount && startPanel) {
    startBtn.addEventListener("click", () => {
      scoreBadge.textContent = `In Progress (0 / ${CC_U2_QUIZ.length})`;
      renderQuiz(false);
    });
  }
})();
