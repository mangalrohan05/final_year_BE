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

---

## Unit 2 Verified Examples & Practice / Quiz Calculations

| ID | Topic | Verified Inputs & Script Logic | Output Result | Status |
|---|---|---|---|---|
| `E1.1` | Amdahl's Law Speedup & Efficiency | Serial `s=0.08`, Nodes `P=32` (`1 / (0.08 + 0.92/32)`) | Speedup = **9.1954×**, Eff = **28.74%**, Ceiling = **12.50×** | PASS |
| `E2.1` | Cloud Egress Cost Shock | `50,000 GB/mo × 0.09 USD/GB` | **USD 4,500/mo** (`USD 54,000/yr`) | PASS |
| `E3.1` | Service Tiers Cost & FaaS Break-Even | IaaS (`219+320=539`), PaaS (`260`), FaaS (`1.80/1M`) at 2M & 200M | 2M = **USD 3.60**, 200M = **USD 360**, Crossover = **144.44M req/mo** | PASS |
| `E4.1` | Hybrid Cloud Bursting Economics | Base 20 Private (`24k`) + Burst 60 VMs × 360h × `0.18` (`3,888`) vs 80 Private (`96k`) | Hybrid = **USD 27,888/yr** vs Private = **USD 96,000/yr** (**70.95% saved**) | PASS |
| `P1–P5` | Practice Problems Numerical Checks | P1 Amdahl `s=0.1, P=16`; P2 `35000×0.085`; P3 `180/1.5`; P4 Burst `30k+2.4k vs 80k`; P5 Series `0.999×0.995` | `P1=6.4× (40%)`, `P2=USD 2,975/mo`, `P3=120M`, `P4=59.5% saved`, `P5=99.4005%` | PASS |
| `Q26–Q33` | Quiz Numerical Set (8 Fresh Items) | Q26 Amdahl `s=0.2,P=4`; Q27 egress; Q28 FaaS; Q29 crossover; Q30 burst; Q31 `0.99³`; Q32 pool; Q33 SLA diff | `Q26=2.5`, `Q27=1080`, `Q28=80`, `Q29=120`, `Q30=1800`, `Q31=97.03%`, `Q32=40%`, `Q33=473.04` | PASS |

---

## Unit 3 Verified Examples & Practice / Quiz Calculations

| ID | Topic | Verified Inputs & Script Logic | Output Result | Status |
|---|---|---|---|---|
| `E1.1` | Host Overcommit VM Capacity | `64 pCPUs × 3 = 192 vCPUs` (`48 VMs` @ 4 vCPU); RAM `512 - 24 = 488 GB` (`30 VMs` @ 16 GB) | Max Capacity = **30 VMs** (RAM-bound) | PASS |
| `E2.1` | Live Migration Transfer & Freeze Time | `32 GB` over `10 Gbps` @ 80% (`1 GB/s`); final dirty page burst `250 MB` (`0.25 GB`) | Bulk = **32 s**; Final Freeze = **250 ms** | PASS |
| `E3.1` | Thin Provisioning Pool Utilization | `20 TB` pool; 12 × `3 TB` Thin LUNs (`36 TB = 180%`); Phase A 40% (`14.4 TB`), Phase B 60% (`21.6 TB`) | Phase A = **72%** (safe); Phase B = **+1.6 TB Deficit** | PASS |
| `E4.1` | 3× Replication vs. `(10,4)` Erasure Coding | `1,000 TB` data: 3× (`3,000 TB`) vs. `(10+4)/10 = 1.4×` (`1,400 TB`) | Saves **1,600 TB** (**53.33%** less disk) | PASS |
| `E5.1` | Spot Compute + Archive Tier Savings | Compute `10×0.10×720` vs `3×0.10×720 + 7×0.03×720`; `100,000 GB` `0.023 -> 0.004` | Compute **49% saved** (`USD 367.20`); Storage **USD 1,900/mo saved** | PASS |
| `P1–P5` | Practice Problems Numerical Checks | P1 `min(48,32)`; P2 `32s/300ms`; P3 `160%/80%`; P4 `750TB`; P5 `2880->576` | `P1=32`, `P2=32s/300ms`, `P3=160%/80%`, `P4=750TB`, `P5=USD 2304 saved` | PASS |
| `Q26–Q33` | Quiz Numerical Set (8 Fresh Items) | Q26 CPU VMs; Q27 RAM VMs; Q28 freeze; Q29 sub%; Q30 EC%; Q31 3×rep; Q32 archive; Q33 IOPS MB/s | `Q26=12`, `Q27=15`, `Q28=200ms`, `Q29=400%`, `Q30=33.33%`, `Q31=1800TB`, `Q32=380`, `Q33=64 MB/s` | PASS |

