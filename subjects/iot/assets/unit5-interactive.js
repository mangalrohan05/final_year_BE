/* ==========================================================================
   IoT UNIT 5 — PRACTICE REVEAL & 33-QUESTION ASSESSMENT ENGINE
   Pure client-side static JS (no external deps, works offline via file:// and Vercel)
   ========================================================================== */
(function () {
  "use strict";

  function esc(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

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

  /* 2. UNIT 5 QUIZ (25 CONCEPTUAL MCQs + 8 NUMERICALS = 33 QUESTIONS) */
  const IOT_U5_QUIZ = [
    {
      type: "mcq",
      q: "1. What fundamental architectural separation defines Software-Defined Networking (SDN) for IoT networks?",
      hint: "One plane makes network path decisions centrally in software; the other simply forwards frames quickly.",
      options: [
        "Separating Wi-Fi antennas from DC power supplies",
        "Decoupling the centralized Control Plane (routing intelligence) from the hardware Data Plane (fast flow switching)",
        "Running relational SQL joins inside physical Ethernet cables",
        "Replacing all IP packets with RS-232 serial cables"
      ],
      ans: 1,
      exp: "SDN moves path logic out of distributed switches into a programmable Control Plane, leaving lightweight Flow Tables in the Data Plane."
    },
    {
      type: "mcq",
      q: "2. Which standardized Southbound protocol enables an SDN Controller (e.g., ONOS or Ryu) to push forwarding rules down to switch Flow Tables?",
      hint: "Northbound APIs commonly use REST JSON; Southbound uses a dedicated match-action switch protocol.",
      options: [
        "SMTP",
        "OpenFlow",
        "Modbus RTU",
        "SOAP XML"
      ],
      ans: 1,
      exp: "OpenFlow is the canonical Southbound interface enabling the SDN Controller to inspect Packet-In alerts and install FlowMod forwarding rules."
    },
    {
      type: "mcq",
      q: "3. What immediately happens in reactive SDN mode when a switch receives an IoT sensor packet whose header matches zero existing rules?",
      hint: "The switch cannot decide the path alone, so it asks its central brain.",
      options: [
        "The switch reboots automatically",
        "It forwards a Packet-In message upward to the SDN Controller, which computes a route and installs a FlowMod entry downward",
        "It converts TCP into analog voltage pulses",
        "It deletes the Flow Table permanently"
      ],
      ans: 1,
      exp: "Unknown flows trigger a one-time Packet-In lookup so the controller programs a cached FlowMod rule for fast subsequent forwarding."
    },
    {
      type: "mcq",
      q: "4. Why do modern Cloud IoT deployments place Fog Gateways between factory sensors and remote Cloud data centers?",
      hint: "Think about latency for emergency interlocks and WAN upload fees for raw video frames.",
      options: [
        "Because Cloud servers lack hard drives",
        "Fog processing delivers sub-20 ms local reactions and drops redundant noise before expensive wide-area Cloud uploads",
        "Fog gateways bypass Ethernet frames permanently",
        "Fog hardware costs more electricity than local switches"
      ],
      ans: 1,
      exp: "Edge and Fog tiers execute urgent safety interlocks locally and filter repetitive streams, slashing WAN bandwidth and Cloud ingress cost."
    },
    {
      type: "mcq",
      q: "5. Inside a Cloud IoT architecture, what exact purpose does a Device Shadow (Digital Twin State) fulfill?",
      hint: "What happens when a dashboard admin switches a light while the sleeping sensor is temporarily offline?",
      options: [
        "Encrypts battery voltage with RSA",
        "Persists the device's latest reported state and desired commands in Cloud memory so offline apps and intermittent sensors sync safely",
        "Deletes expired SQL tables every hour",
        "Replaces the device hardware MAC address"
      ],
      ans: 1,
      exp: "A Device Shadow caches desired vs. reported states so apps query instant JSON state and sleeping devices apply changes on wakeup."
    },
    {
      type: "mcq",
      q: "6. Under Everything as a Service (XaaS), what distinguishes Sensing as a Service (SenaaS) from standard IaaS?",
      hint: "A city installs air-quality sensors everywhere and allows third-party developers to subscribe via REST APIs.",
      options: [
        "SenaaS rents raw GPU racks only",
        "SenaaS shares pre-deployed physical sensor readings across multiple tenant applications on a pay-per-API basis without duplicate sensor wiring",
        "IaaS collects blood oxygen readings",
        "SenaaS requires manual factory soldering by every tenant"
      ],
      ans: 1,
      exp: "Sensing as a Service turns physical city/environment infrastructure into multi-tenant API data subscriptions without duplicate hardware."
    },
    {
      type: "mcq",
      q: "7. An IoT builder deploys Mosquitto MQTT + PostgreSQL + custom Ubuntu scripts onto rented virtual cloud machines. Which Cloud model applies?",
      hint: "The vendor supplies VMs and virtual networks; the builder manages OS and broker software.",
      options: [
        "SaaS",
        "IaaS (Infrastructure as a Service)",
        "SenaaS",
        "Physical SCADA"
      ],
      ans: 1,
      exp: "IaaS delivers virtual compute, storage, and networking while leaving operating systems and middleware management to the builder."
    },
    {
      type: "mcq",
      q: "8. Which IoT energy-efficiency tactic cuts wasteful radio transmit power WITHOUT shutting off sensing accuracy completely?",
      hint: "Instead of reporting 25.0 C identically every second forever, transmit only meaningful state changes.",
      options: [
        "Leaving 4G radios in full TX mode continuously",
        "Sending delta threshold updates and compact binary CBOR/MQTT frames combined with deep sleep RTC cycles",
        "Formatting every 2-byte temperature number inside 400-byte XML wrappers",
        "Keeping onboard LEDs brightly lit 24/7"
      ],
      ans: 1,
      exp: "Delta reporting, compact payloads, and deep MCU sleep drastically shrink active transmit airtime per battery cycle."
    },
    {
      type: "mcq",
      q: "9. Which statement accurately separates Network Quality of Service (QoS) from User Quality of Experience (QoE)?",
      hint: "One measures packet metrics on routers; the other scores overall human satisfaction.",
      options: [
        "QoS measures human app happiness while QoE measures fiber-optic attenuation",
        "QoS measures objective network delivery parameters (Latency, Jitter, PDR), whereas QoE measures subjective end-user perception (MOS, responsiveness, alert trust)",
        "QoS and QoE are mathematically identical symbols",
        "QoE exists only in offline analog switches"
      ],
      ans: 1,
      exp: "QoS tracks transport metrics objectively; QoE evaluates whether the complete IoT workflow feels fast, reliable, and useful to people."
    },
    {
      type: "mcq",
      q: "10. Suppose an SDN network guarantees 99.8% packet delivery and 40 ms jitter (strong QoS), yet mobile users rate QoE poorly (MOS = 1.8). Why can this happen?",
      hint: "QoE depends on full-stack reliability beyond network packet transmission alone.",
      options: [
        "Network delay below 50 ms always lowers MOS",
        "Poorly calibrated sensors firing frequent false alarms or a sluggish frontend UI ruins user trust despite clean network QoS",
        "QoS always excludes Packet Delivery Ratio",
        "MOS scores span from 0 to 1,000"
      ],
      ans: 1,
      exp: "Even clean network delivery yields awful QoE when uncalibrated sensors trigger nuisance alerts or slow dashboards stall operators."
    },
    {
      type: "mcq",
      q: "11. Why do IoT Cloud backends store timestamped temperature, pressure, and RPM readings inside a Time-Series DB (e.g., InfluxDB) rather than S3 Object buckets?",
      hint: "Think about running fast time-window downsampling and anomaly range queries.",
      options: [
        "Time-Series DBs cannot store decimal numbers",
        "Time-Series structured schemas compress monotonic time metrics cleanly and execute sub-millisecond B-Tree range queries natively",
        "S3 buckets forbid numeric filenames",
        "Time-Series databases store only raw MP4 video"
      ],
      ans: 1,
      exp: "Structured Time-Series storage indexes timestamps efficiently for fast delta compression, rolling averages, and Grafana queries."
    },
    {
      type: "mcq",
      q: "12. Which IoT dataset is properly classified as Unstructured Data best archived inside Cloud Object Storage (e.g., Amazon S3 or MinIO)?",
      hint: "Contains no predefined row columns and requires computer vision or audio models to interpret.",
      options: [
        "CSV table of hourly humidity scalars",
        "Raw factory assembly-line defect camera JPEGs, microphone acoustics, and Lidar point clouds",
        "SQL integer device ID registry table",
        "JSON key-value telemetry object"
      ],
      ans: 1,
      exp: "Raw video, images, and audio carry no column schema and belong inside scalable Object Lakes linked via URL metadata."
    },
    {
      type: "mcq",
      q: "13. A smart logistics operator wants instant queries finding all refrigerated trucks currently inside Zone B running warmer than 8 C. Which search index pairs best?",
      hint: "Must filter both physical coordinates and numeric metric range rapidly.",
      options: [
        "Alphabetical plain-text grep across backups",
        "Combined Spatial Geohash / R-Tree coordinate indexing plus time-window B-Tree metric indexing",
        "Linear scan across raw JPEG pixels",
        "Manual spreadsheet sorting once per month"
      ],
      ans: 1,
      exp: "Spatial Geohashes narrow devices by geographic boundary instantly while B-Tree indexes filter latest temperatures cleanly."
    },
    {
      type: "mcq",
      q: "14. Across the four IoT Analytics maturity tiers, what distinguishes Predictive Analytics from Diagnostic Analytics?",
      hint: "Why a motor failed yesterday vs. forecasting bearing failure before breakdown occurs.",
      options: [
        "Predictive reports past events while Diagnostic commands actuators",
        "Diagnostic explains why an earlier breakdown happened, whereas Predictive models forecast upcoming failures (e.g., FFT wear trends) before shutdowns",
        "Both describe live bar charts identically",
        "Diagnostic analytics requires Industry 1.0 boilers"
      ],
      ans: 1,
      exp: "Diagnostic analytics investigates past causes, while Predictive analytics detects subtle vibration/thermal anomalies ahead of mechanical failure."
    },
    {
      type: "mcq",
      q: "15. How do Stream Analytics frameworks (e.g., Apache Flink over Kafka) differ from Batch Analytics pipelines?",
      hint: "Boiler overheat alarm in 1 second vs. yearly seasonal demand forecasting overnight.",
      options: [
        "Stream analytics handles sliding event windows continuously in near-real-time, whereas Batch analytics aggregates massive historical datasets periodically",
        "Batch analytics blocks SQL tables indefinitely",
        "Stream analytics runs strictly on paper charts",
        "Both execute identically every 30 days"
      ],
      ans: 0,
      exp: "Stream processing reacts within seconds on moving sliding windows; Batch processing scans deep history for model training and reports."
    },
    {
      type: "mcq",
      q: "16. What marks the historical leap from Industry 3.0 to Industry 4.0?",
      hint: "Standalone isolated PLCs/robots (3.0) vs. connected Cyber-Physical Systems + Cloud AI Digital Twins (4.0).",
      options: [
        "Introduction of coal steam engines",
        "Interconnecting PLC machines through Industrial IoT, Cyber-Physical Systems, Cloud/Edge AI, and Digital Twins for autonomous self-optimization",
        "Elimination of electricity from assembly belts",
        "Replacement of robots with manual chisels"
      ],
      ans: 1,
      exp: "Industry 4.0 connects isolated Industry 3.0 PLCs into enterprise-wide Cyber-Physical Systems guided by real-time Digital Twins and AI."
    },
    {
      type: "mcq",
      q: "17. Inside Industry 4.0, what exact role does a Digital Twin perform for an aircraft turbine or CNC line?",
      hint: "A live synchronized virtual replica fed real telemetry to simulate behavior safely.",
      options: [
        "Provides a static brochure photo for sales",
        "Maintains a real-time digital replica fed continuously by field sensors to simulate thermal stress, schedule predictive maintenance, and test schedule changes safely",
        "Doubles factory mains AC voltage",
        "Replaces field thermocouples with guesses"
      ],
      ans: 1,
      exp: "A Digital Twin pairs continuous IIoT telemetry with physics/ML models to test changes and predict component wear risk-free."
    },
    {
      type: "mcq",
      q: "18. Why do factory floor engineers run OPC UA or Time-Sensitive Networking (TSN) in Industrial IoT rather than relying purely on consumer best-effort Wi-Fi?",
      hint: "Think about deterministic robotic synchronization, -40 C to +85 C enclosures, and safety timing.",
      options: [
        "Consumer Wi-Fi cannot support HTML pages",
        "IIoT requires deterministic microsecond synchronization, industrial semantic interoperability (OPC UA), and rugged reliability where missed frames halt production",
        "OPC UA consumes higher power without reliability",
        "Consumer routers automatically resist furnace heat"
      ],
      ans: 1,
      exp: "OPC UA and TSN guarantee bounded latency, rich machine semantics, and reliable determinism across safety-critical shop floors."
    },
    {
      type: "mcq",
      q: "19. What are the three exact multiplicative factors inside Industry 4.0 OEE (Overall Equipment Effectiveness)?",
      hint: "Is the machine running? Running at top speed? Producing defect-free parts?",
      options: [
        "Voltage x Current x Power Factor",
        "Availability x Performance x Quality",
        "CPU x RAM x Disk Bandwidth",
        "Latency x Jitter x Loss"
      ],
      ans: 1,
      exp: "OEE = Availability (Run/Planned Time) x Performance (Actual/Ideal Speed) x Quality (Good/Total Parts)."
    },
    {
      type: "mcq",
      q: "20. In smart Factories and Assembly Lines, which sensor + analytics method commonly catches worn CNC spindle bearings weeks prior to seizure?",
      hint: "Changes in high-frequency oscillation harmonics reveal ball-bearing spalling long before temperature surges.",
      options: [
        "Reading room barometric pressure daily",
        "High-frequency MEMS tri-axial vibration accelerometers analyzed with Fast Fourier Transform (FFT) spectral models at Edge/Cloud",
        "Manually checking shipping labels monthly",
        "Disconnecting CNC motor ground wires"
      ],
      ans: 1,
      exp: "FFT vibration signatures detect micro-bearing frequency spikes early, scheduling planned replacement before costly line stops."
    },
    {
      type: "mcq",
      q: "21. How does IIoT specifically safeguard compliance across the Food Industry cold-chain?",
      hint: "Think about automated digital logs preventing bacterial spoilage across dairy trucks and chillers.",
      options: [
        "Pumps extra hydrogen sulfide into packaging",
        "Continuously tracks chiller temperature, humidity, and spoilage gases against automated digital HACCP logs, alerting drivers immediately upon excursion",
        "Turns warehouse lighting off permanently",
        "Replaces cold storage with manual clipboards"
      ],
      ans: 1,
      exp: "Continuous IoT logging prevents spoiled food shipments and replaces error-prone manual temperature logs with tamper-proof HACCP records."
    },
    {
      type: "mcq",
      q: "22. In Healthcare Medical IoT (IoMT), what combines continuous wearable SpO2/ECG feeds with critical hospital cold-chain safety?",
      hint: "Monitors patients remotely while also verifying lifesaving pharmaceuticals remain cold.",
      options: [
        "Open plaintext public UDP broadcasts with zero encryption",
        "Encrypted body-area/BLE wearables feeding encrypted nursing dashboards for early anomaly alerts plus automated vaccine refrigerator telemetry",
        "Replacing hospital oxygen tanks with NFC tags",
        "Running CNC spindle FFT loops on patients"
      ],
      ans: 1,
      exp: "Encrypted IoMT gateways detect arrhythmias early in wards/homes and continuously protect temperature-sensitive vaccines."
    },
    {
      type: "mcq",
      q: "23. Inside modern Power Plants & Smart Grids, why are GPS-synchronized Phasor Measurement Units (PMUs) deployed across substations?",
      hint: "Measuring grid phase angle across states simultaneously prevents cascading frequency collapse.",
      options: [
        "To track employee parking spaces",
        "To measure voltage phase angles synchronously across wide power grids in milliseconds so controllers balance renewable surges and stop blackouts",
        "To replace steam turbines with stepper motors",
        "To encode customer invoices in HTML"
      ],
      ans: 1,
      exp: "PMUs capture synchronized phase telemetry at high sub-second rates alongside transformer dissolved-gas checks to keep power grids stable."
    },
    {
      type: "mcq",
      q: "24. Which IIoT hardware pairing automates Warehouse Inventory Management AND high-speed Quality Control simultaneously?",
      hint: "Count boxes moving through doorways instantaneously without line-of-sight hand scans, while inspecting product defects optically.",
      options: [
        "Paper tally clipboards paired with resistive humidity probes",
        "UHF RFID portal readers + load-cell smart shelves for instant stock counts paired with CNN optical vision cameras rejecting defective goods",
        "Barometric altimeters inside forklifts only",
        "Manual Excel entry at midnight"
      ],
      ans: 1,
      exp: "UHF RFID portals automate bulk pallet counting in real time while high-speed camera AI catches cracked bottles or faulty PCBs immediately."
    },
    {
      type: "mcq",
      q: "25. For hazardous Plant Safety and OT Cybersecurity in a chemical refinery, which defensive design rule is essential?",
      hint: "Consider toxic leak shutoff autonomy and blocking malware from jumping off internet dashboards straight to plant PLCs.",
      options: [
        "Expose Modbus/PLC control ports directly onto public campus Wi-Fi",
        "Trigger H2S/LEL emergency shutoff solenoids locally at the Edge while isolating OT PLCs behind Zero-Trust SDN firewalls and UWB worker geofences",
        "Disable safety gas alarms during cloud maintenance",
        "Share one unencrypted default admin password across all sites"
      ],
      ans: 1,
      exp: "Local fail-safe gas shutoffs react even during cloud outages, while SDN OT/IT segmentation stops ransomware from touching industrial PLCs."
    },

    /* ---------------- NUMERICALS Q26 - Q33 ---------------- */
    {
      type: "num",
      q: "26. [Numerical] An IoT packet reaches an OpenFlow switch with no cached rule: the switch sends a lookup to the SDN Controller taking 2.0 ms control processing, plus 0.5 ms hardware data-plane forwarding. Compute total Packet #1 latency in milliseconds (ms).",
      hint: "First packet latency = Control setup latency + Data-plane forwarding delay.",
      ans: ["2.5", "2.5 ms", "2.5ms"],
      exp: "2.0 ms + 0.5 ms = 2.5 ms total latency for Packet #1 (steady packets forward in 0.5 ms)."
    },
    {
      type: "num",
      q: "27. [Numerical] Setup of a new SDN telemetry flow exchanges 400 bytes of OpenFlow control signaling to govern 1,000 sensor packets weighing 200 bytes each. Compute control-plane overhead percentage (%).",
      hint: "Total payload = 1,000 x 200 = 200,000 B; compute (400 / 200,000) x 100.",
      ans: ["0.2%", "0.2", "0.20%", "0.2 %"],
      exp: "(400 / 200,000) x 100 = 0.2% (or 0.20%) control overhead."
    },
    {
      type: "num",
      q: "28. [Numerical] Raw IoT factory cameras would send 1,000 GB/day to the Cloud, whereas Fog edge filtering cuts Cloud uploads down to 20 GB/day. Compute WAN bandwidth saved percentage (%).",
      hint: "Compute ((1,000 - 20) / 1,000) x 100.",
      ans: ["98%", "98", "98.0%", "98 %"],
      exp: "((1,000 - 20) / 1,000) x 100 = 980 / 1,000 = 98% WAN traffic eliminated."
    },
    {
      type: "num",
      q: "29. [Numerical] During a 100-second sleep cycle, a node draws 20 mA for 5 seconds active transmission and 0.2 mA for 95 seconds deep sleep. Calculate weighted average current I_avg in mA.",
      hint: "Compute ((5 x 20) + (95 x 0.2)) / 100.",
      ans: ["1.19", "1.19 ma", "1.19ma"],
      exp: "((5 x 20) + (95 x 0.2)) / 100 = (100 + 19) / 100 = 119 / 100 = 1.19 mA."
    },
    {
      type: "num",
      q: "30. [Numerical] Out of 2,000 critical QoS alarms sent across a smart hospital network, 15 packets drop due to radio noise. Compute Packet Delivery Ratio (PDR) percentage (%).",
      hint: "Delivered packets = 2,000 - 15 = 1,985; compute (1,985 / 2,000) x 100.",
      ans: ["99.25%", "99.25", "99.25 %"],
      exp: "(1,985 / 2,000) x 100 = 99.25% Packet Delivery Ratio."
    },
    {
      type: "num",
      q: "31. [Numerical] Forty greenhouse nodes each emit 1,440 structured JSON rows/day weighing 125 bytes per row. Compute total decimal storage consumed over 5 days in Megabytes (MB).",
      hint: "40 x 1,440 x 125 B/day x 5 days, then divide bytes by 1,000,000.",
      ans: ["36", "36.0", "36 mb", "36mb"],
      exp: "40 x 1,440 x 125 x 5 = 36,000,000 bytes = 36 MB."
    },
    {
      type: "num",
      q: "32. [Numerical] A factory line achieves 85% Availability (0.85), 80% Performance (0.80), and 90% Quality (0.90). Calculate Overall Equipment Effectiveness (OEE) percentage (%).",
      hint: "Multiply 0.85 x 0.80 x 0.90 and express as a percentage.",
      ans: ["61.2%", "61.2", "61.2 %"],
      exp: "OEE = 0.85 x 0.80 x 0.90 = 0.612 = 61.2%."
    },
    {
      type: "num",
      q: "33. [Numerical] Upgrading a plant costs USD 40,000 upfront (CapEx) and delivers USD 8,000/month net operational savings after XaaS Cloud fees. Compute simple hardware Payback Period in months.",
      hint: "Divide Upfront CapEx (40,000) by Monthly Net Savings (8,000).",
      ans: ["5", "5.0", "5 months", "5months"],
      exp: "USD 40,000 / USD 8,000/month = 5 months payback."
    }
  ];

  const startPanel = document.getElementById("quizStartPanel");
  const startBtn = document.getElementById("startQuizBtn");
  const quizMount = document.getElementById("quizMount");
  const scoreBadge = document.getElementById("score-iot-unit-5");
  let questionStatus = new Array(IOT_U5_QUIZ.length).fill(null);

  function renderQuiz(onlyWrong) {
    const indices = [];
    for (let i = 0; i < IOT_U5_QUIZ.length; i++) {
      if (!onlyWrong || questionStatus[i] === false) indices.push(i);
    }
    if (indices.length === 0) return;

    let html = "";
    indices.forEach((idx) => {
      const item = IOT_U5_QUIZ[idx];
      html += `<div class="q-block" data-qidx="${idx}">`;
      html += `<div class="q-text">${esc(item.q)}</div>`;
      if (item.type === "mcq") {
        html += `<div class="q-opts">`;
        item.options.forEach((opt, oIdx) => {
          html += `<label class="q-opt"><input type="radio" name="iotu5q_${idx}" value="${oIdx}" /><span>${esc(opt)}</span></label>`;
        });
        html += `</div>`;
      } else {
        html += `<input class="q-input" type="text" id="iotu5num_${idx}" placeholder="Enter exact value..." autocomplete="off" />`;
      }
      html += `<div style="margin-top:0.5rem;"><button type="button" class="btn hint-btn" data-hint="${idx}" style="font-size:0.78rem; padding:0.24rem 0.58rem;">\uD83D\uDCA1 Show Hint</button></div>`;
      html += `<div class="q-hint" id="iotu5hint_${idx}">${esc(item.hint)}</div>`;
      html += `<div class="q-feedback" id="iotu5fb_${idx}"></div>`;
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
        const hEl = document.getElementById(`iotu5hint_${b.dataset.hint}`);
        if (hEl) hEl.classList.toggle("show");
      });
    });

    document.getElementById("gradeQuizBtn").addEventListener("click", gradeQuiz);
    document.getElementById("retryWrongBtn").addEventListener("click", () => renderQuiz(true));
    document.getElementById("resetQuizBtn").addEventListener("click", () => {
      questionStatus = new Array(IOT_U5_QUIZ.length).fill(null);
      scoreBadge.textContent = `In Progress (0 / ${IOT_U5_QUIZ.length})`;
      renderQuiz(false);
    });
  }

  function gradeQuiz() {
    const blocks = Array.from(quizMount.querySelectorAll(".q-block"));
    blocks.forEach((blk) => {
      const idx = parseInt(blk.dataset.qidx, 10);
      const item = IOT_U5_QUIZ[idx];
      const fb = document.getElementById(`iotu5fb_${idx}`);
      blk.classList.remove("is-right", "is-wrong");

      let ok = false;
      if (item.type === "mcq") {
        const picked = blk.querySelector(`input[name="iotu5q_${idx}"]:checked`);
        ok = Boolean(picked && parseInt(picked.value, 10) === item.ans);
      } else {
        const raw = (document.getElementById(`iotu5num_${idx}`)?.value || "").trim();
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
    scoreBadge.textContent = `Score: ${totalCorrect} / ${IOT_U5_QUIZ.length}`;
    const retryBtn = document.getElementById("retryWrongBtn");
    if (retryBtn) retryBtn.classList.toggle("is-hidden", totalWrong === 0);
  }

  if (startBtn && quizMount && startPanel) {
    startBtn.addEventListener("click", () => {
      scoreBadge.textContent = `In Progress (0 / ${IOT_U5_QUIZ.length})`;
      renderQuiz(false);
    });
  }
})();
