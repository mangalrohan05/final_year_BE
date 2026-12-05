# Cloud Computing — Unit 1 Verification Log

All quantitative computations in `subjects/cc/unit-1.html` and `subjects/cc/assets/unit1-interactive.js` were independently verified via Node.js v24.20.0.

## Verified Examples & Practice / Quiz Calculations

| ID | Topic | Verified Inputs & Script Logic | Output Result | Status |
|---|---|---|---|---|
| `E1.1` | Fixed Cluster Utilization vs. Shared Utility | 20 servers × 24h = 480 server-hrs available; useful work = `(20×4) + (5×20) = 180` server-hrs | Utilization = **37.5%** (`300` server-hrs idle) | PASS |
| `E3.1` | 3-Year CapEx vs. OpEx TCO | On-prem: `50×4000 + 40000 + 3×(18000+42000)` vs. Cloud: `22×0.14×26280 + 36×2500` | On-prem = **USD 420,000**; Cloud = **USD 170,942.40** (**59.3% savings**) | PASS |
| `E3.2` | Diurnal Peak Elasticity Cost | Fixed: `40×24×0.20` vs. Elastic: `(40×4 + 10×20)×0.20` | Fixed **USD 192/day** vs. Elastic **USD 72/day** (**62.5% saved**) | PASS |
| `E4.1` | Multi-AZ Parallel Availability & SLA | Single AZ `A=0.999`; Dual parallel `1 - (1 - 0.999)^2` over `525,600` min/yr | Single = **525.60 min/yr**; Dual = **99.9999%** (**0.5256 min/yr**) | PASS |
| `E6.1` | Cloud Data Migration WAN Transfer Time | `60 TB` (`4.8e14 bits`) over `100 Mbps` @ 80% (`8e7 bps`) vs. `10 Gbps` @ 80% (`8e9 bps`) | 100 Mbps = **69.44 days** (`6,000,000 s`); 10 Gbps = **16.67 hrs** | PASS |
| `P1–P5` | Practice Problems Numerical Checks | P1 util `630/1920`, P2 `205000 - 115200`, P3 `525600×0.0005`, P4 `24TB/150Mbps`, P5 PUE `(45-7.2)/45` | `P1=32.81%`, `P2=USD 89,800`, `P3=262.8 min / 99.999975%`, `P4=355.56 hrs (14.81d)`, `P5=84%` | PASS |
| `Q26–Q33` | Quiz Numerical Set (8 Fresh Items) | Q26 util, Q27 elastic bill, Q28 99% SLA, Q29 dual AZ, Q30 10TB@1Gbps, Q31 5:1 consol., Q32 PUE, Q33 TCO | `Q26=25%`, `Q27=66`, `Q28=87.6h`, `Q29=99.99%`, `Q30=27.78h`, `Q31=80%`, `Q32=1.5`, `Q33=42000 (28%)` | PASS |
