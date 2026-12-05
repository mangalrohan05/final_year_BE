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
      q: "1. Which extra capabilities separate Cloud Computing from basic Distributed Computing?",
      hint: "Both link multiple networked computers, yet Cloud adds business delivery and shared multi-customer isolation.",
      options: [
        "Turning off virtualization and blocking remote web APIs",
        "Virtualization sharing (multi-tenancy), instant self-service APIs, pay-per-use billing, and written uptime contracts (SLAs)",
        "Allowing only uncoordinated volunteer home PCs",
        "Limiting all servers strictly to one local office Ethernet cable"
      ],
      ans: 1,
      exp: "Distributed systems coordinate multiple machines, while Cloud Computing wraps them in isolated multi-customer sharing, self-service APIs, and usage-based billing."
    },
    {
      type: "mcq",
      q: "2. How does a Cluster differ structurally from a Grid in ownership and computer hardware?",
      hint: "Think identical servers in one rack versus mixed computers across different universities.",
      options: [
        "Clusters link unrelated public internet PCs; Grids fit inside one server cabinet",
        "Clusters connect matching LAN servers under one owner, while Grids link mixed computers across distant sites and separate owners (heterogeneous)",
        "Grids guarantee instant shared RAM access with zero network delay",
        "Clusters cannot run Linux operating systems"
      ],
      ans: 1,
      exp: "Clusters unite matching local servers under one admin team, whereas Grids connect diverse hardware across separate organizations using middleware."
    },
    {
      type: "mcq",
      q: "3. How do Cloud Providers keep hardware 60–80%+ busy instead of ~15% in private single-company setups?",
      hint: "Company A peaks during bank hours while Company B processes video jobs overnight.",
      options: [
        "Blocking automatic capacity scaling",
        "Sharing one hardware pool so unrelated customers fill each other's idle gaps (statistical multiplexing)",
        "Giving every web URL its own dedicated physical computer",
        "Disabling broad internet access"
      ],
      ans: 1,
      exp: "Sharing one virtualized pool lets customers with different peak hours keep servers busy (statistical multiplexing)."
    },
    {
      type: "mcq",
      q: "4. Which NIST cloud trait lets teams launch servers and storage automatically via dashboards or APIs without calling support staff?",
      hint: "Self-service automation.",
      options: [
        "Measured Service",
        "Broad Network Access",
        "On-Demand Self-Service",
        "Vendor Lock-In"
      ],
      ans: 2,
      exp: "On-Demand Self-Service lets customers launch and resize resources directly through consoles or APIs without waiting for vendor staff."
    },
    {
      type: "mcq",
      q: "5. What happens technically during a 'Noisy-Neighbor' slowdown on a shared public cloud server?",
      hint: "Think of two virtual machines competing for the same host CPU cache, network card, or disk queue.",
      options: [
        "The entire data center loses air conditioning",
        "One customer's VM fills up the shared physical network, memory cache, or disk speed on that host, slowing sibling VMs",
        "Monthly bills double automatically with zero extra traffic",
        "A Private Cloud automatically turns into a Community Cloud"
      ],
      ans: 1,
      exp: "Heavy disk or network use by one neighbor VM on the same physical server can slow down other VMs unless dedicated hardware tiers are chosen."
    },
    {
      type: "mcq",
      q: "6. Compare Horizontal Scaling (Scaling Out) with Vertical Scaling (Scaling Up):",
      hint: "Adding more server copies versus upgrading one existing server.",
      options: [
        "Horizontal adds extra VM or container copies behind a load balancer; Vertical upgrades CPU and RAM on one machine",
        "Horizontal deletes databases; Vertical runs strictly across continents",
        "Vertical scales infinitely with zero downtime past motherboard limits",
        "Both terms describe moving from Public Cloud to Private Cloud"
      ],
      ans: 0,
      exp: "Scaling out adds more parallel copies (resilient and flexible), whereas scaling up upgrades a single server until it hits hardware size limits."
    },
    {
      type: "mcq",
      q: "7. Which cloud disadvantage hits video streaming startups hardest when serving large files straight from cloud storage buckets?",
      hint: "Uploading files in is free, while sending files out to internet viewers costs per GB.",
      options: [
        "Physical magnetic tape wear",
        "High outbound internet transfer fees (data egress) and costly switching costs",
        "Lack of virtual machine hypervisors",
        "No support for HTTPS encryption"
      ],
      ans: 1,
      exp: "Major clouds often charge USD 0.08–0.12/GB for outbound internet data (egress) unless teams add a CDN cache in front."
    },
    {
      type: "mcq",
      q: "8. Across Cloud Service Models, which tier lets teams install custom Linux kernel tweaks and change OS firewall settings directly?",
      hint: "Customers manage the Guest Operating System directly.",
      options: ["SaaS", "FaaS", "IaaS", "PaaS"],
      ans: 2,
      exp: "Infrastructure as a Service (IaaS) gives teams full admin control inside each virtual machine's operating system, unlike PaaS, FaaS, or SaaS."
    },
    {
      type: "mcq",
      q: "9. Which service model focuses on running managed OCI containers without setting up Kubernetes control servers manually?",
      hint: "AWS EKS, Azure AKS, and Google GKE belong here.",
      options: ["CaaS (Containers as a Service)", "SaaS", "Grid Computing", "Physical Colocation"],
      ans: 0,
      exp: "CaaS manages the Kubernetes control plane for teams, sitting cleanly between raw IaaS servers and higher-level PaaS."
    },
    {
      type: "mcq",
      q: "10. What main technical drawback must developers plan around when picking Serverless FaaS (like AWS Lambda) for fast live APIs?",
      hint: "Starting a fresh container after an idle pause adds extra startup milliseconds.",
      options: [
        "Installing physical cooling units per function",
        "Idle startup delays (cold starts) and strict per-request execution time limits",
        "Applying OS security patches manually every week",
        "Paying flat 24/7 rent for idle servers"
      ],
      ans: 1,
      exp: "Because serverless functions shut down when idle, the next call faces a brief cold-start delay and strict runtime limits."
    },
    {
      type: "mcq",
      q: "11. Which deployment model shares cloud servers across a closed group of hospitals bound by matching healthcare privacy laws?",
      hint: "Shared strictly by separate organizations with an identical rulebook or mission.",
      options: ["Public Cloud", "Private Cloud", "Community Cloud", "Serverless Grid"],
      ans: 2,
      exp: "A Community Cloud serves a closed group of organizations that share compliance rules, security policies, or sector goals."
    },
    {
      type: "mcq",
      q: "12. What does 'Cloud Bursting' mean inside a Hybrid Cloud setup?",
      hint: "Steady daily load runs privately, while sudden traffic spikes overflow safely onto public cloud.",
      options: [
        "Deleting a Private Cloud permanently during a power outage",
        "Running steady daily traffic on Private servers while spilling sudden peak traffic automatically onto Public Cloud servers",
        "Buying permanent physical servers just for a 10-day festival sale",
        "Moving company databases inside user browser storage"
      ],
      ans: 1,
      exp: "Cloud Bursting keeps predictable baseline work private and rents temporary Public Cloud servers only during busy spikes."
    },
    {
      type: "mcq",
      q: "13. Why do organizations use Multi-Cloud setups alongside Hybrid Clouds?",
      hint: "Using AWS and Google Cloud together instead of relying on one vendor alone.",
      options: [
        "Because public clouds block standard TCP networking",
        "To avoid relying on one vendor (vendor lock-in), survive single-provider outages, and pick each vendor's best specialized tools",
        "To increase upfront hardware CapEx spending",
        "Because Availability Zones do not exist inside one cloud provider"
      ],
      ans: 1,
      exp: "Multi-cloud reduces single-vendor dependence and mixes specialized tools (such as GCP BigQuery alongside AWS S3/EC2)."
    },
    {
      type: "mcq",
      q: "14. Inside a Cloud Region, what separate boundary ensures a single building fire or power outage will not take down backup app copies?",
      hint: "Independent data-center buildings linked by fast fiber within the same geographic region.",
      options: ["Edge PoP Cache", "Availability Zone (AZ)", "Single Rack Switch", "Tenant Subnet ID"],
      ans: 1,
      exp: "Availability Zones sit in separate buildings with independent power grids, cooling plants, and flood protection."
    },
    {
      type: "mcq",
      q: "15. Which major Google Cloud Platform service offers a serverless, petabyte-scale SQL analytics warehouse with zero cluster setup?",
      hint: "Google Cloud's flagship serverless analytics tool.",
      options: ["AWS S3", "Azure Entra ID", "Google BigQuery", "Amazon EC2"],
      ans: 2,
      exp: "BigQuery separates storage from serverless compute slots, scaling giant SQL analytics queries automatically."
    },
    {
      type: "mcq",
      q: "16. A company already runs Microsoft Windows Server, Active Directory logins, and .NET apps and wants smooth license reuse. Which cloud fits best?",
      hint: "Microsoft enterprise tools plus Entra ID.",
      options: [
        "GCP + Cloud Spanner",
        "Microsoft Azure + Microsoft Entra ID (formerly Azure AD)",
        "AWS + Route 53",
        "Globus Toolkit + Grid"
      ],
      ans: 1,
      exp: "Microsoft Azure connects natively with Entra ID single sign-on and cuts migration fees through Azure Hybrid Benefit."
    },
    {
      type: "mcq",
      q: "17. Match the exact equivalent Object Storage service across AWS, Microsoft Azure, and GCP:",
      hint: "S3 -> Blob -> Cloud Storage.",
      options: [
        "AWS EBS / Azure Managed Disks / GCP Persistent Disk",
        "Amazon S3 / Azure Blob Storage / Google Cloud Storage",
        "AWS Lambda / Azure AKS / GCP BigQuery",
        "AWS RDS / Azure Front Door / GCP VPC"
      ],
      ans: 1,
      exp: "Amazon S3, Azure Blob Storage, and Google Cloud Storage are the core scalable object storage services on each platform."
    },
    {
      type: "mcq",
      q: "18. Compare 'Cloud Portability' and 'Cloud Interoperability' under Open Cloud Standards:",
      hint: "Moving apps easily to another cloud versus two clouds talking smoothly in real time.",
      options: [
        "Portability removes network security; Interoperability refers to physical hard disks",
        "Portability lets teams move apps and data between clouds without code rewrites; Interoperability lets different clouds exchange data and requests smoothly",
        "Both words describe laptop battery saving modes",
        "Neither term connects to open cloud APIs"
      ],
      ans: 1,
      exp: "Portability prevents rewriting code when switching vendors; Interoperability standardizes live communication across clouds."
    },
    {
      type: "mcq",
      q: "19. Which DMTF standard defines a portable VM package (.ovf / .ova) holding virtual disks and XML settings across hypervisors?",
      hint: "Open Virtualization Format.",
      options: ["CDMI", "OVF", "SAML 2.0", "OCCI"],
      ans: 1,
      exp: "DMTF OVF bundles VM settings and virtual disks into a standard format compatible across VMware, KVM, and clouds."
    },
    {
      type: "mcq",
      q: "20. Which SNIA standard specifies a vendor-neutral REST API for reading, writing, tagging, and managing cloud object storage?",
      hint: "Cloud Data Management Interface.",
      options: ["CDMI", "TOSCA", "OVF", "EBS"],
      ans: 0,
      exp: "SNIA CDMI defines common HTTP storage operations and metadata tags across different object storage vendors."
    },
    {
      type: "mcq",
      q: "21. Which OASIS YAML/XML standard describes portable app components, dependencies, and startup steps across multiple clouds?",
      hint: "Topology and Orchestration Specification for Cloud Applications.",
      options: ["OVF", "TOSCA", "CDMI", "ICMP"],
      ans: 1,
      exp: "OASIS TOSCA models portable cloud app blueprints that work outside any single vendor's setup language."
    },
    {
      type: "mcq",
      q: "22. What do OGF's OCCI and DMTF's CIMI standards provide across multi-cloud setups?",
      hint: "Common REST APIs to start, monitor, and control cloud VMs and storage.",
      options: [
        "Compressing MP4 video streams",
        "Standard HTTP REST APIs for creating, checking, and managing IaaS servers, storage, and networks across different vendors",
        "Assigning hardware MAC addresses to copper cables",
        "Replacing SQL databases inside mobile browsers"
      ],
      ans: 1,
      exp: "Both OCCI and CIMI standardize control APIs so teams manage servers uniformly across different cloud providers."
    },
    {
      type: "mcq",
      q: "23. Which modern CNCF standard guarantees Docker container images build once and run identically on AWS EKS, Azure AKS, GCP GKE, and local servers?",
      hint: "Open Container Initiative.",
      options: [
        "Vendor-only AMI snapshots",
        "OCI (Open Container Initiative) Image & Runtime Spec",
        "Token Ring local network frames",
        "Closed SaaS webhooks"
      ],
      ans: 1,
      exp: "OCI container image standards ensure the exact same container image runs smoothly across all major container platforms."
    },
    {
      type: "mcq",
      q: "24. What role does OASIS SAML 2.0 play in Multi-Cloud and Hybrid Cloud security?",
      hint: "Single Sign-On XML security tokens shared across apps.",
      options: [
        "Cooling server cabinets",
        "Single Sign-On (SSO) letting company login servers issue signed tokens accepted across multiple clouds and SaaS portals",
        "Formatting NVMe SSD blocks",
        "Replacing TCP routing with UDP broadcasts"
      ],
      ans: 1,
      exp: "SAML 2.0 centralizes login rules so employees access AWS, Azure, GCP, and SaaS tools with one corporate identity."
    },
    {
      type: "mcq",
      q: "25. Across AWS, Azure, and GCP, identify the exact equivalent Trio for Private Virtual Network Isolation:",
      hint: "Virtual Private Cloud / Virtual Network.",
      options: [
        "AWS S3 / Azure Blob / GCP GCS",
        "AWS VPC / Azure VNet / GCP VPC",
        "AWS EC2 / Azure SQL / GCP BigQuery",
        "AWS Route 53 / Azure Entra / GCP GKE"
      ],
      ans: 1,
      exp: "VPC (AWS), Virtual Network / VNet (Azure), and Global VPC (GCP) define private isolated cloud network boundaries."
    },

    // --- 8 FRESH VERIFIED NUMERICALS (Q26 - Q33) ---
    {
      type: "num",
      q: "26. [Numerical] Applying Amdahl's Law: a program has a sequential part s = 20% (0.20) running across P = 4 processor cores. Compute overall speedup factor (e.g., 2.5).",
      hint: "S(4) = 1 / [0.20 + (0.80 / 4)].",
      ans: ["2.5", "2.5x", "2.50", "2.50x"],
      exp: "0.80 / 4 = 0.20 -> denominator = 0.20 + 0.20 = 0.40 -> S(4) = 1 / 0.40 = 2.5x."
    },
    {
      type: "num",
      q: "27. [Numerical] An app sends 12,000 GB outbound to public internet users per month at USD 0.09/GB. Compute total monthly outbound transfer (egress) charge in USD (enter number only).",
      hint: "Multiply 12,000 by 0.09.",
      ans: ["1080", "1080.0", "1080.00"],
      exp: "12,000 GB x 0.09 USD/GB = USD 1,080/month."
    },
    {
      type: "num",
      q: "28. [Numerical] A Serverless FaaS endpoint averages USD 2.00 per 1 Million runs. Compute total monthly cost in USD if the API handles 40 Million runs in one month.",
      hint: "40 x 2.00.",
      ans: ["80", "80.0", "80.00"],
      exp: "40 Million x 2.00 USD/Million = USD 80/month."
    },
    {
      type: "num",
      q: "29. [Numerical] A fixed PaaS tier costs USD 300/month, while a Serverless FaaS setup costs USD 2.50 per 1 Million requests. At how many MILLION monthly requests do PaaS and FaaS costs break even?",
      hint: "300 / 2.50.",
      ans: ["120", "120m", "120.0"],
      exp: "300.00 / 2.50 = 120 Million requests/month."
    },
    {
      type: "num",
      q: "30. [Numerical] Under Hybrid Cloud Bursting, a firm rents 100 temporary Public Cloud VMs for 120 peak hours/year at USD 0.15/VM-hour. Compute annual public burst cost in USD.",
      hint: "100 x 120 x 0.15.",
      ans: ["1800", "1800.0", "1800.00"],
      exp: "100 VMs x 120 hrs x 0.15 USD/hr = 12,000 x 0.15 = USD 1,800/year."
    },
    {
      type: "num",
      q: "31. [Numerical] A cloud app links Frontend (0.99), Auth (0.99), and Database (0.99) one after another in series with no backup fallback. Compute combined series uptime percentage (round to 2 decimals, e.g. 97.03).",
      hint: "A_series = 0.99 x 0.99 x 0.99 = 0.99^3.",
      ans: ["97.03", "97.03%"],
      exp: "0.99^3 = 0.970299 = 97.03% overall uptime."
    },
    {
      type: "num",
      q: "32. [Numerical] Four separate companies need 25 peak vCPUs each if run alone (100 vCPUs total). Under Statistical Multiplexing, non-overlapping peaks cap shared pool demand at 60 vCPUs. Compute percentage vCPU hardware saved (%).",
      hint: "((100 - 60) / 100) x 100.",
      ans: ["40", "40%", "40.0"],
      exp: "Sharing one pool saves 40 out of 100 vCPUs = 40% hardware saved."
    },
    {
      type: "num",
      q: "33. [Numerical] Upgrading a single-zone uptime SLA from 99.9% (525.60 min/yr) to 99.99% (52.56 min/yr) cuts out how many MINUTES of allowed yearly downtime?",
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
