/* ==========================================================================
   CLOUD COMPUTING UNIT 4 — PRACTICE REVEAL & 33-QUESTION QUIZ ENGINE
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

  /* 2. UNIT 4 QUIZ (25 CONCEPTUAL MCQs + 8 FRESH NUMERICALS = 33 QUESTIONS) */
  const CC_U4_QUIZ = [
    {
      type: "mcq",
      q: "1. What structural boundary distinguishes Platform as a Service (PaaS) from Infrastructure as a Service (IaaS)?",
      hint: "Evaluate who patches Linux kernels, language runtimes, and HTTP load balancers.",
      options: [
        "IaaS installs application source code automatically from Git while PaaS ships raw racks",
        "In PaaS, the cloud provider manages OS kernels, runtime buildpacks, ingress routing, and auto-scaling, whereas application code and configuration belong to the customer",
        "PaaS prohibits managed databases completely",
        "IaaS eliminates virtual machines across all providers"
      ],
      ans: 1,
      exp: "PaaS abstracts away host OS patching, middleware runtime configuration, and scaling automation above the virtualized IaaS layer."
    },
    {
      type: "mcq",
      q: "2. Which PaaS category specifically connects disparate cloud SaaS tools and on-premises ERP databases using visual workflow adapters without custom integration code?",
      hint: "Look for Integration Platform as a Service.",
      options: [
        "Private Bare-Metal IaaS",
        "Integration PaaS (iPaaS) such as MuleSoft or Workato",
        "Virtual Desktop Infrastructure (VDI)",
        "Type-2 Desktop Hypervisor"
      ],
      ans: 1,
      exp: "iPaaS platforms bridge events, schemas, and API credentials between heterogeneous SaaS products and enterprise systems."
    },
    {
      type: "mcq",
      q: "3. Within classic Service-Oriented Architecture (SOA), which three core actors form the publish-find-bind interaction triangle?",
      hint: "Who implements the interface, where contracts register, and who invokes them.",
      options: [
        "Hypervisor, Kernel, and Swap Partition",
        "Service Provider, Service Registry (Broker such as UDDI), and Service Consumer",
        "DNS Registrar, CDN PoP, and BGP Router",
        "Docker Engine, Containerd, and runc"
      ],
      ans: 1,
      exp: "Providers publish interface descriptors (WSDL/OpenAPI) to the Registry so Consumers can discover and bind to endpoints dynamically."
    },
    {
      type: "mcq",
      q: "4. What core enterprise responsibility does an Enterprise Service Bus (ESB) execute within an SOA topology?",
      hint: "Centralized middleware routing, protocol translation, and schema transformation.",
      options: [
        "Replacing SSDs inside storage area networks manually",
        "Serving as a centralized mediation backbone for message routing, SOAP-to-REST protocol translation, XML schema transformation, and security enforcement",
        "Compiling client-side React bundles inside browsers",
        "Assigning Ethernet MAC addresses directly to motherboard BIOS chips"
      ],
      ans: 1,
      exp: "An ESB decouples heterogeneous services by mediating protocols, transforming schemas, and coordinating transaction orchestration."
    },
    {
      type: "mcq",
      q: "5. How do modern cloud-native Microservices differ fundamentally from heavyweight enterprise ESB SOA?",
      hint: "Compare centralized intelligent bus orchestration against decentralized endpoints.",
      options: [
        "Microservices require sharing one single central enterprise relational schema",
        "Microservices follow 'smart endpoints and dumb pipes' using lightweight HTTP/REST/gRPC or message brokers instead of a monolithic central intelligent ESB, each owning its private datastore",
        "SOA forbids HTTP whereas Microservices forbid JSON",
        "Microservices run exclusively on Type-2 desktop VirtualBox VMs"
      ],
      ans: 1,
      exp: "Decentralizing choreography into autonomous bounded-context services removes ESB bottlenecks and eliminates coupled shared-DB tables."
    },
    {
      type: "mcq",
      q: "6. During a PaaS Buildpack deployment pipeline (Git push -> Production container), what major security and reliability invariant do 12-Factor Apps enforce regarding container local disks?",
      hint: "Containers frequently restart, scale in, or relocate across host nodes.",
      options: [
        "Local /tmp disks replicate ACID transactions permanently across datacenters",
        "Container processes must remain stateless and treat local disk as ephemeral—storing uploads in Object Storage and HTTP sessions in external caches such as Redis",
        "All PostgreSQL tables should be embedded directly inside Git source files",
        "Secrets belong hardcoded directly inside public Dockerfiles"
      ],
      ans: 1,
      exp: "PaaS runtimes recycle and recreate containers freely; persistent files and user sessions stored on local container storage vanish on redeploy."
    },
    {
      type: "mcq",
      q: "7. Under 12-Factor App methodology, where must database connection strings, API secrets, and per-environment flags be injected?",
      hint: "Codebase stays identical across dev, staging, and production.",
      options: [
        "Hardcoded as literal strings inside compiled JavaScript files",
        "Stored cleanly in externalized Environment Variables injected by the PaaS runtime",
        "Broadcast inside public HTML title tags",
        "Committed plaintext to public Git repositories"
      ],
      ans: 1,
      exp: "Storing configuration in environment variables strictly separates deployable code artifacts from environment-specific credentials."
    },
    {
      type: "mcq",
      q: "8. Contrast Blue-Green Deployment against Canary Release inside a Cloud PaaS ingress router:",
      hint: "All-at-once full environment switch vs incremental percentage traffic shift.",
      options: [
        "Blue-Green compiles Rust while Canary only deploys PHP",
        "Blue-Green maintains two identical production environments swapping 100% ingress instantaneously (enabling instant rollback), whereas Canary shifts gradual slices (e.g., 5% -> 25% -> 100%) to bound blast radius",
        "Canary shuts down all production routers for 4 hours nightly",
        "Blue-Green forbids HTTPS certificates"
      ],
      ans: 1,
      exp: "Both techniques eliminate deployment downtime while balancing idle infrastructure cost against rapid blast-radius containment."
    },
    {
      type: "mcq",
      q: "9. Which PaaS pricing model ensures zero hourly compute charges during overnight or weekend periods of zero incoming HTTP traffic?",
      hint: "Autoscaler drops active container instance count to zero when idle.",
      options: [
        "Fixed Always-On Dyno reservation",
        "Scale-to-Zero Serverless Consumption PaaS (e.g., Google App Engine Standard, Cloud Run)",
        "Three-year Dedicated Bare-Metal colocation lease",
        "Unmetered dedicated enterprise ESB mainframe licensing"
      ],
      ans: 1,
      exp: "Scale-to-Zero PaaS halts idle execution units after timeout windows and resumes rapidly when incoming HTTP requests hit the ingress router."
    },
    {
      type: "mcq",
      q: "10. What operational trade-off arises directly from using a Scale-to-Zero Serverless PaaS runtime?",
      hint: "The very first HTTP request arriving after idle eviction waits briefly for container spin-up.",
      options: [
        "Permanent loss of database schemas",
        "Cold-start request latency (typically hundreds of milliseconds to seconds) when hydrating an evicted runtime container from zero",
        "Inability to serve TLS/HTTPS certificates",
        "Forced manual physical RAM upgrades"
      ],
      ans: 1,
      exp: "Provisioning runtime sandboxes dynamically upon first idle wakeup introduces cold-start latency unless minimum warm instances are pinned."
    },
    {
      type: "mcq",
      q: "11. Contrast Google App Engine (GAE) Standard Environment with GAE Flexible Environment:",
      hint: "Proprietary fast-scaling language sandbox vs Dockerized Compute Engine VMs.",
      options: [
        "GAE Standard allows custom Linux apt packages and background SSH debugging while Flex forbids Docker",
        "GAE Standard executes inside strict language sandboxes supporting millisecond scaling and scale-to-zero, whereas GAE Flexible runs custom Docker containers atop GCE VMs with slower VM boot times and a 1-instance minimum bill",
        "GAE Flexible charges zero money for 24/7 GPU instances",
        "Both strictly forbid Node.js and Python runtimes"
      ],
      ans: 1,
      exp: "GAE Standard excels for rapid event-driven scale-to-zero APIs within constrained runtimes; Flex accommodates arbitrary system binaries inside Docker."
    },
    {
      type: "mcq",
      q: "12. Which platform offers browser-integrated Python consoles, native WSGI deployment for Flask/Django, built-in Cron task tabs, and zero local SSH/Docker DevOps overhead for rapid academic/startup shipping?",
      hint: "Strictly Python-centric managed PaaS hosting.",
      options: [
        "Amazon EC2 Nitro Bare Metal",
        "PythonAnywhere",
        "Red Hat OpenShift Multi-Cluster Bare Metal",
        "AWS Direct Connect BGP Router"
      ],
      ans: 1,
      exp: "PythonAnywhere specializes in zero-setup browser Python editing, scheduled daily scripts, and simple WSGI web worker tiers."
    },
    {
      type: "mcq",
      q: "13. How does DigitalOcean structure its service ecosystem to attract startups avoiding hyper-cloud billing complexity?",
      hint: "Compare bundled predictable egress allowances across compute, PaaS, and storage.",
      options: [
        "By charging separate unpredictable egress fees for every internal API byte plus complex IAM hierarchies",
        "Through flat monthly tiers combining Droplet VMs, App Platform Git-push PaaS, Managed Databases, DOKS Kubernetes, and S3-compatible Spaces bundling generous pooled TB transfer allowances",
        "By banning Linux containers completely",
        "By supporting only Visual Basic desktop executables"
      ],
      ans: 1,
      exp: "DigitalOcean emphasizes straightforward predictable flat pricing paired with developer-friendly integrated PaaS and storage primitives."
    },
    {
      type: "mcq",
      q: "14. When a university syllabus contains the printed phrase 'Introduction to Software as a Service (PaaS)', how should an engineering exam response clarify the boundary?",
      hint: "Recognize the typographical note between custom application hosting vs turnkey multi-tenant software delivery.",
      options: [
        "Claim SaaS and IaaS are hardware cables inside Ethernet switches",
        "Define SaaS clearly as turnkey multi-tenant software consumed via browser/API (CRM, Office suites), clarify the syllabus '(PaaS)' typo, and explain that modern SaaS runs atop PaaS developer substrates",
        "Declare PaaS can never host web browsers",
        "Identify SOAP as the only PaaS programming language"
      ],
      ans: 1,
      exp: "PaaS supplies the runtime platform for developers building custom code, whereas SaaS delivers finished multi-tenant software directly to end users."
    },
    {
      type: "mcq",
      q: "15. Among SaaS multi-tenancy database designs, what defines the 'Silo Model' and when is it mandatory despite higher unit cost?",
      hint: "Separate independent database cluster provisioned exclusively per corporate client.",
      options: [
        "Packing 100,000 customer accounts into one unindexed flat CSV file",
        "Provisioning an isolated dedicated database per customer tenant, eliminating noisy-neighbor IOPS interference and satisfying strict healthcare/financial isolation compliance",
        "Deleting tenant rows automatically every 24 hours",
        "Sharing one password across all customer logins"
      ],
      ans: 1,
      exp: "Silo isolation prevents cross-tenant resource contention and simplifies customer-specific encryption keys or compliance deletion audits."
    },
    {
      type: "mcq",
      q: "16. Compare the 'Bridge Model' and the 'Pool Model' in multi-tenant SaaS databases:",
      hint: "Separate per-tenant database schemas vs shared unified tables with tenant_id column.",
      options: [
        "Bridge shuts off SQL transactions while Pool disables HTTPS",
        "Bridge shares one database engine instance with separate per-tenant schemas (Schema_A, Schema_B), whereas Pool consolidates all tenants inside shared unified tables discriminated by an indexed tenant_id column",
        "Pool requires deploying physical bare-metal servers inside every customer home",
        "Bridge forbids relational primary keys"
      ],
      ans: 1,
      exp: "Pool delivers maximum multi-tenant economy of scale and instant signup onboarding, while Bridge preserves tidy logical schema separation inside one shared DB cluster."
    },
    {
      type: "mcq",
      q: "17. What critical database-engine safeguard prevents buggy application WHERE clauses from leaking confidential records across tenants inside a Shared Pool SaaS database?",
      hint: "Enforced at SQL engine level automatically per authenticated connection session.",
      options: [
        "Disabling SQL indexes permanently",
        "Database Row-Level Security (RLS) policies automatically injecting tenant_id predicates at engine execution layer",
        "Storing passwords in HTTP query URLs",
        "Removing HTTPS TLS handshakes"
      ],
      ans: 1,
      exp: "Database Row-Level Security enforces tenant isolation inside the database kernel itself even if application code omits an explicit WHERE filter."
    },
    {
      type: "mcq",
      q: "18. Which legacy XML protocol family supplies strict XSD contracts via WSDL, UDDI service registries, and enterprise WS-Security message-level encryption?",
      hint: "Standard protocol backbone of traditional enterprise bank/telecom ESB SOA.",
      options: [
        "REST JSON",
        "SOAP (Simple Object Access Protocol)",
        "gRPC Protocol Buffers",
        "GraphQL SDL"
      ],
      ans: 1,
      exp: "SOAP enforces formal XML contracts (WSDL) and enterprise WS-* transport-independent security and transactional semantics."
    },
    {
      type: "mcq",
      q: "19. Why do public RESTful Web Services natively integrate seamlessly with Content Delivery Network (CDN) edge caching whereas SOAP and GraphQL require extra middleware work?",
      hint: "Evaluate HTTP verb semantics and uniform URL identification.",
      options: [
        "REST bans HTTP headers completely",
        "REST maps idempotent read resources to HTTP GET URLs paired with Cache-Control and ETag headers natively understood by browsers and CDNs, whereas SOAP and GraphQL tunnel queries inside uncached HTTP POST payloads",
        "REST encrypts HTML with base64",
        "CDNs block JSON strings by design"
      ],
      ans: 1,
      exp: "Standard HTTP GET semantics on uniform URIs let intermediate CDNs and proxies cache read responses transparently without inspecting bodies."
    },
    {
      type: "mcq",
      q: "20. What two specific inefficiencies inherent in rigid REST endpoints led to the widespread adoption of GraphQL for complex web/mobile client UIs?",
      hint: "Receiving extra unwanted fields vs executing sequential waterfall calls for nested screens.",
      options: [
        "Lack of HTTPS support and lack of TCP sockets",
        "Over-fetching (receiving oversized bloated objects) and Under-fetching (N+1 sequential waterfall HTTP requests across separate resource endpoints)",
        "Inability to run on ARM CPUs",
        "Banning TypeScript inside mobile SDKs"
      ],
      ans: 1,
      exp: "GraphQL lets UI clients declare exact nested fields needed per view within one declarative POST /graphql query."
    },
    {
      type: "mcq",
      q: "21. Why is gRPC (HTTP/2 + Protocol Buffers) preferred over REST/JSON for high-throughput internal cloud east-west microservice communication?",
      hint: "Compare binary compact wire serialization + HTTP/2 stream multiplexing vs verbose UTF-8 JSON parsing.",
      options: [
        "Browsers execute binary .proto files natively without any proxy",
        "Binary Protobuf serialization shrinks wire payloads by 70-90% and cuts CPU serialization cost while HTTP/2 multiplexes concurrent bidirectional streams over one persistent TCP connection",
        "gRPC forbids schema validation completely",
        "JSON cannot encode booleans"
      ],
      ans: 1,
      exp: "Compiled binary protobuf schemas and HTTP/2 multiplexing slash serialization latency and network egress across chatty internal microservices."
    },
    {
      type: "mcq",
      q: "22. Which edge component sits in front of Cloud FaaS, PaaS containers, and legacy backends to perform TLS termination, JWT validation, token-bucket HTTP 429 rate limiting, and usage metering?",
      hint: "Examples include AWS API Gateway, Google Apigee, and Azure API Management.",
      options: [
        "Linux swap partition",
        "Managed Cloud API Gateway",
        "Local BIOS bootloader",
        "Guest Hypervisor Memory Balloon Driver"
      ],
      ans: 1,
      exp: "Cloud API Gateways centralize cross-cutting ingress security, rate throttling, protocol translation, and billing telemetry before waking backend compute."
    },
    {
      type: "mcq",
      q: "23. What HTTP status code should a Cloud API Gateway immediately return when an abusive client exhausts its token-bucket rate limit quota?",
      hint: "RFC standard throttling response code.",
      options: [
        "200 OK",
        "429 Too Many Requests",
        "301 Moved Permanently",
        "418 Image Uploaded"
      ],
      ans: 1,
      exp: "HTTP 429 Too Many Requests signals clients (often alongside a Retry-After header) to apply exponential backoff before retrying."
    },
    {
      type: "mcq",
      q: "24. How does OpenAPI (Swagger) improve engineering velocity on cloud REST PaaS backends?",
      hint: "Machine-readable YAML/JSON API contract specification.",
      options: [
        "Compiles C kernels directly into x86 BIOS ROM",
        "Provides a standardized machine-readable contract auto-generating interactive developer docs, gateway request validators, and strongly typed client SDKs",
        "Forces SOAP XML envelopes onto React browsers",
        "Eliminates HTTP status codes cleanly"
      ],
      ans: 1,
      exp: "Contract-first OpenAPI specs synchronize frontend consumers, automated test suites, API gateway rules, and interactive documentation."
    },
    {
      type: "mcq",
      q: "25. When deploying legacy on-premises stateful monoliths directly into a containerized auto-scaling PaaS, what critical architectural failure occurs if session tokens remain inside local container RAM?",
      hint: "HTTP load balancer routes round-robin requests across changing ephemeral instances.",
      options: [
        "Cloud DNS servers permanently shut down worldwide",
        "Sticky-session failures and spontaneous user logouts occur whenever PaaS auto-scalers rotate pods or route sequential requests to sibling containers lacking local RAM state",
        "TLS certificates immediately expire within 1 second",
        "TCP switches automatically to UDP broadcasts"
      ],
      ans: 1,
      exp: "Horizontal PaaS scaling demands externalizing user session state into distributed Redis/Memcached clusters or signed stateless JWT tokens."
    },

    /* --- 8 FRESH VERIFIED QUANTITATIVE NUMERICAL QUESTIONS --- */
    {
      type: "num",
      q: "26. [Numerical] An SOA orchestration request passes through an ESB gateway adding 15 ms fixed overhead and invokes three independent backend services in PARALLEL (non-blocking fan-out) taking 45 ms, 75 ms, and 30 ms respectively. Compute total end-to-end latency in MILLISECONDS.",
      hint: "Parallel latency = ESB overhead + max(service_1, service_2, service_3).",
      ans: ["90", "90ms", "90.0"],
      exp: "15 ms + max(45, 75, 30) = 15 + 75 = 90 ms total parallel response latency."
    },
    {
      type: "num",
      q: "27. [Numerical] A scale-to-zero Serverless PaaS runtime bills USD 0.025 per active container-hour. If bursty traffic consumes 1,600 active container-hours over a month (staying idle and unbilled all remaining hours), compute exact monthly PaaS compute bill in USD.",
      hint: "1,600 x 0.025.",
      ans: ["40", "40.0", "40.00", "usd40"],
      exp: "1,600 container-hours x USD 0.025/hr = USD 40.00/month."
    },
    {
      type: "num",
      q: "28. [Numerical] A web startup deploys 3 PaaS application containers on DigitalOcean App Platform at USD 12.00/month each plus 1 Managed PostgreSQL database cluster at USD 15.00/month. Calculate total monthly platform bill in USD.",
      hint: "(3 x 12) + 15.",
      ans: ["51", "51.0", "51.00", "usd51"],
      exp: "(3 x USD 12) + USD 15 = 36 + 15 = USD 51.00/month."
    },
    {
      type: "num",
      q: "29. [Numerical] A multi-tenant SaaS platform built using the Shared Pool Model hosts 1,500 active organizational customers on a unified database + app cluster costing USD 6,000/month total. Compute monthly infrastructure unit cost PER TENANT in USD.",
      hint: "6,000 / 1,500.",
      ans: ["4", "4.0", "4.00", "usd4"],
      exp: "USD 6,000 / 1,500 tenants = USD 4.00 per tenant/month."
    },
    {
      type: "num",
      q: "30. [Numerical] That SaaS vendor serves 1,000 paying accounts at USD 20.00/month each while pooled multi-AZ cloud infrastructure + bandwidth cost USD 3,000/month. Calculate Infrastructure Gross Margin PERCENTAGE (%).",
      hint: "MRR = 1,000 x 20; GM% = ((MRR - Infra) / MRR) x 100.",
      ans: ["85", "85%", "85.0"],
      exp: "MRR = USD 20,000; Gross Profit = 20,000 - 3,000 = 17,000 -> (17,000 / 20,000) x 100 = 85% Gross Margin."
    },
    {
      type: "num",
      q: "31. [Numerical] Converting an internal microservice response payload from 500-byte REST JSON strings into 100-byte binary gRPC Protobuf frames achieves what PERCENTAGE (%) reduction in wire payload size?",
      hint: "((500 - 100) / 500) x 100.",
      ans: ["80", "80%", "80.0"],
      exp: "((500 - 100) / 500) x 100 = (400 / 500) x 100 = 80% payload size reduction."
    },
    {
      type: "num",
      q: "32. [Numerical] A Cloud API Gateway processes 20 million HTTPS requests billed at USD 3.50 per million plus 100 GB public response egress billed at USD 0.10/GB. Compute exact monthly invoice in USD.",
      hint: "(20 x 3.50) + (100 x 0.10).",
      ans: ["80", "80.0", "80.00", "usd80"],
      exp: "Request charge = 20 x 3.50 = USD 70; Egress = 100 x 0.10 = USD 10 -> Total = USD 80.00/month."
    },
    {
      type: "num",
      q: "33. [Numerical] A mid-sized firm licenses 30 employee seats on an enterprise B2B SaaS CRM platform billed at USD 20.00/seat/month over a full 12-month contract year. Compute total ANNUAL subscription cost in USD.",
      hint: "30 x 20 x 12.",
      ans: ["7200", "7,200", "7200.0", "usd7200"],
      exp: "30 seats x USD 20/mo x 12 months = USD 7,200/year."
    }
  ];

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  const startPanel = document.getElementById("quizStartPanel");
  const startBtn = document.getElementById("startQuizBtn");
  const quizMount = document.getElementById("quizMount");
  const scoreBadge = document.getElementById("score-cc-unit-4");
  let questionStatus = new Array(CC_U4_QUIZ.length).fill(null);

  function renderQuiz(onlyWrong) {
    const indices = [];
    for (let i = 0; i < CC_U4_QUIZ.length; i++) {
      if (!onlyWrong || questionStatus[i] === false) indices.push(i);
    }
    if (indices.length === 0) return;

    let html = "";
    indices.forEach((idx) => {
      const item = CC_U4_QUIZ[idx];
      html += `<div class="q-block" data-qidx="${idx}">`;
      html += `<div class="q-text">${esc(item.q)}</div>`;
      if (item.type === "mcq") {
        html += `<div class="q-opts">`;
        item.options.forEach((opt, oIdx) => {
          html += `<label class="q-opt"><input type="radio" name="ccu4q_${idx}" value="${oIdx}" /><span>${esc(opt)}</span></label>`;
        });
        html += `</div>`;
      } else {
        html += `<input class="q-input" type="text" id="ccu4num_${idx}" placeholder="Enter exact value..." autocomplete="off" />`;
      }
      html += `<div style="margin-top:0.5rem;"><button type="button" class="btn hint-btn" data-hint="${idx}" style="font-size:0.78rem; padding:0.24rem 0.58rem;">\uD83D\uDCA1 Show Hint</button></div>`;
      html += `<div class="q-hint" id="ccu4hint_${idx}">${esc(item.hint)}</div>`;
      html += `<div class="q-feedback" id="ccu4fb_${idx}"></div>`;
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
        const hEl = document.getElementById(`ccu4hint_${b.dataset.hint}`);
        if (hEl) hEl.classList.toggle("show");
      });
    });

    document.getElementById("gradeQuizBtn").addEventListener("click", gradeQuiz);
    document.getElementById("retryWrongBtn").addEventListener("click", () => renderQuiz(true));
    document.getElementById("resetQuizBtn").addEventListener("click", () => {
      questionStatus = new Array(CC_U4_QUIZ.length).fill(null);
      scoreBadge.textContent = `In Progress (0 / ${CC_U4_QUIZ.length})`;
      renderQuiz(false);
    });
  }

  function gradeQuiz() {
    const blocks = Array.from(quizMount.querySelectorAll(".q-block"));
    blocks.forEach((blk) => {
      const idx = parseInt(blk.dataset.qidx, 10);
      const item = CC_U4_QUIZ[idx];
      const fb = document.getElementById(`ccu4fb_${idx}`);
      blk.classList.remove("is-right", "is-wrong");

      let ok = false;
      if (item.type === "mcq") {
        const picked = blk.querySelector(`input[name="ccu4q_${idx}"]:checked`);
        ok = Boolean(picked && parseInt(picked.value, 10) === item.ans);
      } else {
        const raw = (document.getElementById(`ccu4num_${idx}`)?.value || "").trim();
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
    scoreBadge.textContent = `Score: ${totalCorrect} / ${CC_U4_QUIZ.length}`;
    const retryBtn = document.getElementById("retryWrongBtn");
    if (retryBtn) retryBtn.classList.toggle("is-hidden", totalWrong === 0);
  }

  if (startBtn && quizMount && startPanel) {
    startBtn.addEventListener("click", () => {
      scoreBadge.textContent = `In Progress (0 / ${CC_U4_QUIZ.length})`;
      renderQuiz(false);
    });
  }
})();
