/* ==========================================================================
   IoT UNIT 4 — PRACTICE REVEAL & 33-QUESTION ASSESSMENT ENGINE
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

  /* 2. UNIT 4 QUIZ (25 CONCEPTUAL MCQs + 8 NUMERICALS = 33 QUESTIONS) */
  const IOT_U4_QUIZ = [
    {
      type: "mcq",
      q: "1. On a standard Arduino UNO board, which microcontroller chip executes user firmware sketches?",
      hint: "An 8-bit 16 MHz AVR processor with 32 KB Flash and 2 KB SRAM.",
      options: [
        "Quad-core ARM Cortex-A72",
        "ATmega328P",
        "Intel Xeon Silver",
        "NVIDIA Orin GPU"
      ],
      ans: 1,
      exp: "Arduino UNO uses the 8-bit ATmega328P AVR microcontroller with 32 KB Flash, 2 KB SRAM, and 1 KB EEPROM."
    },
    {
      type: "mcq",
      q: "2. What is the exact execution distinction between Arduino setup() and loop() functions?",
      hint: "One initializes pin directions once after boot; the other repeats continuously.",
      options: [
        "loop() runs once at boot while setup() runs every millisecond forever",
        "setup() runs strictly once on power-on/reset to configure pins and Serial, while loop() cycles endlessly afterward",
        "Both execute simultaneously on separate Linux threads",
        "setup() compiles Python while loop() uploads over 4G"
      ],
      ans: 1,
      exp: "Arduino runtime invokes setup() once on reset and calls loop() repeatedly in an infinite embedded control cycle."
    },
    {
      type: "mcq",
      q: "3. Why does using pinMode(2, INPUT_PULLUP) prevent floating false LOW/HIGH noise when wiring a simple push button cleanly between Pin 2 and GND?",
      hint: "Without a defined voltage reference when open, floating CMOS inputs pick up room static noise.",
      options: [
        "Internal pull-up holds Pin 2 firmly at HIGH (5 V) until button press pulls it cleanly to LOW (0 V)",
        "It triples the 16 MHz processor clock",
        "It turns Digital Pin 2 into a 10-bit analog sensor",
        "It connects Pin 2 wirelessly to Bluetooth beacons"
      ],
      ans: 0,
      exp: "Enabling the internal ~20-50 kOhm pull-up resistor avoids external resistor clutter while eliminating floating pin jitter."
    },
    {
      type: "mcq",
      q: "4. Why should responsive Arduino sketches prefer non-blocking millis() timers over long delay(5000) calls inside loop()?",
      hint: "Consider what happens if an emergency stop switch is pressed halfway through delay(5000).",
      options: [
        "delay() deletes EEPROM variables permanently",
        "delay() halts all loop execution so buttons and sensors cannot be checked until finished, whereas millis() allows conditions to poll every millisecond",
        "millis() automatically sends HTTP POST packets",
        "delay() reduces pin logic voltage from 5 V to 3.3 V"
      ],
      ans: 1,
      exp: "Non-blocking elapsed timestamp tracking using millis() keeps emergency buttons, serial input, and multiple sensors fully responsive."
    },
    {
      type: "mcq",
      q: "5. Which hardware pins on an Arduino UNO handle native 8-bit analogWrite() PWM outputs versus native 10-bit analogRead() ADC inputs?",
      hint: "Look for tilde (~) digital pins vs. A0-A5 analog ports.",
      options: [
        "A0–A5 output PWM; D0/D1 read analog voltages",
        "Digital ~ PWM pins (3, 5, 6, 9, 10, 11) write 0–255 PWM; A0–A5 read 0–1,023 analog ADC voltages",
        "Only USB pins support PWM and analog reads",
        "Arduino UNO has zero analog input pins"
      ],
      ans: 1,
      exp: "Six ~ digital pins output 8-bit PWM, while pins A0 through A5 measure 0–5 V analog levels via the 10-bit ADC."
    },
    {
      type: "mcq",
      q: "6. When wiring both an external 12 V pump battery and an Arduino UNO powered via USB to switch a MOSFET valve safely, what wiring connection MUST unite both circuits?",
      hint: "Voltages on MOSFET gate pins are strictly measured relative to Source reference.",
      options: [
        "Connect external +12 V directly onto Arduino 5 V pin",
        "Tie the negative Ground (GND) of the 12 V supply together with Arduino GND (Common Ground)",
        "Wire D4 directly onto both +12 V and -12 V simultaneously",
        "Leave grounds totally isolated without optocouplers"
      ],
      ans: 1,
      exp: "A shared Common Ground reference allows the microcontroller GPIO signal to bias the MOSFET gate cleanly without damaging the 5 V regulator."
    },
    {
      type: "mcq",
      q: "7. Which built-in Arduino function measures the exact microsecond duration an ultrasonic Echo pulse stays HIGH before turning distance into centimeters?",
      hint: "Times HIGH or LOW pulse widths on digital pins cleanly in microseconds.",
      options: [
        "Serial.readString()",
        "pulseIn(echoPin, HIGH)",
        "analogWrite()",
        "EEPROM.update()"
      ],
      ans: 1,
      exp: "pulseIn(pin, HIGH) blocks briefly until the echo wave finishes returning and reports round-trip duration in microseconds."
    },
    {
      type: "mcq",
      q: "8. Why can an Arduino UNO NOT directly read or spin a servo motor without calling Servo.h or generating timed 50 Hz pulses?",
      hint: "Compare continuous analogWrite (~490/980 Hz) against strict 20 ms servo control frames.",
      options: [
        "Arduino digital pins lack GND",
        "Standard analogWrite() runs near 490 Hz/980 Hz, whereas servos expect a 50 Hz (20 ms) frame with 1.0–2.0 ms variable pulses provided accurately by Servo.h",
        "Servos communicate strictly over HTTP REST JSON",
        "Servos draw 0 current"
      ],
      ans: 1,
      exp: "The Servo library configures hardware timer interrupts to generate exact 1–2 ms positioning pulses every 20 ms cleanly."
    },
    {
      type: "mcq",
      q: "9. What defines a Raspberry Pi differently from an Arduino UNO in embedded architecture?",
      hint: "Compare single-loop bare-metal microcontroller vs. Linux Single-Board Computer.",
      options: [
        "Raspberry Pi runs Linux OS on a gigahertz quad-core ARM SoC with gigabytes of RAM, acting as a full Single-Board Computer (SBC)",
        "Raspberry Pi cannot connect onto Wi-Fi or Ethernet",
        "Arduino UNO runs Ubuntu Linux desktop inside 2 KB SRAM",
        "Raspberry Pi includes 12 built-in 16-bit analog ADC inputs natively"
      ],
      ans: 0,
      exp: "Raspberry Pi is a multitasking ARM Linux computer suited for Python APIs, MQTT brokers, cameras, and edge gateways."
    },
    {
      type: "mcq",
      q: "10. What permanent hardware failure occurs if a student connects a raw 5.0 V sensor output pin directly onto a Raspberry Pi GPIO input?",
      hint: "Check Raspberry Pi GPIO voltage limits.",
      options: [
        "Pi ARM processor runs 5x faster",
        "Overvoltage above 3.3 V permanently damages the unbuffered SoC GPIO circuitry; a 5V-to-3.3V divider or logic level shifter is mandatory",
        "microSD Linux automatically switches into Arduino C++ mode",
        "GPIO voltage drops harmlessly to 1.0 V inside copper pins"
      ],
      ans: 1,
      exp: "Raspberry Pi pins operate strictly at 3.3 V with zero 5 V overvoltage tolerance—step down signals cleanly first."
    },
    {
      type: "mcq",
      q: "11. Why must a student wire an external chip like ADS1115 (I2C) or MCP3008 (SPI) to read an analog soil probe on a Raspberry Pi?",
      hint: "Check whether the 40-pin header includes analog-to-digital channels.",
      options: [
        "Raspberry Pi GPIO header contains digital-only 3.3 V pins with zero built-in analog ADC converters",
        "Python forbids reading integer arrays",
        "Analog voltages only work over HDMI monitors",
        "Soil sensors emit HTTP POST packets natively"
      ],
      ans: 0,
      exp: "Unlike Arduino A0–A5, Raspberry Pi SoCs omit internal ADC hardware, requiring external SPI or I2C converter chips."
    },
    {
      type: "mcq",
      q: "12. Inside Raspberry Pi Python GPIO scripts, what critical mistake happens if a tutorial labels Physical Pin 11 while code sets BCM Mode 11?",
      hint: "Physical Pin 11 corresponds to Broadcom chip pin GPIO17, whereas GPIO11 sits on Physical Pin 23.",
      options: [
        "No difference—physical pin numbers equal BCM numbers everywhere",
        "BCM numbering reads Broadcom chip GPIO numbers (e.g., GPIO17 = Physical Pin 11), so mixing modes toggles the completely wrong pin",
        "Wi-Fi radio shuts off permanently",
        "microSD switches into NTFS format"
      ],
      ans: 1,
      exp: "Physical Board indexing counts header pins 1–40 sequentially, while modern gpiozero uses Broadcom GPIO indices (BCM)."
    },
    {
      type: "mcq",
      q: "13. Why should engineers shut down a Raspberry Pi via sudo shutdown -h now rather than abruptly yanking its USB-C power plug?",
      hint: "Consider cached Linux disk writes on microSD cards.",
      options: [
        "Raspberry Pi deletes Python files on shutdown",
        "Abrupt power cuts interrupt active Linux ext4 filesystem writes, corrupting the microSD card and preventing future boots",
        "USB-C power cables melt on unplugging",
        "LED resistors ignite when power stops"
      ],
      ans: 1,
      exp: "Cleanly syncing buffers and unmounting filesystems via shutdown avoids ext4 metadata corruption on microSD storage."
    },
    {
      type: "mcq",
      q: "14. Which remote access command and port let an engineer configure a headless Raspberry Pi terminal safely over LAN without plugging in HDMI or a keyboard?",
      hint: "Pre-enabled inside Raspberry Pi Imager for command-line administration.",
      options: [
        "FTP over Port 21 anonymous",
        "SSH (Secure Shell) over Port 22 (e.g., ssh pi@raspberrypi.local)",
        "Raw Telnet Port 23 unencrypted",
        "NFC 13.56 MHz tap console"
      ],
      ans: 1,
      exp: "SSH encrypts remote shell sessions cleanly over Port 22 via Ethernet or Wi-Fi."
    },
    {
      type: "mcq",
      q: "15. Which four practical connectivity options bring a Raspberry Pi IoT gateway onto the Internet?",
      hint: "Look at wired LAN, onboard radio, cellular field modem, and phone tether.",
      options: [
        "Only VGA and PS/2 ports",
        "Ethernet (eth0), built-in Wi-Fi (wlan0 via nmcli), 4G/LTE USB cellular dongle/HAT, or smartphone USB tethering",
        "HDMI cable plus audio jack",
        "13.56 MHz passive NFC coils alone"
      ],
      ans: 1,
      exp: "Linux NetworkManager manages eth0 cables, wlan0 Wi-Fi, cellular dongles, and USB phone tethering seamlessly."
    },
    {
      type: "mcq",
      q: "16. On modern Debian-based Raspberry Pi OS, why do engineers create an isolated Python venv (python3 -m venv) before installing packages with pip?",
      hint: "PEP 668 protects OS stability from conflicting user pip upgrades.",
      options: [
        "Global pip install breaks OS tools protected by PEP 668; isolated virtual environments keep project libraries clean without risking system breaks",
        "Virtual environments double CPU core count",
        "Python scripts only run inside venv on Arduino UNO",
        "Virtual environments add 5 V tolerance to GPIO pins"
      ],
      ans: 0,
      exp: "Using venv isolates per-project pip dependencies (requests, paho-mqtt, flask) cleanly from system OS Python tools."
    },
    {
      type: "mcq",
      q: "17. Why do modern Raspberry Pi Python guides favor gpiozero (powered by lgpio) on Raspberry Pi 4/5 over legacy RPi.GPIO?",
      hint: "Look at kernel hardware compatibility on Pi 5 RP1 chips and clean BCM APIs.",
      options: [
        "gpiozero removes 3.3 V power needs",
        "gpiozero offers high-level readable classes (LED, Button, MotionSensor) backed by modern Linux kernel GPIO drivers compatible with Pi 4 & Pi 5",
        "RPi.GPIO only works on Windows servers",
        "gpiozero turns digital GPIOs into HDMI cameras"
      ],
      ans: 1,
      exp: "gpiozero adapts smoothly across modern Pi 4/5 hardware backends while offering clean, reliable BCM object abstractions."
    },
    {
      type: "mcq",
      q: "18. Which Linux mechanism automatically launches a Python IoT sensor logger at Raspberry Pi boot and restarts it immediately if a crash occurs?",
      hint: "Stored inside /etc/systemd/system/*.service with Restart=always.",
      options: [
        "Typing python3 app.py inside one temporary SSH window",
        "Configuring a systemd background service unit (with Restart=always)",
        "Saving the file onto a USB flash drive without executing it",
        "Disabling networking inside raspi-config"
      ],
      ans: 1,
      exp: "systemd launches services automatically at OS startup, keeps logs cleanly in journalctl, and auto-recovers after failures."
    },
    {
      type: "mcq",
      q: "19. What essential defensive coding practice stops an offline cloud server from crashing a headless Raspberry Pi telemetry script?",
      hint: "Wrap network calls so temporary Wi-Fi drops log/queue safely instead of throwing an uncaught exception.",
      options: [
        "Omitting time.sleep() completely",
        "Using finite timeout= parameters inside try/except blocks around requests.post() so failed uploads get handled or buffered locally",
        "Calling sys.exit(1) on first timeout",
        "Disabling Ethernet IP routing"
      ],
      ans: 1,
      exp: "Explicit timeouts prevent indefinite socket hangs, and try/except catches unreachable servers without terminating local controls."
    },
    {
      type: "mcq",
      q: "20. In an IoT Client–Server architecture, which component acts as the HTTP Client and which acts as the Server during telemetry ingestion?",
      hint: "Who initiates requests versus who listens, stores in DB, and serves analytics?",
      options: [
        "Sensors act as the global DB Server; PostgreSQL acts as the HTTP Client",
        "Field Raspberry Pi / ESP32 nodes act as Clients initiating HTTP requests toward the backend Flask/Node API Server + Database",
        "Both talk strictly without IP networks",
        "A passive red LED hosts REST endpoints"
      ],
      ans: 1,
      exp: "Field edge devices initiate POST requests toward centralized backend API servers that authenticate, store, and serve dashboards."
    },
    {
      type: "mcq",
      q: "21. Under Roy Fielding's REST architecture, what does the Statelessness constraint guarantee inside scalable IoT cloud APIs?",
      hint: "Can load balancers route consecutive requests from one Raspberry Pi to different server instances safely?",
      options: [
        "Servers erase the SQL database after every HTTP read",
        "Every HTTP request carries complete authentication/device context itself so the server keeps zero per-client RAM session state across requests",
        "REST bans HTTP headers completely",
        "Devices can never include JSON bodies"
      ],
      ans: 1,
      exp: "Stateless design allows horizontal load balancing across backend server replicas without shared in-memory sticky sessions."
    },
    {
      type: "mcq",
      q: "22. Which RESTful HTTP method and endpoint URI design best inserts a brand-new temperature telemetry reading from node7 cleanly?",
      hint: "Avoid embedding verbs inside URL paths; pair noun endpoints with HTTP POST.",
      options: [
        "GET /api/v1/createTemperatureNow",
        "POST /api/v1/devices/node7/telemetry (JSON body)",
        "DELETE /api/v1/devices/node7",
        "PUT /insertTempViaQueryString"
      ],
      ans: 1,
      exp: "REST models resources as clean nouns (/devices/node7/telemetry) and relies on HTTP verbs (POST) to create new records."
    },
    {
      type: "mcq",
      q: "23. When an IoT Raspberry Pi posts valid telemetry successfully onto a REST endpoint, or fails API key checks, which HTTP status codes should the Flask server return respectively?",
      hint: "Resource created successfully vs. missing/invalid credentials.",
      options: [
        "404 and 500",
        "201 Created on successful insert, and 401 Unauthorized when credentials fail",
        "200 on failure and 301 on insert",
        "400 on success and 201 on invalid JSON"
      ],
      ans: 1,
      exp: "201 signals new resource creation cleanly, whereas 401 indicates missing or invalid client authentication credentials."
    },
    {
      type: "mcq",
      q: "24. Why does pure Client–Server REST polling behave poorly when mobile users want instant 1-second actuation on battery IoT door locks?",
      hint: "Devices would have to hit GET /commands continuously even when nothing changed.",
      options: [
        "HTTPS breaks JSON strings after 60 seconds",
        "Continuous GET polling wastes battery and server bandwidth checking empty queues; hybrid architectures use MQTT/WebSockets for push actuation alongside REST APIs",
        "REST supports only 16-bit integer values",
        "Flask limits clients to 1 GET per day"
      ],
      ans: 1,
      exp: "Pairing REST (for queries, config, and batch uploads) with persistent MQTT or WebSockets delivers low-latency reverse commands without polling waste."
    },
    {
      type: "mcq",
      q: "25. A precision CNC rig requires deterministic microsecond PWM motor timing PLUS cloud image AI + SQLite logging. How should engineers allocate Arduino and Raspberry Pi?",
      hint: "Combine the real-time microcontroller with the Linux Single-Board Computer over USB/UART.",
      options: [
        "Run raw motor PWM step timing natively inside Raspberry Pi browser JavaScript",
        "Assign Arduino UNO to deterministic PWM/motor timing and link it via USB Serial (/dev/ttyACM0) to Raspberry Pi for Linux logging, REST/MQTT, and camera AI",
        "Replace both with passive NFC tags",
        "Remove the power supply common ground"
      ],
      ans: 1,
      exp: "Pairing an Arduino real-time front-end over serial with a Raspberry Pi Linux gateway captures both microsecond hardware control and cloud computing power."
    },

    /* ---------------- NUMERICALS Q26 - Q33 ---------------- */
    {
      type: "num",
      q: "26. [Numerical] What is the maximum integer duty parameter passed into Arduino 8-bit analogWrite(pin, val) representing 100% full output?",
      hint: "Values range from 0 up to (2^8 - 1).",
      ans: ["255", "255.0"],
      exp: "8-bit PWM spans 0 (0%) through 255 (100% continuous HIGH)."
    },
    {
      type: "num",
      q: "27. [Numerical] A 5.0 V Arduino pin drives an LED (forward voltage V_f = 2.0 V) through a 300 ohm series resistor. Calculate exact LED current flowing in mA.",
      hint: "I = (5.0 - 2.0) / 300 in Amps, then multiply by 1,000 for mA.",
      ans: ["10", "10.0", "10 ma", "10ma"],
      exp: "(5.0 - 2.0) / 300 = 3.0 / 300 = 0.010 A = 10 mA."
    },
    {
      type: "num",
      q: "28. [Numerical] An Arduino sketch executes analogWrite(9, 51) on a 5.0 V UNO pin. Compute the exact PWM Duty Cycle percentage (%).",
      hint: "Compute (51 / 255) x 100.",
      ans: ["20%", "20", "20.0%", "20 %"],
      exp: "(51 / 255) x 100 = 0.20 x 100 = 20% duty cycle (1.00 V average)."
    },
    {
      type: "num",
      q: "29. [Numerical] What is the safe GPIO input voltage limit in Volts (V) for a Raspberry Pi 4 or 5 40-pin header?",
      hint: "Matches modern ARM SoC unbuffered I/O logic rail (unlike 5 V Arduino UNO).",
      ans: ["3.3", "3.3 v", "3.3v"],
      exp: "Raspberry Pi GPIO pins strictly operate at 3.3 V logic; voltages above 3.3 V risk permanent chip damage."
    },
    {
      type: "num",
      q: "30. [Numerical] To protect a Raspberry Pi input, a 5.0 V sensor passes through a divider with top resistor R1 = 4.0 kOhm and grounded bottom resistor R2 = 6.0 kOhm. Compute V_out in Volts.",
      hint: "V_out = 5.0 x 6.0 / (4.0 + 6.0).",
      ans: ["3", "3.0", "3 v", "3.0 v", "3v"],
      exp: "V_out = 5.0 x 6 / (4 + 6) = 30 / 10 = 3.0 V (safe below 3.3 V)."
    },
    {
      type: "num",
      q: "31. [Numerical] A Raspberry Pi Python script uploads a 300-byte REST JSON record every 5 seconds. Compute total telemetry data uploaded over 1 hour (3,600 seconds) in decimal Kilobytes (1 KB = 1,000 B).",
      hint: "First compute uploads/hr = 3,600 / 5 = 720; multiply by 300 bytes and divide by 1,000.",
      ans: ["216", "216 kb", "216kb", "216.0"],
      exp: "(3,600 / 5) x 300 B = 720 x 300 = 216,000 bytes = 216 KB/hour."
    },
    {
      type: "num",
      q: "32. [Numerical] Which exact 3-digit HTTP status code should a REST server return when a device's POST /telemetry request creates a new database resource successfully?",
      hint: "Distinct from generic 200 OK—specifically means Created.",
      ans: ["201", "201 created"],
      exp: "HTTP 201 Created confirms a new telemetry record was created cleanly."
    },
    {
      type: "num",
      q: "33. [Numerical] A client originally polls a REST server 100 times/hour; redesigning to event-driven updates cuts traffic down to just 5 requests/hour of identical byte size. Calculate percentage (%) of requests saved.",
      hint: "Compute ((100 - 5) / 100) x 100.",
      ans: ["95%", "95", "95 %", "95.0%"],
      exp: "((100 - 5) / 100) x 100 = 95% REST polling overhead eliminated."
    }
  ];

  const startPanel = document.getElementById("quizStartPanel");
  const startBtn = document.getElementById("startQuizBtn");
  const quizMount = document.getElementById("quizMount");
  const scoreBadge = document.getElementById("score-iot-unit-4");
  let questionStatus = new Array(IOT_U4_QUIZ.length).fill(null);

  function renderQuiz(onlyWrong) {
    const indices = [];
    for (let i = 0; i < IOT_U4_QUIZ.length; i++) {
      if (!onlyWrong || questionStatus[i] === false) indices.push(i);
    }
    if (indices.length === 0) return;

    let html = "";
    indices.forEach((idx) => {
      const item = IOT_U4_QUIZ[idx];
      html += `<div class="q-block" data-qidx="${idx}">`;
      html += `<div class="q-text">${esc(item.q)}</div>`;
      if (item.type === "mcq") {
        html += `<div class="q-opts">`;
        item.options.forEach((opt, oIdx) => {
          html += `<label class="q-opt"><input type="radio" name="iotu4q_${idx}" value="${oIdx}" /><span>${esc(opt)}</span></label>`;
        });
        html += `</div>`;
      } else {
        html += `<input class="q-input" type="text" id="iotu4num_${idx}" placeholder="Enter exact value..." autocomplete="off" />`;
      }
      html += `<div style="margin-top:0.5rem;"><button type="button" class="btn hint-btn" data-hint="${idx}" style="font-size:0.78rem; padding:0.24rem 0.58rem;">\uD83D\uDCA1 Show Hint</button></div>`;
      html += `<div class="q-hint" id="iotu4hint_${idx}">${esc(item.hint)}</div>`;
      html += `<div class="q-feedback" id="iotu4fb_${idx}"></div>`;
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
        const hEl = document.getElementById(`iotu4hint_${b.dataset.hint}`);
        if (hEl) hEl.classList.toggle("show");
      });
    });

    document.getElementById("gradeQuizBtn").addEventListener("click", gradeQuiz);
    document.getElementById("retryWrongBtn").addEventListener("click", () => renderQuiz(true));
    document.getElementById("resetQuizBtn").addEventListener("click", () => {
      questionStatus = new Array(IOT_U4_QUIZ.length).fill(null);
      scoreBadge.textContent = `In Progress (0 / ${IOT_U4_QUIZ.length})`;
      renderQuiz(false);
    });
  }

  function gradeQuiz() {
    const blocks = Array.from(quizMount.querySelectorAll(".q-block"));
    blocks.forEach((blk) => {
      const idx = parseInt(blk.dataset.qidx, 10);
      const item = IOT_U4_QUIZ[idx];
      const fb = document.getElementById(`iotu4fb_${idx}`);
      blk.classList.remove("is-right", "is-wrong");

      let ok = false;
      if (item.type === "mcq") {
        const picked = blk.querySelector(`input[name="iotu4q_${idx}"]:checked`);
        ok = Boolean(picked && parseInt(picked.value, 10) === item.ans);
      } else {
        const raw = (document.getElementById(`iotu4num_${idx}`)?.value || "").trim();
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
    scoreBadge.textContent = `Score: ${totalCorrect} / ${IOT_U4_QUIZ.length}`;
    const retryBtn = document.getElementById("retryWrongBtn");
    if (retryBtn) retryBtn.classList.toggle("is-hidden", totalWrong === 0);
  }

  if (startBtn && quizMount && startPanel) {
    startBtn.addEventListener("click", () => {
      scoreBadge.textContent = `In Progress (0 / ${IOT_U4_QUIZ.length})`;
      renderQuiz(false);
    });
  }
})();
