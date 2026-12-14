/* IRBD Unit 1 Interactive Quiz (33 Questions: 25 MCQs + 8 Numericals) */
(function () {
  "use strict";

  var UNIT1_QUIZ = [
    {
      type: "mcq",
      q: "1. Which statement captures the core difference between Information Retrieval (IR) and Data Retrieval (DR)?",
      hint: "Think SQL exact lookup vs. Google ranked documents.",
      options: [
        "IR retrieves ranked unstructured documents via partial/best-match; DR returns exact structured records deterministically",
        "IR works strictly on normalized SQL tables; DR searches unstructured HTML documents",
        "DR tolerates missing tuples better than IR tolerates irrelevant pages",
        "Both IR and DR only accept formal mathematical relational algebra queries"
      ],
      ans: 0,
      exp: "IR applies inductive best-match ranking on unstructured text, while DR executes deductive exact queries over structured schemas."
    },
    {
      type: "mcq",
      q: "2. A user wants 'automobile repair' but only types 'car fix', missing documents titled 'Automobile Maintenance'. Which IR trap occurred?",
      hint: "Two different words carrying the same meaning.",
      options: [
        "Polysemy",
        "Synonymy (Vocabulary Mismatch)",
        "Over-stemming",
        "IDF inversion"
      ],
      ans: 1,
      exp: "Synonymy lowers Recall because different terms ('car' vs 'automobile') represent the exact same concept."
    },
    {
      type: "mcq",
      q: "3. Searching 'Apple' returns both fruit orchards and laptop specs. This ambiguity problem is called:",
      hint: "One spelling, multiple distinct meanings.",
      options: [
        "Synonymy",
        "Polysemy",
        "Zipf skewness",
        "Term saturation"
      ],
      ans: 1,
      exp: "Polysemy (one term having multiple meanings) harms Precision by pulling unrelated topics into top results."
    },
    {
      type: "mcq",
      q: "4. Why is plain Accuracy NOT used to evaluate web search engines across 1 billion pages?",
      hint: "What happens if an engine returns zero documents when 999,999,990 are irrelevant?",
      options: [
        "Accuracy cannot handle binary classes",
        "Vast True Negatives inflate Accuracy near 100% even when Recall is 0%",
        "Precision and Recall cannot be calculated on large corpora",
        "Accuracy requires cosine similarity normalization"
      ],
      ans: 1,
      exp: "Class imbalance makes True Negatives dominate Accuracy; returning nothing looks 99.999% accurate while failing completely!"
    },
    {
      type: "mcq",
      q: "5. What does the 'Logical View of a Document' represent inside an IR system?",
      hint: "Raw physical bytes vs. canonical search representation.",
      options: [
        "The raw physical sector layout on an HDD platter",
        "The structured/normalized set of index terms and metadata extracted from raw full text",
        "Only encrypted checksums of PDFs",
        "SQL foreign-key links between tables"
      ],
      ans: 1,
      exp: "Text operations convert physical full text into a logical view (normalized index terms, weights, and document structure zones)."
    },
    {
      type: "mcq",
      q: "6. Which stage in text preprocessing transforms 'Studies' -> 'studi' WITHOUT looking up a dictionary?",
      hint: "Rule-based suffix stripping algorithm by Martin Porter.",
      options: [
        "Lemmatization",
        "Stemming (Porter Stemmer)",
        "Case-folding",
        "Stopword filtering"
      ],
      ans: 1,
      exp: "Stemming strips suffixes heuristically (fast, no lexicon), often yielding truncated non-words like 'studi'."
    },
    {
      type: "mcq",
      q: "7. Which preprocessing step correctly reduces irregular word 'better' -> 'good' using vocabulary + Part-of-Speech?",
      hint: "Dictionary-backed morphological normalization.",
      options: [
        "Porter Stemming",
        "Tokenization",
        "Lemmatization",
        "Zipf thresholding"
      ],
      ans: 2,
      exp: "Lemmatization uses a lexical dictionary and morphological analysis to return a valid canonical dictionary lemma."
    },
    {
      type: "mcq",
      q: "8. Why do modern search engines hesitate to drop stopwords completely before storing positional indexes?",
      hint: "Think about searching exact famous quotes like 'to be or not to be'.",
      options: [
        "Stopwords have the highest IDF scores",
        "Dropping stopwords destroys exact phrase queries ('to be or not to be', 'flights to Delhi')",
        "Stopwords are required for stemming to compile",
        "Heaps' Law forbids removing function words"
      ],
      ans: 1,
      exp: "If stopwords are deleted blindly, exact phrase/prepositional queries lose critical positional structure; modern systems index them and rely on low IDF."
    },
    {
      type: "mcq",
      q: "9. According to Luhn's Thesis & Zipf's Law, which words make the strongest discriminating index terms?",
      hint: "Not top-10 ultra-frequent words, not typos appearing once.",
      options: [
        "Rank #1-#10 ultra-frequent words (the, and, is)",
        "Middle-frequency terms falling between upper and lower Zipf cut-offs",
        "Single-character punctuation tokens",
        "Words that appear in 100% of documents"
      ],
      ans: 1,
      exp: "Medium-frequency content words (mainly nouns and noun groups) carry maximum topic resolution power."
    },
    {
      type: "mcq",
      q: "10. What does Heaps' Law (|V| = K * n^beta, with beta around 0.4-0.6) predict as total collection size n grows?",
      hint: "Does the unique dictionary grow faster than, equal to, or slower than n?",
      options: [
        "Vocabulary size shrinks to zero",
        "Vocabulary size grows sub-linearly (~square root of n), never stopping completely",
        "Every new word adds linearly at 100% rate",
        "Postings lists stay constant size"
      ],
      ans: 1,
      exp: "As more documents arrive, new unique words keep appearing, though at a slower sub-linear rate roughly proportional to sqrt(n)."
    },
    {
      type: "mcq",
      q: "11. In the Retrieval Process, which critical mistake causes zero-hit failures if committed during query execution?",
      hint: "Match the two pipelines in Fig 3.1!",
      options: [
        "Applying the same case-folding and stemmer to queries as to documents",
        "Skipping stemming/case-folding on the query when documents were indexed stemmed/lowercased",
        "Sorting postings lists by ascending docID",
        "Storing df inside the RAM lexicon"
      ],
      ans: 1,
      exp: "If documents are stemmed ('retriev') while queries stay raw ('retrieving'), dictionary lookup fails to find a match."
    },
    {
      type: "mcq",
      q: "12. Inside a Positional Inverted Index, why are postings lists kept sorted by ascending docID?",
      hint: "Think about intersecting two lists of size x and y.",
      options: [
        "To guarantee O(x + y) linear-time two-pointer merge intersection",
        "Because B-trees cannot store integers",
        "To make TF-IDF values negative",
        "To satisfy Boolean NOT queries in O(1)"
      ],
      ans: 0,
      exp: "Sorted postings allow merge-sort-style two-pointer intersection in O(x + y) instead of O(x * y) nested loops."
    },
    {
      type: "mcq",
      q: "13. In Baeza-Yates' Formal Characterization [D, Q, F, R(q_i, d_j)], what does component 'F' specify?",
      hint: "D=docs, Q=queries, R=ranking; what is F?",
      options: [
        "File format on disk (Parquet/CSV)",
        "The mathematical framework (e.g., Set Theory, Vector Algebra, or Probability) modeling D, Q & relationships",
        "Full-text stopword file list",
        "Feedback timeout threshold"
      ],
      ans: 1,
      exp: "F denotes the formal mathematical framework underlying representations D, Q and the similarity operator."
    },
    {
      type: "mcq",
      q: "14. Which statement is a MAJOR weakness of the Classical Boolean IR Model?",
      hint: "Feast or famine, no scores.",
      options: [
        "It cannot support exact AND/OR/NOT logic",
        "It produces a binary {0, 1} decision with zero partial matching and zero document ranking",
        "It suffers from keyword-stuffing inflation in TF-IDF",
        "It requires knowing relevant documents in advance"
      ],
      ans: 1,
      exp: "Classic Boolean offers no ranking gradation: a doc either satisfies the Boolean expression (1) or gets excluded completely (0)."
    },
    {
      type: "mcq",
      q: "15. In the Vector Space Model, why is Cosine Similarity preferred over raw unnormalized dot product (d . q)?",
      hint: "What happens if a long document repeats words 10x more often without changing topic?",
      options: [
        "Raw dot product is faster to compute only on small texts",
        "Cosine divides by ||d|| * ||q||, preventing long documents from unfairly beating concise matching documents",
        "Cosine drops IDF weights from the formula",
        "Dot product can only rank 2 documents at once"
      ],
      ans: 1,
      exp: "L2 normalization measures vector angle alignment rather than raw length magnitude."
    },
    {
      type: "mcq",
      q: "16. What happens to the IDF value log10(N / df) if a word appears in ALL N documents (df = N)?",
      hint: "log10(N / N) = log10(1) = ?",
      options: [
        "IDF becomes infinity",
        "IDF becomes 0, giving the word zero weight",
        "IDF doubles automatically",
        "Cosine similarity crashes with division by zero"
      ],
      ans: 1,
      exp: "Since N/N = 1 and log(1) = 0, a word present in every document carries zero discriminating value."
    },
    {
      type: "mcq",
      q: "17. What does Robertson's Probability Ranking Principle (PRP) state?",
      hint: "What order optimizes retrieval effectiveness?",
      options: [
        "Order documents alphabetically by title",
        "Ranking documents in decreasing order of estimated probability of relevance P(R | d, q) yields optimal retrieval",
        "Always return Boolean AND before OR",
        "Longer documents always have lower probability of relevance"
      ],
      ans: 1,
      exp: "The PRP justifies ranking by P(R | d_j, q) so expected effectiveness at every rank cutoff is maximized."
    },
    {
      type: "mcq",
      q: "18. Inside Okapi BM25, what is the exact role of hyperparameter k1 (typically ~1.2 to 2.0)?",
      hint: "Why doesn't repeating a keyword 100 times give 100x score in BM25?",
      options: [
        "Controls TF saturation so repeated occurrences yield diminishing returns",
        "Deletes stopwords from disk",
        "Sets document character encoding to UTF-8",
        "Computes exact positional phrase distance"
      ],
      ans: 0,
      exp: "Parameter k1 caps the term-frequency gain asymptotically below (k1 + 1), preventing keyword stuffing."
    },
    {
      type: "mcq",
      q: "19. What happens inside BM25 if document length normalization parameter b is set to b = 0?",
      hint: "Look at (1 - b + b * dl / avgdl) when b = 0.",
      options: [
        "Document length normalization is disabled completely",
        "Only the shortest document can ever score > 0",
        "IDF drops to zero",
        "Every query converts to Boolean NOT"
      ],
      ans: 0,
      exp: "When b = 0, (1 - 0 + 0) = 1, completely turning off document length penalty."
    },
    {
      type: "mcq",
      q: "20. In Marcia Bates' Berrypicking Model of the Information Access Process, what distinguishes it from classic IR?",
      hint: "Think about how a search changes AFTER seeing initial results.",
      options: [
        "Queries remain static forever from start to finish",
        "The user's information need and queries evolve dynamically across turns as new clues/snippets appear",
        "Only librarians can run queries",
        "Documents are retrieved strictly via SQL SELECT"
      ],
      ans: 1,
      exp: "Berrypicking recognizes that users gather 'berries' of insight along the way, iteratively reshaping both their queries and mental goal."
    },
    {
      type: "mcq",
      q: "21. What do Hearst's 'TileBars' display cleanly inside each search result item?",
      hint: "Think horizontal bars broken into passage segments.",
      options: [
        "PageRank inbound hyperlink counts only",
        "Relative document length plus query-term frequency & co-occurrence across internal document segments",
        "Database schema foreign keys",
        "User password encryption status"
      ],
      ans: 1,
      exp: "TileBars show document length, segment structure, and stacked term shading so users spot tight co-occurrence at a glance."
    },
    {
      type: "mcq",
      q: "22. Which UI feature automatically resolves polysemy (e.g., splitting 'Java' hits into OOP, Coffee, Island) on the results page?",
      hint: "Grouping search results automatically by shared theme.",
      options: [
        "Keyword-in-Context (KWIC) trimming",
        "Result Clustering (e.g., Scatter/Gather)",
        "Case-folding",
        "Inverted Index Merging"
      ],
      ans: 1,
      exp: "Clustering / Scatter-Gather partitions ambiguous result sets into topical groups users can explore cleanly."
    },
    {
      type: "mcq",
      q: "23. What does KWIC stand for in Search User Interfaces?",
      hint: "The bold snippet lines around matched query terms on Google.",
      options: [
        "Kernel Weight Index Cache",
        "Keyword-in-Context (query-biased result snippet)",
        "Keyed Word Intersection Check",
        "Knowledge Window Iteration Cycle"
      ],
      ans: 1,
      exp: "KWIC shows short excerpts framing matched query words in context so users assess relevance without opening the document."
    },
    {
      type: "mcq",
      q: "24. What is the main danger of Pseudo-Relevance Feedback (Blind PRF) compared to Explicit Feedback?",
      hint: "What if the initial top-k results are actually garbage (wrong topic)?",
      options: [
        "Users refuse to click top links",
        "If initial top-k hits are mostly irrelevant, blind query expansion amplifies off-topic noise ('query drift')",
        "PRF violates Boolean algebra axioms",
        "It deletes postings from RAM"
      ],
      ans: 1,
      exp: "Assuming top-k hits are relevant blindly fails severely whenever initial search results miss the user's true intent."
    },
    {
      type: "mcq",
      q: "25. In Rocchio Relevance Feedback: q_new = alpha*q0 + beta*mean(Dr) - gamma*mean(Dnr), how are beta and gamma typically weighted?",
      hint: "Positive relevant documents carry stronger signal than non-relevant noise.",
      options: [
        "beta is typically larger than gamma (e.g., beta=0.75, gamma=0.15)",
        "gamma is always 10x larger than beta",
        "alpha must be negative",
        "beta and gamma must both equal 0"
      ],
      ans: 0,
      exp: "Positive relevant examples cluster tightly around the topic (higher beta), whereas non-relevant examples scatter everywhere (smaller gamma)."
    },
    {
      type: "num",
      q: "26. (Numerical — Precision%) An engine returns 25 documents, of which 15 are truly relevant (out of 20 relevant in the whole corpus). What is the Precision in PERCENT (0-100)?",
      hint: "Precision = TP / Retrieved = 15 / 25.",
      ans: ["60", "60%", "60.0"],
      exp: "Precision = 15 / 25 = 0.60 = 60%."
    },
    {
      type: "num",
      q: "27. (Numerical — Recall%) Using the exact same query above (15 retrieved relevant out of 20 total relevant in corpus, 25 total returned), what is Recall in PERCENT?",
      hint: "Recall = TP / Total Relevant = 15 / 20.",
      ans: ["75", "75%", "75.0"],
      exp: "Recall = 15 / 20 = 0.75 = 75%."
    },
    {
      type: "num",
      q: "28. (Numerical — IDF Base-10) A collection has N = 10,000 documents. Term 'zookeeper' occurs in df = 100 documents. Compute log10(N / df).",
      hint: "log10(10000 / 100) = log10(100).",
      ans: ["2", "2.0"],
      exp: "N / df = 10,000 / 100 = 100 -> log10(100) = 2."
    },
    {
      type: "num",
      q: "29. (Numerical — Cosine Similarity) Given weighted vectors D = (3, 4) and Q = (4, 3), compute Cosine Similarity cos(D, Q) as a decimal.",
      hint: "Dot product = 3*4 + 4*3; divide by ||D||*||Q|| = 5*5.",
      ans: ["0.96", ".96", "0.9600"],
      exp: "(12 + 12) / (5 * 5) = 24 / 25 = 0.96."
    },
    {
      type: "num",
      q: "30. (Numerical — Unit-Length Vector) Using D = (0, 3, 4) and Q = (2, 1, 0) (so D.Q = 3, ||D|| = 5, ||Q|| = sqrt(5) ~ 2.2361), compute cos(D, Q) rounded to 2 decimal places.",
      hint: "3 / (5 * 2.2361) = 3 / 11.1803.",
      ans: ["0.27", ".27", "0.2683"],
      exp: "3 / (5 * sqrt(5)) = 0.2683... ~ 0.27."
    },
    {
      type: "num",
      q: "31. (Numerical — Average Precision) A query has exactly 2 relevant documents in the corpus, ranked by the search engine at positions #1 and #4. Calculate Average Precision (AP) as a decimal.",
      hint: "AP = (P@1 + P@4) / 2 = (1/1 + 2/4) / 2.",
      ans: ["0.75", ".75", "0.7500"],
      exp: "AP = (1.00 + 0.50) / 2 = 0.75."
    },
    {
      type: "num",
      q: "32. (Numerical — BM25 TF Ceiling) As raw term frequency tf approaches infinity (for dl = avgdl), what upper-bound limit does BM25's TF multiplier approach when k1 = 1.2?",
      hint: "Wait: limit of [tf * (k1 + 1)] / [tf + k1] as tf -> inf equals (k1 + 1).",
      ans: ["2.2", "2.20"],
      exp: "As tf -> infinity, tf / (tf + k1) -> 1, so the factor saturates strictly at k1 + 1 = 1.2 + 1 = 2.2."
    },
    {
      type: "num",
      q: "33. (Numerical — Jaccard Similarity) Document terms A = {hadoop, hdfs, spark} and Query B = {hdfs, spark, kafka, flume}. Compute Jaccard(A, B) = |A intersect B| / |A union B| as a decimal.",
      hint: "Intersection = {hdfs, spark} (size 2); Union size = 5.",
      ans: ["0.4", "0.40", ".4"],
      exp: "|A intersect B| = 2 and |A union B| = 5, so Jaccard(A, B) = 2 / 5 = 0.40."
    }
  ];

  if (window.StudyUnit) {
    window.StudyUnit.initPracticeReveal();
    window.StudyUnit.initCopyCode();
    window.StudyUnit.mountQuiz({
      questions: UNIT1_QUIZ,
      scoreBadgeId: "score-unit-1",
      namePrefix: "irbdu1q",
      idPrefix: "irbdu1",
      scoreMode: "count",
      checkLabel: "Check All Answers",
      resetLabel: "Restart Full Quiz",
      hintBtnText: "Show Hint",
      numPlaceholder: "Enter exact value..."
    });
  }
})();
