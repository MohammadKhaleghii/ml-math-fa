/* Machine Learning course (foundations): association-rule calculator (Persian UI)
 *
 *   <div class="widget" data-widget="assoc"
 *        data-tx="Bread, Milk
 *                 Bread, Diaper, Beer, Eggs"
 *        data-x="Diaper" data-y="Beer"></div>
 *
 * One transaction per line, items separated by commas. Pick the antecedent X
 * and consequent Y (each may hold several items). Shows count, support,
 * confidence and lift for X → Y, and a table of every one-item rule.
 *
 *   support(X→Y)    = count(X ∪ Y) / N
 *   confidence(X→Y) = count(X ∪ Y) / count(X)
 *   lift(X→Y)       = confidence(X→Y) / support(Y)
 */
(function () {
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const f2 = (v) => (Number.isFinite(v) ? String(Math.round(v * 1000) / 1000) : "—");
  const frac = (a, b) => `${a}/${b}`;

  function parseTx(text) {
    return text.split(/\n+/).map((l) => l.split(/[,،]/).map((s) => s.trim()).filter(Boolean)).filter((t) => t.length).map((t) => new Set(t));
  }
  const count = (tx, items) => tx.filter((t) => items.every((i) => t.has(i))).length;

  let uid = 0;
  function widget(w) {
    const id = "as" + (++uid);
    w.innerHTML =
      `<label for="${id}-tx">تراکنش‌ها (هر خط یک سبد؛ اقلام با ویرگول جدا)</label>` +
      `<textarea id="${id}-tx" spellcheck="false" style="min-height:8rem"></textarea>` +
      `<p style="margin:.6rem 0 .2rem;font-weight:700;font-size:.92rem">مقدم X (اگر …)</p><div class="chips" data-side="x"></div>` +
      `<p style="margin:.6rem 0 .2rem;font-weight:700;font-size:.92rem">تالی Y (آنگاه …)</p><div class="chips" data-side="y"></div>` +
      `<div class="out" aria-live="polite"></div>`;
    const ta = w.querySelector("textarea"), out = w.querySelector(".out");
    ta.value = (w.dataset.tx || "").split("\n").map((l) => l.trim()).filter(Boolean).join("\n");
    const pick = { x: new Set((w.dataset.x || "").split(",").map((s) => s.trim()).filter(Boolean)), y: new Set((w.dataset.y || "").split(",").map((s) => s.trim()).filter(Boolean)) };

    function render() {
      const tx = parseTx(ta.value), N = tx.length;
      const items = [...new Set(tx.flatMap((t) => [...t]))].sort();
      ["x", "y"].forEach((side) => {
        [...pick[side]].forEach((i) => { if (!items.includes(i)) pick[side].delete(i); });
        const box = w.querySelector(`.chips[data-side="${side}"]`);
        box.innerHTML = "";
        items.forEach((it) => {
          const b = document.createElement("button");
          b.type = "button";
          b.textContent = it;
          b.setAttribute("aria-pressed", pick[side].has(it) ? "true" : "false");
          b.addEventListener("click", () => {
            const other = side === "x" ? "y" : "x";
            if (pick[side].has(it)) pick[side].delete(it); else { pick[side].add(it); pick[other].delete(it); }
            render();
          });
          box.appendChild(b);
        });
      });
      if (N < 1) { out.innerHTML = `<p class="err">دست‌کم یک تراکنش وارد کنید.</p>`; return; }
      const X = [...pick.x], Y = [...pick.y];
      let html = "";
      if (X.length && Y.length) {
        const cx = count(tx, X), cy = count(tx, Y), cxy = count(tx, X.concat(Y));
        const sup = cxy / N, conf = cx ? cxy / cx : NaN, sy = cy / N, lift = conf / sy;
        const verdict = !Number.isFinite(lift) ? "تعریف‌نشده (X در هیچ تراکنشی نیست)" :
          Math.abs(lift - 1) < 1e-9 ? "lift = 1: X و Y مستقل‌اند" :
          lift > 1 ? "lift > 1: وجود X احتمال Y را بیشتر می‌کند (رابطهٔ مثبت)" : "lift < 1: وجود X احتمال Y را کمتر می‌کند (رابطهٔ منفی)";
        const rule = `{${X.map(esc).join(", ")}} → {${Y.map(esc).join(", ")}}`;
        html += `<div class="table-wrap"><table><tbody>` +
          `<tr><td>قاعده</td><td class="v">${rule}</td></tr>` +
          `<tr><td>تعداد کل تراکنش‌ها N</td><td class="v">${N}</td></tr>` +
          `<tr><td>تعداد تراکنش‌های شامل X</td><td class="v">${cx}</td></tr>` +
          `<tr><td>تعداد تراکنش‌های شامل Y</td><td class="v">${cy}</td></tr>` +
          `<tr><td>تعداد تراکنش‌های شامل X و Y با هم</td><td class="v">${cxy}</td></tr>` +
          `<tr><td>support = count(X∪Y) / N</td><td class="v">${frac(cxy, N)} = ${f2(sup)}</td></tr>` +
          `<tr><td>confidence = count(X∪Y) / count(X)</td><td class="v">${cx ? frac(cxy, cx) + " = " + f2(conf) : "—"}</td></tr>` +
          `<tr><td>support(Y) = count(Y) / N</td><td class="v">${frac(cy, N)} = ${f2(sy)}</td></tr>` +
          `<tr><td>lift = confidence / support(Y)</td><td class="v">${f2(lift)}</td></tr>` +
          `<tr><td>تفسیر</td><td>${verdict}</td></tr>` +
          `</tbody></table></div>`;
      } else {
        html += `<p class="cap">برای دیدن محاسبه، دست‌کم یک قلم برای X و یکی برای Y انتخاب کنید.</p>`;
      }
      const rows = [];
      items.forEach((a) => items.forEach((b) => {
        if (a === b) return;
        const ca = count(tx, [a]), cab = count(tx, [a, b]);
        if (!cab) return;
        const conf = cab / ca, lift = conf / (count(tx, [b]) / N);
        rows.push({ a, b, sup: cab / N, conf, lift });
      }));
      rows.sort((p, q) => q.lift - p.lift || q.sup - p.sup);
      html += `<details style="margin-top:.6rem"><summary style="cursor:pointer;font-weight:700">همهٔ قاعده‌های یک‌قلمی (${rows.length} قاعده، مرتب بر اساس lift)</summary>` +
        `<div class="table-wrap"><table><thead><tr><th>قاعده</th><th class="num">support</th><th class="num">confidence</th><th class="num">lift</th></tr></thead><tbody>` +
        rows.map((r) => `<tr><td class="num">${esc(r.a)} → ${esc(r.b)}</td><td class="num">${f2(r.sup)}</td><td class="num">${f2(r.conf)}</td><td class="num">${f2(r.lift)}</td></tr>`).join("") +
        `</tbody></table></div></details>`;
      out.innerHTML = html;
    }
    ta.addEventListener("input", render);
    render();
  }

  document.querySelectorAll('.widget[data-widget="assoc"]').forEach(widget);
})();
