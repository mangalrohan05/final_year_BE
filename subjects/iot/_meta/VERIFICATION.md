# Internet of Things — Verification Log

All quantitative calculations in `subjects/iot/unit-1.html` and `subjects/iot/assets/unit1-interactive.js` were independently verified via Node.js.

## Unit 1 Verified Examples, Practice Problems & Quiz Numericals

| ID | Topic | Verified Inputs & Logic | Output Result | Status |
|---|---|---|---|---|
| `E2.1` | Edge Bandwidth Filtering vs. Raw Upload | `100` sensors × `50 Hz` × `200 B` (`1 MB/s` × `86,400s`) vs. `1 summary/min` (`1,440/day`) | Raw = **86.4 GB/day**, Edge = **28.8 MB/day** (**99.97% WAN saved**) | PASS |
| `E3.1` | Battery Life with Duty Cycling | `2,500 mAh × 0.85 = 2,125 mAh`; Always-on `30 mA` vs. `59s @ 0.02 mA + 1s @ 30 mA` | Always-on = **70.83 hrs (2.95 d)**; Duty-cycled = **4,089.16 hrs (170.38 d, 57.73× gain)** | PASS |
| `E5.1` | ADC Resolution & Conditioned Temp Sensor | 10-bit `5.0V` (`5/1024`), 12-bit `3.3V` (`3.3/4096`), Raw `512` (`0.10 V/°C`) | 10-bit = **4.88 mV**, 12-bit = **0.81 mV**; `512` = **2.50 V = 25.0 °C** | PASS |
| `P1–P5` | Practice Problems Numerical Checks | P1 `50×96×150B`; P2 `1000mAh / 1mA`; P3 `5.12V/1024×300`; P4 `2×180Hz`; P5 `240V×5A×4h` | `P1=720 KB`, `P2=1000h (41.67d)`, `P3=5mV / 1.50V`, `P4=360Hz`, `P5=1200W / 4.8kWh` | PASS |
| `Q26–Q33` | Quiz Numerical Set (8 Fresh Items) | Q26 bytes; Q27 batt; Q28 avg mA; Q29 12-bit; Q30 8-bit mV; Q31 count->V; Q32 Nyquist; Q33 edge% | `Q26=960 KB`, `Q27=4000 h`, `Q28=2 mA`, `Q29=4096`, `Q30=10 mV`, `Q31=2 V`, `Q32=8000 Hz`, `Q33=98%` | PASS |

## Unit 2 Verified Examples, Practice Problems & Quiz Numericals

| ID | Topic | Verified Inputs & Logic | Output Result | Status |
|---|---|---|---|---|
| `E1.1` | Motion & IMU Complementary Fusion | `atan2(0.5, 0.8660254)`; `0.98*(10 + 150*0.02) + 0.02*14`; `0.5 deg/s * 60 s` | Tilt = **30.00 deg**, Fused = **13.02 deg**, Unfused Drift = **30.0 deg** | PASS |
| `E2.1` | Environmental PT100 & Barometric Altitude | `100*(1 + 0.00385*80)`; `(1013.25 - 965.25) / 0.12 hPa/m` | PT100 = **130.8 ohm**; `48 hPa` drop = **400 m** (exact ICAO `407.5 m`) | PASS |
| `E3.1` | MQ Gas Divider, Heater & Nernst pH | `10k*(5-1)/1` vs `10k*(5-4)/4`; `2000 mAh / 160 mA`; `(7-4)*59.16 mV` | `R_0=40k`, `R_s=2.5k` (**0.0625**); Heater = **12.5 h**; pH 4 = **+177.48 mV** | PASS |
| `E4.1` | Ultrasonic Water Tank Level & Volume | `v=0.034 cm/us`, `RTT=5,000 us` in `200 cm` tank (`Area = 2 m^2`) | Air Gap = **85 cm**, Water = **115 cm (57.5%)**, Vol = **2,300 L** | PASS |
| `E5.1` | LDR Divider Dusk vs. Noon | `V_in=3.3V`, `R_fixed=10k`; `R_LDR=23k` (dusk) vs `1k` (noon) | Dusk = **1.00 V**, Noon = **3.00 V** | PASS |
| `E6.1` | Stepper Pulses, Servo PWM & DC Motor Avg | `1.8 deg` `1/8` microstep `90 deg`; Servo `1.5/20 ms`; DC `12V * 60%` | **1,600/rev** (`400` for `90 deg`); **7.5% duty**; **7.20 V** | PASS |
| `P1–P5` | Practice Problems Numerical Checks | P1 drift/fuse; P2 LM35/PT100; P3 `R_s`; P4 `RTT=2000us`; P5 stepper/DC | `30 deg / 20.2 deg`; `38.5 C / 138.5 ohm`; `20k`; `34 cm`; `48 steps / 6 V` | PASS |
| `Q26–Q33` | Quiz Numerical Set (8 Fresh Items) | Q26 comp; Q27 PT100 200C; Q28 baro; Q29 MQ hrs; Q30 sonic; Q31 LDR; Q32 step; Q33 servo | `Q26=31`, `Q27=177`, `Q28=300`, `Q29=10`, `Q30=51`, `Q31=2`, `Q32=800`, `Q33=10%` | PASS |

