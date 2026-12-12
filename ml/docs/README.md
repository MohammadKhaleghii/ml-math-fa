# ML Course Foundations: Learning Workspace (Persian)

Fourteen short lessons covering three sessions of the university Machine Learning course, from the slide decks in `sources/` (در نسخهٔ عمومی نیست): lessons 1–8 cover "Data Mining: Introduction" and "Fundamental Statistical Concepts"; lessons 9–14 cover "Decision Tree" (classification, evaluation, impurity, splits, overfitting, pruning). Everything is in Persian with English terms alongside. Each lesson has one skill, interactive exercises with instant feedback, a completion test, and a hand-written worksheet in [`../work/`](../work/).

Weak on math? Do the [math course](../../math/docs/README.md) alongside (math 9–11 are the decision-tree math). Start here: [Course roadmap](reference/roadmap.html) · [Mission](MISSION.md) · [Full corrected booklet](reference/booklet.html)

## Lessons

| # | Lesson | Worksheet | Companion reference |
| --- | --- | --- | --- |
| 1 | [From data to knowledge](lessons/0001-from-data-to-knowledge.html) | [lesson-01](../work/lesson-01.md) | [Glossary (fa/en)](reference/terms.html) |
| 2 | [The CRISP-DM process](lessons/0002-crisp-dm.html) | [lesson-02](../work/lesson-02.md) | [CRISP-DM sheet](reference/crisp-dm.html) |
| 3 | [Tasks: supervised vs unsupervised, overfitting](lessons/0003-data-mining-tasks.html) | [lesson-03](../work/lesson-03.md) | [Tasks sheet](reference/tasks.html) |
| 4 | [Association rules by hand](lessons/0004-association-rules.html) | [lesson-04](../work/lesson-04.md) | [Association sheet + calculator](reference/association.html) |
| 5 | [Center and spread](lessons/0005-center-and-spread.html) | [lesson-05](../work/lesson-05.md) | [Statistics formulas + calculator](reference/statistics.html) |
| 6 | [Normal distribution and z-scores](lessons/0006-normal-and-z.html) | [lesson-06](../work/lesson-06.md) | [Statistics formulas + calculator](reference/statistics.html) |
| 7 | [Quartiles and box plots](lessons/0007-quartiles-and-boxplots.html) | [lesson-07](../work/lesson-07.md) | [Box-plot sheet + calculator](reference/boxplot.html) |
| 8 | [Capstone and interleaved review](lessons/0008-review-and-capstone.html) | [lesson-08](../work/lesson-08.md) | [Slide errata](reference/errata.html) |
| 9 | [Classification and evaluation](lessons/0009-classification-and-evaluation.html) | [lesson-09](../work/lesson-09.md) | [Decision-tree sheet](reference/decision-tree.html) |
| 10 | [Decision-tree structure and Hunt's algorithm](lessons/0010-decision-tree-structure.html) | [lesson-10](../work/lesson-10.md) | [Decision-tree sheet](reference/decision-tree.html) |
| 11 | [Impurity measures: entropy, Gini, error](lessons/0011-impurity-measures.html) | [lesson-11](../work/lesson-11.md) | [Decision-tree sheet + calculators](reference/decision-tree.html) |
| 12 | [Choosing the best split](lessons/0012-choosing-the-best-split.html) | [lesson-12](../work/lesson-12.md) | [Decision-tree sheet + calculators](reference/decision-tree.html) |
| 13 | [Overfitting and pruning](lessons/0013-overfitting-and-pruning.html) | [lesson-13](../work/lesson-13.md) | [Decision-tree sheet](reference/decision-tree.html) |
| 14 | [Build a tree by hand (capstone)](lessons/0014-build-a-tree-by-hand.html) | [lesson-14](../work/lesson-14.md) | [Slide errata](reference/errata.html) |

**Mock exams** (timed, interleaved, worked solutions, review links): [Introduction, lessons 1–4](reference/exam-intro.html) · [Statistics, lessons 5–8](reference/exam-statistics.html) · [Decision tree, lessons 9–14](reference/exam-decision-tree.html)

**Optional Python track:** [notebooks](../notebooks/README.md) that redo each session's hand calculations with pandas and scikit-learn (Colab links inside).

**Progress:** lessons have a "finished" button and drill-mastery marks, saved in your browser; the roadmap shows a summary.

## Other files

| File / folder | What it is |
| --- | --- |
| [RESOURCES.md](RESOURCES.md) | Trusted sources (Han, Tan, Larose, CRISP-DM 1.0, NIST, OpenIntro, Google MLCC, scikit-learn), plus communities and gaps |
| [NOTES.md](NOTES.md) | Preferences, terminology conventions, open questions |
| [reference/booklet.html](reference/booklet.html) | All content of the first two decks on one page, corrected, with a box-plot calculator |
| [reference/decision-tree.html](reference/decision-tree.html) | Decision-tree formulas, split rules, worked numbers, pruning, algorithms, with impurity/split/threshold calculators |
| [reference/errata.html](reference/errata.html) | Every place the slides are wrong or need a caveat |
| [assets/](assets/) | Shared RTL stylesheet; quiz widgets (multiple choice, matching, numeric answers, checklists); stats calculator, box plot, normal curve, z-score; association-rule calculator; CRISP-DM diagram; decision-tree calculators (`tree.js`); mock-exam engine (`exam.js`); browser-stored progress (`progress.js`) |
| `learning-records/`, `GLOSSARY.md` | Created with the first real evidence of learning, not before |

A lesson is finished only when its completion test passes. Leave a day between lessons.
