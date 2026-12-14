/* Static Quick-Reference Formula Sheets (#6 Formula Drawer) */
window.SITE_FORMULA_SHEETS = {
    iot: [
      { t: "Battery Duty Cycle & Endurance (Unit 1 & 5)", b: "I_avg = (T_on * I_on + T_sleep * I_sleep) / T_cyc\nBattery_Life (h) = (Cap_mAh * Efficiency) / I_avg" },
      { t: "ADC Quantization, Ultrasonic & Stepper (Units 1–2)", b: "ADC_Step = V_ref / 2^n  |  V_in = Raw * ADC_Step\nUltrasonic Distance (cm) = (0.034 * RTT_us) / 2\nStepper Pulses = Angle / (Step_Deg / Microstep)" },
      { t: "Protocols & LoRaWAN Duty Cycle (Unit 3)", b: "Header_Savings% = ((Orig - Comp) / Orig) * 100\nLoRa EU868 1% Limit = 36,000 ms/hr -> Max Pkts = 36,000 / ToA_ms" },
      { t: "Arduino / RPi Electrical Safety (Unit 4)", b: "LED Resistor R_min = (Vs - Vf) / If\nRPi 3.3V Divider: V_out = V_in * R2 / (R1 + R2)\nPWM Duty% = (analogWrite_val / 255) * 100" },
      { t: "Industry 4.0 OEE, PDR & ROI Payback (Unit 5)", b: "OEE = Availability * Performance * Quality\nPDR% = 100 - Loss%  |  Payback (mo) = CapEx / Monthly_Net_Savings" }
    ],
    cns: [
      { t: "Modular & Classical Ciphers (Unit 1)", b: "Affine: C = (a*P + b) mod 26 [gcd(a, 26) = 1]\nHill Determinant: gcd(det(K), 26) = 1\nEuler Totient phi(p*q) = (p - 1)(q - 1)\nFermat: a^(p-1) = 1 (mod p)" },
      { t: "DES & AES Specs (Units 1–2)", b: "DES: 64-bit block, 56-bit key, 16 rounds, 48-bit subkeys\nAES-128 / 192 / 256: 128-bit block, 10 / 12 / 14 rounds" },
      { t: "RSA, Diffie-Hellman & ElGamal (Unit 2)", b: "RSA: e*d = 1 mod phi(n) | C = M^e mod n | M = C^d mod n\nDiffie-Hellman: K = (g^a mod p)^b mod p = g^(ab) mod p\nPairwise Keys without KDC = N*(N - 1) / 2" },
      { t: "Hashing, Birthday Bound & Signatures (Unit 3)", b: "Birthday Collision Work ~ 2^(n/2)\nDSA Sign: s = k^-1 * (H(M) + x*r) mod q\nDSA Verify: v = ((g^u1 * y^u2) mod p) mod q == r" },
      { t: "Authentication & OTP (Unit 5)", b: "HOTP(K, C) = Truncate(HMAC-SHA1(K, C)) mod 10^d\nTOTP Counter T = floor((UnixTime - T0) / 30)" }
    ],
    web_sql: [
      { t: "SQL Execution Order (Strict Engine Pipeline)", b: "1. FROM / JOIN (ON)  ->  2. WHERE  ->  3. GROUP BY  ->  4. HAVING\n5. WINDOW FUNCTIONS  ->  6. SELECT  ->  7. DISTINCT  ->  8. ORDER BY  ->  9. LIMIT" },
      { t: "Ranking Ties: 100, 90, 90, 80", b: "ROW_NUMBER() = 1, 2, 3, 4 (unique sequence)\nRANK()       = 1, 2, 2, 4 (skips rank 3)\nDENSE_RANK() = 1, 2, 2, 3 (zero gaps -> use for Nth Highest!)" },
      { t: "HTTP Status Codes & Caching Rules", b: "200 OK | 201 Created | 304 Not Modified (ETag valid)\n401 Unauthenticated | 403 Forbidden (No Role) | 409 Conflict\n429 Rate Limited | 502 Bad Gateway | 504 Gateway Timeout\nno-cache = local copy + server ETag check | no-store = ZERO caching" },
      { t: "Web Security & React Essentials", b: "IDOR Fix: WHERE id = @id AND owner_id = @tokenUserId\nXSS Defense: Escape output + HttpOnly Cookies + CSP\nReact Race Fix: useEffect cleanup return () => controller.abort()\nReflow-Free 60fps CSS: animate transform & opacity (GPU)" }
    ],
    irbd: [
      { t: "IR Evaluation & Accuracy Trap (Unit 1)", b: "Precision = TP / (TP + FP) | Recall = TP / (TP + FN)\nF1 = 2*P*R / (P + R) | AP = (1/m) * Sum(Precision@rank_k)\nAccuracy fails on imbalanced web corpora (TN inflates near 100%)" },
      { t: "TF-IDF & Vector Space Cosine (Unit 1)", b: "IDF_i = log10(N / df_i) | Weight w_ij = tf_ij * IDF_i\ncos(d, q) = (d . q) / (||d|| * ||q||)\nCosine normalizes doc length so long docs don't outscore concise ones" },
      { t: "Probabilistic BM25, Jaccard & Rocchio (Unit 1)", b: "BM25 TF Factor = tf*(k1+1) / (tf + k1*(1 - b + b*(dl/avgdl)))\nBIM Odds Weight = log( [p_i*(1 - q_i)] / [q_i*(1 - p_i)] )\nJaccard(A, B) = |A cap B| / |A cup B|\nRocchio = a*q0 + b*mean(Dr) - c*mean(Dnr)" },
      { t: "Big Data Sizing & Pipeline SLA (Unit 2)", b: "Bandwidth (B/s) = Events_per_sec * Avg_Event_Bytes\nDaily Raw (B/day) = Bandwidth * 86,400 s | Physical = Raw * Days * RF (3)\nCluster Scan Time = Total_Data / (Nodes * Single_Disk_Speed)\nReal Batch Time = (Data_GB / Throughput_GBs) * (1 + Skew_Overhead)" },
      { t: "HDFS Blocks, RAM Cost & Erasure Coding (Unit 3)", b: "Blocks = ceil(File_MB / 128 MB) | Last block uses exact remaining bytes\nPhysical Disk = File_Size * RF (3) | Hadoop 3 RS(6,3) = File_Size * 1.5\nNameNode RAM ~ 150B/file + 150B/block (~300B per tiny 1-block file)\nDead Timeout = 2*recheck(300s) + 10*heartbeat(3s) = 630 s (~10.5 min)" },
      { t: "MapReduce Splits, YARN Containers & Quorum (Unit 4)", b: "Mappers M = ceil(Data_MB / 128 MB) | Shuffle Fetches = M * R\nCombiner Savings% = ((Raw_Emit - Combined_Emit) / Raw_Emit) * 100\nNode Containers = min(floor(Alloc_RAM / Cont_RAM), floor(Alloc_vCPU / Cont_vCPU))\nCassandra Strong Consistency Quorum: R + W > RF" },
      { t: "Streams, Bloom Filters, Spark & Kafka (Unit 5)", b: "Bloom Optimal Hashes: k = (m / n) * ln(2) [ln2 ~ 0.693]\nBloom False Positive Rate: p ~ (1 - e^(-k*n/m))^k  |  False Negative = 0%\nKafka Consumer Group Max Parallelism = Partition Count P\nKafka Broker Retention Storage = Rate_MBs * 86,400 * Days * RF" }
    ]
};
