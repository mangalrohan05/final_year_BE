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
