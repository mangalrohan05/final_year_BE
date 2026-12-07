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
