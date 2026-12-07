/* ==========================================================================
   IoT UNIT 2 — PRACTICE REVEAL & 33-QUESTION ASSESSMENT ENGINE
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

  /* 2. UNIT 2 QUIZ (25 CONCEPTUAL MCQs + 8 NUMERICALS = 33 QUESTIONS) */
  const IOT_U2_QUIZ = [
    {
      type: "mcq",
      q: "1. What minimum number of GPS satellites must a receiver lock onto simultaneously to solve 3D latitude, longitude, altitude, and receiver clock bias?",
      hint: "Three satellites locate a point in 3D space, plus one extra to solve receiver time error.",
      options: [
        "1 geostationary satellite",
        "4 satellites simultaneously",
        "Only 2 low-orbit satellites",
        "12 cellular towers"
      ],
      ans: 1,
      exp: "Four equations are needed for X, Y, Z position plus clock timing offset—requiring simultaneous locks from at least 4 GPS satellites."
    },
    {
      type: "mcq",
      q: "2. Why do standard GPS location modules fail indoors inside concrete warehouses, and which alternative locates warehouse pallets cleanly within 10–30 cm?",
      hint: "Look for a short-range indoor pulse technology rather than satellite signals.",
      options: [
        "GPS bounces safely off walls; analog barometers measure X/Y shelves",
        "Satellite signals weaken through concrete roofs; Ultra-Wideband (UWB) or BLE/Wi-Fi RTT indoor localization tracks indoor pallets",
        "Passive RFID tags replace satellite atomic clocks",
        "Thermistors replace radio triangulation"
      ],
      ans: 1,
      exp: "Shielded roofs block faint satellite signals, making UWB time-of-flight pulses or BLE beacons ideal for indoor tracking."
    },
    {
      type: "mcq",
      q: "3. How does a MEMS Gyroscope differ fundamentally from a MEMS Accelerometer inside a 6-DOF IMU chip?",
      hint: "Contrast linear g-forces/gravity tilt versus angular turn rate.",
      options: [
        "Accelerometers sense linear acceleration and static gravity tilt (g); Gyroscopes measure rotational turn rate (degrees/sec) around Roll, Pitch, Yaw",
        "Gyroscopes measure absolute compass North; Accelerometers measure water salinity",
        "Both measure temperature fluctuations identically",
        "Gyroscopes require GPS satellites overhead to rotate"
      ],
      ans: 0,
      exp: "Accelerometers measure linear force and 1g gravity tilt vectors, while gyroscopes use vibrating Coriolis elements to measure rotational speed."
    },
    {
      type: "mcq",
      q: "4. Why does a standalone Gyroscope gradually point in the wrong direction after several minutes, and how do engineers cancel that error?",
      hint: "Summing tiny angular velocity offsets accumulates over time unless corrected by gravity and compass references.",
      options: [
        "Gyroscopes lose magnetism completely at noon",
        "Integrating tiny constant bias noise creates growing angle drift; fusing with Accelerometer and Magnetometer readings via a Complementary or Kalman filter stops drift",
        "Cooling the chip freezes rotational electrons",
        "Replacing copper wires with PVC plastic fixes timing"
      ],
      ans: 1,
      exp: "Sensor fusion anchors fast gyro updates to steady long-term gravity tilt (accelerometer) and magnetic heading (magnetometer)."
    },
    {
      type: "mcq",
      q: "5. What causes inaccurate azimuth headings in a Digital Magnetometer mounted near DC fan motors or steel chassis beams?",
      hint: "Foreign magnetic fields and nearby ferrous metals warp Earth's weak microtesla field.",
      options: [
        "Ambient relative humidity condensation",
        "Hard-iron and soft-iron magnetic distortions distorting Earth's ambient microtesla field",
        "Nyquist sound aliasing",
        "Solar infrared heating"
      ],
      ans: 1,
      exp: "Nearby permanent magnets (hard-iron offset) and steel frames (soft-iron distortion) warp magnetic vectors until calibrated out."
    },
    {
      type: "mcq",
      q: "6. Which temperature sensor uses a welded junction of two dissimilar metals (Seebeck Effect) and survives extreme +1,000 C factory furnaces?",
      hint: "Requires Cold-Junction Compensation (CJC) rather than external resistive excitation.",
      options: [
        "DHT11 polymer hygrometer",
        "Thermocouple (such as Type K)",
        "LM35 silicon IC",
        "LDR cadmium photoresistor"
      ],
      ans: 1,
      exp: "Type-K thermocouples operate up to ~1,300 C using Seebeck microvolt EMF between chromel and alumel wires."
    },
    {
      type: "mcq",
      q: "7. Compare an NTC Thermistor against a PT100 Platinum RTD regarding mathematical linearity and industrial precision.",
      hint: "Metals scale linearly (~0.385 ohm/C on PT100), whereas oxide semiconductors curve exponentially.",
      options: [
        "PT100 scales almost linearly across wide industrial ranges (-200 C to +850 C); NTC thermistors curve steeply and non-linearly over narrower ranges",
        "NTC handles 2,000 C furnaces linearly while PT100 melts at 40 C",
        "Both output pre-calibrated digital I2C strings natively",
        "PT100 detects barometric air pressure instead of heat"
      ],
      ans: 0,
      exp: "Platinum RTDs offer high linearity and industrial stability (alpha = 0.00385/C), whereas low-cost NTC thermistors follow exponential Steinhart-Hart curves."
    },
    {
      type: "mcq",
      q: "8. Why must capacitive Relative Humidity (%RH) sensors (like DHT22 or BME280) always pair humidity measurement with an accurate temperature reading?",
      hint: "Air moisture holding capacity changes dramatically as ambient temperature warms or cools.",
      options: [
        "Capacitors melt above 25 C",
        "Relative humidity compares current water vapor against temperature-dependent saturation limits; knowing %RH and Dew Point requires temperature tracking",
        "Salt water ions short-circuit copper tracks cleanly",
        "Altitude drops %RH to negative numbers"
      ],
      ans: 1,
      exp: "Warm air holds more water vapor than cold air, making %RH inherently coupled to exact air temperature."
    },
    {
      type: "mcq",
      q: "9. How does an MEMS barometric sensor (BMP280) detect both weather storms and vertical drone altitude changes?",
      hint: "Think about what flexes behind outside air pressure changes.",
      options: [
        "Ultrasound reflections bounce off clouds overhead",
        "Ambient air pressure bends a silicon diaphragm over a sealed vacuum cavity, altering piezoresistive bridge voltage as air thins with height (~0.12 hPa/m near sea level)",
        "An inner heated coil burns moisture gas",
        "Two blades magnetize inside inert neon gas"
      ],
      ans: 1,
      exp: "Barometers measure flexing of a vacuum micro-cavity diaphragm; declining hPa indicates either rising drone altitude or approaching low-pressure weather fronts."
    },
    {
      type: "mcq",
      q: "10. Why should TDS / Electrical Conductivity (EC) water probes be driven by low-voltage AC square waves rather than continuous DC current?",
      hint: "Think what continuous direct current does to metal electrodes submerged in salt solutions.",
      options: [
        "AC signals run without connecting wires",
        "Continuous DC drives electrolysis and metal ion plating onto the electrodes, rapidly corroding probes and ruining readings",
        "DC turns water into acid instantly",
        "AC lowers ultrasonic sound speed"
      ],
      ans: 1,
      exp: "Alternating excitation prevents polarized ion buildup and electroplating corrosion on immersed TDS probe pins."
    },
    {
      type: "mcq",
      q: "11. Inside an optical water Turbidity (NTU) probe, where sits the receiving photodiode relative to the emitter LED?",
      hint: "Clean clear water passes light straight through, while muddy suspended particles scatter light sideways.",
      options: [
        "Coiled inside a 300 C ceramic tube",
        "Offset at 90 degrees to measure sideways light scattered by suspended clay, silt, or biological particles",
        "Mounted behind a heavy steel gear screw",
        "Touching an Americium-241 foil plate"
      ],
      ans: 1,
      exp: "Nephelometric turbidity probes position the detector at 90 degrees so higher suspended silt scatters proportionally stronger light into the photodiode."
    },
    {
      type: "mcq",
      q: "12. Which major constraint prevents heated Metal Oxide Semiconductor gas modules (such as MQ-2 or MQ-135) from running for months on small AA batteries?",
      hint: "Its internal SnO2 ceramic core must stay hot continuously.",
      options: [
        "Slow 38 kHz optical modulation",
        "An internal 5 V nichrome heating coil continuously pulls ~150–180 mA to keep tin dioxide at 200–400 C",
        "Periodic 20 ms servo holding pulses",
        "Continuous GPS satellite orbital math"
      ],
      ans: 1,
      exp: "Heated MOS gas sensors consume ~0.8 W nonstop, exhausting a 2,000 mAh battery within roughly half a day."
    },
    {
      type: "mcq",
      q: "13. Which gas sensing technology measures target CO2 accurately at 4.26 um without catalyst poisoning or consumable electrolytes?",
      hint: "Uses optical infrared wavelength absorption rather than a chemical paste or hot wire.",
      options: [
        "Non-Dispersive Infrared (NDIR)",
        "Tipping-bucket magnetic reed gauge",
        "Conductive DC moisture trace strip",
        "Inductive eddy-current proximity coil"
      ],
      ans: 0,
      exp: "NDIR chambers beam infrared light through the air sample and read molecule-specific optical absorption (4.26 um for CO2)."
    },
    {
      type: "mcq",
      q: "14. A bottling factory conveyor must detect passing empty aluminum cans accurately while completely ignoring clear glass bottles and wet dust. Which proximity sensor fits?",
      hint: "Relies on induced metallic eddy currents.",
      options: [
        "Capacitive proximity sensor",
        "Inductive proximity sensor",
        "Passive infrared (PIR) sensor",
        "MEMS barometer"
      ],
      ans: 1,
      exp: "Inductive coils damp only from eddy currents induced inside conductive metals, making them blind to glass, plastic, cardboard, and water."
    },
    {
      type: "mcq",
      q: "15. How does a Photoelectric smoke detector spot smoldering house fires cleanly compared to an Ionization smoke alarm?",
      hint: "Look inside its optical black labyrinth.",
      options: [
        "Smoke particles floating inside a baffled dark maze scatter an off-axis IR beam onto a 90-degree photodiode",
        "Heated SnO2 drops load resistor voltage",
        "Magnetic reeds bend inside glass",
        "Ultrasonic bursts measure water tank echo delay"
      ],
      ans: 0,
      exp: "Visible larger smoke droplets from slow smoldering furniture scatter LED light directly onto the shielded 90-degree photodiode."
    },
    {
      type: "mcq",
      q: "16. What causes spurious false transition counts when an MCU reads a mechanical door Magnetic Reed Switch, and how do engineers prevent them?",
      hint: "Even sealed metal blades vibrate slightly for milliseconds during snap closure.",
      options: [
        "Contact bounce over the first ~20–50 ms; prevented via an input pull-up resistor and software debounce filtering",
        "GPS multipath echo; cured via 9-DOF magnetometers",
        "Coating electrodes with salt electrolyte",
        "Adding a 300 C SnO2 ceramic heater"
      ],
      ans: 0,
      exp: "Pull-up resistors anchor defined idle HIGH/LOW logic levels, while 20–50 ms debounce intervals ignore mechanical blade chatter."
    },
    {
      type: "mcq",
      q: "17. Why do hallway Passive Infrared (PIR) lights turn off unexpectedly even while a person sits quietly reading under the sensor?",
      hint: "Consider how the dual opposite-wired pyroelectric crystals inside the Fresnel dome operate.",
      options: [
        "PIR chips enter permanent burn-in sleep",
        "Dual pyroelectric crystals respond strictly to differential IR changes caused by moving warm bodies crossing Fresnel lens zones, ignoring stationary heat",
        "Glass filters block 100% of body radiation",
        "Ultrasonic frequencies interfere with Fresnel plastic"
      ],
      ans: 1,
      exp: "Opposite polarity dual pyroelectric crystals cancel uniform steady room warmth and pulse only when a heat source moves between optical zones."
    },
    {
      type: "mcq",
      q: "18. Why do television remotes and garage Active IR beams modulate light at 38 kHz instead of flashing a plain constant infrared beam?",
      hint: "Bright room bulbs and window sunshine pour steady infrared light onto receivers all day.",
      options: [
        "38 kHz doubles human eye visibility",
        "Band-pass demodulators (such as TSOP1738) reject steady ambient daylight and AC room bulbs while passing strictly 38 kHz carrier bursts",
        "38 kHz drives heavy DC motors wirelessly",
        "Photodiodes fail below 10 kHz"
      ],
      ans: 1,
      exp: "Carrier modulation isolates intentional coded pulses from huge background IR noise produced by sun and incandescent lamps."
    },
    {
      type: "mcq",
      q: "19. When measuring sound intensity in decibels (dB SPL), what physical pressure amplitude change corresponds to a +20 dB increase?",
      hint: "Amplitude ratio follows 20 * log10(P2 / P1).",
      options: [
        "2x acoustic pressure amplitude",
        "10x acoustic pressure amplitude",
        "20x acoustic pressure amplitude",
        "100x acoustic pressure amplitude"
      ],
      ans: 1,
      exp: "In acoustic voltage/pressure dB scaling (20 * log10), +20 dB equals 10^1 = 10x pressure wave amplitude (and 100x sound power)."
    },
    {
      type: "mcq",
      q: "20. What hardware circuit allows an Arduino or ESP32 to drive a DC rover motor smoothly in forward, reverse, coast, and active brake directions?",
      hint: "Four controlled electronic switches arranged symmetrically around the motor.",
      options: [
        "Wheatstone pH amplifier bridge",
        "Four-switch H-Bridge driver IC (such as L298N or DRV8833) plus PWM speed control",
        "Steinhart-Hart resistor divider",
        "Reed switch debounce loop"
      ],
      ans: 1,
      exp: "An H-bridge toggles diagonal transistor pairs to invert current direction safely while PWM throttles rotational speed."
    },
    {
      type: "mcq",
      q: "21. A hobby Servo Motor expects standard 50 Hz (20 ms cycle) control pulses. Which pulse widths correspond cleanly to 0, 90, and 180 degree angles?",
      hint: "Classic servo timing occupies strictly 1–2 ms inside every 20 ms period.",
      options: [
        "0 ms, 10 ms, and 20 ms",
        "1.0 ms (0 deg), 1.5 ms (90 deg center), and 2.0 ms (180 deg)",
        "38 kHz, 50 Hz, and 4.26 um",
        "100 V, 150 V, and 200 V"
      ],
      ans: 1,
      exp: "Standard closed-loop servos map 1.0 ms (5% duty), 1.5 ms (7.5%), and 2.0 ms (10%) pulses within 20 ms frames to full angular stops."
    },
    {
      type: "mcq",
      q: "22. What primary risk affects open-loop Stepper Motors if sudden heavy friction jams the 3D printer head or gantry axis?",
      hint: "Open-loop pulse counters have no external shaft encoder confirming true movement.",
      options: [
        "Permanent missed steps causing silent position offset errors because open-loop controllers lack shaft feedback",
        "Internal potentiometer overheating inside water tanks",
        "Radio botnet hijacking",
        "Rapid electrolysis of plastic filaments"
      ],
      ans: 0,
      exp: "Without an encoder checking physical shaft motion, skipped stator pulses leave the controller believing the carriage moved accurately."
    },
    {
      type: "mcq",
      q: "23. Why are screw-driven Linear Actuators widely selected over plain DC motors for greenhouse skylight windows and adjustable hospital beds?",
      hint: "Consider what happens to heavy vertical loads the instant electrical supply turns off.",
      options: [
        "Threaded lead screws lock heavy static loads firmly in place with zero holding current once power switches off",
        "Lead screws spin continuously at 10,000 RPM without limit stops",
        "They consume 400 mA continuously while idle",
        "They operate purely via optical Fresnel lenses"
      ],
      ans: 0,
      exp: "High worm/lead-screw friction prevents back-driving under gravity, holding raised windows or beds stationary without wasting battery power."
    },
    {
      type: "mcq",
      q: "24. When switching a 240 V AC resistive room heater rapidly under a digital PID temperature loop, why do engineers favor a Solid-State Relay (SSR) over an EMR?",
      hint: "Mechanical copper springs wear down quickly under rapid repeated clicking.",
      options: [
        "SSRs use solid-state triacs/MOSFETs with zero moving contacts, permitting silent spark-free rapid cycling without mechanical chatter",
        "EMRs cannot switch AC electricity",
        "SSRs require zero heatsinks at 100 A",
        "SSRs convert AC voltage into CO2 gas"
      ],
      ans: 0,
      exp: "Eliminating physical armature springs allows SSRs to toggle quietly and reliably over millions of fast PID cycles."
    },
    {
      type: "mcq",
      q: "25. Which critical component must wire in reverse parallel across an inductive Solenoid or Relay coil to protect the switching transistor or GPIO driver from turn-off spikes?",
      hint: "Provides a safe loop for collapsing magnetic energy when current drops abruptly.",
      options: [
        "Cadmium Sulfide LDR",
        "Reverse-biased Flyback (Freewheeling) Diode",
        "Piezo acoustic disc",
        "Fresnel lens dome"
      ],
      ans: 1,
      exp: "A flyback diode clamps reverse inductive EMF voltage spikes cleanly when coil current interrupts, protecting transistors and controllers."
    },

    /* ---------------- NUMERICALS Q26 - Q33 ---------------- */
    {
      type: "num",
      q: "26. [Numerical] An IMU applies Complementary Filter fusion (alpha = 0.90): Angle = 0.90 * Gyro_Angle + 0.10 * Accel_Angle. If Gyro_Angle = 30.0 deg and Accel_Angle = 40.0 deg, calculate the fused Angle in degrees.",
      hint: "Multiply 0.90 x 30.0 plus 0.10 x 40.0.",
      ans: ["31", "31.0", "31 deg", "31.0 deg"],
      exp: "0.90 x 30.0 + 0.10 x 40.0 = 27.0 + 4.0 = 31.0 degrees."
    },
    {
      type: "num",
      q: "27. [Numerical] A PT100 industrial temperature probe (R_0 = 100 ohm, alpha = 0.00385 /C) measures oven exhaust at T = 200 C. Compute its total resistance R(T) in ohms using R = 100 * (1 + alpha * T).",
      hint: "Calculate 0.00385 x 200 = 0.77, add 1, then multiply by 100.",
      ans: ["177", "177.0", "177 ohm", "177 ohms"],
      exp: "R(200) = 100 x (1 + 0.00385 x 200) = 100 x 1.77 = 177 ohms."
    },
    {
      type: "num",
      q: "28. [Numerical] As a survey drone ascends from sea level, its barometer pressure drops by 36 hPa. Using the linear sea-level lapse rate of 0.12 hPa per meter, compute climb altitude in meters.",
      hint: "Altitude (m) = Pressure Drop (hPa) / 0.12.",
      ans: ["300", "300.0", "300 m", "300m"],
      exp: "Altitude = 36 hPa / 0.12 hPa/m = 300 meters."
    },
    {
      type: "num",
      q: "29. [Numerical] An MQ-135 air-quality module heater draws 150 mA continuously at 5 V. How many hours will a 1,500 mAh rechargeable battery power this heater?",
      hint: "Hours = Capacity (mAh) / Load Current (mA).",
      ans: ["10", "10.0", "10 h", "10 hr", "10 hrs", "10 hours"],
      exp: "1,500 mAh / 150 mA = 10 hours."
    },
    {
      type: "num",
      q: "30. [Numerical] An ultrasonic parking sensor operates at sound speed 340 m/s (0.034 cm/us). If the echo pulse measures Round-Trip Time RTT = 3,000 us, calculate one-way car distance in centimeters.",
      hint: "Remember to divide RTT by 2: d = (0.034 x 3,000) / 2.",
      ans: ["51", "51.0", "51 cm", "51cm"],
      exp: "d = (0.034 cm/us x 3,000 us) / 2 = 102 / 2 = 51 cm."
    },
    {
      type: "num",
      q: "31. [Numerical] An LDR photoresistor (currently 15 kOhm) is wired on top of a divider with V_in = 5.0 V and grounded bottom resistor R_fixed = 10 kOhm. Compute V_out in Volts.",
      hint: "V_out = 5.0 * 10 / (15 + 10).",
      ans: ["2", "2.0", "2 v", "2v", "2.0 v"],
      exp: "V_out = 5.0 x 10 / (15 + 10) = 50 / 25 = 2.0 V."
    },
    {
      type: "num",
      q: "32. [Numerical] A NEMA 17 stepper motor has a 1.8 deg full step angle and is configured for 1/4 microstepping. Compute total STEP pulses required for one full 360-degree revolution.",
      hint: "Full steps = 360 / 1.8 = 200; multiply by microstepping factor 4.",
      ans: ["800", "800 steps", "800 pulses"],
      exp: "(360 / 1.8) x 4 = 200 x 4 = 800 pulses per revolution."
    },
    {
      type: "num",
      q: "33. [Numerical] A standard 50 Hz servo signal uses a 20.0 ms frame period and commands maximum 180-degree rotation via a 2.0 ms HIGH pulse. Compute the PWM Duty Cycle percentage (%).",
      hint: "Duty (%) = (2.0 / 20.0) x 100.",
      ans: ["10%", "10", "10 %", "10.0%"],
      exp: "(2.0 ms / 20.0 ms) x 100 = 10% PWM duty cycle."
    }
  ];

  const startPanel = document.getElementById("quizStartPanel");
  const startBtn = document.getElementById("startQuizBtn");
  const quizMount = document.getElementById("quizMount");
  const scoreBadge = document.getElementById("score-iot-unit-2");
  let questionStatus = new Array(IOT_U2_QUIZ.length).fill(null);

  function renderQuiz(onlyWrong) {
    const indices = [];
    for (let i = 0; i < IOT_U2_QUIZ.length; i++) {
      if (!onlyWrong || questionStatus[i] === false) indices.push(i);
    }
    if (indices.length === 0) return;

    let html = "";
    indices.forEach((idx) => {
      const item = IOT_U2_QUIZ[idx];
      html += `<div class="q-block" data-qidx="${idx}">`;
      html += `<div class="q-text">${esc(item.q)}</div>`;
      if (item.type === "mcq") {
        html += `<div class="q-opts">`;
        item.options.forEach((opt, oIdx) => {
          html += `<label class="q-opt"><input type="radio" name="iotu2q_${idx}" value="${oIdx}" /><span>${esc(opt)}</span></label>`;
        });
        html += `</div>`;
      } else {
        html += `<input class="q-input" type="text" id="iotu2num_${idx}" placeholder="Enter exact value..." autocomplete="off" />`;
      }
      html += `<div style="margin-top:0.5rem;"><button type="button" class="btn hint-btn" data-hint="${idx}" style="font-size:0.78rem; padding:0.24rem 0.58rem;">\uD83D\uDCA1 Show Hint</button></div>`;
      html += `<div class="q-hint" id="iotu2hint_${idx}">${esc(item.hint)}</div>`;
      html += `<div class="q-feedback" id="iotu2fb_${idx}"></div>`;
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
        const hEl = document.getElementById(`iotu2hint_${b.dataset.hint}`);
        if (hEl) hEl.classList.toggle("show");
      });
    });

    document.getElementById("gradeQuizBtn").addEventListener("click", gradeQuiz);
    document.getElementById("retryWrongBtn").addEventListener("click", () => renderQuiz(true));
    document.getElementById("resetQuizBtn").addEventListener("click", () => {
      questionStatus = new Array(IOT_U2_QUIZ.length).fill(null);
      scoreBadge.textContent = `In Progress (0 / ${IOT_U2_QUIZ.length})`;
      renderQuiz(false);
    });
  }

  function gradeQuiz() {
    const blocks = Array.from(quizMount.querySelectorAll(".q-block"));
    blocks.forEach((blk) => {
      const idx = parseInt(blk.dataset.qidx, 10);
      const item = IOT_U2_QUIZ[idx];
      const fb = document.getElementById(`iotu2fb_${idx}`);
      blk.classList.remove("is-right", "is-wrong");

      let ok = false;
      if (item.type === "mcq") {
        const picked = blk.querySelector(`input[name="iotu2q_${idx}"]:checked`);
        ok = Boolean(picked && parseInt(picked.value, 10) === item.ans);
      } else {
        const raw = (document.getElementById(`iotu2num_${idx}`)?.value || "").trim();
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
    scoreBadge.textContent = `Score: ${totalCorrect} / ${IOT_U2_QUIZ.length}`;
    const retryBtn = document.getElementById("retryWrongBtn");
    if (retryBtn) retryBtn.classList.toggle("is-hidden", totalWrong === 0);
  }

  if (startBtn && quizMount && startPanel) {
    startBtn.addEventListener("click", () => {
      scoreBadge.textContent = `In Progress (0 / ${IOT_U2_QUIZ.length})`;
      renderQuiz(false);
    });
  }
})();
