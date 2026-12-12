# Teacher Notes

## User preferences
- Asked for this course on 2026-12-09 because their math foundation is weak. It's a **separate** course (`math/`) holding only the math the `ml/` course uses. Every lesson has a "کجای دورهٔ یادگیری ماشین لازم است" box, and the `ml/` lessons link back here as prerequisites.
- **Persian**, RTL. Formulas stay left-to-right with standard notation. English (Latin) digits everywhere, prose included (user request, 2026-12-09). Wrap number runs inside Persian text in `<span class="l">` so they aren't reordered. Inputs still accept Persian digits.
- Full course written up front (same as the other courses).
- Mastery rule: 8 correct in a row in the endless practice widget (`assets/drill.js`). This is a course convention, not from a source.

- **Slides set topics, not examples** (user feedback, 2026-12-12). Lessons must teach on their own: every section's main worked example uses original data; slide examples appear only as a short note or exercise. Slide pointers are a small badge `<span class="sl">اسلاید N</span>` (CSS `.sl`), never prose like «طبق اسلاید N». Errata callouts stay, compact. All 25 lessons were rewritten this way; the decision-tree lessons share one dataset of 12 food-delivery orders (root: Distance ≤ 4.25).

## Teaching approach
- Assume nothing. Each rule comes with a picture (number line, area) or an everyday example before the symbol.
- Retrieval: each lesson opens with a short warm-up from earlier lessons (spacing and interleaving).
- After every attempt, show the worked steps, right or wrong. For a weak foundation, a wrong answer with no steps teaches nothing.

## Assumptions to confirm
- Starting level unknown. [reference/placement.html](reference/placement.html) tells the user which lessons to skip.
- Whether a pocket calculator is allowed in the exam. Lesson 3 teaches estimating square roots by hand, just in case.

## Observations
- Lesson ↔ ml mapping: 1 → ml 5, 8 · 2 → ml 4, 6, 9 · 3 → ml 5 · 4 → ml 4–6 · 5 → ml 5 · 6 → ml 5, 7 · 7 → ml 6, 7 · 8 → ml 5, 6, 8 · 9 → ml 9–13 · 10 → ml 11, 12 · 11 → ml 11, 12, 14.
- Lessons 12–15 (probability, conditional probability/Bayes, distance, line and slope) were written on 2026-12-12 ahead of the ML slides: the user asked to add "everything" suggested as complements. Mapping: 12 → Naive Bayes · 13 → Naive Bayes · 14 → k-NN, k-means · 15 → linear regression. When those decks arrive, check the lessons against the slides' notation and examples. Drill types: `prob`, `cond`, `dist`, `slope`.
- Lessons 9–11 were added on 2026-12-12 with the ML decision-tree deck (user asked to add it to both courses). New drill types: `prop`, `wavg`, `log2`, `plogp`, `gini`, `ent`. Lesson 11 embeds `assets/tree.js`, a copy of `ml/docs/assets/tree.js`; keep the two in sync.
- Placement test (2026-12-09): questions 1, 2, 3, 5 right, the rest wrong; see `learning-records/0001-placement-baseline.md`. Questions 1–16 cover lessons 1–8. On 2026-12-12 a part 2 was added (questions 17–30, two per lesson for lessons 9–15), so the placement test now covers lessons 1–15.
