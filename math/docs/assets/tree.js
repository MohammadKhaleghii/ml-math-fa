/* Machine Learning course (foundations): decision-tree calculators (Persian UI)
 *
 * 1) Impurity of one node:
 *   <div class="widget" data-widget="impurity" data-counts="1, 5"></div>
 *   Class counts (2 or more classes). Shows p, p², −p·log2 p per class, then
 *   Entropy = −Σ p·log2 p, Gini = 1 − Σ p², Classification error = 1 − max p.
 *
 * 2) Evaluate a split:
 *   <div class="widget" data-widget="split" data-children="Yes: 0 3
 *                                                          No: 3 4"></div>
 *   One child per line, "name: count1 count2 ...". The parent is the column sum.
 *   Shows weighted entropy and Gini of the children, gain for both, split info,
 *   and gain ratio (C4.5).
 *
 * 3) Best threshold for a numeric attribute:
 *   <div class="widget" data-widget="threshold" data-values="125,100,70" data-labels="No,No,Yes"></div>
 *   Sorts the values, tries every midpoint, and shows the weighted Gini of "≤ t" / "> t".
 *
 * Convention: 0·log2 0 = 0.
 */
(function () {
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const f3 = (v) => (Number.isFinite(v) ? String(Math.round(v * 1000) / 1000) : "—");
  const nums = (s) => String(s)
    .replace(/[۰-۹]/g, (d) => d.charCodeAt(0) - 1776).replace(/[٠-٩]/g, (d) => d.charCodeAt(0) - 1632)
    .replace(/٫/g, ".").split(/[\s,،;]+/).filter(Boolean).map(Number).filter((v) => Number.isFinite(v) && v >= 0);
  const plogp = (p) => (p > 0 ? -p * Math.log2(p) : 0);
  const entropy = (c) => { const n = c.reduce((a, b) => a + b, 0); return n ? c.reduce((s, x) => s + plogp(x / n), 0) : 0; };
  const gini = (c) => { const n = c.reduce((a, b) => a + b, 0); return n ? 1 - c.reduce((s, x) => s + (x / n) ** 2, 0) : 0; };
  const cerr = (c) => { const n = c.reduce((a, b) => a + b, 0); return n ? 1 - Math.max(...c) / n : 0; };
  let uid = 0;

  /* ---------- 1) impurity of one node ---------- */
  function impurity(w) {
    const id = "imp" + (++uid);
    w.innerHTML = `<label for="${id}">تعداد رکوردهای هر کلاس در این گره (با فاصله یا ویرگول)</label>` +
      `<input id="${id}" type="text" inputmode="decimal" autocomplete="off" style="direction:ltr;width:100%;font:inherit;padding:.4rem .6rem;border:1px solid var(--rule);border-radius:8px;background:var(--bg);color:var(--ink);min-height:44px">` +
      `<div class="out" aria-live="polite"></div>`;
    const inp = w.querySelector("input"), out = w.querySelector(".out");
    inp.value = w.dataset.counts || "3, 3";
    function run() {
      const c = nums(inp.value).map(Math.round);
      const n = c.reduce((a, b) => a + b, 0);
      if (c.length < 2 || !n) { out.innerHTML = `<p class="err">دست‌کم دو کلاس و یک رکورد لازم است.</p>`; return; }
      const rows = c.map((x, i) => { const p = x / n; return `<tr><td class="num">${i}</td><td class="num">${x}</td><td class="num">${x}/${n} = ${f3(p)}</td><td class="num">${f3(p * p)}</td><td class="num">${f3(plogp(p))}</td></tr>`; }).join("");
      const k = c.length;
      out.innerHTML = `<div class="table-wrap"><table><thead><tr><th class="num">کلاس i</th><th class="num">تعداد</th><th class="num">p<sub>i</sub></th><th class="num">p<sub>i</sub>²</th><th class="num">−p<sub>i</sub>·log<sub>2</sub> p<sub>i</sub></th></tr></thead><tbody>${rows}</tbody></table></div>` +
        `<div class="table-wrap"><table><tbody>` +
        `<tr><td>Entropy = جمع ستون آخر</td><td class="v">${f3(entropy(c))}</td></tr>` +
        `<tr><td>Gini = 1 − جمع ستون p²</td><td class="v">${f3(gini(c))}</td></tr>` +
        `<tr><td>Classification error = 1 − بزرگ‌ترین p</td><td class="v">${f3(cerr(c))}</td></tr>` +
        `<tr><td>بیشترین مقدار ممکن با ${k} کلاس</td><td class="v">Entropy ${f3(Math.log2(k))} · Gini ${f3(1 - 1 / k)} · Error ${f3(1 - 1 / k)}</td></tr>` +
        `</tbody></table></div>`;
    }
    inp.addEventListener("input", run);
    run();
  }

  /* ---------- 2) evaluate a split ---------- */
  function split(w) {
    const id = "spl" + (++uid);
    w.innerHTML = `<label for="${id}">فرزندها: هر خط یک فرزند، به شکل «نام: تعداد کلاس 1  تعداد کلاس 2 …». نام را با حروف انگلیسی بنویسید تا ترتیب عددها به هم نریزد.</label>` +
      `<textarea id="${id}" spellcheck="false" style="min-height:6rem"></textarea><div class="out" aria-live="polite"></div>`;
    const ta = w.querySelector("textarea"), out = w.querySelector(".out");
    ta.value = (w.dataset.children || "").split("\n").map((l) => l.trim()).filter(Boolean).join("\n");
    function run() {
      const kids = ta.value.split("\n").map((l) => l.trim()).filter(Boolean).map((l, i) => {
        const j = l.indexOf(":");
        return { name: j >= 0 ? l.slice(0, j).trim() : "فرزند " + (i + 1), c: nums(j >= 0 ? l.slice(j + 1) : l).map(Math.round) };
      }).filter((k) => k.c.length);
      const k = Math.max(0, ...kids.map((x) => x.c.length));
      kids.forEach((x) => { while (x.c.length < k) x.c.push(0); });
      const parent = Array.from({ length: k }, (_, i) => kids.reduce((s, x) => s + x.c[i], 0));
      const N = parent.reduce((a, b) => a + b, 0);
      if (kids.length < 2 || k < 2 || !N) { out.innerHTML = `<p class="err">دست‌کم دو فرزند و دو کلاس لازم است.</p>`; return; }
      const nk = kids.map((x) => x.c.reduce((a, b) => a + b, 0));
      const wE = kids.reduce((s, x, i) => s + nk[i] / N * entropy(x.c), 0);
      const wG = kids.reduce((s, x, i) => s + nk[i] / N * gini(x.c), 0);
      const si = nk.reduce((s, m) => s + plogp(m / N), 0);
      const gain = entropy(parent) - wE;
      const rows = kids.map((x, i) => `<tr><td>${esc(x.name)}</td><td class="num">${x.c.join(" / ")}</td><td class="num">${nk[i]}/${N}</td><td class="num">${f3(entropy(x.c))}</td><td class="num">${f3(gini(x.c))}</td></tr>`).join("");
      const wsum = (f) => kids.map((x, i) => `${nk[i]}/${N}×${f3(f(x.c))}`).join(" + ");
      out.innerHTML = `<div class="table-wrap"><table><thead><tr><th>گره</th><th class="num">تعداد کلاس‌ها</th><th class="num">وزن N(v)/N</th><th class="num">Entropy</th><th class="num">Gini</th></tr></thead><tbody>` +
        `<tr><td><strong>والد</strong></td><td class="num">${parent.join(" / ")}</td><td class="num">${N}/${N}</td><td class="num">${f3(entropy(parent))}</td><td class="num">${f3(gini(parent))}</td></tr>${rows}</tbody></table></div>` +
        `<div class="table-wrap"><table><tbody>` +
        `<tr><td>Entropy وزنی فرزندها</td><td class="v">${wsum(entropy)} = ${f3(wE)}</td></tr>` +
        `<tr><td>Information gain = Entropy(والد) − وزنی</td><td class="v">${f3(entropy(parent))} − ${f3(wE)} = ${f3(gain)}</td></tr>` +
        `<tr><td>Gini وزنی فرزندها</td><td class="v">${wsum(gini)} = ${f3(wG)}</td></tr>` +
        `<tr><td>کاهش Gini = Gini(والد) − وزنی</td><td class="v">${f3(gini(parent))} − ${f3(wG)} = ${f3(gini(parent) - wG)}</td></tr>` +
        `<tr><td>Split info = −Σ (N(v)/N)·log<sub>2</sub>(N(v)/N)</td><td class="v">${f3(si)}</td></tr>` +
        `<tr><td>Gain ratio = gain ÷ split info</td><td class="v">${si > 0 ? f3(gain / si) : "—"}</td></tr>` +
        `</tbody></table></div>`;
    }
    ta.addEventListener("input", run);
    run();
  }

  /* ---------- 3) best threshold for a numeric attribute ---------- */
  function threshold(w) {
    const v = nums(w.dataset.values || "");
    const lab = (w.dataset.labels || "").split(",").map((s) => s.trim());
    if (v.length !== lab.length || v.length < 2) { w.innerHTML = `<p class="err">مقادیر و برچسب‌ها هم‌تعداد نیستند.</p>`; return; }
    const classes = [...new Set(lab)];
    const pts = v.map((x, i) => ({ x, y: lab[i] })).sort((a, b) => a.x - b.x);
    const xs = [...new Set(pts.map((p) => p.x))];
    const cand = [];
    for (let i = 0; i + 1 < xs.length; i++) cand.push((xs[i] + xs[i + 1]) / 2);
    const count = (arr) => classes.map((c) => arr.filter((p) => p.y === c).length);
    const res = cand.map((t) => {
      const L = count(pts.filter((p) => p.x <= t)), R = count(pts.filter((p) => p.x > t));
      const nl = L.reduce((a, b) => a + b, 0), nr = R.reduce((a, b) => a + b, 0), N = nl + nr;
      return { t, L, R, g: nl / N * gini(L) + nr / N * gini(R) };
    });
    const best = Math.min(...res.map((r) => r.g));
    const head = classes.map((c) => esc(c)).join(" / ");
    w.innerHTML = `<p style="margin:0 0 .4rem">مرتب‌شده: <span class="l" style="white-space:normal">${pts.map((p) => `${p.x}(${esc(p.y)})`).join(", ")}</span></p>` +
      `<div class="table-wrap"><table><thead><tr><th class="num">آستانه t</th><th class="num">≤ t (${head})</th><th class="num">&gt; t (${head})</th><th class="num">Gini وزنی</th></tr></thead><tbody>` +
      res.map((r) => `<tr${Math.abs(r.g - best) < 1e-12 ? ' style="background:var(--good-soft);font-weight:700"' : ""}><td class="num">${f3(r.t)}</td><td class="num">${r.L.join(" / ")}</td><td class="num">${r.R.join(" / ")}</td><td class="num">${f3(r.g)}</td></tr>`).join("") +
      `</tbody></table></div><p class="cap">ردیف سبز بهترین آستانه است (کمترین Gini وزنی). آستانه‌ها نقطهٔ وسط دو مقدار مرتب کنار هم‌اند.</p>`;
  }

  window.DM = Object.assign(window.DM || {}, { entropy, gini, cerr });
  document.querySelectorAll('.widget[data-widget="impurity"]').forEach(impurity);
  document.querySelectorAll('.widget[data-widget="split"]').forEach(split);
  document.querySelectorAll('.widget[data-widget="threshold"]').forEach(threshold);
})();
