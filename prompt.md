# Study Site Content Generation Prompt (Reusable, Subject-Agnostic)

This file is the single source of truth for how every subject and unit on this study website is written and built. It is referenced by a short message; nothing subject-specific is stored here.

---

## 0. How to Invoke

New unit:

```
Follow /prompt.md.
Subject: <subject name>
Unit: <number and title>
Syllabus: <paste the unit syllabus exactly as given>
Examples file: <path to a verified-examples file, or "none">
Extra instructions: <anything unit-specific, or "none">
```

Resume an interrupted build:

```
Follow /prompt.md and resume <subject> Unit <n>.
```

Refine one part:

```
Follow /prompt.md section 6 and 7 and rebuild <subject> Unit <n> Part <x>. It is too shallow: <what is missing>.
```

---

## 1. Config (edit these defaults here, not in the invocation)

| Setting | Default |
|---|---|
| Exam model | Each answer carries 10 marks; numerical or applied questions may appear |
| Audience | Final-year B.E. student who knows nothing about the topic; teach from zero |
| Voice | Clear, impersonal, instructional. No first person ("I", "we"). Avoid addressing the reader as "you" outside Exam tip callouts |
| Theme | Dark by default, minimal and clean, with an optional light toggle. No heavy branding |
| Question bank size | At least 15 ten-mark questions per unit |
| Practice problems | At least 5 per unit where the subject is quantitative or procedural |
| Quiz | 25 MCQs plus 8 short numerical or short-answer questions, revealed only after pressing "Start Quiz" |
| Hosting | Static site on Vercel free tier. No paid services, no backend, no secrets in the repository |

---

## 2. Mission

Produce complete, exam-ready study pages that teach a unit from absolute zero to 10-mark answer level. The reader must be able to write a full 10-mark answer for any syllabus topic using only the page. Depth, correctness and completeness take priority over brevity.

---

## 3. Step 0: Inspect Before Writing

Before writing any content:

1. Read the repository tree, package/build files, routing, navigation, the subject index or registry, shared components, CSS tokens and any existing unit pages.
2. Detect the existing conventions: folder layout, file naming, component patterns, how subjects and units are registered, how progress is stored.
3. Reuse them exactly. Do not redesign, rename, migrate frameworks or restyle existing pages.
4. If a previous unit of any subject exists, mirror its structure, components and look.
5. If the subject does not exist yet, create it by copying the pattern of an existing subject, and register it everywhere subjects are listed (landing page, navigation, sitemap or manifest, search index if any).
6. If the project is empty, scaffold the default structure in section 4.

### Default structure (only when no convention exists)

```
/index.html                      subject list
/assets/                         shared css, js, icons
/subjects.json                   registry: slug, title, units[]
/<subject-slug>/index.html       unit list for the subject
/<subject-slug>/unit-<n>/
    index.html                   unit overview, roadmap, progress
    part-<nn>-<topic-slug>.html  one file per part
    question-bank.html
    cheat-sheet.html
    quiz.html
    _meta/PROGRESS.md            build checklist (section 13)
    _meta/VERIFICATION.md        verification log (section 8)
```

---

## 4. Step 1: Analyse the Syllabus

1. Split the syllabus text into individual topics. Every topic named in the syllabus must map to a visible heading on the site.
2. Detect the subject type (a subject may be hybrid) and apply the matching adaptation from section 5.
3. Identify prerequisites (earlier units, mathematics, background concepts). Create "Part 0: Prerequisite Refresher" when needed, with links back to earlier units rather than repetition.
4. Design a teaching order that builds understanding (foundations first), which may differ from syllabus order. State the new order on the unit overview page and note which syllabus line each part satisfies.
5. Write the plan into `_meta/PROGRESS.md` before generating content.

---

## 5. Subject-Type Adaptation

| Subject type | Examples | Required emphasis |
|---|---|---|
| Mathematical or numerical | Cryptography maths, data science, signals, probability, numerical methods | Definitions, formulas with every symbol explained, step-by-step solved numericals with verification, tabular methods, practice problems with hidden answers |
| Algorithmic or programming | Data structures, OS, DBMS, compilers, databases | Pseudocode and runnable code, dry-run trace tables, time and space complexity table, edge cases, common bugs, comparison of approaches |
| Conceptual or theoretical | Management, software engineering, ethics, networks theory | Precise definitions, comparison tables, classification trees, real-world cases, answer templates with headings to write |
| Architecture, protocol or hardware | IoT, networks, embedded systems, computer organisation | Layered architecture diagrams, sequence or timing diagrams, specification tables, protocol message flow, real deployments, device-level examples |
| Analysis or system design | Information retrieval, big data, ML | Pipelines and data-flow diagrams, metric formulas with worked calculations (e.g. precision/recall), case studies, trade-off tables |

