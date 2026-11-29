# CNS Summary Chapter Audit & Discrepancy Log

Every item from `subjects/cns/unit-1.html` through `subjects/cns/unit-5.html` was audited via script against `_meta/VERIFICATION.md` and `_meta/COVERAGE.md`.

## 1. Cross-Unit Discrepancies & Resolutions
| Topic / Notation | Difference Observed Across Units | Resolution in `summary.html` |
|---|---|---|
| Asymmetric Key Symbols | Units 2, 4, 5 use `PU_A / PR_A`; Unit 3 uses `PU_A / PR_A` in formulas while referencing `KU_A / KR_A` in Overview and Part 7 hybrid formula | Summary displays `PU_A / PR_A` and states `(also denoted KU_A / KR_A in Unit 3)` |
| Network Key Scaling (`N = 500`) | Unit 1 Ex 1.1 contrasts `124,750` symmetric mesh keys vs. `1,000` asymmetric keys (`2N`); Unit 3 `E16` contrasts `124,750` vs. `500` KDC master keys (`N`) | Both verified counts match (`124,750`) cleanly under their stated models (`2N` asymmetric vs. `N` KDC) |
| SSL/TLS 1.0 vs. TLS 1.2 CBC Record (`E9`) | Classic SSL/TLS 1.0 omits explicit per-record IV (`229 B`); TLS 1.2 CBC prepends 16B explicit IV (`245 B`) | Summary prints both exact verified totals (`229 B / 245 B`) cleanly |
| Exam Bank Count | Unit 1 includes `9` scaffolds (`Q1`–`Q9`); Units 2, 3, 4, 5 each include `18` scaffolds (`81` total) | Summary includes all `81` scaffolds (`9 + 18 + 18 + 18 + 18`) |
| Topic Progress Tracking | Unit 1 omits per-topic `"Mark as done"` toggles; Units 2–5 use `13`, `12`, `12`, `11` checkboxes | Summary adds per-unit `"Mark Reviewed"` toggles (`U1`–`U5`) + Master Checklist |

## 2. Syllabus Gap Check
- **Result:** All syllabus phrases across Units 1–5 have dedicated complete sections in `subjects/cns/unit-1.html` through `unit-5.html`. No topic requires a `"needs detail page"` gap marker.