## Unit 3 Verified Examples, Practice Problems & Quiz Numericals

| ID | Topic | Verified Inputs & Logic | Output Result | Status |
|---|---|---|---|---|
| `E1.1` | 6LoWPAN Compression & 802.15.4 TX Time | IPv6+UDP `48 B -> 6 B`; `106 B` at `250 kbps` (`848 / 250000`) | Header = **87.5% saved** (`42/48`); 1-frame TX = **3.39 ms** | PASS |
| `E2.1` | Smart Gateway 24-Hr Offline Buffer | `50` nodes × `2,880 pkt/day` (`1/30s`) × `256 B` | `36,864,000 B` = **36.86 MB** (`35.16 MiB`) | PASS |
| `E3.1` | LoRaWAN EU868 1% Duty Cycle Compliance | `36,000 ms/hr` max airtime ÷ `60 ms` (SF7) vs. `1,500 ms` (SF12) | SF7 max = **600 pkt/hr**; SF12 max = **24 pkt/hr** (`150 s` gap) | PASS |
| `E4.1` | MQTT Persistent vs. HTTP POST Overhead | `100 × 32 B` (`3,200 B`) vs. `100 × 320 B` (`32,000 B`) | **90.0% bandwidth saved** (`10×` header shrinkage) | PASS |
| `E5.1` | Cellular M2M Fleet vs. Edge-Batched IoT | `1,000` meters: `500 B × 96/d × 30d` vs. `80 B × 24/d × 30d` | `1.44 GB/mo` -> `57.6 MB/mo` (**96.0% traffic saved**) | PASS |
| `P1–P5` | Practice Problems Numerical Checks | P1 6LoWPAN; P2 buf; P3 LoRa; P4 CoAP vs HTTP; P5 ZigBee | `42 B / 87.5%`; `1.44 MB`; `120 pkt/hr`; `90%`; `4 ms` | PASS |
| `Q26–Q33` | Quiz Numerical Set (8 Fresh Items) | IPv6 bits; 6LoWPAN%; buf MB; LoRa; BLE ms; MQTT B; CoAP%; M2M | `128`, `87.5%`, `4 MB`, `90`, `2 ms`, `2 B`, `90%`, `0.30 GB` | PASS |

## Unit 4 Verified Examples, Practice Problems & Quiz Numericals

