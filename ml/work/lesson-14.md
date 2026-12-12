# برگهٔ تمرین درس 14: ساختن یک درخت با دست

> درس: [0014](../docs/lessons/0014-build-a-tree-by-hand.html). داده: اسلاید 94 جلسهٔ Decision Tree.

| ID | جنسیت | نوع خودرو | سایز پیراهن | کلاس |
| --- | --- | --- | --- | --- |
| 1 | M | Family | Small | C0 |
| 2 | M | Sports | Medium | C0 |
| 3 | F | Sports | Large | C0 |
| 4 | F | Family | Small | C0 |
| 5 | F | Sports | Medium | C1 |
| 6 | M | Family | Large | C1 |
| 7 | F | Luxury | Small | C1 |
| 8 | M | Luxury | Medium | C1 |
| 9 | F | Sports | Large | C1 |
| 10 | M | Luxury | Extra Large | C0 |

## ریشه
Gini والد = …

| ویژگی | فرزندها (C0 / C1) | Gini وزنی |
| --- | --- | --- |
| جنسیت | M: … · F: … | |
| نوع خودرو (سه‌شاخه) | Family: … · Sports: … · Luxury: … | |
| سایز پیراهن (چهارشاخه) | Small: … · Medium: … · Large: … · XL: … | |

- با Gini کدام برنده است؟ …
- Split info و gain ratio (با Entropy) برای نوع خودرو و سایز پیراهن: …
- با gain ratio کدام برنده است؟ چرا فرق می‌کند؟ …

## سطح دوم
ریشه را انتخاب کنید و یکی از فرزندهای ناخالص را بشکافید. درخت را بکشید.

## نقد
- خطای آموزش درخت شما: …
- با 10 رکورد، به این درخت اعتماد می‌کنید؟ چه چیزی لازم است تا بفهمید؟ …
- (چک: اسلایدهای 96 تا 99 را با جواب‌های خودتان مقایسه کنید؛ [فهرست اصلاحات](../docs/reference/errata.html))
