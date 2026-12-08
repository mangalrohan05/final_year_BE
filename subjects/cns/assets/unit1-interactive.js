/* ==========================================================================
   CNS UNIT 1 — INTERACTIVE QUIZ ENGINE (33 Exam Questions)
   Decoupled from subjects/cns/unit-1.html into shared StudyUnit runner.
   ========================================================================== */
(function () {
  "use strict";

  const UNIT1_QUIZ = [
    {
      type: "mcq",
      q: "1. Which attack model grants the adversary an encryption oracle to encrypt any chosen plaintext and inspect its ciphertext?",
      options: ["Ciphertext-Only (COA)", "Known-Plaintext (KPA)", "Chosen-Plaintext (CPA)", "Traffic Analysis"],
      ans: 2,
      exp: "In a Chosen-Plaintext Attack (CPA), the attacker chooses arbitrary P and queries E_K(P), breaking deterministic modes like ECB."
    },
    {
      type: "mcq",
      q: "2. Why is Z₇ a finite field GF(7) while Z₆ is only a ring?",
      options: [
        "7 is odd and 6 is even",
        "7 is prime so every non-zero element satisfies gcd(a, 7) = 1 and has a multiplicative inverse",
        "Z₆ does not satisfy addition closure",
        "Z₇ has zero divisors"
      ],
      ans: 1,
      exp: "Zₙ is a field iff n is prime. In Z₆, 2×3 ≡ 0 (mod 6), so 2 and 3 have no inverses."
    },
    {
      type: "num",
      q: "3. (Numerical) Using Extended Euclid / modular arithmetic, find 11⁻¹ mod 26 (enter integer 0..25).",
      ans: ["19"],
      exp: "11 × 19 = 209 = 8×26 + 1 ≡ 1 (mod 26)."
    },
    {
      type: "num",
      q: "4. (Numerical) Compute Euler's totient φ(35).",
      ans: ["24"],
      exp: "Since 35 = 5 × 7 (distinct primes), φ(35) = (5 - 1)(7 - 1) = 4 × 6 = 24."
    },
    {
      type: "num",
      q: "5. (Numerical) Using Fermat's Little Theorem, find 3²⁰¹ mod 11.",
      ans: ["3"],
      exp: "3¹⁰ ≡ 1 (mod 11). Since 201 = 10×20 + 1, 3²⁰¹ ≡ (3¹⁰)²⁰ × 3¹ ≡ 3 (mod 11)."
    },
    {
      type: "mcq",
      q: "6. What is the key-validity requirement for a 2×2 Hill Cipher key matrix K over Z₂₆?",
      options: ["det(K) > 0", "gcd(det(K), 26) = 1", "K must be symmetric", "All entries must be prime"],
      ans: 1,
      exp: "Decryption uses K⁻¹ ≡ det(K)⁻¹ · adj(K) (mod 26), which exists iff gcd(det(K), 26) = 1."
    },
    {
      type: "mcq",
      q: "7. In a Feistel cipher, why does the round function F(R, K) NOT need to be invertible?",
      options: [
        "Because DES omits F during decryption",
        "Because XOR cancels F: [L ⊕ F(R,K)] ⊕ F(R,K) = L",
        "Because S-boxes are always invertible",
        "Because IP⁻¹ inverts F automatically"
      ],
      ans: 1,
      exp: "Feistel decryption feeds the identical right half into F and XORs again, canceling F algebraically."
    },
    {
      type: "mcq",
      q: "8. In DES, what are the block size, effective key size, number of rounds, and subkey size?",
      options: [
        "128-bit block, 128-bit key, 10 rounds, 64-bit subkey",
        "64-bit block, 56-bit effective key, 16 rounds, 48-bit subkey",
        "64-bit block, 64-bit effective key, 16 rounds, 32-bit subkey",
        "56-bit block, 64-bit key, 12 rounds, 48-bit subkey"
      ],
      ans: 1,
      exp: "DES processes 64-bit blocks across 16 rounds with 48-bit subkeys derived from a 56-bit effective key (8 parity bits dropped by PC-1)."
    },
    {
      type: "mcq",
      q: "9. In DES key schedule, how many total circular left shifts occur across all 16 rounds, and why?",
      options: [
        "16 shifts — half of 32 bits",
        "28 shifts (1,1,2,2,2,2,2,2,1,2,2,2,2,2,2,1) — returning 28-bit C₁₆, D₁₆ cleanly to C₀, D₀",
        "32 shifts — matching one DES half",
        "48 shifts — matching subkey width"
      ],
      ans: 1,
      exp: "4 rounds of 1-bit shift + 12 rounds of 2-bit shift = 28 total bits, matching the 28-bit width of C and D so C₁₆ = C₀."
    },
    {
      type: "mcq",
      q: "10. Why does Double DES fail to provide 2¹¹² security, and what is its actual Meet-in-the-Middle complexity?",
      options: [
        "DES is a group; effort is 2⁵⁶",
        "Meet-in-the-Middle reduces effort to ~2⁵⁷ encryptions/decryptions using 2⁵⁶ memory",
        "Double DES drops parity bits twice",
        "S-boxes cancel on the second pass"
      ],
      ans: 1,
      exp: "Computing E_K1(P) in a table (2⁵⁶) and probing D_K2(C) (2⁵⁶) finds matching X in ~2⁵⁷ total work."
    },
    {
      type: "mcq",
      q: "11. Why does Triple DES use Encrypt-Decrypt-Encrypt (E_K3(D_K2(E_K1(P)))) instead of EEE?",
      options: [
        "EDE runs twice as fast",
        "Setting K₁ = K₂ = K₃ cancels the middle two steps, giving backward compatibility with single DES",
        "EDE fixes the 64-bit Sweet32 limit",
        "EEE cannot decrypt in CBC mode"
      ],
      ans: 1,
      exp: "When K₁ = K₂ = K₃, D_K1(E_K1(P)) = P, leaving E_K1(P) — exact single-DES compatibility."
    },
    {
      type: "mcq",
      q: "12. Which mode of operation supports parallel encryption, parallel decryption, random access, and needs ONLY the forward cipher E?",
      options: ["ECB", "CBC", "OFB", "CTR (Counter Mode)"],
      ans: 3,
      exp: "CTR encrypts independent (Nonce || Counterᵢ) values using E only, enabling parallel encryption/decryption and random seek."
    },
    {
      type: "mcq",
      q: "13. In CBC mode, if 1 bit of ciphertext block Cᵢ flips during transmission, what happens on decryption?",
      options: [
        "Only that 1 bit flips in Pᵢ",
        "Pᵢ is completely scrambled AND the exact same bit position flips in Pᵢ₊₁",
        "All blocks from Pᵢ to end are lost",
        "Nothing changes"
      ],
      ans: 1,
      exp: "Corrupted Cᵢ scrambles D_K(Cᵢ) = Pᵢ completely and XORs that 1-bit error directly into Pᵢ₊₁ = D_K(Cᵢ₊₁) ⊕ Cᵢ."
    },
    {
      type: "num",
      q: "14. (Numerical) What is the maximum period (in bits) of a 5-stage LFSR with a primitive feedback polynomial?",
      ans: ["31"],
      exp: "Maximum period of an n-bit LFSR is 2ⁿ - 1 = 2⁵ - 1 = 31 (avoiding the all-zero lock state)."
    },
    {
      type: "num",
      q: "15. (Numerical) An attacker uses Berlekamp-Massey / linear algebra to recover all taps of an 8-bit LFSR. Minimum consecutive keystream bits needed?",
      ans: ["16"],
      exp: "Recovering an n-bit LFSR requires 2n consecutive known keystream bits: 2 × 8 = 16 bits."
    }
  ];

  if (window.StudyUnit) {
    window.StudyUnit.mountQuiz({
      questions: UNIT1_QUIZ,
      scoreBadgeId: "score-unit-1",
      namePrefix: "u1-q",
      idPrefix: "cnsu1",
      scoreMode: "pct",
      checkLabel: "Check All Answers",
      resetLabel: "Reset Quiz",
      startBadge: null,
      resetBadge: "Not Graded Yet",
      showRetry: true,
      showExpectedOnWrong: true,
      numPlaceholder: "Your answer..."
    });
  }
})();