| ID | Topic | Verified Inputs & Logic | Output Result | Status |
|---|---|---|---|---|
| `E1.1` | Arduino LED Resistor & 8-Bit PWM Duty | `(5.0 - 2.0)/0.015 A`; `analogWrite(9, 153)` (`153/255`) | `R_min = 200 Ω` (`220 Ω -> 13.64 mA`); **60.0% duty = 3.00 V** | PASS |
| `E2.1` | Arduino `analogRead(768)` & `pulseIn(1500 us)` | `768*(5/1024)`; `(0.034 * 1500)/2` | **3.75 V** (`75%` full scale); **25.5 cm** obstacle distance | PASS |
| `E3.1` | 5V-to-3.3V Raspberry Pi Level Divider | `5.0 * 3.3 / (2.2 + 3.3)` (`2.2k` top, `3.3k` bottom) | **3.00 V** safe HIGH logic level (`< 3.3 V`) | PASS |
| `E4.1` | RPi 30-Day Edge SQLite + Snapshot SD Storage | `8,640*200 B` (`1.728 MB/d`) + `24*500 KB` (`12 MB/d`) × 30 | `13.728 MB/day` × 30 = **411.84 MB** | PASS |
| `E5.1` | Python `ADS1115` Readout & Loop CPU Duty | `16,000 * 0.125 mV` (`4.096 V`); `10 ms / 10,000 ms` sleep | **2.00 V** input; **0.1% loop active duty** | PASS |
| `E6.1` | REST Polling Waste vs. Event-Driven POST | `43,200 req/d * 400 B` vs. `36 req/d * 400 B` | `17.28 MB/d -> 14.4 KB/d` (**99.92% bandwidth saved**) | PASS |
| `P1–P5` | Practice Problems Numerical Checks | P1 LED R; P2 `analogWrite(204)`; P3 RPi div; P4 ADS; P5 REST | `200 Ω`; `80% / 4.00 V`; `3.00 V`; `3.00 V`; `43.2 MB/day` | PASS |
| `Q26–Q33` | Quiz Numerical Set (8 Fresh Items) | max 8b; LED mA; PWM%; RPi V; div V; RPi KB/hr; REST code; poll% | `255`, `10 mA`, `20%`, `3.3 V`, `3.0 V`, `216 KB`, `201`, `95%` | PASS |

## Unit 5 Verified Examples, Practice Problems & Quiz Numericals

| ID | Topic | Verified Inputs & Logic | Output Result | Status |
|---|---|---|---|---|
| `E1.1` | SDN OpenFlow Setup Latency & Control Overhead | `2.5 ms + 0.4 ms`; `(128 B + 160 B) / (1,200 * 100 B)` | First Pkt = **2.9 ms** (steady `0.4 ms`); Control = **0.24%** | PASS |
| `E2.1` | Edge-Fog-Cloud XaaS Bandwidth Offload | Raw `50 * 400 KB/s * 86,400 s` vs. Fog `50 * 5 KB/s * 86,400 s` | `1,728.0 GB/day -> 21.6 GB/day` (**98.75% WAN saved**) | PASS |
| `E3.1` | Sleep Duty-Cycled Battery & QoS PDR | `2,400 mAh` usable; `24 mA` vs. `(1.5*24 + 58.5*0.02)/60` | Always = **100 h**; Duty = **3,874.09 h (161.42 d, 38.74x)**; PDR **99.5%** | PASS |
| `E4.1` | Structured Time-Series vs. Unstructured Media | `100*1440*150 B*30` vs. `100*12*250 KB*30` | Structured = **648.0 MB**; Unstructured = **9.00 GB** (**13.89x**) | PASS |
| `E5.1` | Industry 4.0 CNC Line OEE Calculation | Avail `400/500`, Perf `3600/4000`, Qual `3420/3600` | `0.80 * 0.90 * 0.95` = **68.4% OEE** (`95.0%` target avail) | PASS |
| `E6.1` | IIoT Predictive Financial ROI & Payback | `(27 h * 4,000) + 16,000 - 4,000 OpEx` vs. `30,000 CapEx` | Net = **USD 120,000/yr**; Payback = **3.0 months**; Y1 = **USD 90,000** | PASS |
| `P1–P5` | Practice Problems Numerical Checks | P1 SDN%; P2 Fog%; P3 Battery; P4 Struct MB; P5 OEE | `0.20%`; `98.0%`; `0.649 mA / 2,000 h`; `288.0 MB`; `64.8%` | PASS |
| `Q26–Q33` | Quiz Numerical Set (8 Fresh Items) | latency; ctrl%; fog%; I_avg; PDR; DB MB; OEE; ROI mo | `2.5 ms`, `0.2%`, `98%`, `1.19 mA`, `99.25%`, `36 MB`, `61.2%`, `5 months` | PASS |
