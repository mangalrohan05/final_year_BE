/* ==========================================================================
   IoT UNIT 1 — PRACTICE REVEAL & 33-QUESTION ASSESSMENT ENGINE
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

  /* 2. UNIT 1 QUIZ (25 CONCEPTUAL MCQs + 8 NUMERICALS = 33 QUESTIONS) */
  const IOT_U1_QUIZ = [
    {
      type: "mcq",
      q: "1. What clearly distinguishes an IoT device from an ordinary isolated household appliance like a standard wall toaster?",
      hint: "Look for unique digital identity, network connectivity, and automatic cloud/feedback interaction.",
      options: [
        "Only whether the device uses alternating current (AC)",
        "IoT devices carry sensors/actuators, a unique digital identity, network connectivity, and smart remote/automated feedback",
        "IoT appliances never contain microcontrollers",
        "Ordinary appliances always require IPv6 addresses"
      ],
      ans: 1,
      exp: "Embedded intelligence, unique identity, network transport, and data-driven feedback transform isolated hardware into connected IoT systems."
    },
    {
      type: "mcq",
      q: "2. Which sequence traces the full closed-loop intelligence cycle in a modern IoT system?",
      hint: "Information flows from real physical phenomena to the cloud and returns as physical action.",
      options: [
        "Cloud UI -> Network -> Sensor -> Actuator -> Physical Room",
        "Physical Environment -> Sensor -> Embedded Node -> Network/Cloud Decision -> Actuator Feedback",
        "Actuator -> Battery -> Cloud Billing -> Resistor",
        "Browser CSS -> HTML -> Soil Moisture -> Transformer"
      ],
      ans: 1,
      exp: "Closed-loop IoT senses physical changes, processes packets across network and cloud rules, and triggers physical actuators in return."
    },
    {
      type: "mcq",
      q: "3. Which characteristic of IoT allows a camera or thermostat to change behavior automatically when darkness falls or humidity rises?",
      hint: "The keyword describes self-adjustment to changing field conditions without human clicks.",
      options: [
        "Static hardcoded routing",
        "Dynamic & Self-Adapting behavior",
        "Manual hardware jumper switches",
        "One-time factory compilation"
      ],
      ans: 1,
      exp: "Dynamic and self-adapting devices adjust parameters—such as switching to night vision or adjusting HVAC fan speed—based on real-time state."
    },
    {
      type: "mcq",
      q: "4. When comparing Physical Design vs. Logical Design of IoT, what does Physical Design directly cover?",
      hint: "Think tangible wires, microcontrollers, buses, and pins rather than abstract messaging patterns.",
      options: [
        "Business billing plans and mobile app CSS themes",
        "Physical hardware 'Things', microcontroller CPU, GPIO/ADC pins, memory, UART/I2C/SPI interfaces, and RF radios",
        "Only cloud microservice REST URLs",
        "Employee shift timetables"
      ],
      ans: 1,
      exp: "Physical Design covers real board hardware, input/output pins, sensor/actuator buses, memory, and power ports."
    },
    {
      type: "mcq",
      q: "5. Under IoT Logical Design, which communication model uses a central message broker to decouple many field sensors from interested dashboards?",
      hint: "Ideal for one-to-many telemetry broadcasting such as MQTT topics.",
      options: [
        "Manual USB Flash Swap",
        "Publish-Subscribe Model",
        "Blocking Half-Duplex Morse Code",
        "Single-Cable RS-232 Crossover"
      ],
      ans: 1,
      exp: "In Publish-Subscribe, sensors publish data under topic names to a broker without needing network addresses of receiving dashboards."
    },
    {
      type: "mcq",
      q: "6. In the classic 3-Layer IoT Reference Architecture, what are the three layers ordered from bottom (physical world) to top (end users)?",
      hint: "First sense the world, second carry packets, third present services.",
      options: [
        "Business -> Network -> Physical",
        "Perception Layer -> Network Layer -> Application Layer",
        "Cloud Storage -> Sensor -> Fiber Cable",
        "Database -> Middleware -> Transistor"
      ],
      ans: 1,
      exp: "The 3-Layer blueprint stacks Perception (sensors/actuators), Network (connectivity/routing), and Application (domain user software)."
    },
    {
      type: "mcq",
      q: "7. Why was the 5-Layer IoT Architecture introduced as an improvement over the simpler 3-Layer model?",
      hint: "The 3-layer stack omitted where big sensor analytics run and how business goals are modeled.",
      options: [
        "To eliminate physical sensors from IoT networks",
        "To add dedicated Processing (Middleware/Cloud Analytics) and Business (KPIs & Decision Rules) layers",
        "To prevent Wi-Fi and cellular radios from coexisting",
        "To remove encryption between gateways and servers"
      ],
      ans: 1,
      exp: "Inserting Processing and Business layers explicitly separates cloud data pipelines/databases from executive monetization and workflows."
    },
    {
      type: "mcq",
      q: "8. In the Cisco 7-Level IoT Reference Model, which level runs first-stage filtering, threshold alerts, and packet shrinkage close to factory devices?",
      hint: "This level sits right above Level 2 Connectivity and before Level 4 Cloud Accumulation.",
      options: [
        "Level 7: Collaboration & Processes",
        "Level 3: Edge / Fog Computing",
        "Level 1: Physical Devices & Controllers",
        "Level 6: Application Reporting"
      ],
      ans: 1,
      exp: "Level 3 (Edge/Fog Computing) processes high-speed streaming packets near devices, reacting instantly and cutting redundant WAN uploads."
    },
    {
      type: "mcq",
      q: "9. Within the Cisco 7-Level Model, what fundamental boundary separates Levels 1–3 from Levels 4–7?",
      hint: "Think fast real-time packet streams versus slower query-based database records.",
      options: [
        "Hardware metal casing thickness",
        "Data-in-Motion (real-time streaming) sits at Levels 1–3 while Data-at-Rest (stored database analysis) happens at Levels 4–7",
        "Copper wires stop at Level 4",
        "Only human administrators touch Levels 1–3"
      ],
      ans: 1,
      exp: "Cisco distinguishes fast real-time Data-in-Motion near sensors/edge from accumulated Data-at-Rest queried later in the cloud."
    },
    {
      type: "mcq",
      q: "10. Why do large IoT deployments place Edge Gateways ahead of distant cloud data centers for emergency machine shutoffs?",
      hint: "Think round-trip internet delay and internet link reliability during factory accidents.",
      options: [
        "Cloud computers run slower CPUs than 8-bit microcontrollers",
        "Local gateways execute safety thresholds in milliseconds even if external internet backhaul drops completely",
        "Edge boxes automatically charge dead node batteries wirelessly",
        "Gateways convert digital readings back into noisy paper charts"
      ],
      ans: 1,
      exp: "Local edge rules avoid 100+ ms WAN round-trips and keep safety alarms functioning during broadband outages."
    },
    {
      type: "mcq",
      q: "11. Which IoT Design Principle solves sudden drops in rural cellular or Wi-Fi connectivity without losing vital hourly measurements?",
      hint: "Nodes save records safely on local Flash/SD memory and replay them once online.",
      options: [
        "Discarding all unsent bytes immediately",
        "Store-and-Forward local buffering (Offline Resilience)",
        "Increasing ADC bit depth to 64 bits",
        "Turning off deep-sleep mode permanently"
      ],
      ans: 1,
      exp: "Store-and-Forward queues unsent readings into non-volatile local memory and uploads backlogs safely when connectivity resumes."
    },
    {
      type: "mcq",
      q: "12. Which firmware feature lets engineers update 50,000 distant smart meters securely without risking bricked devices if power flickers halfway?",
      hint: "Two separate Flash memory slots keep the old working firmware safe during wireless downloads.",
      options: [
        "Sending technicians physically with USB cables",
        "Dual-Bank Over-The-Air (OTA) updates with cryptographic signature checks and automatic rollback",
        "Unencrypted plain HTTP file replacement directly over active RAM",
        "Removing read-only memory permanently"
      ],
      ans: 1,
      exp: "Signed Dual-Bank OTA verifies digital signatures and boots smoothly back to the backup slot if a newly flashed image fails self-checks."
    },
    {
      type: "mcq",
      q: "13. Why does Security by Design ban factory-identical default passwords (such as admin/admin) across mass-produced IoT cameras?",
      hint: "Think of automated internet scanners recruiting millions of hijacked IoT units into DDoS botnets.",
      options: [
        "Default passwords slow down ADC quantization",
        "Shared hardcoded defaults allow worms like Mirai to hijack huge fleets rapidly for massive botnet attacks",
        "Default passwords shorten battery duty cycles",
        "Wi-Fi routers reject alphabetical usernames"
      ],
      ans: 1,
      exp: "Hardcoded global passwords led to massive IoT botnets; unique per-device X.509 keys and forced initial setup prevent fleet compromise."
    },
    {
      type: "mcq",
      q: "14. What does the Human-Safe Fallback design principle mandate for smart locks and medical/industrial IoT controls?",
      hint: "What happens if cloud servers go unreachable during an indoor power or Wi-Fi outage?",
      options: [
        "Lock doors permanently until broadband recovers",
        "Physical manual wall switches, bypass keys, or local safety valves must operate immediately independent of cloud reachability",
        "Disable all physical switches on installation",
        "Route bedroom lights only through intercontinental satellites"
      ],
      ans: 1,
      exp: "Safety-critical controls must always retain working local/mechanical overrides even when the cloud or internet goes offline."
    },
    {
      type: "mcq",
      q: "15. In Precision Agriculture, which sensor-network-actuator combination best automates water-saving crop irrigation across wide fields?",
      hint: "Match soil sensing, low-power rural link, and electrically controlled pipe shutoff.",
      options: [
        "Audio microphone + HDMI cable + Stepper fan",
        "Capacitive soil moisture sensor + Long-range low-power radio (e.g., LoRaWAN) + 12 V Solenoid drip valve",
        "Heart-rate PPG clip + NFC tap + High-voltage bulb relay",
        "Vibration MEMS chip + VGA monitor + Door strike"
      ],
      ans: 1,
      exp: "Soil probes track root moisture, long-range radios bridge far fields on tiny batteries, and solenoid valves control drip lines accurately."
    },
    {
      type: "mcq",
      q: "16. What primary operational shift does Industrial IoT (IIoT) bring to factory rotating motors using vibration and thermal sensing?",
      hint: "Contrast waiting for a machine breakdown versus catching early wear signatures.",
      options: [
        "Reactive repair only after shafts snap mid-shift",
        "Predictive Maintenance spotting bearing wear weeks before catastrophic failure and unscheduled downtime",
        "Turning all automated motors back into manual hand cranks",
        "Doubling energy wastage during idle shifts"
      ],
      ans: 1,
      exp: "Tracking vibration spikes and abnormal heat enables maintenance teams to schedule bearing replacements before production halts."
    },
    {
      type: "mcq",
      q: "17. In Sensor Fundamentals, what strictly distinguishes a Passive Sensor from an Active Sensor?",
      hint: "Think about whether the sensor shoots out its own probe energy (like sonar) or merely receives existing environmental energy.",
      options: [
        "Passive sensors require broadband fiber cables; Active sensors do not",
        "Passive sensors generate output directly from environmental energy (e.g., photodiode), while Active sensors emit probe energy and detect reflections (e.g., ultrasonic sonar)",
        "Passive sensors measure only voltage above 240 V",
        "Active sensors can never connect to microcontrollers"
      ],
      ans: 1,
      exp: "Passive transducers harvest energy directly from the stimulus, whereas Active sensors transmit sound, light, or RF pulses and analyze echoes."
    },
    {
      type: "mcq",
      q: "18. Suppose a digital thermometer repeatedly reports 29.1 C, 29.1 C, 29.2 C inside a true 25.0 C calibration bath. How do engineers classify this behavior?",
      hint: "Compare closeness to true value (Accuracy) versus tight repeatability among measurements (Precision).",
      options: [
        "High Accuracy and High Precision",
        "Low Accuracy (consistent +4.1 C offset error) with High Precision (tight repeatability)",
        "High Accuracy and Low Precision",
        "Zero Resolution and Infinite Drift"
      ],
      ans: 1,
      exp: "Repeatedly clustering tightly at 29.1 C proves high precision (repeatability), yet missing true 25.0 C by 4.1 C reveals low accuracy (calibration bias)."
    },
    {
      type: "mcq",
      q: "19. What does increasing a microcontroller ADC from 10-bit resolution to 12-bit resolution accomplish at the same reference voltage?",
      hint: "Check how many voltage steps split V_ref.",
      options: [
        "Reduces total levels from 1,024 down to 12",
        "Quadruples quantization levels from 1,024 to 4,096, shrinking each LSB voltage step 4x finer",
        "Doubles Wi-Fi radio antenna range automatically",
        "Converts DC motors into AC transformers"
      ],
      ans: 1,
      exp: "Adding two bits multiplies discrete digital levels by 2^2 = 4 (1,024 -> 4,096), resolving four times finer analog sensor shifts."
    },
    {
      type: "mcq",
      q: "20. Which actuator type rotates its output shaft precisely to a commanded angle (commonly 0 to 180 degrees) in response to PWM pulse widths?",
      hint: "Built-in internal position feedback gear + potentiometer inside robotics joints.",
      options: [
        "Standard AC ceiling fan motor",
        "Servo Motor",
        "Passive Reed Switch",
        "Mechanical Smoke Detector"
      ],
      ans: 1,
      exp: "Servo motors contain an internal feedback potentiometer and gear train aligning smoothly to exact target angles dictated by PWM pulses."
    },
    {
      type: "mcq",
      q: "21. Why must engineers place a MOSFET/Relay driver stage and a Flyback Diode between an MCU GPIO pin and an inductive solenoid or DC motor?",
      hint: "Consider MCU pin 20 mA current limits plus reverse inductive voltage spikes on switch-off.",
      options: [
        "To make wires look more colorful on breadboards",
        "GPIO pins supply tiny current (~20 mA) unable to power heavy coils, and collapsing magnetic fields send destructive reverse voltage spikes back into the chip",
        "Diodes triple Bluetooth wireless distance",
        "Relays shrink 12-bit ADC numbers to 4-bit numbers"
      ],
      ans: 1,
      exp: "A driver transistor handles external coil current safely, while a reverse flyback diode harmlessly dissipates inductive kickback energy."
    },
    {
      type: "mcq",
      q: "22. Which pair accurately contrasts Pneumatic Actuators against Hydraulic Actuators in factories?",
      hint: "Air vs. pressurized oil; spark safety vs. heavy lifting torque.",
      options: [
        "Pneumatics use pressurized incompressible oil; Hydraulics use dry nitrogen air",
        "Pneumatics run on compressed air (fast, clean, safe near sparks), whereas Hydraulics use pressurized oil (enormous lifting force)",
        "Both strictly operate below 0.5 Volts on AA cells",
        "Neither produces linear motion"
      ],
      ans: 1,
      exp: "Compressed-air pneumatics suit fast light assembly safely, whereas pressurized-oil hydraulics power heavy industrial presses and excavators."
    },
    {
      type: "mcq",
      q: "23. What best describes the architectural relationship between a Wireless Sensor Network (WSN) and the Internet of Things (IoT)?",
      hint: "Think subset-to-superset plus gateway bridges.",
      options: [
        "WSN and IoT are unrelated technologies that cannot communicate",
        "WSN is a localized sensing subsystem (homogeneous motes -> local Sink) that often plugs into broader heterogeneous IoT clouds through an IP gateway",
        "Every WSN mote natively runs full web browsers and gigabyte video streams",
        "IoT strictly bans wireless sensor communication"
      ],
      ans: 1,
      exp: "Standalone WSNs collect local readings to a sink; linking that sink to an IP gateway turns the WSN into an integrated IoT perception tier."
    },
    {
      type: "mcq",
      q: "24. How does Packet Flow & Actuation differ most clearly between a classic WSN and a full IoT deployment?",
      hint: "Compare passive data gathering against closed-loop remote hardware control.",
      options: [
        "WSNs never measure temperature, whereas IoT bans pressure sensors",
        "Pure WSNs primarily flow one-way from sensor motes toward a local collector, whereas IoT supports bidirectional closed-loop commands back to remote actuators",
        "WSNs always require fiber cables, whereas IoT uses no radios",
        "Both prohibit IP addressing equally"
      ],
      ans: 1,
      exp: "Classic WSNs emphasize multi-hop sensing ingestion toward a sink, while IoT integrates analytics and reverse cloud-to-actuator control."
    },
    {
      type: "mcq",
      q: "25. A forest monitoring team scatters 80 identical battery acoustic motes forwarding logs hop-by-hop solely to one offline ranger cabin laptop. How is this system best classified?",
      hint: "Look for homogeneous motes, multi-hop Sink path, zero global IP, and zero remote actuation.",
      options: [
        "Global Enterprise Cloud IoT Suite",
        "Standalone Wireless Sensor Network (WSN)",
        "Industrial Hydraulic Actuator Plant",
        "Public Broadband Optical Core"
      ],
      ans: 1,
      exp: "Homogeneous motes using ad-hoc multi-hop routes to a single local offline collector characterize a standalone WSN."
    },

    /* ---------------- NUMERICALS Q26 - Q33 ---------------- */
    {
      type: "num",
      q: "26. [Numerical] 200 smart street nodes each transmit 48 small packets per day, and every packet is 100 bytes. Calculate total daily telemetry data in decimal Kilobytes (use 1 KB = 1,000 bytes; enter number + KB or number only).",
      hint: "Multiply 200 nodes x 48 packets/day x 100 bytes, then divide by 1,000.",
      ans: ["960 kb", "960kb", "960", "960.0"],
      exp: "200 x 48 x 100 bytes = 960,000 bytes = 960 KB per day."
    },
    {
      type: "num",
      q: "27. [Numerical] An agricultural field sensor carries 2,000 mAh of usable battery capacity and consumes an average steady current of 0.5 mA. Calculate total operating time in hours.",
      hint: "Lifetime (hours) = Usable mAh / Average Current mA.",
      ans: ["4000", "4000 h", "4000 hr", "4000 hrs", "4000 hours", "4,000"],
      exp: "2,000 mAh / 0.5 mA = 4,000 hours (~166.7 days)."
    },
    {
      type: "num",
      q: "28. [Numerical] A duty-cycled gas node runs a 10-second cycle: 9 seconds in sleep at 0.1 mA plus 1 second actively transmitting at 19.1 mA. Compute its average current I_avg in mA.",
      hint: "I_avg = [ (9 x 0.1) + (1 x 19.1) ] / 10.",
      ans: ["2", "2.0", "2.00", "2 ma", "2ma", "2.0 ma"],
      exp: "I_avg = (0.9 + 19.1) / 10 = 20.0 / 10 = 2 mA."
    },
    {
      type: "num",
      q: "29. [Numerical] How many discrete integer quantization levels does a 12-bit ADC produce (calculate 2^12)?",
      hint: "Multiply 1,024 (which is 2^10) by 4.",
      ans: ["4096", "4,096", "4096 levels"],
      exp: "2^12 = 4,096 discrete digital levels (integers 0 through 4,095)."
    },
    {
      type: "num",
      q: "30. [Numerical] An 8-bit ADC (256 discrete levels) operates at V_ref = 2.56 V. Compute its voltage step size (LSB resolution) in millivolts (mV).",
      hint: "Step (V) = 2.56 V / 256, then multiply by 1,000 for millivolts.",
      ans: ["10", "10 mv", "10mv", "10.0"],
      exp: "Step = 2.56 V / 256 = 0.01 V = 10 mV per digital step."
    },
    {
      type: "num",
      q: "31. [Numerical] A 10-bit ADC (1,024 levels) using V_ref = 5.12 V outputs raw digital count 400. Compute the measured analog voltage in Volts (V).",
      hint: "First compute Step = 5.12 / 1,024 = 0.005 V, then multiply by 400.",
      ans: ["2", "2.0", "2.00", "2 v", "2v", "2.0 v"],
      exp: "Step = 5.12 / 1,024 = 0.005 V; Voltage = 400 x 0.005 V = 2 V."
    },
    {
      type: "num",
      q: "32. [Numerical] A high-speed bearing acoustic sensor captures motor vibrations up to f_max = 4,000 Hz. Compute the minimum Nyquist sampling rate f_s in Hz required to prevent aliasing.",
      hint: "Apply f_s >= 2 x f_max.",
      ans: ["8000", "8,000", "8000 hz", "8000hz", "8 khz"],
      exp: "Nyquist limit = 2 x 4,000 Hz = 8,000 Hz (8,000 samples/second)."
    },
    {
      type: "num",
      q: "33. [Numerical] Factory vibration nodes stream 100 KB/min raw toward a local Edge Gateway, which compresses alarms so only 2 KB/min uploads to the cloud. What percentage (%) of WAN traffic is eliminated?",
      hint: "Percent saved = ((100 - 2) / 100) x 100.",
      ans: ["98%", "98", "98 %"],
      exp: "((100 - 2) / 100) x 100 = 98% cloud WAN traffic eliminated."
    }
  ];

  const startPanel = document.getElementById("quizStartPanel");
  const startBtn = document.getElementById("startQuizBtn");
  const quizMount = document.getElementById("quizMount");
  const scoreBadge = document.getElementById("score-iot-unit-1");
  let questionStatus = new Array(IOT_U1_QUIZ.length).fill(null);

  function renderQuiz(onlyWrong) {
    const indices = [];
    for (let i = 0; i < IOT_U1_QUIZ.length; i++) {
      if (!onlyWrong || questionStatus[i] === false) indices.push(i);
    }
    if (indices.length === 0) return;

    let html = "";
    indices.forEach((idx) => {
      const item = IOT_U1_QUIZ[idx];
      html += `<div class="q-block" data-qidx="${idx}">`;
      html += `<div class="q-text">${esc(item.q)}</div>`;
      if (item.type === "mcq") {
        html += `<div class="q-opts">`;
        item.options.forEach((opt, oIdx) => {
          html += `<label class="q-opt"><input type="radio" name="iotu1q_${idx}" value="${oIdx}" /><span>${esc(opt)}</span></label>`;
        });
        html += `</div>`;
      } else {
        html += `<input class="q-input" type="text" id="iotu1num_${idx}" placeholder="Enter exact value..." autocomplete="off" />`;
      }
      html += `<div style="margin-top:0.5rem;"><button type="button" class="btn hint-btn" data-hint="${idx}" style="font-size:0.78rem; padding:0.24rem 0.58rem;">\uD83D\uDCA1 Show Hint</button></div>`;
      html += `<div class="q-hint" id="iotu1hint_${idx}">${esc(item.hint)}</div>`;
      html += `<div class="q-feedback" id="iotu1fb_${idx}"></div>`;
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
        const hEl = document.getElementById(`iotu1hint_${b.dataset.hint}`);
        if (hEl) hEl.classList.toggle("show");
      });
    });

    document.getElementById("gradeQuizBtn").addEventListener("click", gradeQuiz);
    document.getElementById("retryWrongBtn").addEventListener("click", () => renderQuiz(true));
    document.getElementById("resetQuizBtn").addEventListener("click", () => {
      questionStatus = new Array(IOT_U1_QUIZ.length).fill(null);
      scoreBadge.textContent = `In Progress (0 / ${IOT_U1_QUIZ.length})`;
      renderQuiz(false);
    });
  }

  function gradeQuiz() {
    const blocks = Array.from(quizMount.querySelectorAll(".q-block"));
    blocks.forEach((blk) => {
      const idx = parseInt(blk.dataset.qidx, 10);
      const item = IOT_U1_QUIZ[idx];
      const fb = document.getElementById(`iotu1fb_${idx}`);
      blk.classList.remove("is-right", "is-wrong");

      let ok = false;
      if (item.type === "mcq") {
        const picked = blk.querySelector(`input[name="iotu1q_${idx}"]:checked`);
        ok = Boolean(picked && parseInt(picked.value, 10) === item.ans);
      } else {
        const raw = (document.getElementById(`iotu1num_${idx}`)?.value || "").trim();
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
    scoreBadge.textContent = `Score: ${totalCorrect} / ${IOT_U1_QUIZ.length}`;
    const retryBtn = document.getElementById("retryWrongBtn");
    if (retryBtn) retryBtn.classList.toggle("is-hidden", totalWrong === 0);
  }

  if (startBtn && quizMount && startPanel) {
    startBtn.addEventListener("click", () => {
      scoreBadge.textContent = `In Progress (0 / ${IOT_U1_QUIZ.length})`;
      renderQuiz(false);
    });
  }
})();
