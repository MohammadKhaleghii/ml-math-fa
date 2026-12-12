/* Machine Learning course (foundations): descriptive-statistics components (Persian UI)
 *
 * 1) Calculator (+ optional boxplot):
 *   <div class="widget" data-widget="stats" data-box
 *        data-values="70, 75, 80, 85, 90"
 *        data-presets="نمره‌ها:70 75 80 85 90|ص 20:5 20 30 ..."></div>
 *   Shows n, mean, median, mode, range, population and sample variance / SD,
 *   mean absolute deviation, and quartiles by two methods with IQR fences.
 *
 * 2) Normal curve with the 68-95-99.7 bands:
 *   <div class="fig" data-fig="normal" style="height:330px"></div>
 *
 * 3) z-score calculator:
 *   <div class="widget" data-widget="z" data-mean="80" data-sd="7.07" data-x="90"></div>
 *
 * Quartile methods (see reference/boxplot.html):
 *   A = halves: median of the lower and upper half, the median itself excluded when n is odd.
 *   B = linear interpolation at position (n-1)p, counted from 0 (numpy/pandas default, Excel QUARTILE.INC).
 */
(function () {
  const NS = "http://www.w3.org/2000/svg";
  const f2 = (v) => {
    if (!Number.isFinite(v)) return "—";
    const r = Math.round(v * 1000) / 1000;
    return String(Object.is(r, -0) ? 0 : r);
  };

  function parse(s) {
    s = String(s)
      .replace(/[۰-۹]/g, (d) => d.charCodeAt(0) - 1776)
      .replace(/[٠-٩]/g, (d) => d.charCodeAt(0) - 1632)
      .replace(/٫/g, ".").replace(/[−–]/g, "-");
    return s.split(/[\s,،;]+/).filter(Boolean).map(Number).filter(Number.isFinite);
  }

  function stats(a) {
    const x = [...a].sort((p, q) => p - q), n = x.length;
    const sum = x.reduce((p, q) => p + q, 0), mean = sum / n;
    const med = (v) => { const m = v.length; return m % 2 ? v[(m - 1) / 2] : (v[m / 2 - 1] + v[m / 2]) / 2; };
    const ss = x.reduce((p, v) => p + (v - mean) ** 2, 0);
    const cnt = new Map();
    x.forEach((v) => cnt.set(v, (cnt.get(v) || 0) + 1));
    const top = Math.max(...cnt.values());
    const mode = top > 1 ? [...cnt].filter((e) => e[1] === top).map((e) => e[0]) : [];
    const lin = (p) => { const h = (n - 1) * p, i = Math.floor(h), f = h - i; return i + 1 < n ? x[i] + f * (x[i + 1] - x[i]) : x[i]; };
    const pack = (q1, q3) => {
      const iqr = q3 - q1, lf = q1 - 1.5 * iqr, uf = q3 + 1.5 * iqr;
      const inn = x.filter((v) => v >= lf && v <= uf);
      return { q1, q3, iqr, lf, uf, wl: inn[0], wh: inn[inn.length - 1], out: x.filter((v) => v < lf || v > uf) };
    };
    return {
      x, n, sum, mean, median: med(x), mode, min: x[0], max: x[n - 1],
      pv: ss / n, sv: ss / (n - 1), ss, mad: x.reduce((p, v) => p + Math.abs(v - mean), 0) / n,
      A: pack(med(x.slice(0, Math.floor(n / 2))), med(x.slice(Math.ceil(n / 2)))),
      B: pack(lin(0.25), lin(0.75)),
    };
  }

  function watch(el, draw) {
    const obs = new ResizeObserver(() => draw(el, el.clientWidth, el.clientHeight));
    obs.observe(el);
    return () => draw(el, el.clientWidth, el.clientHeight);
  }

  function niceTicks(lo, hi, k) {
    const raw = (hi - lo) / k, p = 10 ** Math.floor(Math.log10(raw)), m = raw / p;
    const st = (m < 1.5 ? 1 : m < 3 ? 2 : m < 7 ? 5 : 10) * p, r = [];
    for (let v = Math.ceil(lo / st) * st; v <= hi + 1e-9; v += st) r.push(Math.round(v / st) * st);
    return r;
  }

  /* ---------- boxplot drawing ---------- */
  function drawBox(el, W, H, S, q) {
    if (!W) return;
    if (!S) { el.innerHTML = ""; return; }
    let lo = S.min, hi = S.max;
    if (lo === hi) { lo -= 1; hi += 1; }
    const pad = (hi - lo) * 0.06; lo -= pad; hi += pad;
    const L = 20, R = 20, X = (v) => L + (v - lo) / (hi - lo) * (W - L - R), by = 72, bh = 46, dy = 134, ax = 164;
    let g = "";
    [q.lf, q.uf].forEach((v) => { if (v > lo && v < hi) g += `<line x1="${X(v)}" x2="${X(v)}" y1="${by - bh / 2 - 4}" y2="${dy + 8}" stroke="var(--bad)" stroke-dasharray="2 4" opacity=".6"/>`; });
    g += `<line x1="${X(q.wl)}" x2="${X(q.q1)}" y1="${by}" y2="${by}" stroke="var(--ink)" stroke-width="1.6"/><line x1="${X(q.q3)}" x2="${X(q.wh)}" y1="${by}" y2="${by}" stroke="var(--ink)" stroke-width="1.6"/>`;
    [q.wl, q.wh].forEach((v) => { g += `<line x1="${X(v)}" x2="${X(v)}" y1="${by - bh / 4}" y2="${by + bh / 4}" stroke="var(--ink)" stroke-width="1.6"/>`; });
    g += `<rect x="${X(q.q1)}" y="${by - bh / 2}" width="${Math.max(1, X(q.q3) - X(q.q1))}" height="${bh}" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2"/>`;
    g += `<line x1="${X(S.median)}" x2="${X(S.median)}" y1="${by - bh / 2}" y2="${by + bh / 2}" stroke="var(--accent)" stroke-width="3.5"/>`;
    g += `<line x1="${X(S.mean)}" x2="${X(S.mean)}" y1="${by - bh / 2}" y2="${by + bh / 2}" stroke="var(--bad)" stroke-width="2" stroke-dasharray="5 3"/>`;
    q.out.forEach((v) => { g += `<circle cx="${X(v)}" cy="${by}" r="6" fill="none" stroke="var(--bad)" stroke-width="2"/>`; });
    let last = -1e9;
    [[q.q1, "Q1"], [S.median, "Q2"], [q.q3, "Q3"]].forEach(([v, t]) => {
      const x = X(v);
      if (x - last >= 30) { g += `<text x="${x}" y="${by - bh / 2 - 9}" text-anchor="middle" font-size="13" font-weight="700" fill="var(--accent)">${t}</text>`; last = x; }
    });
    let seed = 7;
    const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
    const outs = new Set(q.out);
    S.x.forEach((v) => { g += `<circle cx="${X(v).toFixed(1)}" cy="${(dy + (rnd() - 0.5) * 12).toFixed(1)}" r="4" fill="${outs.has(v) ? "var(--bad)" : "var(--muted)"}" opacity=".7"/>`; });
    g += `<line x1="${L}" x2="${W - R}" y1="${ax}" y2="${ax}" stroke="var(--ink)"/>`;
    niceTicks(lo, hi, W < 520 ? 4 : 8).forEach((t) => {
      g += `<line x1="${X(t)}" x2="${X(t)}" y1="${ax}" y2="${ax + 5}" stroke="var(--ink)"/><text x="${X(t)}" y="${ax + 21}" text-anchor="middle" font-size="13" fill="var(--ink)">${f2(t)}</text>`;
    });
    el.innerHTML = `<svg xmlns="${NS}" width="${W}" height="${H}">${g}</svg>`;
  }

  /* ---------- calculator widget ---------- */
  let uid = 0;
  function statsWidget(w) {
    const id = "st" + (++uid);
    const withBox = w.hasAttribute("data-box");
    w.innerHTML =
      `<label for="${id}-in">داده‌ها (با فاصله یا ویرگول جدا کنید؛ ارقام فارسی هم قبول است)</label>` +
      `<textarea id="${id}-in" spellcheck="false"></textarea>` +
      `<div class="row chips"></div>` +
      (withBox ? `<div class="radios" role="radiogroup" aria-label="روش چارک در نمودار"><span>روش چارک در نمودار:</span>` +
        `<label><input type="radio" name="${id}-m" value="B" checked> ب، درون‌یابی</label>` +
        `<label><input type="radio" name="${id}-m" value="A"> الف، نیمه‌ها</label></div>` : "") +
      `<div class="out" aria-live="polite"></div>` +
      (withBox ? `<div class="fig" style="height:205px" role="img" aria-label="نمودار جعبه‌ای داده‌ها"></div>` +
        `<p class="cap">جعبه: Q1 تا Q3 · خط پررنگ: میانه · خط‌چین قرمز: میانگین · دایرهٔ توخالی قرمز: دادهٔ پرت · خط‌های نقطه‌چین: مرزهای پرت · نقطه‌های پایین: خود داده‌ها.</p>` : "");
    const ta = w.querySelector("textarea"), out = w.querySelector(".out"), chips = w.querySelector(".chips");
    const fig = w.querySelector(".fig");
    ta.value = w.dataset.values || "";
    (w.dataset.presets || "").split("|").filter(Boolean).forEach((p) => {
      const i = p.indexOf(":");
      const b = document.createElement("button");
      b.type = "button";
      b.textContent = p.slice(0, i);
      b.style.direction = "rtl";
      b.addEventListener("click", () => { ta.value = p.slice(i + 1); update(); });
      chips.appendChild(b);
    });
    let S = null;
    const method = () => { const r = w.querySelector('input[type=radio]:checked'); return r && r.value === "A" ? "A" : "B"; };
    const redraw = fig ? watch(fig, (el, W, H) => drawBox(el, W, H, S, S ? S[method()] : null)) : () => {};
    w.querySelectorAll("input[type=radio]").forEach((r) => r.addEventListener("change", redraw));
    const row = (k, v) => `<tr><td>${k}</td><td class="v">${v}</td></tr>`;
    const qrow = (k, a, b) => `<tr><td>${k}</td><td class="v">${a}</td><td class="v">${b}</td></tr>`;
    const list = (o) => (o.length ? o.map(f2).join(", ") : "ندارد");
    function update() {
      const a = parse(ta.value);
      if (a.length < 4) { S = null; out.innerHTML = `<p class="err">دست‌کم 4 عدد وارد کنید (الان ${a.length} عدد).</p>`; redraw(); return; }
      S = stats(a);
      out.innerHTML =
        `<div class="table-wrap"><table><tbody>` +
        row("تعداد n", S.n) + row("مرتب‌شده", S.x.map(f2).join(", ")) +
        row("مجموع", f2(S.sum)) + row("میانگین", f2(S.mean)) + row("میانه", f2(S.median)) + row("مُد", list(S.mode)) +
        row("کمینه / بیشینه", f2(S.min) + " / " + f2(S.max)) + row("دامنه", f2(S.max - S.min)) +
        row("مجموع مربع انحراف‌ها", f2(S.ss)) +
        row("واریانس جامعه σ² (تقسیم بر n)", f2(S.pv)) + row("انحراف معیار جامعه σ", f2(Math.sqrt(S.pv))) +
        row("واریانس نمونه s² (تقسیم بر n−1)", f2(S.sv)) + row("انحراف معیار نمونه s", f2(Math.sqrt(S.sv))) +
        row("میانگین قدر مطلق فاصله از میانگین", f2(S.mad)) +
        `</tbody></table></div>` +
        `<div class="table-wrap"><table><thead><tr><th>چارک‌ها</th><th>الف، نیمه‌ها</th><th>ب، درون‌یابی</th></tr></thead><tbody>` +
        qrow("Q1", f2(S.A.q1), f2(S.B.q1)) + qrow("Q3", f2(S.A.q3), f2(S.B.q3)) + qrow("IQR", f2(S.A.iqr), f2(S.B.iqr)) +
        qrow("مرز پایین Q1 − 1.5·IQR", f2(S.A.lf), f2(S.B.lf)) + qrow("مرز بالا Q3 + 1.5·IQR", f2(S.A.uf), f2(S.B.uf)) +
        qrow("انتهای سبیل‌ها", f2(S.A.wl) + " – " + f2(S.A.wh), f2(S.B.wl) + " – " + f2(S.B.wh)) +
        qrow("داده‌های پرت", list(S.A.out), list(S.B.out)) +
        `</tbody></table></div>`;
      redraw();
    }
    ta.addEventListener("input", update);
    update();
  }

  /* ---------- normal curve ---------- */
  function drawNormal(el, W, H) {
    if (!W) return;
    const sm = W < 520, L = 14, R = 14, top = 26, ax = H - 118;
    const zx = (z) => L + (z + 3.6) / 7.2 * (W - L - R), phi = (z) => Math.exp(-z * z / 2), py = (v) => ax - (ax - top) * v;
    const band = (a, b) => {
      let d = `M${zx(a).toFixed(1)} ${ax}`;
      for (let i = 0; i <= 30; i++) { const z = a + (b - a) * i / 30; d += `L${zx(z).toFixed(1)} ${py(phi(z)).toFixed(1)}`; }
      return d + `L${zx(b).toFixed(1)} ${ax}Z`;
    };
    const bands = [[-1, 1, 0.85], [1, 2, 0.55], [-2, -1, 0.55], [2, 3, 0.32], [-3, -2, 0.32], [3, 3.6, 0.14], [-3.6, -3, 0.14]];
    let g = bands.map(([a, b, o]) => `<path d="${band(a, b)}" fill="var(--accent)" opacity="${o}"/>`).join("");
    let c = "";
    for (let i = 0; i <= 120; i++) { const z = -3.6 + 7.2 * i / 120; c += (i ? "L" : "M") + zx(z).toFixed(1) + " " + py(phi(z)).toFixed(1); }
    g += `<path d="${c}" fill="none" stroke="var(--ink)" stroke-width="2"/>`;
    g += `<line x1="${L}" x2="${W - R}" y1="${ax}" y2="${ax}" stroke="var(--ink)"/>`;
    [-0.5, 0.5].forEach((z) => { g += `<text x="${zx(z)}" y="${ax - 18}" text-anchor="middle" font-size="${sm ? 13 : 15}" font-weight="700" fill="var(--bg)" style="stroke:none">34.1%</text>`; });
    [[-1.5, "13.6%"], [1.5, "13.6%"], [-2.5, "2.1%"], [2.5, "2.1%"]].concat(sm ? [] : [[-3.3, "0.1%"], [3.3, "0.1%"]]).forEach(([z, t]) => {
      g += `<text x="${zx(z)}" y="${py(phi(z)) - 8}" text-anchor="middle" font-size="13" fill="var(--ink)">${t}</text>`;
    });
    for (let z = -3; z <= 3; z++) {
      const lab = z === 0 ? "μ" : (sm ? "" : "μ") + (z > 0 ? "+" : "−") + Math.abs(z) + "σ";
      g += `<line x1="${zx(z)}" x2="${zx(z)}" y1="${ax}" y2="${ax + 6}" stroke="var(--ink)"/><text x="${zx(z)}" y="${ax + 22}" text-anchor="middle" font-size="13" fill="var(--ink)">${lab}</text>`;
    }
    [["68.27%", 1], ["95.45%", 2], ["99.73%", 3]].forEach(([t, k], i) => {
      const y = ax + 44 + i * 24, x1 = zx(-k), x2 = zx(k);
      g += `<path d="M${x1} ${y - 5}V${y}H${x2}V${y - 5}" fill="none" stroke="var(--accent)" stroke-width="1.6"/><text x="${(x1 + x2) / 2}" y="${y + 5}" text-anchor="middle" font-size="13" font-weight="700" fill="var(--accent)">${t}  (±${k}σ)</text>`;
    });
    el.innerHTML = `<svg xmlns="${NS}" width="${W}" height="${H}">${g}</svg>`;
  }

  /* ---------- z-score widget ---------- */
  function Phi(z) { // standard normal CDF, Abramowitz & Stegun 7.1.26 (error < 1.5e-7)
    const t = 1 / (1 + 0.3275911 * Math.abs(z) / Math.SQRT2);
    const y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-z * z / 2);
    return z >= 0 ? (1 + y) / 2 : (1 - y) / 2;
  }
  function zWidget(w) {
    const id = "z" + (++uid);
    const field = (k, label, v) => `<label style="display:grid;gap:.2rem;font-weight:400">${label}<input id="${id}-${k}" type="text" inputmode="decimal" value="${Number(v)}" style="direction:ltr;text-align:center;font:inherit;padding:.3rem;border:1px solid var(--rule);border-radius:6px;background:var(--bg);color:var(--ink);min-height:40px"></label>`;
    w.innerHTML = `<div class="grid-2" style="grid-template-columns:repeat(auto-fit,minmax(8rem,1fr))">` +
      field("m", "میانگین μ", w.dataset.mean || 0) + field("s", "انحراف معیار σ", w.dataset.sd || 1) + field("x", "داده x", w.dataset.x || 0) +
      `</div><div class="out" aria-live="polite"></div>`;
    const out = w.querySelector(".out");
    const get = (k) => parse(w.querySelector(`#${id}-${k}`).value)[0];
    function update() {
      const m = get("m"), s = get("s"), x = get("x");
      if (![m, s, x].every(Number.isFinite) || s <= 0) { out.innerHTML = `<p class="err">سه عدد معتبر وارد کنید؛ σ باید مثبت باشد.</p>`; return; }
      const z = (x - m) / s, below = Phi(z) * 100;
      const verdict = Math.abs(z) > 3 ? "بیرون از ±3σ: طبق قاعدهٔ 3σ «پرت» حساب می‌شود (اگر داده تقریباً نرمال باشد)" :
        Math.abs(z) > 2 ? "بین 2 و 3 انحراف معیار: غیرمعمول، ولی پرت نیست" : "درون ±2σ: مقداری معمولی";
      out.innerHTML = `<div class="table-wrap"><table><tbody>` +
        `<tr><td>z = (x − μ) / σ</td><td class="v">${f2(z)}</td></tr>` +
        `<tr><td>سهم داده‌های کوچک‌تر از x (اگر توزیع نرمال باشد)</td><td class="v">${f2(below)}%</td></tr>` +
        `<tr><td>تفسیر</td><td>${verdict}</td></tr></tbody></table></div>`;
    }
    w.querySelectorAll("input").forEach((i) => i.addEventListener("input", update));
    update();
  }

  window.DM = Object.assign(window.DM || {}, { parse, stats, Phi });
  document.querySelectorAll('.widget[data-widget="stats"]').forEach(statsWidget);
  document.querySelectorAll('.widget[data-widget="z"]').forEach(zWidget);
  document.querySelectorAll('.fig[data-fig="normal"]').forEach((el) => watch(el, drawNormal));
})();
