# Machine Learning (course foundations) Resources

> قاعده: هر ادعای درس‌ها به یکی از این منابع یا به اسلایدهای درس برمی‌گردد. اسلایدها ملاک ترتیب و دامنهٔ مطالب‌اند، ولی جایی که با منبع معتبر نمی‌خوانند، منبع معتبر ملاک است (فهرست در [reference/errata.html](reference/errata.html)).

## Knowledge

### اسلایدهای درس (مبنا)
- جلسهٔ 1 درس یادگیری ماشین: Introduction (72 صفحه) (فقط در اختیار دانشجویان درس)
  مقدمه، KDD، کاربردها، CRISP-DM، وظایف، چالش‌ها، باورهای غلط، مثال‌ها. Use for: درس‌های 1 تا 4.
- جلسهٔ 2 درس یادگیری ماشین: Fundamental Statistical Concepts (29 صفحه) (فقط در اختیار دانشجویان درس)
  میانگین، واریانس، انحراف معیار، توزیع نرمال، چارک‌ها، نمودار جعبه‌ای. Use for: درس‌های 5 تا 7.
- جلسهٔ درخت تصمیم: Decision Tree (فایل «4-Decision Tree») (فقط در اختیار دانشجویان درس)
  طبقه‌بندی، ارزیابی، ساختار درخت، الگوریتم هانت، ناخالصی، انتخاب شکاف، بیش‌برازش، هرس، مثال‌های پایانی. شماره‌های صفحه در درس‌ها همان شمارهٔ گوشهٔ اسلاید است. Use for: درس‌های 9 تا 14.

