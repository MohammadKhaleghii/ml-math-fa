/* Machine Learning course (foundations): process diagrams (Persian labels)
 *
 *   <div class="fig" data-fig="crisp" style="height:380px"></div>
 *     The six CRISP-DM phases on a ring (same order as the slide's figure, p. 37).
 *     Solid arrows: the main path and the outer cycle. Dashed: going back a phase.
 *     Add data-highlight="3" to emphasise one phase (1–6).
 */
(function () {
  const NS = "http://www.w3.org/2000/svg";
  const PH = ["درک کسب‌وکار", "درک داده", "آماده‌سازی داده", "مدل‌سازی", "ارزیابی", "استقرار"];

  function crisp(el, W, H) {
    if (!W) return;
    const hi = Number(el.dataset.highlight || 0) - 1;
    const sm = W < 520, nw = Math.max(100, Math.min(170, W * 0.26)), nh = sm ? 42 : 48, fs = sm ? 13 : 15;
    const cx = W / 2, cy = H / 2, rx = W / 2 - nw / 2 - 8, ry = H / 2 - nh / 2 - 8;
    const A = [-120, -60, 0, 60, 120, 180, 240].map((a) => a * Math.PI / 180);
    const pt = (a, s) => [cx + rx * s * Math.cos(a), cy + ry * s * Math.sin(a)];
    const exit = (base, dir, s) => {
      const [nx, ny] = pt(base, 1);
      let a = base;
      for (let i = 0; i < 240; i++) {
        a += dir * Math.PI / 360;
        const [x, y] = pt(a, s);
        if (Math.abs(x - nx) > nw / 2 + 7 || Math.abs(y - ny) > nh / 2 + 7) return a;
      }
      return a;
    };
    const arc = (a0, a1, s) => {
      let d = "";
      for (let i = 0; i <= 20; i++) { const a = a0 + (a1 - a0) * i / 20; const [x, y] = pt(a, s); d += (i ? "L" : "M") + x.toFixed(1) + " " + y.toFixed(1); }
      return d;
    };
    const mid = "ah" + Math.random().toString(36).slice(2, 8);
    let g = `<defs><marker id="${mid}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="var(--accent)"/></marker></defs>`;
    for (let k = 0; k < 6; k++) g += `<path d="${arc(exit(A[k], 1, 1), exit(A[k + 1], -1, 1), 1)}" fill="none" stroke="var(--accent)" stroke-width="2.2" marker-end="url(#${mid})"/>`;
    for (let k = 0; k < 4; k++) g += `<path d="${arc(exit(A[k + 1], -1, 0.74), exit(A[k], 1, 0.74), 0.74)}" fill="none" stroke="var(--muted)" stroke-width="1.5" stroke-dasharray="5 4" marker-end="url(#${mid})" opacity=".85"/>`;
    for (let k = 0; k < 6; k++) {
      const [x, y] = pt(A[k], 1), on = k === hi;
      g += `<rect x="${(x - nw / 2).toFixed(1)}" y="${(y - nh / 2).toFixed(1)}" width="${nw.toFixed(1)}" height="${nh}" rx="10" fill="${on ? "var(--accent)" : "var(--accent-soft)"}" stroke="var(--accent)" stroke-width="1.6"/>` +
        `<text x="${x.toFixed(1)}" y="${(y + fs * 0.36).toFixed(1)}" text-anchor="middle" font-size="${fs}" font-weight="700" fill="${on ? "var(--bg)" : "var(--ink)"}" style="stroke:none">${PH[k]}</text>`;
    }
    g += `<text x="${cx}" y="${cy - 4}" text-anchor="middle" font-size="${fs - 1}" fill="var(--muted)">چرخهٔ</text><text x="${cx}" y="${cy + 16}" text-anchor="middle" font-size="${fs - 1}" fill="var(--muted)">تکرارشونده</text>`;
    el.innerHTML = `<svg xmlns="${NS}" width="${W}" height="${H}">${g}</svg>`;
  }

  document.querySelectorAll('.fig[data-fig="crisp"]').forEach((el) => {
    const obs = new ResizeObserver(() => crisp(el, el.clientWidth, el.clientHeight));
    obs.observe(el);
  });
})();
