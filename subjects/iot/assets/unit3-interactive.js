/* ==========================================================================
   IoT UNIT 3 — PRACTICE REVEAL & 33-QUESTION ASSESSMENT ENGINE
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

  /* 2. UNIT 3 QUIZ (25 CONCEPTUAL MCQs + 8 NUMERICALS = 33 QUESTIONS) */
  const IOT_U3_QUIZ = [
    {
      type: "mcq",
      q: "1. Why cannot unmodified standard IPv6 (40 B) + UDP (8 B) headers fit comfortably inside raw IEEE 802.15.4 wireless sensor frames?",
      hint: "Compare 48 bytes of overhead against the 127-byte physical MTU limit of 802.15.4.",
      options: [
        "IPv6 uses analog FM modulation instead of binary",
        "48 bytes of combined header consumes nearly 40% of the tiny 127-byte 802.15.4 frame, leaving scarce room for sensor data until 6LoWPAN compresses headers",
        "UDP requires a slow 3-way TCP handshake per byte",
        "IPv6 restricts total addresses to 65,536 devices"
      ],
      ans: 1,
      exp: "6LoWPAN sits between MAC and Network layers to shrink 48-byte IPv6+UDP headers down to ~6 bytes and fragment packets when needed."
    },
    {
      type: "mcq",
      q: "2. Which wireless network topology keeps battery end-nodes simplest to sleep longest, at the cost of making the central hub a Single Point of Failure?",
      hint: "Every sensor talks 1-hop directly to one central collector.",
      options: [
        "Multi-hop Mesh Topology",
        "Star Topology",
        "Fully Connected Peer Ring",
        "Ad-hoc Daisy Loop"
      ],
      ans: 1,
      exp: "In Star networks (Wi-Fi / LoRaWAN), leaf sensors stay in deep sleep and wake for 1-hop TX to one central coordinator, though a hub failure stops ingestion."
    },
    {
      type: "mcq",
      q: "3. Why do ZigBee Mesh networks survive wall obstructions or dead intermediate bulbs far better than plain Star networks?",
      hint: "Look at how powered Router nodes handle paths around blocked nodes.",
      options: [
        "Mesh routers run at 240 GHz optical speed",
        "Self-healing multi-hop routing automatically reroutes frames through neighboring powered router nodes if one relay fails",
        "Mesh eliminates physical antennas completely",
        "Every bulb connects directly to cellular towers"
      ],
      ans: 1,
      exp: "Self-healing mesh routing continuously discovers alternate relay paths around dead links or signal shadows."
    },
    {
      type: "mcq",
      q: "4. When comparing TCP vs. UDP transport for ultra-frugal coin-cell sensors waking briefly once per hour, why do CoAP networks favor UDP?",
      hint: "Consider connection setup handshakes and header size before sending even one byte.",
      options: [
        "UDP includes built-in SQL database transactions",
        "UDP avoids TCP 3-way SYN/ACK handshakes and uses a compact 8-byte header, keeping radio awake time down to milliseconds",
        "UDP guarantees hardware encryption without keys",
        "TCP bans IPv6 addresses"
      ],
      ans: 1,
      exp: "Skip-handshake UDP lets constrained Class-1 microcontrollers transmit tiny CoAP packets immediately and return straight to deep sleep."
    },
    {
      type: "mcq",
      q: "5. Under IETF RFC 7228, why must tiny Class-0 sensors (under 10 KB RAM) offload cloud connections onto a local Smart IoT Gateway?",
      hint: "Running heavy TLS cryptographic handshakes and TCP sockets exceeds tiny 8-bit MCU memory.",
      options: [
        "Class-0 chips cannot read binary GPIOs",
        "Class-0 MCUs lack enough RAM and CPU power for heavy TLS/X.509 cloud stacks, so gateways translate and terminate cloud TLS securely on their behalf",
        "IPv6 forbids addresses below 1 MB RAM",
        "Class-0 radios operate strictly underwater"
      ],
      ans: 1,
      exp: "Smart Gateways handle heavy TLS encryption, protocol translation, and store-and-forward queues for resource-starved Class-0 endpoints."
    },
    {
      type: "mcq",
      q: "6. Which feature distinguishes a Smart Edge Gateway from a simple Transparent Pass-Through Packet Forwarder during an internet fiber outage?",
      hint: "Look at local rule processing and non-volatile Flash queues.",
      options: [
        "A Smart Edge Gateway only passes packets untouched without reading payloads",
        "A Smart Edge Gateway runs emergency thresholds locally on-site and stores incoming sensor readings inside Flash queues for upload once WAN recovers",
        "Transparent forwarders include AI GPUs",
        "Smart Gateways disable local clocks"
      ],
      ans: 1,
      exp: "Local edge logic prevents downtime safety gaps, while Flash store-and-forward guarantees zero lost readings across internet outages."
    },
    {
      type: "mcq",
      q: "7. How does an unpowered passive NFC badge (zero battery inside) transmit card IDs cleanly to a smart door reader?",
      hint: "Operating at 13.56 MHz over 1–10 cm allows wireless loop energy transfer.",
      options: [
        "Mini solar panels harvest moonlight inside pockets",
        "Magnetic inductive coupling from the reader 13.56 MHz RF field energizes the passive coil circuit to modulate back its ID",
        "Embedded lithium fuel cells burn nitrogen",
        "Ultrasonic microphones listen for hand snaps"
      ],
      ans: 1,
      exp: "Short-range 13.56 MHz inductive coupling transfers tiny microwatts wirelessly to power passive tags cleanly."
    },
    {
      type: "mcq",
      q: "8. Inside Bluetooth Low Energy (BLE), what roles do Channels 37, 38, and 39 serve relative to the GATT profile hierarchy?",
      hint: "Look at discovery beacons avoiding heavy Wi-Fi traffic overlap.",
      options: [
        "High-voltage 240 V power wires",
        "Channels 37, 38, and 39 act as dedicated primary advertising channels to announce beacons quickly before switching to GATT service/characteristic exchanges",
        "Sub-GHz agricultural irrigation satellites",
        "Reserved exclusively for XMPP XML tags"
      ],
      ans: 1,
      exp: "Dedicated spacing on 37/38/39 minimizes collision with common Wi-Fi channels 1, 6, and 11 during fast BLE advertisement discovery."
    },
    {
      type: "mcq",
      q: "9. Why do battery soil nodes placed 6 km out on open farmland pick LoRaWAN instead of standard 2.4 GHz Wi-Fi?",
      hint: "Compare Wi-Fi power consumption (~200 mA) and 100 m distance against LoRa CSS (~10–15 km rural, AA battery life).",
      options: [
        "Wi-Fi travels 50 km cleanly while LoRa stops at 5 meters",
        "Standard Wi-Fi draws high continuous current (~100–300 mA) and reaches ~100 m, whereas LoRaWAN CSS covers 10+ km slowly on multi-year AA cells",
        "LoRaWAN streams uncompressed 4K video cameras",
        "Wi-Fi cannot pass text strings"
      ],
      ans: 1,
      exp: "LoRa CSS spreads pulses slowly below the noise floor to unlock kilometer-scale link budgets while sleeping between tiny uplinks."
    },
    {
      type: "mcq",
      q: "10. Among LoRaWAN end-device classes (Class A, B, and C), which class drains the least battery energy by opening receive windows strictly after sending an uplink?",
      hint: "Downlink listening is restricted only to two tiny windows following a sensor TX.",
      options: [
        "Class C (Continuous listening)",
        "Class A (Aloha two short RX slots strictly post-uplink)",
        "Class B (Periodic beacon wakeups)",
        "Class M (Mains-only router)"
      ],
      ans: 1,
      exp: "Class A sleeps deeply at all times except during two short scheduled receive windows right after transmitting data."
    },
    {
      type: "mcq",
      q: "11. Inside a ZigBee (IEEE 802.15.4) mesh network, which node must stay continuously powered by mains electricity so battery sleep sensors can deliver packets through paths?",
      hint: "Battery end devices cannot stay awake to forward neighbors' messages.",
      options: [
        "Coordinator and ZigBee Routers",
        "Sleeping End Devices",
        "NFC passive access cards",
        "Class-0 optical photoresistors"
      ],
      ans: 0,
      exp: "Coordinator initializes the PAN and mains-powered Routers relay neighbor mesh packets, freeing leaf End Devices to sleep."
    },
    {
      type: "mcq",
      q: "12. What physical mechanism gives LoRa radio waves strong wall penetration and immunity below background noise?",
      hint: "Frequency sweeps smoothly upward or downward across bandwidth.",
      options: [
        "Infrared thermal emission",
        "Chirp Spread Spectrum (CSS) modulation trading high speed for high link-budget sensitivity via Spreading Factors SF7–SF12",
        "Amplitude AM carrier voice mixing",
        "Plain unshielded RS-232 pulses"
      ],
      ans: 1,
      exp: "CSS chirps spread signal energy across time and frequency so receivers decode packets even well below ambient RF noise."
    },
    {
      type: "mcq",
      q: "13. In an MQTT Publish–Subscribe system, how does a cloud client receive temperature updates across all rooms on Floor 2 cleanly without listing every sensor individually?",
      hint: "Compare + (single wildcard) vs # (multi-level wildcard) on slash topics.",
      options: [
        "Subscribe using single-level wildcard topic building/floor2/+/temp",
        "Hardcode IP addresses into USB sticks",
        "Broadcast XMPP presence beacons over NFC",
        "Send CoAP RST datagrams continuously"
      ],
      ans: 0,
      exp: "The + wildcard matches one directory level (room1, room2, etc.), while # matches all remaining nested levels."
    },
    {
      type: "mcq",
      q: "14. Which MQTT feature triggers an automatic offline warning message onto dashboard subscribers if a remote factory gateway loses power suddenly without sending DISCONNECT?",
      hint: "Registered upfront inside the initial CONNECT packet as an emergency farewell message.",
      options: [
        "CoAP NON Broadcast",
        "Last Will and Testament (LWT)",
        "HTTP 301 Redirect",
        "AMQP Fanout Header"
      ],
      ans: 1,
      exp: "If keep-alive heartbeats stop without a graceful DISCONNECT packet, the MQTT broker automatically publishes the pre-registered LWT payload."
    },
    {
      type: "mcq",
      q: "15. Compare MQTT QoS 0, QoS 1, and QoS 2 delivery guarantees accurately.",
      hint: "0 = fire and forget; 1 = PUBACK retries; 2 = 4-step handshake.",
      options: [
        "QoS 0 guarantees zero loss; QoS 2 permits duplicates",
        "QoS 0 is at-most-once (fast, no ACK), QoS 1 is at-least-once (PUBACK, duplicates possible), and QoS 2 is exactly-once via a 4-step handshake",
        "All three run exclusively over connectionless UDP",
        "QoS 2 uses NFC tags instead of IP packets"
      ],
      ans: 1,
      exp: "QoS trades radio packets/latency against safety: critical billing commands pick QoS 2, whereas frequent weather samples favor QoS 0 or QoS 1."
    },
    {
      type: "mcq",
      q: "16. What makes CoAP (Constrained Application Protocol) structurally different from MQTT while still supporting tiny 4-byte binary headers?",
      hint: "Contrast Pub-Sub over TCP against RESTful Request-Response over UDP.",
      options: [
        "CoAP uses verbose multi-kilobyte XML documents",
        "CoAP uses REST Request–Response methods (GET/POST/PUT/DELETE + Observe) directly over UDP/DTLS, mirroring HTTP cleanly",
        "CoAP runs exclusively inside cloud banking centers",
        "CoAP eliminates IPv6 addressing"
      ],
      ans: 1,
      exp: "CoAP delivers web-like REST URIs and Observe pushes on UDP (CON/NON messages) so tiny nodes integrate smoothly via CoAP-HTTP proxies."
    },
    {
      type: "mcq",
      q: "17. Inside which architectural tier does AMQP (Advanced Message Queuing Protocol — Exchanges, Bindings, Durable Queues) fit best?",
      hint: "Too heavy for tiny sensors; built for enterprise back-end brokers and zero-loss banking queues.",
      options: [
        "Inside passive 13.56 MHz NFC door stickers",
        "Cloud-to-Cloud enterprise microservices and transactional backend processing pipelines (e.g., RabbitMQ workers)",
        "Directly inside 8-bit coin-cell thermostats",
        "Physical LoRa radio chirps"
      ],
      ans: 1,
      exp: "AMQP shines on reliable server/cloud infrastructures requiring transactional queues, dead-letter routing, and high-throughput business workflows."
    },
    {
      type: "mcq",
      q: "18. Why is raw XMPP generally heavier on tiny battery microcontrollers unless paired with Efficient XML Interchange (EXI) binary compression?",
      hint: "Inspect XMPP payload encoding format.",
      options: [
        "XMPP streams verbose human-readable XML text stanzas (<message>, <presence>) over persistent TCP",
        "XMPP runs over 400 V AC relay coils",
        "XMPP forbids alphanumeric ASCII characters",
        "XMPP runs strictly inside Class-A LoRa bands"
      ],
      ans: 0,
      exp: "Verbose opening/closing XML brackets expand byte counts several-fold compared to 2-byte MQTT or 4-byte CoAP headers."
    },
    {
      type: "mcq",
      q: "19. What are the three official domains inside the ETSI Machine-to-Machine (M2M) Reference Architecture?",
      hint: "Follow packets from field vending devices through telecom networks to vendor apps.",
      options: [
        "Perception, Fog, and Blockchain",
        "M2M Device Domain, Network / Communication Domain, and Application Domain",
        "Thermistor, Reed, and Solenoid",
        "HTML, CSS, and SQL"
      ],
      ans: 1,
      exp: "ETSI M2M partitions telemetry stacks cleanly into Device Area/Gateway, Telecom Access/Core Network, and Enterprise Application domains."
    },
    {
      type: "mcq",
      q: "20. What architectural boundary separates classical M2M setups from modern cloud IoT ecosystems?",
      hint: "Think vertical single-vendor proprietary silos vs. horizontal shared cloud data platforms.",
      options: [
        "M2M uses exclusively quantum fiber optics",
        "Classical M2M uses closed point-to-point vertical hardware silos, while IoT creates horizontal open IP cloud platforms enabling multi-app analytics",
        "M2M forbids cellular modems completely",
        "IoT removes network protocols altogether"
      ],
      ans: 1,
      exp: "IoT breaks isolated vendor M2M pipes apart using standard IPv6, cloud abstraction, AI data reuse, and multi-application REST/MQTT integration."
    },
    {
      type: "mcq",
      q: "21. A hospital ward collects BLE pulse patches, ZigBee thermometers, and LoRa CO2 monitors through one multi-radio hub into unified JSON. Which Interoperability layers did this step achieve?",
      hint: "Uniting physical radios = Technical; aligning JSON container formatting = Syntactic.",
      options: [
        "Only Mechanical Interoperability",
        "Technical Interoperability (radio bridge) and Syntactic Interoperability (uniform JSON schema)",
        "Strictly Inductive Eddies",
        "Only Physical Cable Stripping"
      ],
      ans: 1,
      exp: "Bridging conflicting radios fulfills Technical interoperability, while formatting payloads into uniform JSON fulfills Syntactic interoperability."
    },
    {
      type: "mcq",
      q: "22. Why can an analytics platform still malfunction dangerously after solving both Technical radios and Syntactic JSON packets across two brands?",
      hint: "Suppose one sensor outputs raw integers 98.6 meaning degF while dashboards expect degC.",
      options: [
        "JSON files exceed 4 TB each",
        "Missing Semantic Interoperability leaves measurement meanings and units ambiguous (e.g., Celsius vs. Fahrenheit)",
        "Wi-Fi routers swap bits backward on Sundays",
        "MQTT brokers drop floating-point decimals"
      ],
      ans: 1,
      exp: "Semantic interoperability attaches shared machine-readable unit ontologies so dashboards never confuse degF vs. degC or %RH vs. ppm."
    },
    {
      type: "mcq",
      q: "23. Which open IoT standard uses JSON-LD Thing Descriptions (TD) to advertise readable properties, callable actions, and events universally across protocols?",
      hint: "Developed by the World Wide Web Consortium for Web-scale IoT integration.",
      options: [
        "W3C Web of Things (WoT)",
        "RS-232 Null Modem",
        "Americium Ionization Standard",
        "Classic Token Ring"
      ],
      ans: 0,
      exp: "W3C WoT publishes machine-readable JSON-LD Thing Descriptions allowing clients to discover semantics regardless of HTTP, CoAP, or MQTT links."
    },
    {
      type: "mcq",
      q: "24. How does the Matter smart-home standard improve consumer home device interoperability across Apple, Google, and Amazon ecosystems?",
      hint: "Unified IPv6 application layer over Wi-Fi and Thread mesh.",
      options: [
        "Matter forces every smart lock onto 38 kHz infrared remotes",
        "Matter defines one unified open IPv6 application model running seamlessly over Wi-Fi and Thread so accessories work natively across rival ecosystems",
        "Matter bans BLE onboarding completely",
        "Matter transmits data solely via analog phone modems"
      ],
      ans: 1,
      exp: "Matter aligns vendors on common IPv6 data models (built over Thread mesh and Wi-Fi) with BLE QR commissioning."
    },
    {
      type: "mcq",
      q: "25. In CoAP Observe mode, how does a client receive ongoing temperature updates without polling GET /temp repeatedly every second?",
      hint: "One initial request establishes push notifications whenever readings change.",
      options: [
        "Client sends a GET request with Observe=0 once, and the server pushes updates on subsequent value changes",
        "Client flashes dual-bank OTA every second",
        "Server disconnects the UDP port permanently",
        "Router turns off IPv6"
      ],
      ans: 0,
      exp: "CoAP Observe offers publish-subscribe-like asynchronous push efficiency inside RESTful UDP exchanges."
    },

    /* ---------------- NUMERICALS Q26 - Q33 ---------------- */
    {
      type: "num",
      q: "26. [Numerical] How many address bits are contained in a single standard IPv6 address (allowing ~3.4 x 10^38 unique IoT identities)?",
      hint: "Four times larger in bit length than classic 32-bit IPv4.",
      ans: ["128", "128 bits", "128-bit"],
      exp: "Every IPv6 address contains 128 bits (16 bytes), supporting virtually unlimited global IoT node addressing."
    },
    {
      type: "num",
      q: "27. [Numerical] Standard IPv6 (40 B) + UDP (8 B) equals 48 header bytes. When 6LoWPAN compresses that overhead down to 6 bytes, what percentage (%) of header overhead is saved?",
      hint: "Compute ((48 - 6) / 48) x 100.",
      ans: ["87.5%", "87.5", "87.5 %"],
      exp: "((48 - 6) / 48) x 100 = (42 / 48) x 100 = 87.5% header overhead reduction."
    },
    {
      type: "num",
      q: "28. [Numerical] A Smart Gateway buffers 40 BLE sensors, each transmitting 100 packets/hour at 100 bytes/packet. Compute total decimal Megabytes (1 MB = 10^6 bytes) needed to store a 10-hour outage.",
      hint: "Multiply 40 sensors x 100 pkts/hr x 10 hrs x 100 bytes, then divide by 1,000,000.",
      ans: ["4", "4.0", "4 mb", "4.0 mb", "4mb"],
      exp: "40 x 100 x 10 x 100 = 4,000,000 bytes = 4.0 MB."
    },
    {
      type: "num",
      q: "29. [Numerical] Under the EU868 1% duty-cycle limit (36,000 ms/hour max transmit time), if a LoRa SF10 sensor packet requires 400 ms Time-on-Air, how many packets maximum can one sensor transmit per hour?",
      hint: "Divide 36,000 ms by 400 ms.",
      ans: ["90", "90 packets", "90 pkts"],
      exp: "36,000 ms / 400 ms = 90 packets maximum per hour."
    },
    {
      type: "num",
      q: "30. [Numerical] A BLE sensor transmits a 250-byte burst (2,000 bits) at a raw air data rate of 1 Mbps (1,000,000 bps). Compute the exact radio transmission duration in milliseconds (ms).",
      hint: "Convert 250 x 8 = 2,000 bits, then divide by 1,000,000 bps and multiply by 1,000 ms/s.",
      ans: ["2", "2.0", "2 ms", "2ms"],
      exp: "(250 x 8) / 1,000,000 = 0.002 seconds = 2.0 ms."
    },
    {
      type: "num",
      q: "31. [Numerical] What is the minimum Fixed Header size in bytes for a lightweight MQTT packet?",
      hint: "One control byte (type + flags) followed by one Remaining Length byte.",
      ans: ["2", "2 bytes", "2b", "2 b"],
      exp: "MQTT uses an ultra-compact 2-byte minimum fixed header."
    },
    {
      type: "num",
      q: "32. [Numerical] A farm sends 1,000 humidity updates comparing compact 25-byte CoAP messages against 250-byte verbose HTTP frames. Calculate the percentage (%) of wire traffic saved by using CoAP.",
      hint: "Compute ((250 - 25) / 250) x 100.",
      ans: ["90%", "90", "90.0%", "90 %"],
      exp: "((250,000 - 25,000) / 250,000) x 100 = 90.0% bandwidth savings."
    },
    {
      type: "num",
      q: "33. [Numerical] A legacy cellular M2M fleet transfers 2.0 GB/month of raw XML logs. Enabling gateway batching plus compact binary CBOR shrinks traffic by 85%. What is the new monthly data volume in GB?",
      hint: "An 85% reduction leaves 15% remaining: 2.0 GB x 0.15.",
      ans: ["0.3", "0.30", "0.3 gb", "0.30 gb", "0.3gb"],
      exp: "2.0 GB x (1 - 0.85) = 2.0 x 0.15 = 0.30 GB/month (300 MB/month)."
    }
  ];

  const startPanel = document.getElementById("quizStartPanel");
  const startBtn = document.getElementById("startQuizBtn");
  const quizMount = document.getElementById("quizMount");
  const scoreBadge = document.getElementById("score-iot-unit-3");
  let questionStatus = new Array(IOT_U3_QUIZ.length).fill(null);

  function renderQuiz(onlyWrong) {
    const indices = [];
    for (let i = 0; i < IOT_U3_QUIZ.length; i++) {
      if (!onlyWrong || questionStatus[i] === false) indices.push(i);
    }
    if (indices.length === 0) return;

    let html = "";
    indices.forEach((idx) => {
      const item = IOT_U3_QUIZ[idx];
      html += `<div class="q-block" data-qidx="${idx}">`;
      html += `<div class="q-text">${esc(item.q)}</div>`;
      if (item.type === "mcq") {
        html += `<div class="q-opts">`;
        item.options.forEach((opt, oIdx) => {
          html += `<label class="q-opt"><input type="radio" name="iotu3q_${idx}" value="${oIdx}" /><span>${esc(opt)}</span></label>`;
        });
        html += `</div>`;
      } else {
        html += `<input class="q-input" type="text" id="iotu3num_${idx}" placeholder="Enter exact value..." autocomplete="off" />`;
      }
      html += `<div style="margin-top:0.5rem;"><button type="button" class="btn hint-btn" data-hint="${idx}" style="font-size:0.78rem; padding:0.24rem 0.58rem;">\uD83D\uDCA1 Show Hint</button></div>`;
      html += `<div class="q-hint" id="iotu3hint_${idx}">${esc(item.hint)}</div>`;
      html += `<div class="q-feedback" id="iotu3fb_${idx}"></div>`;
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
        const hEl = document.getElementById(`iotu3hint_${b.dataset.hint}`);
        if (hEl) hEl.classList.toggle("show");
      });
    });

    document.getElementById("gradeQuizBtn").addEventListener("click", gradeQuiz);
    document.getElementById("retryWrongBtn").addEventListener("click", () => renderQuiz(true));
    document.getElementById("resetQuizBtn").addEventListener("click", () => {
      questionStatus = new Array(IOT_U3_QUIZ.length).fill(null);
      scoreBadge.textContent = `In Progress (0 / ${IOT_U3_QUIZ.length})`;
      renderQuiz(false);
    });
  }

  function gradeQuiz() {
    const blocks = Array.from(quizMount.querySelectorAll(".q-block"));
    blocks.forEach((blk) => {
      const idx = parseInt(blk.dataset.qidx, 10);
      const item = IOT_U3_QUIZ[idx];
      const fb = document.getElementById(`iotu3fb_${idx}`);
      blk.classList.remove("is-right", "is-wrong");

      let ok = false;
      if (item.type === "mcq") {
        const picked = blk.querySelector(`input[name="iotu3q_${idx}"]:checked`);
        ok = Boolean(picked && parseInt(picked.value, 10) === item.ans);
      } else {
        const raw = (document.getElementById(`iotu3num_${idx}`)?.value || "").trim();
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
    scoreBadge.textContent = `Score: ${totalCorrect} / ${IOT_U3_QUIZ.length}`;
    const retryBtn = document.getElementById("retryWrongBtn");
    if (retryBtn) retryBtn.classList.toggle("is-hidden", totalWrong === 0);
  }

  if (startBtn && quizMount && startPanel) {
    startBtn.addEventListener("click", () => {
      scoreBadge.textContent = `In Progress (0 / ${IOT_U3_QUIZ.length})`;
      renderQuiz(false);
    });
  }
})();