### کتاب‌های مرجع درس
- [Han, Kamber, Pei — *Data Mining: Concepts and Techniques*, 3rd ed. (صفحهٔ رسمی و اسلایدهای نویسندگان)](https://hanj.cs.illinois.edu/bk3/)
  کتاب اصلی درس (اسلاید 3). فصل 1 = مقدمه، فصل 2 «Getting to Know Your Data» = همان آمار توصیفی و نمودار جعبه‌ای، فصل 6 = قواعد انجمنی. Use for: تعریف دقیق اصطلاحات، KDD، چارک و پرت. [اسلایدهای فصل‌ها](https://hanj.cs.illinois.edu/bk3/bk3_slidesindex.htm).
- [Tan, Steinbach, Karpatne, Kumar — *Introduction to Data Mining*, 2nd ed. (صفحهٔ نویسندگان)](https://www-users.cse.umn.edu/~kumar001/dmbook/index.php)
  منبع شکل‌های KDD (ص 20) و چهار وظیفه (ص 57) و جدول پنج تراکنش (ص 56). اسلایدهای فصل «Association Analysis: Basic Concepts and Algorithms» رایگان در همین صفحه است. Use for: support/confidence/lift و Apriori.
- [Larose & Larose — *Discovering Knowledge in Data*, 2nd ed. (Wiley, 2014; فهرست فصل 1 در O’Reilly)](https://www.oreilly.com/library/view/discovering-knowledge-in/9781118873571/c01.xhtml)
  منبع بخش CRISP-DM، «باورهای غلط» (بخش 1.5)، تعریف Berry & Linoff و نام «Estimation». Use for: درس‌های 2 و 3.

### درخت تصمیم
- [Tan, Steinbach, Kumar — *Introduction to Data Mining*, فصل 4: Classification (PDF رایگان نویسندگان)](https://www-users.cse.umn.edu/~kumar001/dmbook/ch4.pdf)
  منبع بیشتر اسلایدهای جلسهٔ درخت تصمیم: دادهٔ وام، الگوریتم هانت، Entropy و Gini، gain ratio، بیش‌برازش و هرس. **منبع اصلی درس‌های 10 تا 13.** [اسلایدهای فصل](https://www-users.cse.umn.edu/~kumar001/dmbook/slides/chap3_basic_classification.pdf) (ویرایش 2).
- [scikit-learn — Decision Trees (راهنمای کاربر)](https://scikit-learn.org/stable/modules/tree.html)
  معیارهای Gini و Entropy به شکل رسمی، CART، و هرس با `ccp_alpha`. Use for: درس‌های 12 و 13. [DecisionTreeClassifier](https://scikit-learn.org/stable/modules/generated/sklearn.tree.DecisionTreeClassifier.html) · [مثال هرس cost-complexity](https://scikit-learn.org/stable/auto_examples/tree/plot_cost_complexity_pruning.html).
- [Google — Decision Forests: Growing decision trees](https://developers.google.com/machine-learning/decision-forests/growing)
  ساختن حریصانهٔ درخت و انتخاب شکاف به زبان ساده. Use for: درس‌های 10 و 12. [واژه‌نامهٔ Decision Forests](https://developers.google.com/machine-learning/glossary/df).
- [Google MLCC — Accuracy, precision, recall](https://developers.google.com/machine-learning/crash-course/classification/accuracy-precision-recall)
  ماتریس درهم‌ریختگی و معیارها، با نسخهٔ فارسی گوگل ([fa](https://developers.google.com/machine-learning/crash-course/classification/accuracy?hl=fa)). Use for: درس 9.

### پل به یادگیری ماشین
- [Google Machine Learning Crash Course — Overfitting: Dividing the original dataset](https://developers.google.com/machine-learning/crash-course/overfitting/dividing-datasets)
  دورهٔ رسمی و رایگان گوگل. تقسیم داده به آموزش، اعتبارسنجی و آزمون؛ نشانه‌های بیش‌برازش. Use for: درس 3 و هر جا «دادهٔ دیده‌نشده» مطرح است. بقیهٔ این دوره منبع خوبی برای جلسه‌های بعد درس یادگیری ماشین است.
- [Google MLCC — The peril of overfitting](https://developers.google.com/machine-learning/crash-course/generalization/peril-of-overfitting)
  بیش‌برازش با شکل و مثال. Use for: درس 3.

### استانداردها و مقاله‌های اصلی
- [Chapman et al. — *CRISP-DM 1.0: Step-by-step data mining guide* (2000), PDF](https://s2.smu.edu/tfomby/eco5385_eco6380/data/SPSS/CRISPWP-0800%20Data%20Mining%20Standards.pdf)
  سند اصلی CRISP-DM با کارها و خروجی‌های هر مرحله. Use for: درس 2. [معرفی در ویکی‌پدیا](https://en.wikipedia.org/wiki/Cross-industry_standard_process_for_data_mining).
- [Agrawal & Srikant — *Fast Algorithms for Mining Association Rules* (VLDB 1994)](https://vldb.org/conf/1994/P487.PDF)
  مقالهٔ اصلی Apriori و تعریف support و confidence. Use for: درس 4 (فقط بخش 1 و 2 برای تازه‌کار).

### آمار توصیفی
- [NIST/SEMATECH e-Handbook of Statistical Methods — Box Plot](https://itl.nist.gov/div898/handbook/eda/section3/boxplot.htm)
  مرجع دولتی آمریکا؛ تعریف نمودار جعبه‌ای و مرزهای پرت. Use for: درس 7. **منبع اصلی درس 7.**
- [NIST — Measures of Scale](https://itl.nist.gov/div898/handbook/eda/section3/eda356.htm)
  واریانس، انحراف معیار، IQR و اینکه کدام برای چه داده‌ای مناسب است. Use for: درس 5.
- [NIST — Percentiles](https://itl.nist.gov/div898/handbook/prc/section2/prc262.htm)
  می‌گوید روش واحدی برای محاسبهٔ صدک وجود ندارد و به Hyndman & Fan (1996) ارجاع می‌دهد. Use for: چرا چارک‌ها با روش‌های مختلف فرق می‌کنند (درس 7).
- [NumPy — `numpy.percentile`](https://numpy.org/doc/stable/reference/generated/numpy.percentile.html)
  روش پیش‌فرض `linear` (روش 7 Hyndman & Fan) = «روش ب» این دوره. Use for: درس 7.
- [OpenIntro Statistics, 4th ed. (رایگان، CC BY-SA)](https://openintro.org/book/os/)
  کتاب درسی آزاد و خوش‌خوان؛ فصل 2 (Summarizing data) و بخش 4.1 (Normal distribution). Use for: درس‌های 5 تا 7 به زبان ساده.
- [OpenStax Introductory Statistics — 2.4 Box Plots](https://openstax.org/books/introductory-statistics/pages/2-4-box-plots)
  توضیح گام‌به‌گام نمودار جعبه‌ای برای تازه‌کار. Use for: درس 7.
- [Penn State STAT 500 — The Empirical Rule](https://online.stat.psu.edu/stat500/book/export/html/507)
  قاعدهٔ 68–95–99.7. Use for: درس 6.

### راستی‌آزمایی نکته‌های اسلاید
- [Electronic Design — “Drowning in Information But Starved for Knowledge”](https://www.electronicdesign.com/blog/drowning-information-starved-knowledge)
  جملهٔ نِیسبیت از کتاب *Megatrends* سال **1982** است (اسلاید 15 نوشته 1984).
- [The Register (2006) — داستان پوشک و آبجو](https://www.theregister.com/2006/08/15/beer_diapers/) و [TDWI (2016)](https://tdwi.org/Articles/2016/11/15/Beer-and-Diapers-Impossible-Correlation.aspx)
  ریشه و میزان واقعی بودن مثال معروف اسلاید 55.

## Wisdom (Communities)
- [Cross Validated (stats.stackexchange.com)](https://stats.stackexchange.com/)
  پرسش‌وپاسخ آمار و یادگیری ماشین با نظارت جدی. Use for: سؤال‌های مفهومی مثل «چرا n−1؟» یا «کدام روش چارک؟».
- [Kaggle Learn و Discussions](https://www.kaggle.com/learn)
  تمرین روی داده‌های واقعی و دیدن کار دیگران. Use for: بعد از این دوره، وقتی برنامه‌نویسی را شروع کردید.
- هم‌کلاسی‌ها و ساعت رفع اشکال استاد درس
  Use for: اینکه استاد کدام روش چارک را در امتحان می‌پذیرد، و هر چیزی که به سلیقهٔ درس بستگی دارد.

## Gaps
- منبع فارسی معتبر و رایگان پیدا نشد که هم‌سطح منابع بالا باشد؛ برای همین درس‌ها خودشان فارسی‌اند و منابع انگلیسی‌اند.
- جلسهٔ سوم درس (فایل «3-…») هنوز نرسیده است؛ فایل درخت تصمیم شمارهٔ 4 دارد.
- متن کامل بخش «Fallacies» کتاب Larose در دسترس آزاد نیست؛ شش باور غلط از اسلایدهای درس (ص 64 تا 66) آمده است.
