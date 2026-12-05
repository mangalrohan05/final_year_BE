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
      q: "1. What main difference separates Platform as a Service (PaaS) from Infrastructure as a Service (IaaS)?",
      hint: "Check who updates the Linux operating system, language runtimes, and web traffic routers.",
      options: [
        "IaaS pushes code directly from Git automatically while PaaS only ships physical server racks",
        "In PaaS, the cloud provider updates the OS, language runtimes, traffic routers, and auto-scaling, while developers manage only app code and settings",
        "PaaS completely blocks the use of managed databases",
        "IaaS removes virtual machines across all cloud providers"
      ],
      ans: 1,
      exp: "PaaS handles OS updates, language runtimes, and auto-scaling above the IaaS hardware layer so developers focus on code."
    },
    {
      type: "mcq",
      q: "2. Which type of PaaS connects different cloud SaaS tools and old company databases using visual workflows without custom glue code?",
      hint: "Look for Integration Platform as a Service.",
      options: [
        "Private Bare-Metal IaaS",
        "Integration PaaS (iPaaS), such as MuleSoft or Workato",
        "Virtual Desktop Infrastructure (VDI)",
        "Type-2 Desktop Hypervisor"
      ],
      ans: 1,
      exp: "An Integration PaaS (iPaaS) bridges events, data formats, and logins between separate SaaS apps and company systems."
    },
    {
      type: "mcq",
      q: "3. In classic Service-Oriented Architecture (SOA), which three roles form the publish-find-connect interaction loop?",
      hint: "Identify who builds the service, where rules are listed, and who calls the service.",
      options: [
        "Hypervisor, Kernel, and Swap Partition",
        "Service Provider, Service Registry (Broker such as UDDI), and Service Consumer",
        "DNS Registrar, CDN Edge Node, and BGP Router",
        "Docker Engine, Containerd, and runc"
      ],
      ans: 1,
      exp: "A Service Provider posts its contract (WSDL/OpenAPI) in the Service Registry so any Service Consumer can find and call it."
    },
    {
      type: "mcq",
      q: "4. What main job does an Enterprise Service Bus (ESB) perform inside an SOA system?",
      hint: "Think of one central message router translating protocols and guiding requests.",
      options: [
        "Swapping broken SSD drives inside storage racks by hand",
        "Acting as one central message router translating between old and new programs, reshaping data layouts, queuing traffic, and checking security",
        "Compiling browser React code inside user laptops",
        "Writing Ethernet MAC addresses straight into motherboard BIOS chips"
      ],
      ans: 1,
      exp: "An ESB connects different company systems by translating message formats (such as REST JSON to SOAP XML) and routing calls safely."
    },
    {
      type: "mcq",
      q: "5. How do modern cloud Microservices differ most from traditional central-ESB SOA?",
      hint: "Compare one smart central message bus against small independent services talking directly.",
      options: [
        "Microservices force every service to share one central SQL database",
        "Microservices use 'smart endpoints and dumb pipes' over simple HTTP/gRPC or lightweight brokers, with each service owning its own private database",
        "SOA bans HTTP while Microservices ban JSON",
        "Microservices run only inside VirtualBox on desktop computers"
      ],
      ans: 1,
      exp: "Microservices keep logic inside independent small services with private databases instead of relying on one heavy central ESB router."
    },
    {
      type: "mcq",
      q: "6. During a PaaS deployment pipeline, what key rule do 12-Factor Apps follow for local container hard disks?",
      hint: "PaaS containers frequently restart, scale down, or move to new server nodes.",
      options: [
        "Local /tmp container folders copy files permanently across every datacenter",
        "Apps must stay stateless and treat local disk as temporary storage wiped on restart (ephemeral filesystem), keeping uploads in Object Storage and logins in Redis",
        "All PostgreSQL database tables should be saved directly inside Git code files",
        "Database passwords belong hardcoded inside public Dockerfiles"
      ],
      ans: 1,
      exp: "Because PaaS containers restart and move freely, files or login sessions stored on local container disks vanish during updates."
    },
    {
      type: "mcq",
      q: "7. Under 12-Factor App rules, where should developers store database passwords, API keys, and environment settings?",
      hint: "The exact same app code should run safely in testing and live production.",
      options: [
        "Typed directly inside client-side JavaScript files",
        "Stored externally inside Environment Variables injected safely by the PaaS runtime",
        "Printed inside public HTML page titles",
        "Saved in plaintext inside public Git repositories"
      ],
      ans: 1,
      exp: "Keeping secrets in environment variables separates application code from testing or production passwords."
    },
    {
      type: "mcq",
      q: "8. How does a Blue-Green Deployment differ from a Canary Release inside a cloud PaaS router?",
      hint: "Compare switching 100% of users at once against testing small traffic slices gradually.",
      options: [
        "Blue-Green compiles Rust while Canary runs only PHP",
        "Blue-Green keeps two identical environments and flips 100% of traffic at once for instant rollback, while Canary shifts small slices (5% -> 25% -> 100%) to limit risk",
        "Canary turns off all routers for 4 hours every night",
        "Blue-Green blocks HTTPS security certificates"
      ],
      ans: 1,
      exp: "Both strategies prevent update downtime, trading the extra cost of a second full environment against gradual Canary risk testing."
    },
    {
      type: "mcq",
      q: "9. Which PaaS billing style charges zero money for compute during nights or weekends when zero users visit the app?",
      hint: "The platform lowers active container count to zero when traffic stops.",
      options: [
        "Fixed Always-On Container plan",
        "Scale-to-Zero Serverless Consumption PaaS (such as Google App Engine Standard or Cloud Run)",
        "Three-year Dedicated Bare-Metal server contract",
        "Flat-fee central mainframe ESB license"
      ],
      ans: 1,
      exp: "Scale-to-Zero PaaS puts idle containers to sleep when traffic stops and wakes them quickly when new HTTP requests arrive."
    },
    {
      type: "mcq",
      q: "10. What main performance trade-off comes with using a Scale-to-Zero Serverless PaaS?",
      hint: "Think about what happens to the very first visitor after the app has been asleep.",
      options: [
        "Permanent deletion of all database tables",
        "First-request wakeup delay (cold-start latency of hundreds of milliseconds to seconds) while starting a sleeping container from zero",
        "Inability to use HTTPS certificates",
        "Manual physical RAM installation inside datacenters"
      ],
      ans: 1,
      exp: "Waking a container from zero takes a brief cold-start delay unless at least one warm instance stays running."
    },
    {
      type: "mcq",
      q: "11. How does Google App Engine (GAE) Standard Environment compare with GAE Flexible Environment?",
      hint: "Compare fast-scaling language sandboxes against custom Docker containers on VMs.",
      options: [
        "GAE Standard allows custom Linux apt packages and SSH logins while Flex blocks Docker",
        "GAE Standard runs inside strict language sandboxes with millisecond scaling and scale-to-zero, whereas GAE Flexible runs custom Docker VMs with slower boot and at least 1 running VM",
        "GAE Flexible gives free 24/7 GPU servers forever",
        "Both modes block Node.js and Python apps"
      ],
      ans: 1,
      exp: "GAE Standard fits spiky apps needing zero idle cost; GAE Flexible fits apps needing custom Linux tools or Docker setups."
    },
    {
      type: "mcq",
      q: "12. Which platform gives users in-browser Python terminals, easy Flask/Django WSGI hosting, built-in Cron scripts, and zero local SSH setup?",
      hint: "This PaaS focuses completely on Python developers and students.",
      options: [
        "Amazon EC2 Nitro Bare Metal",
        "PythonAnywhere",
        "Red Hat OpenShift Multi-Cluster Bare Metal",
        "AWS Direct Connect BGP Router"
      ],
      ans: 1,
      exp: "PythonAnywhere removes Linux server setup by giving users browser Python consoles, scheduled tasks, and ready WSGI web hosting."
    },
    {
      type: "mcq",
      q: "13. How does DigitalOcean attract startups that want to avoid confusing enterprise cloud bills?",
      hint: "Look for simple flat monthly bundles with generous included data transfer.",
      options: [
        "By billing unpredictable per-byte fees for every internal API call and complex IAM trees",
        "By offering flat monthly prices across Droplet VMs, App Platform PaaS, Managed Databases, DOKS Kubernetes, and Spaces storage with generous included bandwidth",
        "By blocking all Linux containers completely",
        "By supporting only Visual Basic desktop apps"
      ],
      ans: 1,
      exp: "DigitalOcean pairs simple menus with predictable flat monthly tiers and bundled data transfer limits."
    },
    {
      type: "mcq",
      q: "14. When a university syllabus accidentally prints 'Introduction to Software as a Service (PaaS)', how should an exam answer clarify it?",
      hint: "Explain the clerical typo between finished customer software (SaaS) and builder platforms (PaaS).",
      options: [
        "Claim SaaS and IaaS are physical Ethernet cables",
        "Define SaaS as ready-to-use multi-customer software (browser/API), point out the '(PaaS)' syllabus typo, and explain that SaaS often runs on top of PaaS",
        "State that PaaS apps can never open in web browsers",
        "Identify SOAP as the only PaaS programming language"
      ],
      ans: 1,
      exp: "PaaS gives developers a platform to build custom code, whereas SaaS delivers finished software directly to end users."
    },
    {
      type: "mcq",
      q: "15. Among SaaS multi-customer database layouts, what defines the 'Silo Model' and when do teams choose it despite higher cost?",
      hint: "One completely separate database is created for each individual business customer.",
      options: [
        "Saving 100,000 customer rows inside one unindexed CSV file",
        "Giving each customer its own separate database, preventing noisy-neighbor slowdowns and meeting strict healthcare or banking privacy rules",
        "Deleting every customer table automatically every 24 hours",
        "Sharing one admin password across all customers"
      ],
      ans: 1,
      exp: "The Silo Model isolates each customer's database completely, preventing shared disk slowdowns and simplifying legal compliance audits."
    },
    {
      type: "mcq",
      q: "16. How does the 'Bridge Model' differ from the 'Pool Model' in multi-customer SaaS databases?",
      hint: "Separate schemas on one database server vs. shared tables using a tenant_id column.",
      options: [
        "Bridge disables SQL transactions while Pool disables HTTPS",
        "Bridge uses one database server with separate schemas per customer (Schema_A, Schema_B), while Pool puts all customers in shared tables sorted by an indexed tenant_id column",
        "Pool forces vendors to install physical servers inside customer offices",
        "Bridge forbids primary keys on SQL tables"
      ],
      ans: 1,
      exp: "Pool gives the lowest cost per customer and instant onboarding, while Bridge keeps customer tables logically separated on one server."
    },
    {
      type: "mcq",
      q: "17. In a Shared Pool SaaS database, what engine-level safeguard stops buggy SQL queries from leaking another company's rows?",
      hint: "A hidden lock inside the database kernel filters every query automatically.",
      options: [
        "Deleting all SQL table indexes",
        "Row-Level Security (RLS) rules inside the database that automatically force every query to match the logged-in customer's tenant_id",
        "Passing user passwords inside URL query strings",
        "Turning off HTTPS TLS encryption"
      ],
      ans: 1,
      exp: "Row-Level Security (RLS) enforces customer privacy inside the database engine itself, even if application code forgets a WHERE clause."
    },
    {
      type: "mcq",
      q: "18. Which traditional XML web service protocol uses strict WSDL rulebooks, UDDI directories, and WS-Security message encryption?",
      hint: "Commonly found inside older bank and telecom SOA backends.",
      options: [
        "REST JSON",
        "SOAP (Simple Object Access Protocol)",
        "gRPC Protocol Buffers",
        "GraphQL SDL"
      ],
      ans: 1,
      exp: "SOAP uses formal XML contracts (WSDL) and enterprise WS-* security and transaction standards."
    },
    {
      type: "mcq",
      q: "19. Why do public REST web APIs work smoothly with CDN edge caching while SOAP and GraphQL usually do not?",
      hint: "Look at how HTTP GET URLs and caching headers work across web proxies.",
      options: [
        "REST forbids all HTTP headers",
        "REST uses standard HTTP GET URLs with Cache-Control and ETag headers that CDNs understand automatically, while SOAP and GraphQL send queries inside uncached POST bodies",
        "REST turns all HTML pages into base64 strings",
        "CDNs automatically block all JSON responses"
      ],
      ans: 1,
      exp: "Using HTTP GET on clean URLs lets browsers and CDN servers cache repeated read replies without reading request bodies."
    },
    {
      type: "mcq",
      q: "20. Which two common problems with rigid REST endpoints led mobile and web teams to adopt GraphQL?",
      hint: "Receiving extra unused fields vs. making many back-and-forth trips to build one screen.",
      options: [
        "Lack of HTTPS support and missing TCP sockets",
        "Over-fetching (receiving big objects with unwanted fields) and Under-fetching (making N+1 sequential API calls to gather nested screen data)",
        "Inability of REST to run on ARM processors",
        "TypeScript blocking JSON inside phone apps"
      ],
      ans: 1,
      exp: "GraphQL lets an app request the exact nested fields needed for one view inside a single POST /graphql query."
    },
    {
      type: "mcq",
      q: "21. Why do cloud teams prefer gRPC (HTTP/2 + Protobuf) over REST JSON for fast internal microservice calls?",
      hint: "Compare compact binary data over one shared HTTP/2 connection against bulky text JSON.",
      options: [
        "Web browsers run binary .proto files directly without any proxy",
        "Compact binary Protobuf shrinks payload size by 70-90% and lowers CPU parsing work, while HTTP/2 sends many streams over one connection",
        "gRPC completely removes schema type checks",
        "JSON cannot represent true or false booleans"
      ],
      ans: 1,
      exp: "gRPC cuts network traffic and CPU overhead sharply between busy internal microservices using binary Protobuf and HTTP/2 multiplexing."
    },
    {
      type: "mcq",
      q: "22. Which front-door component sits in front of serverless functions and PaaS containers to check JWT tokens, limit traffic bursts, and count usage?",
      hint: "Examples include AWS API Gateway, Google Apigee, and Azure API Management.",
      options: [
        "Linux swap partition",
        "Managed Cloud API Gateway",
        "Local motherboard BIOS bootloader",
        "Hypervisor memory balloon driver"
      ],
      ans: 1,
      exp: "A Cloud API Gateway centralizes login checks, rate throttling, caching, and billing counters before requests reach backend compute."
    },
    {
      type: "mcq",
      q: "23. What HTTP status code should a Cloud API Gateway return when an abusive user exceeds its rate limit quota?",
      hint: "Standard web status code meaning the client sent too many requests too fast.",
      options: [
        "200 OK",
        "429 Too Many Requests",
        "301 Moved Permanently",
        "418 Image Uploaded"
      ],
      ans: 1,
      exp: "HTTP 429 Too Many Requests tells clients to slow down and wait before retrying."
    },
    {
      type: "mcq",
      q: "24. How does OpenAPI (Swagger) help teams build and maintain cloud REST APIs faster?",
      hint: "Think of a machine-readable YAML or JSON rulebook describing every endpoint.",
      options: [
        "By compiling C kernels straight into x86 BIOS chips",
        "By supplying a standard machine-readable API rulebook that generates live docs, gateway checks, and typed client SDKs automatically",
        "By forcing SOAP XML envelopes into browser React apps",
        "By removing all HTTP status codes"
      ],
      ans: 1,
      exp: "An OpenAPI spec keeps documentation, API gateway validation, automated tests, and client libraries synchronized from one file."
    },
    {
      type: "mcq",
      q: "25. What goes wrong when an old stateful app stores user login sessions in local container RAM inside an auto-scaling PaaS?",
      hint: "A load balancer spreads requests across changing containers, and containers restart often.",
      options: [
        "Global DNS servers permanently shut down",
        "Users get randomly logged out whenever auto-scaling restarts containers or routes their next click to a different container lacking that RAM state",
        "HTTPS certificates expire within 1 second",
        "TCP switches into UDP broadcast mode"
      ],
      ans: 1,
      exp: "Auto-scaling apps must store user login sessions outside local RAM using shared Redis caches or signed stateless JWT tokens."
    },

    /* --- 8 FRESH VERIFIED QUANTITATIVE NUMERICAL QUESTIONS --- */
    {
      type: "num",
      q: "26. [Numerical] An ESB gateway adds 15 ms fixed routing delay and calls three backend services IN PARALLEL (all at once) taking 45 ms, 75 ms, and 30 ms. Compute total response time in MILLISECONDS.",
      hint: "Parallel time = ESB delay + max(service_1, service_2, service_3).",
      ans: ["90", "90ms", "90.0"],
      exp: "15 ms + max(45, 75, 30) = 15 + 75 = 90 ms total parallel response time."
    },
    {
      type: "num",
      q: "27. [Numerical] A scale-to-zero PaaS charges USD 0.025 per active container-hour. If bursty traffic uses 1,600 active container-hours in a month (with zero charge when idle), compute the monthly bill in USD.",
      hint: "1,600 x 0.025.",
      ans: ["40", "40.0", "40.00", "usd40"],
      exp: "1,600 container-hours x USD 0.025/hr = USD 40.00/month."
    },
    {
      type: "num",
      q: "28. [Numerical] A startup runs 3 app containers on DigitalOcean App Platform at USD 12.00/month each plus 1 Managed PostgreSQL database at USD 15.00/month. Calculate the total monthly bill in USD.",
      hint: "(3 x 12) + 15.",
      ans: ["51", "51.0", "51.00", "usd51"],
      exp: "(3 x USD 12) + USD 15 = 36 + 15 = USD 51.00/month."
    },
    {
      type: "num",
      q: "29. [Numerical] A Pool-model SaaS platform hosts 1,500 active business customers on one shared database and app cluster costing USD 6,000/month total. Compute the monthly hosting cost PER CUSTOMER in USD.",
      hint: "6,000 / 1,500.",
      ans: ["4", "4.0", "4.00", "usd4"],
      exp: "USD 6,000 / 1,500 customers = USD 4.00 per customer/month."
    },
    {
      type: "num",
      q: "30. [Numerical] A SaaS vendor serves 1,000 paying customers at USD 20.00/month each while shared cloud hosting costs USD 3,000/month. Calculate Infrastructure Gross Margin PERCENTAGE (%).",
      hint: "Monthly Revenue = 1,000 x 20; Margin % = ((Revenue - Hosting Cost) / Revenue) x 100.",
      ans: ["85", "85%", "85.0"],
      exp: "Monthly Revenue = USD 20,000; Gross Profit = 20,000 - 3,000 = 17,000 -> (17,000 / 20,000) x 100 = 85% Gross Margin."
    },
    {
      type: "num",
      q: "31. [Numerical] Switching an internal microservice reply from a 500-byte REST JSON message to a 100-byte binary gRPC Protobuf message achieves what PERCENTAGE (%) reduction in message size?",
      hint: "((500 - 100) / 500) x 100.",
      ans: ["80", "80%", "80.0"],
      exp: "((500 - 100) / 500) x 100 = (400 / 500) x 100 = 80% smaller message size."
    },
    {
      type: "num",
      q: "32. [Numerical] A Cloud API Gateway handles 20 million HTTPS requests billed at USD 3.50 per million plus 100 GB of outbound data billed at USD 0.10/GB. Compute the exact monthly bill in USD.",
      hint: "(20 x 3.50) + (100 x 0.10).",
      ans: ["80", "80.0", "80.00", "usd80"],
      exp: "Request fee = 20 x 3.50 = USD 70; Data fee = 100 x 0.10 = USD 10 -> Total = USD 80.00/month."
    },
    {
      type: "num",
      q: "33. [Numerical] A company buys 30 employee seats on a SaaS CRM platform at USD 20.00/seat/month for a full 12-month year. Compute total ANNUAL subscription cost in USD.",
      hint: "30 x 20 x 12.",
      ans: ["7200", "7,200", "7200.0", "usd7200"],
      exp: "30 seats x USD 20/month x 12 months = USD 7,200/year."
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
