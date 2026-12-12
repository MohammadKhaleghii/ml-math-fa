# نوت‌بوک‌های پایتون (اختیاری)

این نوت‌بوک‌ها همان محاسبه‌هایی را که در درس‌ها با دست انجام دادید، با پایتون تکرار می‌کنند: pandas و numpy برای آمار و قواعد انجمنی، و scikit-learn برای درخت تصمیم. داده‌ها **همان داده‌های درس‌ها** هستند، پس عددهای کد باید با جواب‌های دستی شما یکی باشد. هر جا فرق کند، یک `assert` خطا می‌دهد.

> **ترتیب درست:** اول درس و تمرین‌هایش را روی کاغذ تمام کنید، بعد نوت‌بوک را اجرا کنید. هدف این نیست که کد جای فهم را بگیرد؛ هدف این است که ببینید کتابخانه‌ها همان کاری را می‌کنند که شما با دست کردید، و دام‌هایشان را بشناسید (مثلاً `std` در numpy و pandas دو جواب متفاوت می‌دهد).

## فهرست

| نوت‌بوک | درس‌های همراه | چه چیزی |
| --- | --- | --- |
| [01-association-rules.ipynb](https://github.com/MohammadKhaleghii/ml-math-fa/blob/main/ml/notebooks/01-association-rules.ipynb) | [درس 4](../docs/lessons/0004-association-rules.html) | support، confidence و lift برای سفارش‌های بوفه؛ مجموعه‌های پرتکرار به روش Apriori |
| [02-descriptive-statistics.ipynb](https://github.com/MohammadKhaleghii/ml-math-fa/blob/main/ml/notebooks/02-descriptive-statistics.ipynb) | [درس 5](../docs/lessons/0005-center-and-spread.html)، [6](../docs/lessons/0006-normal-and-z.html)، [7](../docs/lessons/0007-quartiles-and-boxplots.html) | میانگین و میانه، واریانس جامعه و نمونه (`ddof`)، نمرهٔ z، چارک با دو روش، مرز پرت، نمودار جعبه‌ای |
| [04-decision-tree.ipynb](https://github.com/MohammadKhaleghii/ml-math-fa/blob/main/ml/notebooks/04-decision-tree.ipynb) | [درس 9](../docs/lessons/0009-classification-and-evaluation.html) و [11 تا 14](../docs/lessons/0012-choosing-the-best-split.html) | Entropy، Gini و gain با تابع خودمان؛ درخت scikit-learn روی 12 سفارش غذا؛ هرس؛ ماتریس درهم‌ریختگی |

شمارهٔ هر نوت‌بوک شمارهٔ فایل اسلاید جلسه است (جلسهٔ 3 هنوز فایلی ندارد).

## اجرا

**آسان‌ترین راه، Google Colab:** بالای هر نوت‌بوک دکمهٔ «Open in Colab» هست. بدون نصب چیزی، در مرورگر اجرا می‌شود (حساب گوگل لازم است).

**روی کامپیوتر خودتان:**

```bash
python3 -m venv .venv
source .venv/bin/activate          # Windows: .venv\Scripts\activate
pip install pandas numpy matplotlib scikit-learn jupyter
jupyter notebook ml/notebooks/
```

نوت‌بوک‌ها با Python 3.12، pandas 3.1 و scikit-learn 1.10 اجرا و بررسی شده‌اند. خروجی‌ها داخل فایل ذخیره شده‌اند، پس در GitHub بدون اجرا هم دیده می‌شوند.

## بعد از اجرا

هر نوت‌بوک در آخر یک تمرین دارد: دادهٔ خودتان را جایگزین کنید، اول با دست حساب کنید، بعد با کد چک کنید.
