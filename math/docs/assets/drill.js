/* Math for ML course: endless practice with step-by-step solutions (Persian UI)
 *
 *   <div class="drill" data-types="neg,order" data-goal="8"></div>
 *
 * Generates a random problem of one of the listed types, checks the answer,
 * then always shows the worked steps. "Mastery" = data-goal correct in a row.
 *
 * Types: neg, order, frac, pct, sq, sqrt, sub, sigma, mean, median, interp, abs, z,
 *        prop, wavg, log2, plogp, gini, ent (decision-tree math),
 *        prob, cond, dist, slope (probability, Bayes, distance, lines: upcoming ML topics)
 * Answers accept Persian or Latin digits, a Persian or Latin decimal point, "−" or "-", and a/b fractions.
 */
(function () {
  const M = "−";
  const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const pick = (a) => a[Math.floor(Math.random() * a.length)];
  const rnd = (n) => Math.round(n * 1000) / 1000;
  const s = (n) => { const r = rnd(n); return r < 0 ? M + Math.abs(r) : String(Object.is(r, -0) ? 0 : r); };
  const p = (n) => (n < 0 ? "(" + s(n) + ")" : s(n));
  const L = (t) => `<span class="l">${t}</span>`;
  const sub = (i) => `x<sub>${i}</sub>`;
  const list = (xs) => xs.map(s).join(", ");
  const xlist = (xs) => xs.map((v, i) => `${sub(i + 1)} = ${s(v)}`).join(" , ");

  function toNumber(str) {
    str = String(str).trim()
      .replace(/[۰-۹]/g, (d) => d.charCodeAt(0) - 1776)
      .replace(/[٠-٩]/g, (d) => d.charCodeAt(0) - 1632)
      .replace(/٫/g, ".").replace(/[−–]/g, "-").replace(/\s+/g, "").replace(/[٪%]/g, "");
    if (str === "") return NaN;
    if (/^-?\d+(\.\d+)?\/-?\d+(\.\d+)?$/.test(str)) { const [a, b] = str.split("/").map(Number); return a / b; }
    return Number(str);
  }

  const G = {
    neg() {
      const f = R(1, 4);
      if (f === 1) { const a = -R(2, 15), b = R(1, 15), ans = a + b; return { q: `${p(a)} + ${b}`, ans, st: `علامت‌ها فرق دارند: عدد کوچک‌تر را از بزرگ‌تر کم کن (${L(Math.max(-a, b) + " " + M + " " + Math.min(-a, b))}) و علامت عددی را بگذار که بزرگ‌تر است. جواب: ${L(s(ans))}` }; }
      if (f === 2) { const a = R(1, 9), b = R(a + 1, 20), ans = a - b; return { q: `${a} ${M} ${b}`, ans, st: `${b} از ${a} بزرگ‌تر است، پس جواب منفی است: ${L(b + " " + M + " " + a + " = " + (b - a))}، یعنی ${L(s(ans))}` }; }
      if (f === 3) { const a = R(-10, 10), b = R(1, 12), ans = a + b; return { q: `${p(a)} ${M} (${M}${b})`, ans, st: `کم کردنِ منفی یعنی اضافه کردن: ${L(p(a) + " + " + b + " = " + s(ans))}` }; }
      let a = R(2, 9) * pick([1, -1]), b = R(2, 9) * pick([1, -1]);
      if (a > 0 && b > 0) a = -a;
      const ans = a * b, same = (a < 0) === (b < 0);
      return { q: `${p(a)} × ${p(b)}`, ans, st: `علامت‌ها ${same ? "یکسان‌اند ← جواب مثبت" : "مختلف‌اند ← جواب منفی"}. ${L(Math.abs(a) + " × " + Math.abs(b) + " = " + Math.abs(ans))}، پس ${L(s(ans))}` };
    },
    order() {
      const f = R(1, 4);
      if (f === 1) { const a = R(1, 20), b = R(2, 9), c = R(2, 9), ans = a + b * c; return { q: `${a} + ${b} × ${c}`, ans, st: `اول ضرب: ${L(b + " × " + c + " = " + b * c)}. بعد جمع: ${L(a + " + " + b * c + " = " + ans)}` }; }
      if (f === 2) { const a = R(1, 12), b = R(1, 12), c = R(2, 6), ans = (a + b) * c; return { q: `(${a} + ${b}) × ${c}`, ans, st: `اول داخل پرانتز: ${L(a + " + " + b + " = " + (a + b))}. بعد ضرب: ${L((a + b) + " × " + c + " = " + ans)}` }; }
      if (f === 3) { const c = R(2, 6), k = R(2, 9), b = c * k, a = R(1, 20), ans = a - k; return { q: `${a} ${M} ${b} ÷ ${c}`, ans, st: `اول تقسیم: ${L(b + " ÷ " + c + " = " + k)}. بعد تفریق: ${L(a + " " + M + " " + k + " = " + s(ans))}` }; }
      const a = R(2, 6), b = R(1, 15), c = R(1, 15), ans = a * (b - c);
      return { q: `${a} × (${b} ${M} ${c})`, ans, st: `اول داخل پرانتز: ${L(b + " " + M + " " + c + " = " + s(b - c))}. بعد ضرب: ${L(a + " × " + p(b - c) + " = " + s(ans))}` };
    },
    frac() {
      const qd = pick([2, 4, 5, 8, 10, 20, 25]), pn = R(1, qd - 1), ans = pn / qd;
      return { q: `${pn}/${qd} = ?<small>به عدد اعشاری بنویسید</small>`, ans, tol: 0.001, st: `کسر یعنی تقسیم: ${L(pn + " ÷ " + qd + " = " + s(ans))}` };
    },
    pct() {
      const f = R(1, 3);
      if (f === 1) { const pc = pick([5, 10, 20, 25, 50, 75]), n = R(2, 20) * 20, ans = pc / 100 * n; return { q: `<span class="rtl">${pc}% از ${n}</span>`, ans, st: `درصد یعنی «از صد»: ${L(pc + "/100 × " + n + " = " + s(ans))}` }; }
      if (f === 2) { const b = pick([4, 5, 10, 20, 25, 50]), a = R(1, b - 1), ans = a / b * 100; return { q: `<span class="rtl">${a} از ${b} چند درصد است؟</span>`, ans, tol: 0.01, st: `اول کسر، بعد ضرب در 100: ${L(a + "/" + b + " = " + s(a / b) + " → × 100 = " + s(ans) + "%")}` }; }
      const d = pick([0.05, 0.16, 0.25, 0.4, 0.68, 0.75, 0.95, 0.997]), ans = d * 100;
      return { q: `${d} = ?%<small>عدد اعشاری را به درصد تبدیل کنید (فقط عدد را بنویسید)</small>`, ans, tol: 0.01, st: `ضرب در 100: ${L(d + " × 100 = " + s(ans) + "%")}` };
    },
    sq() {
      const f = R(1, 3);
      if (f === 1) { const k = R(2, 15), ans = k * k; return { q: `${k}²`, ans, st: `توان دو یعنی عدد ضرب در خودش: ${L(k + " × " + k + " = " + ans)}` }; }
      if (f === 2) { const k = R(2, 12), ans = k * k; return { q: `(${M}${k})²`, ans, st: `منفی ضرب در منفی مثبت است: ${L("(" + M + k + ") × (" + M + k + ") = " + ans)}. توان دو هیچ‌وقت منفی نمی‌شود.` }; }
      const m = R(20, 90), d = R(-12, 12) || 5, x = m + d, ans = d * d;
      return { q: `(${x} ${M} ${m})²`, ans, st: `اول داخل پرانتز: ${L(x + " " + M + " " + m + " = " + s(d))}. بعد توان دو: ${L(p(d) + "² = " + ans)}` };
    },
    sqrt() {
      if (R(1, 2) === 1) { const k = R(1, 15), n = k * k; return { q: `√${n}`, ans: k, st: `کدام عدد ضرب در خودش ${n} می‌شود؟ ${L(k + " × " + k + " = " + n)}، پس ${L("√" + n + " = " + k)}` }; }
      let n; do { n = R(2, 120); } while (Number.isInteger(Math.sqrt(n)));
      const lo = Math.floor(Math.sqrt(n)), ans = Math.sqrt(n);
      return { q: `√${n} ≈ ?<small>تا دو رقم اعشار (با ماشین‌حساب یا حدس و آزمایش)</small>`, ans, tol: 0.01, st: `${L(lo + "² = " + lo * lo)} و ${L((lo + 1) + "² = " + (lo + 1) * (lo + 1))}، پس جواب بین ${lo} و ${lo + 1} است: ${L("√" + n + " ≈ " + ans.toFixed(2))}` };
    },
    sub() {
      const xs = Array.from({ length: R(4, 5) }, () => R(1, 20)), i = R(1, xs.length);
      const f = R(1, 2);
      if (f === 1) return { q: `${xlist(xs)}<small>مقدار x<sub>${i}</sub> چند است؟</small>`, ans: xs[i - 1], st: `اندیس ${i} یعنی داده شمارهٔ ${i} (شمارش از 1): ${L(sub(i) + " = " + xs[i - 1])}` };
      const m = R(1, 15), ans = xs[i - 1] - m;
      return { q: `${xlist(xs)} , μ = ${m}<small>مقدار x<sub>${i}</sub> − μ چند است؟</small>`, ans, st: `${L(sub(i) + " = " + xs[i - 1])}، پس ${L(xs[i - 1] + " " + M + " " + m + " = " + s(ans))}` };
    },
    sigma() {
      const n = 4, xs = Array.from({ length: n }, () => R(1, 10)), f = R(1, 4), sum = xs.reduce((a, b) => a + b, 0);
      const S = (a, b) => `Σ<sub>i=${a}</sub><sup>${b}</sup>`;
      if (f === 1) return { q: `${xlist(xs)}<br>${S(1, n)} x<sub>i</sub> = ?`, ans: sum, st: `همه را جمع کن: ${L(xs.join(" + ") + " = " + sum)}` };
      if (f === 2) { const part = xs.slice(1).reduce((a, b) => a + b, 0); return { q: `${xlist(xs)}<br>${S(2, n)} x<sub>i</sub> = ?`, ans: part, st: `از i=2 تا i=${n}، یعنی x₁ حساب نمی‌شود: ${L(xs.slice(1).join(" + ") + " = " + part)}` }; }
      if (f === 3) { const sq = xs.reduce((a, b) => a + b * b, 0); return { q: `${xlist(xs)}<br>${S(1, n)} x<sub>i</sub>² = ?`, ans: sq, st: `اول هر کدام را به توان دو برسان، بعد جمع کن: ${L(xs.map((v) => v + "²").join(" + ") + " = " + xs.map((v) => v * v).join(" + ") + " = " + sq)}` }; }
      const c = R(2, 8), ans = sum - n * c;
      return { q: `${xlist(xs)}<br>${S(1, n)} (x<sub>i</sub> ${M} ${c}) = ?`, ans, st: `از هر کدام ${c} کم کن و جمع بزن: ${L(xs.map((v) => s(v - c)).join(" + ") + " = " + s(ans))}` };
    },
    mean() {
      const n = R(4, 6), xs = Array.from({ length: n }, () => R(1, 20)), sum = xs.reduce((a, b) => a + b, 0), ans = sum / n;
      return { q: `${list(xs)}<small>میانگین چند است؟ (تا دو رقم اعشار)</small>`, ans, tol: 0.01, st: `جمع: ${L(xs.join(" + ") + " = " + sum)}. تقسیم بر تعداد (${n}): ${L(sum + " ÷ " + n + " ≈ " + s(ans))}` };
    },
    median() {
      const n = R(5, 8), xs = Array.from({ length: n }, () => R(1, 30)), so = [...xs].sort((a, b) => a - b);
      const ans = n % 2 ? so[(n - 1) / 2] : (so[n / 2 - 1] + so[n / 2]) / 2;
      const how = n % 2 ? `n = ${n} فرد است؛ عدد شمارهٔ ${L("(" + n + "+1)/2 = " + (n + 1) / 2)}: ${L(s(ans))}` : `n = ${n} زوج است؛ میانگین دو عدد وسط (شمارهٔ ${n / 2} و ${n / 2 + 1}): ${L("(" + so[n / 2 - 1] + " + " + so[n / 2] + ")/2 = " + s(ans))}`;
      return { q: `${list(xs)}<small>میانه چند است؟</small>`, ans, st: `اول مرتب کن: ${L(list(so))}. ${how}` };
    },
    interp() {
      if (R(1, 2) === 1) {
        const a = R(0, 50), b = a + R(2, 40), f = pick([0.25, 0.5, 0.75]), ans = a + f * (b - a);
        return { q: `<span class="rtl">عددی که ${f} راه از ${a} به ${b} است</span>`, ans, tol: 0.001, st: `فاصله: ${L(b + " " + M + " " + a + " = " + (b - a))}. سهم ${f} از فاصله: ${L(f + " × " + (b - a) + " = " + s(f * (b - a)))}. به شروع اضافه کن: ${L(a + " + " + s(f * (b - a)) + " = " + s(ans))}` };
      }
      const n = R(5, 9), xs = Array.from({ length: n }, () => R(1, 60)).sort((a, b) => a - b), pp = pick([0.25, 0.75]);
      const h = (n - 1) * pp, i = Math.floor(h), fr = h - i, ans = i + 1 < n ? xs[i] + fr * (xs[i + 1] - xs[i]) : xs[i];
      const idx = xs.map((v, k) => `[${k}]=${v}`).join(" ");
      const st = fr === 0 ? `${L("h = (" + n + " " + M + " 1) × " + pp + " = " + h)} صحیح است، پس جواب همان ${L("x[" + h + "] = " + s(ans))} است (شمارش از صفر).`
        : `${L("h = (" + n + " " + M + " 1) × " + pp + " = " + h)}، یعنی بین ${L("x[" + i + "] = " + xs[i])} و ${L("x[" + (i + 1) + "] = " + xs[i + 1])}، به اندازهٔ ${fr} راه: ${L(xs[i] + " + " + fr + " × " + (xs[i + 1] - xs[i]) + " = " + s(ans))}`;
      return { q: `${list(xs)}<small>${pp === 0.25 ? "Q1" : "Q3"} با روش درون‌یابی: مکان h = (n − 1) × ${pp}، شمارش از صفر</small><small style="direction:ltr">${idx}</small>`, ans, tol: 0.001, st };
    },
    abs() {
      if (R(1, 2) === 1) { const a = R(-30, 30) || -7, ans = Math.abs(a); return { q: `|${s(a)}|`, ans, st: `قدر مطلق یعنی فاصله تا صفر؛ علامت را بردار: ${L("|" + s(a) + "| = " + ans)}` }; }
      const a = R(-20, 40), b = R(-20, 40), ans = Math.abs(a - b);
      return { q: `|${s(a)} ${M} ${p(b)}|<small>فاصلهٔ ${s(a)} تا ${s(b)} روی محور اعداد</small>`, ans, st: `اول داخل: ${L(s(a) + " " + M + " " + p(b) + " = " + s(a - b))}. بعد علامت را بردار: ${L(s(ans))}` };
    },
    z() {
      const sd = pick([2, 4, 5, 10]), k = pick([-3, -2.5, -2, -1.5, -1, -0.5, 0.5, 1, 1.5, 2, 2.5, 3]), m = R(20, 90), x = m + k * sd;
      return { q: `x = ${s(x)} , μ = ${m} , σ = ${sd}<br>z = (x ${M} μ) / σ = ?`, ans: k, tol: 0.001, st: `${L("x " + M + " μ = " + s(x) + " " + M + " " + m + " = " + s(x - m))}. تقسیم بر σ: ${L(s(x - m) + " ÷ " + sd + " = " + s(k))}. یعنی x ${Math.abs(k)} انحراف معیار ${k < 0 ? "پایین‌تر" : "بالاتر"} از میانگین است.` };
    },
    prop() {
      const a = R(0, 9), b = R(1, 9), n = a + b;
      if (R(1, 2) === 1) return { q: `<span class="rtl">${a} رکورد کلاس الف و ${b} رکورد کلاس ب.</span><br>p(<bdi>الف</bdi>) = ?`, ans: a / n, tol: 0.001, st: `سهم = تعداد ÷ کل: ${L(a + " ÷ (" + a + " + " + b + ") = " + a + "/" + n + " = " + s(a / n))}` };
      return { q: `<span class="rtl">سهم کلاس الف ${L(a + "/" + n)} است. احتمال «الف نبودن» = ?</span>`, ans: 1 - a / n, tol: 0.001, st: `جمع سهم‌ها همیشه 1 است: ${L("1 " + M + " " + a + "/" + n + " = " + b + "/" + n + " = " + s(1 - a / n))}` };
    },
    wavg() {
      const k = R(2, 3), ns = Array.from({ length: k }, () => R(1, 8)), vs = Array.from({ length: k }, () => pick([0, 0.25, 0.32, 0.4, 0.48, 0.5, 0.75, 0.918, 0.971, 1]));
      const N = ns.reduce((a, b) => a + b, 0), ans = ns.reduce((acc, n, i) => acc + n / N * vs[i], 0);
      return { q: `${ns.map((n, i) => `<span class="rtl">گره ${i + 1}: ${n} رکورد، مقدار ${vs[i]}</span>`).join("<br>")}<small>میانگین وزنی (وزن = سهم رکوردها) = ?</small>`, ans, tol: 0.002, st: `کل رکوردها ${L("N = " + ns.join(" + ") + " = " + N)}. ${L(ns.map((n, i) => n + "/" + N + " × " + vs[i]).join(" + ") + " ≈ " + ans.toFixed(3))}` };
    },
    log2() {
      const f = R(1, 3);
      if (f === 1) { const k = R(0, 7), x = 2 ** k; return { q: `log<sub>2</sub> ${x} = ?`, ans: k, st: `2 به توان چند می‌شود ${x}؟ ${L("2^" + k + " = " + x)}، پس جواب ${k}.` }; }
      if (f === 2) { const k = R(1, 4), d = 2 ** k; return { q: `log<sub>2</sub> (1/${d}) = ?`, ans: -k, st: `${L("1/" + d + " = 2^(" + M + k + ")")}، پس جواب ${L(s(-k))}. لگاریتم عدد کمتر از 1 منفی است.` }; }
      const [a, b] = pick([[3, 4], [1, 3], [2, 3], [3, 5], [2, 5], [5, 6], [3, 8], [5, 8]]), ans = Math.log2(a / b);
      return { q: `log<sub>2</sub> (${a}/${b}) ≈ ?<small>با ماشین‌حساب: log(x) ÷ log(2)، تا دو رقم اعشار</small>`, ans, tol: 0.01, st: `${L(a + "/" + b + " ≈ " + (a / b).toFixed(3))}. ${L("log(" + (a / b).toFixed(3) + ") ÷ log(2) ≈ " + ans.toFixed(3))}. منفی است چون ${a}/${b} کمتر از 1 است.` };
    },
    plogp() {
      const [a, b] = pick([[1, 2], [1, 4], [3, 4], [1, 8], [1, 3], [2, 3], [1, 5], [4, 5], [0, 5], [5, 5]]), p = a / b, ans = p > 0 ? -p * Math.log2(p) : 0;
      if (p === 0) return { q: `−(0/${b}) · log<sub>2</sub>(0/${b}) = ?`, ans: 0, st: `قرارداد: ${L("0 · log2 0 = 0")}. کلاسی که هیچ رکوردی ندارد چیزی به Entropy اضافه نمی‌کند.` };
      return { q: `−(${a}/${b}) · log<sub>2</sub>(${a}/${b}) = ?<small>تا دو رقم اعشار</small>`, ans, tol: 0.005, st: `${L("log2(" + a + "/" + b + ") ≈ " + Math.log2(p).toFixed(3))}. ضرب در ${a}/${b} و منفی: ${L(M + s(p) + " × (" + Math.log2(p).toFixed(3) + ") ≈ " + ans.toFixed(3))}` };
    },
    gini() {
      const a = R(0, 6), b = R(1, 6), n = a + b, ans = 1 - (a / n) ** 2 - (b / n) ** 2;
      return { q: `<span class="rtl">گره با ${a} رکورد کلاس 0 و ${b} رکورد کلاس 1</span><br>Gini = 1 − p<sub>0</sub>² − p<sub>1</sub>² = ?`, ans, tol: 0.005, st: `${L("p0 = " + a + "/" + n + ", p1 = " + b + "/" + n)}. ${L("1 " + M + " (" + a + "/" + n + ")² " + M + " (" + b + "/" + n + ")² = 1 " + M + " " + ((a * a + b * b)) + "/" + (n * n) + " ≈ " + ans.toFixed(3))}` };
    },
    ent() {
      const a = R(0, 6), b = R(1, 6), n = a + b, t = (x) => (x > 0 ? -(x / n) * Math.log2(x / n) : 0), ans = t(a) + t(b);
      return { q: `<span class="rtl">گره با ${a} رکورد کلاس 0 و ${b} رکورد کلاس 1</span><br>Entropy = −p<sub>0</sub>log<sub>2</sub>p<sub>0</sub> − p<sub>1</sub>log<sub>2</sub>p<sub>1</sub> = ?`, ans, tol: 0.005, st: `دو جمله را جدا حساب کن: ${L(t(a).toFixed(3) + " + " + t(b).toFixed(3) + " ≈ " + ans.toFixed(3))}${a === 0 ? ` (جملهٔ اول صفر است: ${L("0 · log 0 = 0")})` : ""}` };
    },
    prob() {
      const f = R(1, 4);
      if (f === 1) { const n = pick([20, 25, 30, 40, 50]), k = R(1, n - 1), ans = k / n; return { q: `<span class="rtl">در کلاسی با ${n} دانشجو، ${k} نفر خوابگاهی‌اند. یک نفر تصادفی انتخاب می‌شود.</span><br>P(خوابگاهی) = ?`, ans, tol: 0.001, st: `حالت‌های مطلوب ÷ همهٔ حالت‌ها: ${L(k + " ÷ " + n + " = " + s(ans))}` }; }
      if (f === 2) { const pr = pick([0.1, 0.15, 0.2, 0.25, 0.3, 0.35, 0.4, 0.6, 0.7, 0.85]), ans = 1 - pr; return { q: `<span class="rtl">احتمال اینکه سرویس دانشگاه دیر بیاید ${pr} است.</span><br>P(دیر نیاید) = ?`, ans, tol: 0.001, st: `متمم: ${L("1 " + M + " " + pr + " = " + s(ans))}. یا اتفاق می‌افتد یا نمی‌افتد، پس جمع دو احتمال 1 است.` }; }
      if (f === 3) { const k = R(1, 5), ans = k / 6; return { q: `<span class="rtl">یک تاس معمولی می‌اندازیم.</span><br>P(<bdi>عدد</bdi> ≤ ${k}) = ?`, ans, tol: 0.001, st: `حالت‌های مطلوب: ${L(Array.from({ length: k }, (_, i) => i + 1).join(", "))}، یعنی ${k} حالت از 6. ${L(k + "/6 ≈ " + s(ans))}` }; }
      const a = pick([0.2, 0.3, 0.4, 0.5, 0.6, 0.8]), b = pick([0.1, 0.2, 0.25, 0.5, 0.9]), ans = a * b;
      return { q: `<span class="rtl">احتمال باران ${L(a)} و احتمال قطعی برق ${L(b)} است، و این دو مستقل‌اند.</span><br>P(<bdi>باران و قطعی برق</bdi>) = ?`, ans, tol: 0.001, st: `برای دو پیشامد مستقل، «و» یعنی ضرب: ${L(a + " × " + b + " = " + s(ans))}` };
    },
    cond() {
      const a = R(5, 30), b = R(2, 20), c = R(2, 15), d = R(20, 80), f = R(1, 3);
      const tbl = `<span class="rtl">از ${a + b + c + d} ایمیل: «جایزه» و اسپم ${L(a)} · «جایزه» و عادی ${L(b)} · بدون «جایزه» و اسپم ${L(c)} · بدون «جایزه» و عادی ${L(d)}</span>`;
      if (f === 1) { const ans = a / (a + b); return { q: `${tbl}<br>P(<bdi>اسپم | «جایزه»</bdi>) = ?`, ans, tol: 0.005, st: `فقط ایمیل‌هایی که «جایزه» دارند: ${L(a + " + " + b + " = " + (a + b))}. از این‌ها ${a} اسپم‌اند: ${L(a + "/" + (a + b) + " ≈ " + ans.toFixed(3))}` }; }
      if (f === 2) { const ans = a / (a + c); return { q: `${tbl}<br>P(<bdi>«جایزه» | اسپم</bdi>) = ?`, ans, tol: 0.005, st: `فقط ایمیل‌های اسپم: ${L(a + " + " + c + " = " + (a + c))}. از این‌ها ${a} «جایزه» دارند: ${L(a + "/" + (a + c) + " ≈ " + ans.toFixed(3))}` }; }
      const pB = pick([0.1, 0.2, 0.25, 0.3, 0.4]), pAB = pick([0.5, 0.6, 0.7, 0.8, 0.9]), pAn = pick([0.05, 0.1, 0.2, 0.3]);
      const num = pAB * pB, den = num + pAn * (1 - pB), ans = num / den;
      return { q: `<span class="rtl">احتمال اسپم ${L(pB)} · احتمال «جایزه» در اسپم‌ها ${L(pAB)} · احتمال «جایزه» در ایمیل‌های عادی ${L(pAn)}</span><br>P(<bdi>اسپم | «جایزه»</bdi>) = ?<small>قاعدهٔ بیز</small>`, ans, tol: 0.005, st: `صورت: ${L(pAB + " × " + pB + " = " + s(num))}. مخرج: ${L(s(num) + " + " + pAn + " × " + s(1 - pB) + " = " + s(den))}. جواب: ${L(s(num) + " ÷ " + s(den) + " ≈ " + ans.toFixed(3))}` };
    },
    dist() {
      const f = R(1, 3), dim = f === 2 ? 3 : R(2, 3);
      const P = Array.from({ length: dim }, () => R(-5, 9)), Q = Array.from({ length: dim }, () => R(-5, 9));
      const d = P.map((v, i) => Q[i] - v), pt = (v) => "(" + v.map(s).join(", ") + ")";
      if (f === 3) { const ans = d.reduce((acc, x) => acc + Math.abs(x), 0); return { q: `A = ${pt(P)} , B = ${pt(Q)}<br><span class="rtl">فاصلهٔ منهتن = ?</span>`, ans, st: `قدر مطلق اختلاف هر مختصات را جمع کن: ${L(d.map((x) => "|" + s(x) + "|").join(" + ") + " = " + ans)}` }; }
      const sq = d.reduce((acc, x) => acc + x * x, 0), ans = Math.sqrt(sq);
      return { q: `A = ${pt(P)} , B = ${pt(Q)}<br><span class="rtl">فاصلهٔ اقلیدسی = ?</span><small>تا دو رقم اعشار</small>`, ans, tol: 0.01, st: `اختلاف‌ها: ${L(d.map(s).join(", "))}. مربع‌ها: ${L(d.map((x) => x * x).join(" + ") + " = " + sq)}. جذر: ${L("√" + sq + " ≈ " + ans.toFixed(2))}` };
    },
    slope() {
      const f = R(1, 3);
      if (f === 1) { const x1 = R(0, 6), x2 = x1 + R(1, 5), y1 = R(0, 20), y2 = R(0, 20), ans = (y2 - y1) / (x2 - x1); return { q: `(${x1}, ${y1}) , (${x2}, ${y2})<br><span class="rtl">شیب خطی که از این دو نقطه می‌گذرد = ?</span><small>تا دو رقم اعشار</small>`, ans, tol: 0.01, st: `شیب = تغییر y ÷ تغییر x: ${L("(" + y2 + " " + M + " " + y1 + ") / (" + x2 + " " + M + " " + x1 + ") = " + s(y2 - y1) + "/" + (x2 - x1) + " ≈ " + s(ans))}` }; }
      const a = R(2, 10), b = pick([0.5, 1, 1.5, 2, 2.5, 3, -0.5, -1]), x = R(1, 10), yhat = a + b * x;
      if (f === 2) return { q: `y = ${a} + ${p(b)}·x<br><span class="rtl">پیش‌بینی برای ${L("x = " + x)}</span>`, ans: yhat, tol: 0.001, st: `x را جای‌گذاری کن: ${L(a + " + " + p(b) + " × " + x + " = " + a + " + " + s(b * x) + " = " + s(yhat))}` };
      const y = Math.round(yhat + R(-4, 4)), ans = y - yhat;
      return { q: `y = ${a} + ${p(b)}·x<br><span class="rtl">نقطهٔ واقعی ${L("(" + x + ", " + y + ")")}. باقی‌مانده = واقعی − پیش‌بینی = ?</span>`, ans, tol: 0.001, st: `پیش‌بینی: ${L(a + " + " + p(b) + " × " + x + " = " + s(yhat))}. باقی‌مانده: ${L(y + " " + M + " " + p(yhat) + " = " + s(ans))}${ans > 0 ? " (نقطه بالای خط است)" : ans < 0 ? " (نقطه زیر خط است)" : " (نقطه روی خط است)"}` };
    },
  };

  const NAMES = { prob: "احتمال", cond: "احتمال شرطی و بیز", dist: "فاصله", slope: "خط و شیب", prop: "سهم و احتمال", wavg: "میانگین وزنی", log2: "لگاریتم پایه 2", plogp: "−p·log₂p", gini: "Gini", ent: "Entropy",  neg: "اعداد منفی", order: "ترتیب عملیات", frac: "کسر", pct: "درصد", sq: "توان دو", sqrt: "جذر", sub: "اندیس", sigma: "Σ", mean: "میانگین", median: "میانه", interp: "درون‌یابی", abs: "قدر مطلق", z: "نمرهٔ z" };

  document.querySelectorAll(".drill").forEach((box) => {
    const types = (box.dataset.types || "neg").split(",").map((t) => t.trim()).filter((t) => G[t]);
    const goal = Number(box.dataset.goal || 8);
    box.innerHTML =
      `<div class="dh"><span>تمرین بی‌پایان: ${types.map((t) => NAMES[t]).join("، ")}</span><span>پشت سر هم درست: <b class="streak">0</b> / ${goal} · کل: <span class="tot">0 از 0</span></span></div>` +
      `<div class="dq" aria-live="polite"></div>` +
      `<div class="da"><input type="text" inputmode="decimal" autocomplete="off" aria-label="جواب"><button type="button" class="btn primary chk">بررسی</button><button type="button" class="btn nxt">سؤال بعدی</button></div>` +
      `<div class="dsteps" hidden></div><div class="goal" hidden></div>`;
    const qEl = box.querySelector(".dq"), inp = box.querySelector("input"), chk = box.querySelector(".chk"), nxt = box.querySelector(".nxt");
    const stEl = box.querySelector(".dsteps"), goalEl = box.querySelector(".goal"), stkEl = box.querySelector(".streak"), totEl = box.querySelector(".tot");
    let cur = null, streak = 0, right = 0, total = 0, done = false;
    function next(initial) {
      cur = G[pick(types)]();
      qEl.innerHTML = cur.q;
      inp.value = ""; inp.disabled = false; chk.disabled = false;
      stEl.hidden = true; if (!initial) inp.focus({ preventScroll: true });
    }
    function check() {
      if (!cur || chk.disabled) return;
      const v = toNumber(inp.value);
      if (!Number.isFinite(v)) { stEl.hidden = false; stEl.className = "dsteps"; stEl.textContent = "یک عدد بنویسید (مثلاً 7، ‎-3، ‎0.75 یا 3/4)."; return; }
      const ok = Math.abs(v - cur.ans) <= (cur.tol ?? 1e-9) + 1e-9;
      total++; if (ok) { right++; streak++; } else streak = 0;
      stkEl.textContent = streak; totEl.textContent = `${right} از ${total}`;
      stEl.hidden = false; stEl.className = "dsteps " + (ok ? "good" : "bad");
      stEl.innerHTML = (ok ? "<strong>درست است.</strong> " : `<strong>هنوز نه.</strong> جواب: <span class="l">${s(cur.ans)}</span>. `) + cur.st;
      inp.disabled = true; chk.disabled = true; nxt.focus({ preventScroll: true });
      if (streak >= goal && !done) { done = true; goalEl.hidden = false; goalEl.textContent = `${goal} جواب درست پشت سر هم: این مهارت را دارید. می‌توانید ادامه دهید یا به بخش بعد بروید.`; }
    }
    chk.addEventListener("click", check);
    nxt.addEventListener("click", () => next(false));
    inp.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); if (chk.disabled) next(); else check(); } });
    next(true);
  });
})();
