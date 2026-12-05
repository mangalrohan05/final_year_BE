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
      q: "1. In a Cloud Compute system (like OpenStack Nova or AWS EC2), what problem does the scheduler's 'anti-affinity' rule prevent?",
      hint: "Think about where a primary database VM and its backup replica VM should live.",
      options: [
        "Running containers with Linux namespaces",
        "Putting a primary VM and its backup replica on the same physical server where one hardware failure kills both at once",
        "Using Thin Provisioned storage disks",
        "Attaching virtual network cards to private subnets"
      ],
      ans: 1,
      exp: "Anti-affinity stops two backups from landing on the same physical machine, keeping services online if one server or rack fails."
    },
    {
      type: "mcq",
      q: "2. What startup info does a newly booted cloud VM fetch from the special internal IP address 169.254.169.254 during cloud-init?",
      hint: "Think about setup info injected at boot without hardcoding passwords inside shared images.",
      options: [
        "Serial numbers of the physical host server motherboard",
        "The VM's SSH login keys, startup scripts (user-data), instance ID, and temporary security passes (IAM credentials)",
        "Private hard-drive sector maps belonging to other customers",
        "Website cookies stored by end-user browsers"
      ],
      ans: 1,
      exp: "The Instance Metadata Service (IMDS) at 169.254.169.254 gives each new VM its own boot scripts, SSH keys, and temporary IAM passes."
    },
    {
      type: "mcq",
      q: "3. What is the key difference between Full Virtualization (Dynamic Binary Translation) and Paravirtualization?",
      hint: "Ask whether the Guest OS source code has to be edited beforehand.",
      options: [
        "Full Virtualization requires rewriting the Windows kernel; Paravirtualization blocks Linux",
        "Full Virtualization runs an unchanged Guest OS by rewriting unsafe commands on the fly, while Paravirtualization modifies the Guest OS to send direct hypercalls",
        "Both remove hypervisors completely and rely on Docker cgroups",
        "Paravirtualization only runs inside Type-2 web browser plugins"
      ],
      ans: 1,
      exp: "Full Virtualization translates privileged commands dynamically for an unmodified OS, whereas Paravirtualization edits the Guest OS kernel to call the hypervisor directly."
    },
    {
      type: "mcq",
      q: "4. What major improvement did Intel VT-x / AMD-V CPU features and Extended Page Tables (EPT) bring to x86 virtualization?",
      hint: "Hardware added special CPU privilege modes right below the Guest OS.",
      options: [
        "Removed the need to give RAM to virtual machines",
        "Added VMX Root and Non-Root CPU modes with automatic hardware VM-Exit traps and silicon memory lookup, running unchanged Guest OSs at near-native speed",
        "Turned off host server memory permanently",
        "Converted all local block disks into web REST objects"
      ],
      ans: 1,
      exp: "Hardware-assisted CPU modes and EPT memory chips remove slow software code rewriting and speed up address lookups directly in silicon."
    },
    {
      type: "mcq",
      q: "5. Why do major public clouds use Type-1 Bare-Metal Hypervisors (KVM, Xen, ESXi, Hyper-V, Nitro) instead of Type-2 Hosted Hypervisors (VirtualBox)?",
      hint: "Compare extra Host OS lag, security exposure, and disk/network speed.",
      options: [
        "Type-2 Hypervisors cannot run Linux virtual machines",
        "Type-1 Hypervisors run straight on physical hardware with no extra Host OS lag, stronger tenant isolation, and a much smaller security attack surface",
        "Type-1 Hypervisors use 4x more Host OS RAM for every VM",
        "Type-2 Hypervisors do not have any desktop interface"
      ],
      ans: 1,
      exp: "Skipping a general-purpose desktop Host OS cuts delay, allows servers to pack more VMs safely, and leaves far less code exposed to attackers."
    },
    {
      type: "mcq",
      q: "6. How did the AWS Nitro System give EC2 virtual machines almost full bare-metal server speed?",
      hint: "Move networking, disk encryption, and management work off the main host CPU.",
      options: [
        "By installing VirtualBox on top of Ubuntu Desktop",
        "By shifting virtual networking, EBS encryption, and management tasks onto dedicated Nitro PCIe hardware chips so VMs get nearly 100% of main CPU and RAM",
        "By turning off disk encryption for EBS volumes",
        "By making all competing AWS customers share one Linux OS kernel"
      ],
      ans: 1,
      exp: "Dedicated Nitro hardware cards remove software hypervisor CPU overhead while keeping strong hardware-enforced customer isolation."
    },
    {
      type: "mcq",
      q: "7. Which two Linux kernel tools isolate running processes and limit CPU/RAM usage in OS-Level Virtualization (Containers)?",
      hint: "One controls what a process can see; the other caps how much hardware it can use.",
      options: [
        "Dynamic Binary Translation and Shadow Page Tables",
        "Linux Namespaces (hiding process, network, and mount trees) and Control Groups / cgroups (capping CPU and RAM)",
        "Intel VM-Exit traps and NVMe-oF cables",
        "Machine Image snapshots and Erasure Coding"
      ],
      ans: 1,
      exp: "Namespaces isolate what each container can see, while cgroups cap how much CPU, memory, and disk bandwidth each container may consume."
    },
    {
      type: "mcq",
      q: "8. Why does Pre-Copy Live VM Migration copy RAM in multiple passes before briefly pausing the VM at the end?",
      hint: "Users should not wait through a multi-second freeze while 32 GB copies over the network.",
      options: [
        "To erase active user sessions before rebooting the app",
        "To copy almost all RAM while the VM stays online, then resend only tiny changed (dirty) pages so the final switchover freeze lasts under 1 second",
        "To convert a Type-1 hypervisor into a Type-2 hypervisor",
        "To dump S3 object files directly into host RAM"
      ],
      ans: 1,
      exp: "Repeating copies of changed pages while the VM keeps running shrinks the final leftover memory down to a tiny slice, avoiding noticeable downtime."
    },
    {
      type: "mcq",
      q: "9. Without hardware EPT, what three-step address chain must Memory Virtualization follow to map a guest app pointer to real server RAM?",
      hint: "Start at Guest Virtual, go through Guest Physical, and end at Host Physical.",
      options: [
        "MAC -> VLAN -> VXLAN",
        "GVA (Guest Virtual Address) -> GPA (Guest Physical Address) -> HPA (Host Physical Address)",
        "S3 URI -> NFS Inode -> iSCSI Sector",
        "API Key -> OAuth Token -> SSH Hash"
      ],
      ans: 1,
      exp: "Hardware EPT/NPT chips handle both GVA-to-GPA and GPA-to-HPA address translations smoothly in processor silicon."
    },
    {
      type: "mcq",
      q: "10. Which feature allows a hypervisor to take back unused RAM from an idle VM safely without shutting down its running apps?",
      hint: "A small driver inside the guest allocates and hands back free memory pages.",
      options: [
        "Thin Provisioning disk exhaustion",
        "Memory Ballooning (a guest balloon driver inflates to safely return idle pages to the host)",
        "Erasure Coding background scrubbing",
        "Stateful Network ACL blocking"
      ],
      ans: 1,
      exp: "Memory Ballooning asks the guest OS memory manager itself to give up least-used RAM pages safely back to the shared host pool."
    },
    {
      type: "mcq",
      q: "11. How does Network Virtualization allow Company A and Company B to use the EXACT SAME private IP range (10.0.0.0/16) on the same datacenter switches?",
      hint: "Tenant network frames are wrapped inside outer software-defined tunnel headers.",
      options: [
        "By unplugging all physical network switches permanently",
        "By wrapping each customer's packets inside virtual network tunnels (such as VXLAN VNIs) managed by software switches",
        "By combining every customer into one shared list of public IPs",
        "By banning NAT Gateways inside every subnet"
      ],
      ans: 1,
      exp: "VXLAN tunnels tag every packet with a 24-bit customer network ID (VNI), keeping overlapping private IP ranges completely separate on shared wires."
    },
    {
      type: "mcq",
      q: "12. What is the core difference between Thick Provisioning and Thin Provisioning in Cloud Storage?",
      hint: "Reserving 100% of physical blocks upfront vs. giving out space on paper and writing real blocks only on demand.",
      options: [
        "Thick always fails at 75% usage; Thin blocks snapshots completely",
        "Thick locks in 100% of requested physical disk space immediately upfront, while Thin allocates real blocks only when data is actually written (allowing oversubscription)",
        "Thin works only inside S3 Glacier tape vaults",
        "Thick runs exclusively over NFSv4 shared folders"
      ],
      ans: 1,
      exp: "Thin provisioning avoids wasting empty reserved space, though teams must monitor pool fill alerts closely so physical drives never run out."
    },
    {
      type: "mcq",
      q: "13. Why does Copy-on-Write (CoW) cloning let cloud platforms launch hundreds of VMs from a 20 GB Machine Image in seconds without copying 2 TB upfront?",
      hint: "New VMs read one shared base image until they actually modify a file.",
      options: [
        "CoW deletes the golden OS kernel right after boot",
        "Every cloned VM reads the same shared read-only base image blocks, saving new physical blocks only for changes it writes",
        "CoW disables operating system root disks altogether",
        "CoW forces Type-2 hosted binary translation"
      ],
      ans: 1,
      exp: "Copy-on-Write pointers share unmodified base OS files across VMs instead of wasting time and space copying gigabytes at launch."
    },
    {
      type: "mcq",
      q: "14. When setting up firewalls inside a virtual network (VPC), how does a Stateful Security Group differ from a Stateless Network ACL (NACL)?",
      hint: "Automatic tracking of reply traffic vs. separate manual rules for incoming and outgoing packets.",
      options: [
        "Security Groups track connections to allow replies automatically and use allow-only rules; Network ACLs are stateless at the subnet edge and require separate inbound and outbound rules including explicit DENY",
        "Network ACLs sit inside individual app containers while Security Groups replace NAT Gateways",
        "Both allow all incoming SSH login traffic on port 22 by default",
        "Security Groups always check deny rules before allow rules by rule number"
      ],
      ans: 0,
      exp: "Stateful Security Groups simplify VM-level allow rules, while stateless Network ACLs enforce numbered allow and deny rules at the subnet border."
    },
    {
      type: "mcq",
      q: "15. Why do fast transactional databases (PostgreSQL / MySQL OLTP) require Cloud Block Storage (EBS / Persistent Disk) instead of Cloud Object Storage (S3 / GCS)?",
      hint: "Compare editing tiny 4 KB database pages in place vs. re-uploading an entire file over HTTPS.",
      options: [
        "Object Storage does not charge anything for database queries",
        "Block Storage gives sub-millisecond random 4 KB in-place disk updates needed by database logs and indexes, whereas Object Storage must re-upload the whole object over HTTPS to change bytes",
        "Block Storage allows 10,000 VMs to write concurrently over POSIX folders",
        "Object Storage cannot store binary number files"
      ],
      ans: 1,
      exp: "Databases rely on fast, tiny in-place sector updates over iSCSI or NVMe-oF, which flat web Object Storage cannot do directly."
    },
    {
      type: "mcq",
      q: "16. A fleet of 80 autoscaling web servers needs to open and edit shared user uploads and config files together using standard folders. Which storage type fits best?",
      hint: "Look for a shared network folder system over NFS or SMB.",
      options: [
        "Local temporary NVMe instance storage",
        "Managed Cloud File Storage (Amazon EFS / Azure Files / GCP Filestore)",
        "Single-VM EBS Block volume",
        "Glacier Deep Archive cold backup vault"
      ],
      ans: 1,
      exp: "Cloud File Storage provides standard network folder sharing (POSIX ReadWriteMany) so dozens of VMs mount the same directory safely."
    },
    {
      type: "mcq",
      q: "17. What does Amazon S3's guarantee of '99.999999999% (11-nines) durability' actually mean, and how is it achieved?",
      hint: "Focus on protecting data against permanent loss across zones plus background error repair.",
      options: [
        "Maximum CPU speed boost per virtual core",
        "Extreme protection against losing stored files (about 1 lost object per 10 million over 10,000 years) via multi-zone copies/erasure pieces and ongoing checksum repair",
        "Exact web request response time in microseconds",
        "Fastest VM boot speed under Thin provisioning"
      ],
      ans: 1,
      exp: "Saving redundant copies or parity pieces across separate Availability Zones while scanning for silent bit corruption keeps files safe long term."
    },
    {
      type: "mcq",
      q: "18. How does Triple-Copy Replication (3x) compare with Reed-Solomon Erasure Coding (k, m) inside Storage Clouds?",
      hint: "Compare extra disk overhead (200% vs. m/k) and how many broken drives each can survive.",
      options: [
        "Replication adds 1.4x space while Erasure Coding uses 3.0x space",
        "3x Replication keeps three full copies (200% overhead, instant reads) for hot block disks, while Erasure Coding cuts extra disk space sharply (~33-50%) and still survives m simultaneous drive failures",
        "Erasure Coding blocks saving pieces across multiple Availability Zones",
        "Both methods always require the exact same number of hard drives"
      ],
      ans: 1,
      exp: "Erasure Coding replaces full extra copies with compact math backup chunks, providing strong drive-failure protection at much lower disk cost."
    },
    {
      type: "mcq",
      q: "19. Why can AWS EBS gp3 provide 3,000 IOPS on a small 50 GB volume, whereas older gp2 required buying a 1 TB disk just to reach 3,000 IOPS?",
      hint: "Disk speed is no longer tied strictly to disk capacity in gigabytes.",
      options: [
        "gp3 turned off disk encryption completely",
        "gp3 separates provisioned speed (IOPS and MB/s) from disk size in GB so teams pay for speed without buying wasted storage space",
        "gp3 stores volumes inside web browser local storage",
        "gp3 does not allow volume backups or snapshots"
      ],
      ans: 1,
      exp: "Separating IOPS and throughput from capacity allows teams to run fast small databases without paying for oversized empty disks."
    },
    {
      type: "mcq",
      q: "20. How does Google Compute Engine (GCE) update host server software cleanly without rebooting customer VMs?",
      hint: "Running VMs move smoothly onto healthy neighbor servers behind the scenes.",
      options: [
        "Forcing immediate Spot VM shutdowns on every user",
        "Transparent Host Live Migration that moves running VMs onto healthy neighbor hosts with no customer reboot",
        "Running containers inside client web browsers only",
        "Requiring a 2-hour nightly outage window for all VMs"
      ],
      ans: 1,
      exp: "GCE automatically live-migrates running VMs ahead of physical server updates so customer apps stay online without interruption."
    },
    {
      type: "mcq",
      q: "21. Inside Microsoft Azure, how do Availability Sets protect VMs against both sudden rack failures and scheduled host updates?",
      hint: "Separate power/network racks (Fault Domains) vs. staggered reboot waves (Update Domains).",
      options: [
        "Plugging every VM into one shared rack power strip",
        "Spreading VMs across separate hardware racks (Fault Domains) and staggered patch groups (Update Domains) so not all VMs go down together",
        "Disabling virtualization hypervisors permanently",
        "Using Thick Storage with all VPC firewalls turned off"
      ],
      ans: 1,
      exp: "Fault Domains protect against hardware or power crashes, while Update Domains ensure Microsoft reboots only one slice of a fleet at a time."
    },
    {
      type: "mcq",
      q: "22. Which workloads fit discounted Spot / Preemptible VMs (70-90% cheaper) well, and which ones do not?",
      hint: "The cloud provider can take Spot servers back with only 30 seconds to 2 minutes of warning.",
      options: [
        "Great for single-node un-replicated primary bank databases; poor for batch video jobs",
        "Great for stateless web workers, CI test builds, and checkpointed batch jobs; poor for un-replicated primary databases or un-saved long sessions",
        "Great strictly for physical BIOS firmware hosts",
        "Valid only on Type-2 desktop laptops"
      ],
      ans: 1,
      exp: "Stateless or checkpointed jobs handle sudden Spot reclamation cleanly by saving progress and restarting work on another VM."
    },
    {
      type: "mcq",
      q: "23. What unique scaling feature does Azure Ultra Disk give teams during sudden seasonal traffic spikes?",
      hint: "Speed settings change live without taking the VM or disk offline.",
      options: [
        "Connects only over S3 web REST APIs",
        "Allows admins to raise or lower provisioned IOPS and throughput live without detaching the disk or restarting the VM",
        "Converts SQL database tables into JPEG images automatically",
        "Turns off data encryption at rest during busy hours"
      ],
      ans: 1,
      exp: "Live-tunable Ultra Disk speed adapts smoothly to temporary heavy database traffic with zero maintenance downtime."
    },
    {
      type: "mcq",
      q: "24. How do Object Storage Lifecycle Rules lower long-term cloud bills automatically across AWS S3, Azure Blob, and GCS?",
      hint: "Old files automatically move down from expensive hot tiers into low-cost cold archive storage.",
      options: [
        "By deleting active customer databases every night",
        "By moving older, rarely opened objects automatically from Hot Standard storage into cheaper Cold/Archive tiers (like Glacier, Coldline, or Archive)",
        "By increasing replica copies from 3x up to 12x",
        "By shutting down virtual private cloud firewalls"
      ],
      ans: 1,
      exp: "Lifecycle rules shift aging logs, backups, and compliance files into low-cost archive tiers automatically without manual scripts."
    },
    {
      type: "mcq",
      q: "25. In Cloud Auto-Scaling, how does Predictive Scaling differ from plain Reactive Threshold Scaling?",
      hint: "Starting extra servers BEFORE predictable morning rush traffic hits rather than waiting for CPU to spike past 80%.",
      options: [
        "Predictive uses past traffic trends with ML to warm up extra VMs BEFORE expected spikes, avoiding reactive startup lag outages",
        "Reactive always shuts down primary databases first",
        "Predictive ignores past traffic and CPU history completely",
        "Reactive blocks adding more than 1 VM permanently"
      ],
      ans: 0,
      exp: "Predictive scaling adds VMs slightly before recurring peak hours so apps finish booting and warming caches before users arrive."
    },

    // --- 8 FRESH VERIFIED NUMERICALS (Q26 - Q33) ---
    {
      type: "num",
      q: "26. [Numerical] A host server has 32 real CPU cores (pCPUs) and a 3:1 vCPU sharing policy (96 vCPUs total). Each VM needs 8 vCPUs. What is the maximum number of VMs allowed by CPU alone?",
      hint: "Compute floor((32 x 3) / 8).",
      ans: ["12", "12vms", "12.0"],
      exp: "32 pCPUs x 3 = 96 allocatable vCPUs -> 96 / 8 = 12 VMs."
    },
    {
      type: "num",
      q: "27. [Numerical] That same host has 256 GB of physical RAM, with 16 GB reserved permanently for the Type-1 Hypervisor. If each VM needs 16 GB RAM, what is the maximum number of VMs allowed by RAM alone?",
      hint: "Usable RAM = 256 - 16 = 240 GB; divide 240 by 16 GB.",
      ans: ["15", "15vms", "15.0"],
      exp: "Usable RAM = 256 - 16 = 240 GB -> 240 / 16 = 15 VMs."
    },
    {
      type: "num",
      q: "28. [Numerical] During Live VM Migration over an 8 Gbps effective link (1.0 GB/s = 1,000 MB/s), leftover changed memory shrinks to 200 MB (0.20 GB) right before switchover. Find the final freeze pause in MILLISECONDS.",
      hint: "Time in seconds = 0.20 / 1.0 = 0.20 s; multiply by 1000 to get milliseconds.",
      ans: ["200", "200ms", "200.0"],
      exp: "0.20 GB / 1.0 GB/s = 0.20 seconds = 200 ms final freeze pause."
    },
    {
      type: "num",
      q: "29. [Numerical] Storage admins hand out 60 TB of Thin-Provisioned virtual disks on paper across a 15 TB physical drive pool. Find the Thin Provisioning oversubscription percentage (%).",
      hint: "Compute (Promised Nominal TB / Physical TB) x 100.",
      ans: ["400", "400%", "400.0"],
      exp: "(60 TB / 15 TB) x 100 = 400% oversubscription."
    },
    {
      type: "num",
      q: "30. [Numerical] Reed-Solomon Erasure Coding uses k = 12 data chunks and m = 4 backup parity chunks per group. Find the extra storage overhead percentage (m / k x 100, rounded to 2 decimals like 33.33).",
      hint: "Compute (4 / 12) x 100.",
      ans: ["33.33", "33.33%"],
      exp: "4 parity chunks for every 12 data chunks adds 4 / 12 = 33.33% extra disk overhead."
    },
    {
      type: "num",
      q: "31. [Numerical] Saving 600 TB of user videos using standard Triple-Copy Replication (3x) needs how many TOTAL terabytes (TB) of raw physical hard-drive space?",
      hint: "Multiply 600 TB by 3 copies.",
      ans: ["1800", "1800tb", "1,800"],
      exp: "Saving three complete physical copies across zones needs 600 x 3 = 1,800 TB of raw disk space."
    },
    {
      type: "num",
      q: "32. [Numerical] An archive rule moves 20,000 GB of old logs from Standard Object Storage (USD 0.023/GB-mo) to Archive Storage (USD 0.004/GB-mo). Find the exact monthly cost savings in USD.",
      hint: "Savings = 20,000 x (0.023 - 0.004).",
      ans: ["380", "380.0", "380.00"],
      exp: "20,000 GB x USD 0.019 saved per GB = USD 380.00 saved each month."
    },
    {
      type: "num",
      q: "33. [Numerical] A Cloud Block Storage disk handles 4,000 IOPS using 16 KB read/write blocks. Find its maximum sequential speed in MB/s using decimal KB: (IOPS x KB) / 1000.",
      hint: "Compute (4000 x 16) / 1000.",
      ans: ["64", "64mb/s", "64.0"],
      exp: "4,000 operations/sec x 16 KB = 64,000 KB/sec = 64 MB/s."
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