For a hybrid subject, combine the requirements. A topic that mixes theory and calculation gets both the conceptual explanation and the solved numericals.

---

## 6. Teaching Standard (applies to every topic)

Every topic section contains the following, in this order. Skip an item only when it genuinely does not apply, and never skip items 1, 2, 7 and 9.

1. **In plain words:** 2 to 4 sentences with an everyday analogy, before any jargon.
2. **Formal definition:** exam-ready wording that can be copied into an answer.
3. **Key terms:** table of every term introduced, defined once.
4. **Diagram:** inline SVG, drawn properly with labelled boxes and arrows (section 11).
5. **Working, algorithm or process:** numbered steps.
6. **Formula or rule block:** highlighted, with every symbol explained and its units or domain.
7. **Solved examples:** the worked-example format below, with at least two per quantitative or procedural topic and at least one real-world or case example per conceptual topic.
8. **Advantages, limitations and failure modes:** including attacks, errors or trade-offs where relevant.
9. **Exam tip:** what the examiner expects, which diagram to draw, how the 10 marks are typically split.
10. **Common mistakes:** the specific errors students make on this topic.
11. **Summary or comparison table:** the topic condensed for revision.

### Worked-example format

Given, Method or formula, Step-by-step working (no skipped arithmetic, no "similarly"), Answer, Verification (a check that confirms the answer independently).

For non-numerical subjects the format is: Scenario, Concepts applied, Stepwise reasoning or trace, Result, Check against the definition.

### Depth rules

- Define every term before it is used. Assume no prior knowledge beyond the stated prerequisites.
- Never compress a syllabus topic into one paragraph. Each major topic should read like a full textbook section: explanation, derivation or reasoning, diagram, examples, pitfalls.
- Explain why, not only what: the motivation, the design reason, the intuition behind a formula.
- Include comparisons wherever the syllabus invites them (X vs Y tables).
- Use consistent notation across the whole subject and state it once in a notation box.
- No placeholders such as "etc.", "TODO", "lorem ipsum", "similar for the rest" or "left as an exercise" in teaching content.

---

## 7. Required Sections of Every Unit

1. **Unit overview:** syllabus mapping, teaching order, estimated study plan, progress tracker.
2. **Part 0 (if needed):** prerequisite refresher.
3. **Topic parts:** one part per major syllabus topic or tightly related group, following section 6.
4. **Question bank:** at least the configured number of likely 10-mark questions. Each has a collapsible model-answer scaffold: headings to write, diagram to draw, definitions and formulas to include, example to cite, and the typical mark split. Include both theory and numerical or applied questions.
5. **Cheat sheet:** one printable page with every formula, rule, comparison table and diagram thumbnail needed for last-minute revision.
6. **Quiz:** behind a "Start Quiz" button. The MCQs and short questions must use fresh data (not the solved examples). Provide hints, instant feedback, a full explanation per answer, a score summary and "retry wrong questions".
7. **Practice problems:** with answers hidden behind "Reveal".

---

## 8. Accuracy and Verification Protocol

Correctness is mandatory. A wrong worked example is worse than a missing one.

1. Every numerical result, trace, bit pattern, complexity claim or code output must be verified by running a script (Node or Python) or executing the code. Never rely on mental arithmetic.
2. Log each verified example in `_meta/VERIFICATION.md`: example id, inputs, script used, result, pass or fail. Fix every mismatch before publishing.
3. For factual claims (standards, dates, constants, specification values, defaults), confirm against an authoritative source (the standard document, official documentation, or a standard textbook). If a fact cannot be confirmed, do not state it. Do not invent figures, sources or citations.
4. If a derived value conflicts with a commonly published value, investigate and resolve it before use.
5. Programming examples must run. Include expected output.
6. Diagram content must match the text and the verified numbers.

### Supplied examples