---

## Unit 4 Verified Examples & Practice / Quiz Calculations

| ID | Topic | Verified Inputs & Script Logic | Output Result | Status |
|---|---|---|---|---|
| `E1.1` | Sequential SOA vs. Parallel ESB Latency | Hops `40, 65, 35 ms` + ESB `20 ms`; Seq `40+65+35+20` vs. Par `max(40,65,35)+20` | Seq = **160 ms**, Par = **85 ms** (**46.88%** reduction) | PASS |
| `E2.1` | Fixed Dynos vs. Metered Consumption PaaS | Fixed `4×50 = 200` vs. Base `36 + (3×4×30)×0.08 = 64.80` | Saves **USD 135.20/mo** (**67.6%**) | PASS |
| `E4.1` | SaaS Multi-Tenant Silo vs. Pool Cost | 1,000 tenants: Silo `1000×40 = 40,000` vs. Pool `4,200` (`4.20/tenant`) | Pool reduces infra cost by **89.5%** | PASS |
| `E5.1` | Payload Size: XML vs. JSON vs. Protobuf | `10^7` calls: `1200B -> 12GB`, `450B -> 4.5GB`, `110B -> 1.1GB` | gRPC cuts **90.83%** vs XML, **75.56%** vs JSON | PASS |
| `P1–P5` | Practice Problems Numerical Checks | P1 `165->85 (48.48%)`, P2 `150->50 (66.67%)`, P3 GM `85%`, P4 `3GB->0.75GB`, P5 `175+45=220` | `P1=85ms`, `P2=66.67%`, `P3=85%`, `P4=0.75GB`, `P5=USD 220` | PASS |
| `Q26–Q33` | Quiz Numerical Set (8 Fresh Items) | Q26 SOA par; Q27 metered; Q28 DO App; Q29 Pool unit; Q30 GM%; Q31 PB%; Q32 APIGW; Q33 Seat yr | `Q26=90`, `Q27=40`, `Q28=51`, `Q29=4`, `Q30=85%`, `Q31=80%`, `Q32=80`, `Q33=7200` | PASS |


---

## Unit 5 Verified Examples & Practice / Quiz Calculations

| ID | Topic | Verified Inputs & Script Logic | Output Result | Status |
|---|---|---|---|---|
| `E1.1` | SLA Error Budget & Credit Payout | 30-day (`43,200` min), `99.95%` SLA; `180` min outage -> `25%` credit on `USD 8,000` | Allowed = **21.6 min**, Actual = **99.5833%**, Credit = **USD 2,000**, Net = **USD 6,000** | PASS |
| `E2.1` | Stepped Hardware vs. Elastic Scaling | `40` fixed peak nodes vs. `(40×4 + 10×20)×30 = 10,800` node-hrs @ `USD 0.25/hr` | Fixed = **USD 7,200/mo**, Elastic = **USD 2,700/mo** (**62.5% savings**) | PASS |
| `E3.1` | Private vs. Public Break-Even Count | Private `USD 18,000/mo` vs. Public `0.15 × 720 = USD 108/VM-mo` | Break-even = **166.67 (167 VMs)**; at `250` VMs Private saves **33.33%** | PASS |
| `E5.1` | Enterprise PUE `2.0` vs. Cloud PUE `1.12` | `100 kW` IT PUE `2.0` (`0.40 t/MWh`) vs. `60 kW` consolidated PUE `1.12` (`0.15 t/MWh`) | Energy **1,752 -> 588.672 MWh** (**66.4% cut**); `CO2` **700.8 -> 88.30 t** (**87.4% cut**) | PASS |
| `P1–P5` | Practice Problems Numerical Checks | P1 `99.9%`; P2 zombie VMs+EBS; P3 break-even; P4 PUE `1.8->1.2`; P5 coal->hydro | `P1=43.2m / USD 4500`, `P2=USD 2300/mo (27600/yr)`, `P3=134 VMs`, `P4=1200 kW (75% cut)`, `P5=32.5 tCO2 (92.86%)` | PASS |
| `Q26–Q33` | Quiz Numerical Set (8 Fresh Items) | Q26 SLA min; Q27 credit net; Q28 elastic%; Q29 BE count; Q30 PUE; Q31 FinOps/yr; Q32 cooling USD; Q33 CUE | `Q26=43.2`, `Q27=8500`, `Q28=65%`, `Q29=120`, `Q30=1.2`, `Q31=15000`, `Q32=175200`, `Q33=0.4` | PASS |