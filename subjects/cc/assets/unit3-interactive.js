/* ==========================================================================
   CLOUD COMPUTING UNIT 3 — PRACTICE REVEAL & 33-QUESTION QUIZ ENGINE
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

  /* 2. UNIT 3 QUIZ (25 CONCEPTUAL MCQs + 8 FRESH NUMERICALS = 33 QUESTIONS) */
  const CC_U3_QUIZ = [
    {
      type: "mcq",
      q: "1. Within a Cloud Compute Architecture (such as OpenStack Nova / AWS EC2), what specific problem does the Placement Scheduler's 'anti-affinity' policy prevent?",
      hint: "Consider high-availability database primary and standby replica VMs.",
      options: [
        "Running containers with Linux namespaces",
        "Placing redundant primary and standby replica VMs onto the exact same physical rack host where a single PSU failure kills both simultaneously",
        "Using Thin Storage LUNs",
        "Attaching virtual NICs onto private VPC subnets"
      ],
      ans: 1,
      exp: "Anti-affinity placement ensures critical HA instances reside on distinct physical hosts, racks, or Availability Zones."
    },
    {
      type: "mcq",
      q: "2. What critical bootstrapping data does an initializing cloud VM retrieve directly from the link-local non-routable IP 169.254.169.254 during cloud-init execution?",
      hint: "Startup injection without baking secrets into public golden images.",
      options: [
        "Hypervisor physical host motherboard serial numbers",
        "Instance SSH public keys, user-data startup scripts, instance ID, and temporary IAM role credentials",
        "Raw storage block sector maps across rival tenants",
        "End-user browser cookies"
      ],
      ans: 1,
      exp: "The Instance Metadata Service (IMDS) at 169.254.169.254 supplies per-instance boot scripts, SSH keys, and dynamic short-lived IAM credentials."
    },
    {
      type: "mcq",
      q: "3. Contrast Full Virtualization (Dynamic Binary Translation) against Paravirtualization:",
      hint: "Does the Guest OS require source code modifications?",
      options: [
        "Full Virtualization requires rewriting the Windows kernel; Paravirtualization forbids Linux",
        "Full Virtualization runs an unmodified Guest OS by dynamically translating privileged instructions at runtime, whereas Paravirtualization modifies the Guest OS kernel to issue explicit hypercalls directly",
        "Both eliminate hypervisors cleanly using Docker cgroups",
        "Paravirtualization executes strictly inside Type-2 browser plugins"
      ],
      ans: 1,
      exp: "Binary translation shields unmodified guests dynamically, whereas Paravirtualization modifies guest OS kernels to replace trapping operations with hypercalls."
    },
    {
      type: "mcq",
      q: "4. What architectural breakthrough did Intel VT-x and AMD-V CPU extensions paired with Extended Page Tables (EPT) add to x86 virtualization?",
      hint: "Introduced dedicated hardware privilege modes below guest Ring 0.",
      options: [
        "Eliminated RAM allocation across virtual machines",
        "Added VMX Root/Non-Root processor modes triggering automatic hardware VM-Exit traps and two-level silicon memory translation, running unmodified Guest OSs natively",
        "Disabled hypervisor host memory completely",
        "Converted all block volumes into REST objects"
      ],
      ans: 1,
      exp: "Hardware-assisted CPU and MMU extensions remove software binary translation and shadow page table sync penalties."
    },
    {
      type: "mcq",
      q: "5. Why do hyperscale public clouds deploy Type-1 Bare-Metal Hypervisors (KVM, Xen, ESXi, Hyper-V, Nitro) rather than Type-2 Hosted Hypervisors (VirtualBox)?",
      hint: "Evaluate extra Host OS context-switching, attack surface, and I/O efficiency.",
      options: [
        "Type-2 Hypervisors prohibit Linux guest instances",
        "Type-1 Hypervisors execute directly atop hardware with zero redundant Host OS scheduling overhead, superior I/O isolation, and a drastically smaller security attack surface",
        "Type-1 Hypervisors consume 4x more Host OS RAM per VM",
        "Type-2 Hypervisors lack any desktop UI"
      ],
      ans: 1,
      exp: "Removing an intermediate desktop OS cuts latency variance, boosts multi-tenant density, and minimizes vulnerable kernel code."
    },
    {
      type: "mcq",
      q: "6. How did the AWS Nitro System boost EC2 bare-metal parity compared to legacy software hypervisors?",
      hint: "Offload network/storage/management duties away from main tenant CPUs.",
      options: [
        "By running VirtualBox atop Ubuntu Desktop",
        "By offloading virtual VPC networking, EBS encryption, and control-plane management onto dedicated PCIe hardware ASIC cards so guest VMs claim ~100% of host CPU and RAM",
        "By forbidding EBS block encryption",
        "By sharing one single Linux OS kernel across all competing AWS customers"
      ],
      ans: 1,
      exp: "Dedicated Nitro hardware offload strips away software hypervisor CPU tax while maintaining strict hardware isolation."
    },
    {
      type: "mcq",
      q: "7. Which two Linux kernel primitives enforce process isolation and CPU/RAM quotas in OS-Level Virtualization (Containers)?",
      hint: "Isolation boundaries + resource ceiling controls.",
      options: [
        "Binary Translation and Shadow Page Tables",
        "Linux Namespaces (PID/Net/Mount visibility) and Control Groups / cgroups (CPU/Memory caps)",
        "Intel VM-Exit and NVMe-oF",
        "AMI Snapshots and Erasure Coding"
      ],
      ans: 1,
      exp: "Namespaces isolate what processes can see; cgroups restrict how much CPU, RAM, and disk bandwidth each container may consume."
    },
    {
      type: "mcq",
      q: "8. Why do Pre-Copy Live VM Migrations iterate memory transfers before freezing the guest VM briefly at cutover?",
      hint: "Avoid pausing a 32 GB VM for the full network bulk copy duration.",
      options: [
        "To wipe dirty application state before rebooting",
        "To transfer bulk RAM while the VM continues serving traffic, iteratively re-sending only tiny dirtied pages until the final freeze cutover drops below 1 second",
        "To downgrade a Type-1 hypervisor to Type-2",
        "To flush S3 objects directly into RAM"
      ],
      ans: 1,
      exp: "Iterative pre-copying shrinks remaining unsynchronized memory pages down to a few hundred megabytes, preventing noticeable downtime."
    },
    {
      type: "mcq",
      q: "9. During Memory Virtualization without hardware EPT, what three-level translation chain must be resolved to map guest application pointers cleanly to hardware DRAM?",
      hint: "Guest Virtual -> Guest Physical -> Host Physical.",
      options: [
        "MAC -> VLAN -> VXLAN",
        "GVA (Guest Virtual Address) -> GPA (Guest Physical Address) -> HPA (Host Physical Address)",
        "S3 URI -> NFS Inode -> iSCSI Sector",
        "API Key -> OAuth Token -> SSH Hash"
      ],
      ans: 1,
      exp: "Hardware EPT/NPT caches both GVA->GPA and GPA->HPA walk translations natively inside CPU page-walk logic."
    },
    {
      type: "mcq",
      q: "10. What operational mechanism allows a hypervisor to smoothly reclaim unused RAM pages back from an idle guest VM without terminating its processes?",
      hint: "A specialized driver inside the guest allocates and pins unused pages temporarily.",
      options: [
        "Thin Provisioning Exhaustion",
        "Memory Ballooning (guest balloon driver inflates to free idle host pages safely)",
        "Erasure Coding Scrubbing",
        "Stateful NACL Blocking"
      ],
      ans: 1,
      exp: "Memory Ballooning instructs the guest kernel's own memory manager to relinquish least-used pages safely back to the host pool."
    },
    {
      type: "mcq",
      q: "11. How does Network Virtualization allow Tenant A and Tenant B to run separate VPCs using the IDENTICAL private CIDR 10.0.0.0/16 atop the exact same physical switch fabric?",
      hint: "Software-defined packet encapsulation wrapping tenant Ethernet frames.",
      options: [
        "By disconnecting physical switches permanently",
        "By encapsulating tenant traffic inside Software-Defined Overlay tunnels (such as VXLAN VNIs) mapped dynamically by virtual switches",
        "By merging all tenants into one flat public IP list",
        "By prohibiting NAT Gateways completely"
      ],
      ans: 1,
      exp: "VXLAN overlays embed unique 24-bit Tenant Network Identifiers, isolating identical overlapping private IP spaces across shared cables cleanly."
    },
    {
      type: "mcq",
      q: "12. What is the fundamental difference between Thick Provisioning and Thin Provisioning in Cloud Storage?",
      hint: "Pre-allocating 100% physical disk upfront vs. allocating sparse blocks strictly on write.",
      options: [
        "Thick always crashes at 75% fill; Thin forbids snapshots",
        "Thick reserves 100% of requested physical blocks immediately upfront, whereas Thin allocates physical storage blocks strictly on demand as actual data writes arrive (enabling oversubscription)",
        "Thin works solely inside S3 Glacier tape archives",
        "Thick runs exclusively over NFSv4"
      ],
      ans: 1,
      exp: "Thin provisioning eliminates wasted allocated empty space while imposing strict capacity-alert monitoring against sudden pool exhaustion."
    },
    {
      type: "mcq",
      q: "13. Why does Copy-on-Write (CoW) cloning let IaaS orchestrators launch hundreds of VMs from a 20 GB golden Machine Image within seconds without duplicating 2 TB upfront?",
      hint: "Share read-only base image blocks until a VM writes changes.",
      options: [
        "CoW deletes the golden OS kernel upon boot",
        "All cloned VMs read shared immutable blocks from the base image cleanly, allocating fresh physical delta blocks solely for modified writes",
        "CoW disables OS root disks completely",
        "CoW forces Type-2 hosted translation"
      ],
      ans: 1,
      exp: "Delta Copy-on-Write pointers avoid copying gigabytes of identical read-only OS binaries per instance launch."
    },
    {
      type: "mcq",
      q: "14. When designing a multi-tier VPC network, contrast a Stateful Security Group with a Stateless Network ACL (NACL):",
      hint: "Return traffic tracking vs explicit inbound + outbound subnet rules.",
      options: [
        "Security Groups track connection state automatically permitting return traffic and support allow rules only; Network ACLs are stateless at the subnet boundary needing explicit inbound & outbound rules including explicit DENY",
        "Network ACLs attach directly inside individual containers while Security Groups replace NAT Gateways",
        "Both automatically permit all inbound SSH ports by default",
        "Security Groups evaluate deny rules before allow rules in numeric order"
      ],
      ans: 0,
      exp: "Stateful Security Groups simplify instance-level allowlisting, while stateless NACLs enforce explicit subnet perimeter allow/deny filtering."
    },
    {
      type: "mcq",
      q: "15. Why do ACID OLTP databases (PostgreSQL / MySQL) require Cloud Block Storage (EBS / Persistent Disk) rather than Cloud Object Storage (S3 / GCS)?",
      hint: "Compare single 4KB page in-place B-Tree mutations vs. full-object immutable PUT overwrites.",
      options: [
        "Object Storage charges nothing for database queries",
        "Block Storage delivers sub-millisecond random 4KB sector in-place writes needed by database WAL/B-Trees, whereas Object Storage cannot overwrite single bytes inside an object without re-uploading the whole blob over HTTPS",
        "Block Storage provides unbounded POSIX RWX concurrency across 10,000 VMs simultaneously",
        "Object Storage prohibits storing binary integers"
      ],
      ans: 1,
      exp: "Low-latency mutable sector I/O over iSCSI/NVMe-oF is mandatory for transactional WAL and B-Tree updates."
    },
    {
      type: "mcq",
      q: "16. An application fleet of 80 autoscaling web instances requires concurrent ReadWriteMany POSIX access to shared user assets and legacy PHP configuration files. Which storage architecture fits best?",
      hint: "Hierarchical shared directory tree over NFS/SMB.",
      options: [
        "Local Ephemeral NVMe Instance Store",
        "Managed Cloud File Storage (Amazon EFS / Azure Files / GCP Filestore)",
        "Single-attach EBS Block LUN",
        "Glacier Deep Archive Tape Vault"
      ],
      ans: 1,
      exp: "File Storage exposes network POSIX semantics supporting concurrent multi-instance mounting safely."
    },
    {
      type: "mcq",
      q: "17. What does Amazon S3's benchmark of '99.999999999% (11-nines) durability' measure, and how is it engineered?",
      hint: "Data loss survival (NOT uptime availability) across multi-AZ disks + scrubbing.",
      options: [
        "Maximum CPU speedup factor per vCPU",
        "Statistical certainty against permanent object loss (expecting 1 lost object per 10 million over 10,000 years) via multi-AZ redundant copies/erasure shards + continuous bit-rot checksum scrubbing",
        "Exact HTTP response latency in microseconds",
        "Maximum VM boot time under Thin provisioning"
      ],
      ans: 1,
      exp: "Multi-AZ spatial redundancy paired with active background bit-rot repair protects stored data against hardware failures."
    },
    {
      type: "mcq",
      q: "18. Contrast Triple-Copy Replication (3x) with Reed-Solomon Erasure Coding (k, m) inside Object Storage clouds:",
      hint: "Compare disk overhead (200% vs m/k) and lost-node fault tolerance.",
      options: [
        "Replication stores 1.4x data while Erasure Coding stores 3.0x",
        "3x Replication stores full copies (200% overhead, low read CPU) ideal for hot block volumes, whereas Erasure Coding cuts physical disk overhead drastically (~33–50%) while surviving m simultaneous drive failures",
        "Erasure Coding forbids multi-AZ redundancy",
        "Both require 100% identical disk drive counts"
      ],
      ans: 1,
      exp: "Erasure coding replaces whole extra copies with compact mathematical parity chunks, achieving superior durability at dramatically lower raw hardware cost."
    },
    {
      type: "mcq",
      q: "19. Why can AWS EBS gp3 deliver identical 3,000 IOPS on a small 50 GB disk whereas older gp2 volumes required paying for 1 TB capacity purely to get 3,000 IOPS?",
      hint: "Decoupling storage capacity from provisioned performance.",
      options: [
        "gp3 eliminated encryption completely",
        "gp3 decouples provisioned IOPS and MB/s throughput independently from allocated disk GB capacity",
        "gp3 stores volumes in browser IndexedDB",
        "gp3 forbids snapshots"
      ],
      ans: 1,
      exp: "Decoupled IOPS/throughput sizing lets teams boost performance on compact databases without purchasing unneeded gigabytes."
    },
    {
      type: "mcq",
      q: "20. What distinctive compute maintenance capability allows Google Compute Engine (GCE) to patch host Linux/KVM kernels cleanly without forcing customer VM reboots?",
      hint: "Seamless VM evacuation during planned hardware upgrades.",
      options: [
        "Forced customer Spot termination",
        "Transparent Host Live Migration moving active VM state onto healthy neighbor hosts mid-execution",
        "Running containers strictly inside browsers",
        "Requiring 2-hour nightly shutdown maintenance windows"
      ],
      ans: 1,
      exp: "GCE schedules automated live migration seamlessly ahead of host upgrades so workloads stay online continuously."
    },
    {
      type: "mcq",
      q: "21. Within Microsoft Azure VMs, how do Availability Sets protect workloads against both sudden hardware rack loss and planned datacenter updates?",
      hint: "Separate hardware racks vs rolling update waves.",
      options: [
        "Storing all VMs inside one shared rack power strip",
        "Spreading VMs evenly across independent hardware Fault Domains (power/network isolation) and staged Update Domains (rolling reboot groups)",
        "Turning off hypervisors permanently",
        "Using Thick Storage without VPC firewalls"
      ],
      ans: 1,
      exp: "Fault Domains isolate physical single points of failure while Update Domains prevent rebooting all replicas simultaneously during host patches."
    },
    {
      type: "mcq",
      q: "22. Which workloads are ideal fits vs. poor fits for discounted Spot / Preemptible Cloud VMs (offering 70–90% savings)?",
      hint: "Provider can reclaim surplus capacity with 30-sec to 2-min notice.",
      options: [
        "Ideal for single-node non-replicated primary OLTP banks; poor for batch renders",
        "Ideal for stateless web workers, CI builds, Spark/batch video transcode jobs with checkpoints; poor for un-replicated primary databases or long uncheckpointed sessions",
        "Ideal exclusively for BIOS firmware hosts",
        "Only valid inside Type-2 desktops"
      ],
      ans: 1,
      exp: "Fault-tolerant stateless workers absorb sudden Spot reclamation notices gracefully by draining queues or resuming checkpoints."
    },
    {
      type: "mcq",
      q: "23. What distinctive flexibility does Azure Ultra Disk offer compared to standard static cloud disks when workloads hit temporary seasonal peaks?",
      hint: "Adjust performance parameters live.",
      options: [
        "Runs over S3 HTTP REST only",
        "Dynamically adjusts provisioned IOPS and throughput on the fly without detaching the volume or restarting the VM",
        "Automatically turns SQL tables into JPEG files",
        "Disables encryption at rest"
      ],
      ans: 1,
      exp: "Live tunable Ultra Disk parameters adapt smoothly to temporary heavy database workloads without maintenance downtime."
    },
    {
      type: "mcq",
      q: "24. How do Object Storage Lifecycle Rules reduce multi-year storage budgets transparently across AWS S3, Azure Blob, and GCS?",
      hint: "Automatic time-based movement down colder storage classes.",
      options: [
        "By permanently deleting active user databases daily",
        "By automatically transitioning infrequently accessed aging objects from expensive Hot Standard tiers into Cold/Archive classes (such as Glacier / Coldline / Archive)",
        "By inflating object copies from 3x to 12x",
        "By disabling network firewalls"
      ],
      ans: 1,
      exp: "Lifecycle rules automate migration to ultra-low USD/GB archival classes for backups, compliance audits, and cold logs."
    },
    {
      type: "mcq",
      q: "25. In Provisioning Autoscaling, what distinguishes Predictive Scaling from pure Reactive Threshold Scaling?",
      hint: "Anticipating recurring surges ahead of CPU crossing 80%.",
      options: [
        "Predictive uses ML historical load curves to warm and provision VMs BEFORE anticipated morning surges, avoiding reactive boot-lag outages",
        "Reactive always terminates active primary databases first",
        "Predictive ignores CPU and traffic history permanently",
        "Reactive prevents adding more than 1 VM ever"
      ],
      ans: 0,
      exp: "Predictive scaling provisions capacity slightly ahead of historical surge timestamps so instances boot and warm caches before traffic arrives."
    },

    // --- 8 FRESH VERIFIED NUMERICALS (Q26 - Q33) ---
    {
      type: "num",
      q: "26. [Numerical] A compute host owns 32 physical pCPUs with a maximum 3:1 vCPU-to-pCPU overcommit policy (96 vCPUs allocatable). Each VM requires 8 vCPUs. What is the maximum number of VMs allowed strictly by CPU capacity?",
      hint: "Max CPU VMs = floor((32 x 3) / 8).",
      ans: ["12", "12vms", "12.0"],
      exp: "32 pCPUs x 3 = 96 vCPUs -> 96 / 8 = 12 VMs."
    },
    {
      type: "num",
      q: "27. [Numerical] That same host carries 256 GB physical RAM, out of which 16 GB is reserved permanently for the Type-1 Hypervisor. If each VM requires 16 GB RAM, what is the maximum number of VMs allowed strictly by RAM?",
      hint: "Usable RAM = 256 - 16 = 240 GB; divide by 16 GB.",
      ans: ["15", "15vms", "15.0"],
      exp: "Usable RAM = 240 GB -> 240 / 16 = 15 VMs."
    },
    {
      type: "num",
      q: "28. [Numerical] During Live VM Migration over an 8 Gbps effective link (1.0 GB/s = 1,000 MB/s), dirty residual pages shrink to 200 MB (0.20 GB) right before final cutover. Compute final freeze pause duration in MILLISECONDS.",
      hint: "Seconds = 0.20 / 1.0 = 0.20 s -> multiply by 1000 for ms.",
      ans: ["200", "200ms", "200.0"],
      exp: "0.20 GB / 1.0 GB/s = 0.20 seconds = 200 ms freeze pause."
    },
    {
      type: "num",
      q: "29. [Numerical] Administrators allocate 60 TB total nominal Thin-Provisioned LUNs across a 15 TB physical storage pool. Compute the Thin Provisioning oversubscription percentage (%).",
      hint: "(Nominal / Physical) x 100.",
      ans: ["400", "400%", "400.0"],
      exp: "(60 TB / 15 TB) x 100 = 400% oversubscription."
    },
    {
      type: "num",
      q: "30. [Numerical] Reed-Solomon Erasure Coding configures k = 12 data chunks and m = 4 parity chunks per stripe. Compute storage parity overhead percentage (m / k x 100, round to 2 decimals e.g. 33.33).",
      hint: "(4 / 12) x 100.",
      ans: ["33.33", "33.33%"],
      exp: "4 parity shards per 12 data shards adds 4 / 12 = 33.33% raw storage overhead."
    },
    {
      type: "num",
      q: "31. [Numerical] Storing 600 TB of primary user media using standard Triple-Copy Replication (3x) requires how many TOTAL terabytes (TB) of raw physical disk space?",
      hint: "600 x 3.",
      ans: ["1800", "1800tb", "1,800"],
      exp: "Three complete physical copies across fault domains require 600 x 3 = 1,800 TB raw disk."
    },
    {
      type: "num",
      q: "32. [Numerical] An archive policy moves 20,000 GB of compliance logs from Standard Object Storage (USD 0.023/GB-mo) down to Archive Storage (USD 0.004/GB-mo). Compute exact monthly cost savings in USD.",
      hint: "Savings = 20,000 x (0.023 - 0.004).",
      ans: ["380", "380.0", "380.00"],
      exp: "20,000 GB x USD 0.019 saved/GB = USD 380.00/month saved."
    },
    {
      type: "num",
      q: "33. [Numerical] A cloud Block Storage volume sustains 4,000 IOPS using 16 KB block operations. Compute maximum sequential throughput in MB/s (using decimal KB: (IOPS x KB) / 1000).",
      hint: "(4000 x 16) / 1000.",
      ans: ["64", "64mb/s", "64.0"],
      exp: "4,000 ops/sec x 16 KB/op = 64,000 KB/sec = 64 MB/s."
    }
  ];

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  const startPanel = document.getElementById("quizStartPanel");
  const startBtn = document.getElementById("startQuizBtn");
  const quizMount = document.getElementById("quizMount");
  const scoreBadge = document.getElementById("score-cc-unit-3");
  let questionStatus = new Array(CC_U3_QUIZ.length).fill(null);

  function renderQuiz(onlyWrong) {
    const indices = [];
    for (let i = 0; i < CC_U3_QUIZ.length; i++) {
      if (!onlyWrong || questionStatus[i] === false) indices.push(i);
    }
    if (indices.length === 0) return;

    let html = "";
    indices.forEach((idx) => {
      const item = CC_U3_QUIZ[idx];
      html += `<div class="q-block" data-qidx="${idx}">`;
      html += `<div class="q-text">${esc(item.q)}</div>`;
      if (item.type === "mcq") {
        html += `<div class="q-opts">`;
        item.options.forEach((opt, oIdx) => {
          html += `<label class="q-opt"><input type="radio" name="ccu3q_${idx}" value="${oIdx}" /><span>${esc(opt)}</span></label>`;
        });
        html += `</div>`;
      } else {
        html += `<input class="q-input" type="text" id="ccu3num_${idx}" placeholder="Enter exact value..." autocomplete="off" />`;
      }
      html += `<div style="margin-top:0.5rem;"><button type="button" class="btn hint-btn" data-hint="${idx}" style="font-size:0.78rem; padding:0.24rem 0.58rem;">💡 Show Hint</button></div>`;
      html += `<div class="q-hint" id="ccu3hint_${idx}">${esc(item.hint)}</div>`;
      html += `<div class="q-feedback" id="ccu3fb_${idx}"></div>`;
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
        const hEl = document.getElementById(`ccu3hint_${b.dataset.hint}`);
        if (hEl) hEl.classList.toggle("show");
      });
    });

    document.getElementById("gradeQuizBtn").addEventListener("click", gradeQuiz);
    document.getElementById("retryWrongBtn").addEventListener("click", () => renderQuiz(true));
    document.getElementById("resetQuizBtn").addEventListener("click", () => {
      questionStatus = new Array(CC_U3_QUIZ.length).fill(null);
      scoreBadge.textContent = `In Progress (0 / ${CC_U3_QUIZ.length})`;
      renderQuiz(false);
    });
  }

  function gradeQuiz() {
    const blocks = Array.from(quizMount.querySelectorAll(".q-block"));
    blocks.forEach((blk) => {
      const idx = parseInt(blk.dataset.qidx, 10);
      const item = CC_U3_QUIZ[idx];
      const fb = document.getElementById(`ccu3fb_${idx}`);
      blk.classList.remove("is-right", "is-wrong");

      let ok = false;
      if (item.type === "mcq") {
        const picked = blk.querySelector(`input[name="ccu3q_${idx}"]:checked`);
        ok = Boolean(picked && parseInt(picked.value, 10) === item.ans);
      } else {
        const raw = (document.getElementById(`ccu3num_${idx}`)?.value || "").trim();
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
    scoreBadge.textContent = `Score: ${totalCorrect} / ${CC_U3_QUIZ.length}`;
    const retryBtn = document.getElementById("retryWrongBtn");
    if (retryBtn) retryBtn.classList.toggle("is-hidden", totalWrong === 0);
  }

  if (startBtn && quizMount && startPanel) {
    startBtn.addEventListener("click", () => {
      scoreBadge.textContent = `In Progress (0 / ${CC_U3_QUIZ.length})`;
      renderQuiz(false);
    });
  }
})();