If the invocation provides an examples file or inline verified examples, use those inputs and answers exactly, show full working, and still re-verify them by script. If a supplied answer fails verification, stop and report the discrepancy instead of silently changing it. When no examples are supplied, create your own, choose standard textbook-style inputs, and verify them as above.

---

## 9. Interactive Widgets (after all content is complete)

Add widgets only after every part is finished and verified. Choose widgets that match the subject: step-through simulators for algorithms and ciphers, calculators for formulas, parameter sliders for curves and distributions, protocol or packet-flow animators, flip-card revision decks. Each widget must be client-side only, keyboard accessible, and reuse the verified logic from the examples. Widgets are enhancements and never replace written content.

---

## 10. Scope Control

- Cover the stated syllabus completely. Add adjacent material only when needed to understand a syllabus topic, and label it "Background".
- Do not add topics the syllabus does not mention, except the Part 0 refresher and brief "Where this is used" notes.
- Do not change existing units or other subjects unless the invocation says so.

---

## 11. UI/UX Standard

- Match the existing theme. Default to a clean, minimal dark theme with high contrast, generous line height and a comfortable reading width. No decorative or heavily branded styling.
- Define colours, spacing and type as CSS variables so a light theme or a future restyle is a token change.
- Sticky sidebar table of contents with scroll-spy. Collapsible on mobile.
- Per-topic "Mark as done" checkbox, with unit and subject progress saved in `localStorage` and shown on the overview and subject pages.
- Distinct callout styles: In plain words, Remember, Exam tip, Common mistake, Check.
- Formula blocks and solved examples visually distinct. Solved examples collapsible and expanded by default.
- Tables scroll horizontally inside their own container on small screens. Layout is fully responsive.
- Mathematics in clean Unicode or a local or CDN-hosted renderer such as KaTeX. Code in monospace blocks with a copy button and syntax highlighting.
- Accessibility: semantic headings, labelled controls, keyboard navigation, sufficient contrast, descriptive alt text or ARIA labels for diagrams.
- Print-friendly styles so any part and the cheat sheet can be printed or saved to PDF.
- Fast: no heavy frameworks added solely for content; lazy-load anything non-essential.

### Diagrams

Draw every diagram as inline SVG with a consistent palette, readable labels, arrowheads and a caption. Use diagram types suited to the content: block diagrams, flowcharts, state machines, sequence diagrams, timing diagrams, layered architectures, trees, graphs, plots. Diagrams must be self-explanatory and simple enough that a student can redraw them in an exam in under two minutes. Do not use external image links for teaching diagrams.

---

## 12. Quality Bar (self-check on every part)

- Could a student with zero background write a full 10-mark answer from this part alone?
- Does every term appear with a definition before first use?
- Does every formula state what each symbol means?
- Is every numerical worked fully, verified by script and logged?
- Is there a diagram wherever a topic has structure, flow or architecture?
- Does the page contain an Exam tip and Common mistakes for each topic?
- Is anything vague, summarised away, or left implicit? If yes, expand it.

---

## 13. Workflow, Checkpoints and Resume

1. Work part by part. Write each part to its own file.
2. After finishing a part: verify its examples, update `_meta/PROGRESS.md` (status: not started, in progress, done, verified) and `_meta/VERIFICATION.md`, then report briefly what was built and continue.
3. If the session is interrupted, the next invocation reads `_meta/PROGRESS.md`, continues from the first incomplete part, and does not rewrite finished parts unless asked.
4. Do not stop after the first parts to ask for confirmation. Continue until the unit is complete unless blocked by a real ambiguity or a failed verification.
5. If the output limit is reached mid-part, save what exists, mark the part "in progress" with a note of what remains, and continue in the next response.

### Definition of Done

- Every syllabus topic has a corresponding, complete section.
- Every example is verified and logged; the verification log contains no failures.
- Question bank, cheat sheet, quiz and practice problems exist and are linked from the unit overview.
- Navigation, subject registry, landing page and progress tracking include the new unit or subject.
- The site builds and every link works.
- A final checklist lists each syllabus topic with the page that covers it, and every example id with its verification status.

---

## 14. Prohibited

- Redesigning or restyling existing pages without being asked.
- Inventing numbers, citations, standards or data.
- Shortening content to save effort, or leaving placeholder text.
- Skipping the verification step.
- Adding backend services, paid APIs, tracking scripts or secrets.
- Mixing subject-specific assumptions from one subject into another.
