# Teacher Notes

## User preferences
- **The university course is Machine Learning, not Data Mining** (user correction, 2026-12-09). The first two decks are titled "Data Mining" but are taught in the ML class. The folder is `ml/`. Every lesson keeps the slides' content and adds a short "for machine learning" link to what comes later in the term (supervised/unsupervised, overfitting, train/test, evaluation, feature scaling).
- **Persian** for every lesson, reference sheet, and worksheet (requested 2026-12-09). This differs from the MCP, marketing, and LangGraph courses, which are in English. Keep the English term beside each Persian term the first time it appears, because the slides and sources are in English.
- Full course written up front (same as the other courses). Progress is still gated by each lesson's completion test.
- Beginner. Asked for explanations "precise enough that I can understand them", with sources.
- Workspace: `ml/docs/`. Slides in `ml/sources/`. Hand-written practice in `ml/work/`.

- **Math course:** the user's math foundation is weak (2026-12-09). A separate Persian course, [`math/`](../../math/docs/README.md), covers only the math used here. Lessons 4–14 open with a "پیش‌نیاز ریاضی" box linking to it. Recommended order is in `math/docs/reference/roadmap.html`.

- **Slides set topics, not examples** (user feedback, 2026-12-12). Lessons must teach on their own: every section's main worked example uses original data; slide examples appear only as a short note or exercise. Slide pointers are a small badge `<span class="sl">اسلاید N</span>` (CSS `.sl`), never prose like «طبق اسلاید N». Errata callouts stay, compact. All 25 lessons were rewritten this way; the decision-tree lessons share one dataset of 12 food-delivery orders (root: Distance ≤ 4.25).

- **Added 2026-12-12 (user: "add everything"):** three timed mock exams (`reference/exam-*.html`, `assets/exam.js`, results in localStorage `exam:ml:<file>`), browser progress tracking (`assets/progress.js`, key `progress:<course>`, shared with math/), and an optional Python track in `../notebooks/` (executed with pandas 3.1 / scikit-learn 1.10; Colab links assume the public repo `ml-math-fa`). The notebook caught that `min_samples_leaf=2` does not give lesson 14's 2-leaf tree; lesson 14 now says so.

## Terminology conventions (until GLOSSARY.md exists)
- **Data mining**: «داده‌کاوی». When it means only the middle step of KDD, say «مرحلهٔ کاوش».
- **Regression** = what Larose and slide 53 call **Estimation**. Always write «رگرسیون».
- **Population variance σ²** (÷n) vs **sample variance s²** (÷n−1): always say which.
- **Quartile methods**: «روش الف» = halves, median excluded when n is odd. «روش ب» = linear interpolation at (n−1)p (numpy/pandas/Excel QUARTILE.INC). Never give a quartile without naming the method.
- **Fence** («مرز پرت») = Q1 − 1.5·IQR or Q3 + 1.5·IQR. An **outlier** is a data point beyond a fence. Don't call the fence itself an outlier (slide 18 does).
- **Whisker end** = the most extreme data point inside the fences, not the fence.
- **Digits:** English (Latin) digits everywhere, prose included (user request, 2026-12-09). Inside Persian sentences, wrap any number run the bidi algorithm would reorder (list numbers like `2.`, ranges like `68–95–99.7`, dates, `a/b`) in `<span class="l">`. Converter used: a one-off script that also does this wrapping.

## Assumptions to confirm with the user
- The mission was inferred from the conversation: a university ML course, beginner, wants to understand the first two sessions. The course subject (ML) is confirmed; the rest is not yet.
- What the rest of the ML term covers. When new slides arrive, extend the roadmap in this same workspace (decision trees became lessons 9–14).
- **Deck 3 is missing.** The decision-tree file is named "4-Decision Tree", so there is probably a third deck the user hasn't sent. Ask for it; it may need lessons between 8 and 9 or after 14.
- Which quartile method the instructor accepts in the exam. The slides' own numbers (p. 20) match neither method.
- Whether they want a later Python/pandas track. It's out of scope for now.

## Observations
- The slides combine material from three books (Han; Tan et al.; Larose) without reconciling them. That's why there are two task lists (6 tasks vs 4) and "estimation" vs "regression". Lesson 3 reconciles them.
- The title slides carry a pasted-over instructor name. The underlying text shows another instructor's name, so the deck was reused from another course. This doesn't matter for teaching; just don't cite an instructor name.
- A full corrected study booklet (all content of both decks) is at [reference/booklet.html](reference/booklet.html). It was written before the course in the same session, and its numbers were checked by script.
- **Decision-tree deck (added 2026-12-12, user request "add it to both the math and AI courses").** Slide numbers cited = the number printed on the slide (PDF page + 1). Numbers in slides 30, 33, 34, 38–43, 48–49, 72–73 check out by script. Wrong: 24 (title), 25 (grouping c), 29 and 31 (wording), 70 and 90–93 (conclusions contradict own numbers), 94–99 (Sports counted as 5, car type treated as 2-way), 100–114 (A and B are branches of one split; impossible 1.228 and negative gains). The loan table (slide 23) has record 6 = No, Single, 60K, No. The math for these lessons is math lessons 9–11.
- Errors found in the slides: [reference/errata.html](reference/errata.html). Every lesson that touches one marks it with a «اصلاح» tag.
