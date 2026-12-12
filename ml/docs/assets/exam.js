/* Machine Learning course: timed mock exam (Persian UI)
 *
 * Markup contract:
 *   <div class="exam" data-minutes="40">
 *     <div class="exam-data">…shared data shown after start (optional, any number)…</div>
 *     <div class="eq" data-kind="mcq" data-lesson="0005-center-and-spread.html" data-points="1">
 *       <div class="q">question html</div>
 *       <div class="options"><button data-correct>…</button><button>…</button></div>
 *       <div class="sol">worked solution html</div>
 *     </div>
 *     <div class="eq" data-kind="num" data-answer="0.75" data-tol="0.005" data-lesson="…">
 *       <div class="q">…</div>
 *       <div class="sol">…</div>
 *     </div>
 *   </div>
 *
 * Flow: intro card (count, minutes, best score) → start → countdown (no pause,
 * auto-submit at 0) → submit → score, per-question right/wrong, solutions,
 * "review lesson N" links, and a grouped list of lessons to review.
 * Best/last score is stored in localStorage under "exam:ml:<page file name>".
 * Numeric answers accept Persian or Latin digits, ٫, − and a/b.
 */
(function () {
  const css = `
.exam [hidden] { display: none !important; }
.exam .eq, .exam .exam-data { display: none; }
.exam.running .eq, .exam.done .eq, .exam.running .exam-data, .exam.done .exam-data { display: block; }
.exam .eq { background: var(--surface); border: 1px solid var(--rule); border-radius: 10px; padding: 1rem 1.1rem; margin: 1rem 0; }
.exam .eq .q { margin: 0 0 .7rem; }
.exam .eq .q > :first-child { margin-top: 0; }
.exam .eq .sol { display: none; border-top: 1px dashed var(--rule); margin-top: .8rem; padding-top: .6rem; font-size: .93rem; }
.exam.done .eq .sol { display: block; }
.exam .eq.ok { border-color: var(--good); }
.exam .eq.bad { border-color: var(--bad); }
.exam .eq .mark { font-weight: 700; margin-inline-start: .4rem; }
.exam .eq.ok .mark { color: var(--good); }
.exam .eq.bad .mark { color: var(--bad); }
.exam .options button { min-height: 44px; }
.exam .options button[aria-pressed="true"] { border-color: var(--accent); background: var(--accent-soft); font-weight: 700; }
.exam.done .options button.right { border-color: var(--good); background: var(--good-soft); }
.exam.done .options button.wrong { border-color: var(--bad); background: var(--bad-soft); }
.exam .eq input { direction: ltr; font: inherit; min-height: 44px; width: 12rem; max-width: 100%; padding: .3rem .6rem; border: 1px solid var(--rule); border-radius: 8px; background: var(--bg); color: var(--ink); }
.exam .exam-card { background: var(--surface); border: 1px solid var(--accent); border-radius: 12px; padding: 1rem 1.2rem; margin: 1rem 0; }
.exam .exam-card .btn { min-height: 44px; }
.exam .exam-bar { position: sticky; top: 0; z-index: 5; display: flex; justify-content: space-between; align-items: center; gap: 1rem; background: var(--surface); border: 1px solid var(--rule); border-radius: 10px; padding: .5rem 1rem; margin: .5rem 0 1rem; }
.exam .exam-bar .time { font-weight: 700; font-variant-numeric: tabular-nums; direction: ltr; unicode-bidi: isolate; }
.exam .exam-bar .time.low { color: var(--bad); }
.exam .review a { font-weight: 700; }
.exam .result-big { font-size: 1.6rem; font-weight: 700; }
`;
  const style = document.createElement("style");
  style.textContent = css;
  document.head.appendChild(style);

  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const L = (s) => `<span class="l">${s}</span>`;

  function toNumber(s) {
    s = String(s).trim()
      .replace(/[۰-۹]/g, (d) => d.charCodeAt(0) - 1776)
      .replace(/[٠-٩]/g, (d) => d.charCodeAt(0) - 1632)
      .replace(/٫/g, ".").replace(/[−–]/g, "-").replace(/,/g, "").replace(/[٪%]/g, "");
    if (s === "") return NaN;
    if (s.includes("/")) {
      const [a, b] = s.split("/").map(Number);
      return a / b;
    }
    return Number(s);
  }

  function shuffle(container) {
    const items = Array.from(container.children);
    for (let i = items.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [items[i], items[j]] = [items[j], items[i]];
    }
    items.forEach((el) => container.appendChild(el));
  }

  const lessonNo = (file) => { const m = /^(\d+)/.exec(file || ""); return m ? String(Number(m[1])) : ""; };
  const mmss = (sec) => { sec = Math.max(0, Math.round(sec)); return `${String(Math.floor(sec / 60)).padStart(2, "0")}:${String(sec % 60).padStart(2, "0")}`; };

  function setup(exam) {
    const qs = Array.from(exam.querySelectorAll(".eq"));
    const minutes = Number(exam.dataset.minutes) || 30;
    const page = (location.pathname.split("/").pop() || "exam").replace(/\.html?$/, "");
    const key = "exam:ml:" + page;
    let saved = null;
    try { saved = JSON.parse(localStorage.getItem(key) || "null"); } catch (e) { saved = null; }
    const totalPts = qs.reduce((s, q) => s + (Number(q.dataset.points) || 1), 0);

    // Number questions, add inputs, make mcq options selectable.
    qs.forEach((q, i) => {
      const qEl = q.querySelector(".q");
      const head = document.createElement("p");
      head.className = "qhead";
      head.innerHTML = `<span class="qn">${i + 1}</span><span class="mark" aria-live="polite"></span>`;
      q.insertBefore(head, qEl);
      if (q.dataset.kind === "num") {
        const row = document.createElement("p");
        const id = `eqin-${page}-${i}`;
        row.innerHTML = `<label for="${id}">جواب: </label><input id="${id}" type="text" inputmode="decimal" autocomplete="off">`;
        qEl.after(row);
      } else {
        const opts = q.querySelector(".options");
        opts.querySelectorAll("button").forEach((b) => {
          b.type = "button";
          b.setAttribute("aria-pressed", "false");
          b.addEventListener("click", () => {
            if (!exam.classList.contains("running")) return;
            opts.querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", "false"));
            b.setAttribute("aria-pressed", "true");
          });
        });
      }
    });

    // Intro card.
    const card = document.createElement("div");
    card.className = "exam-card";
    const best = saved && Number.isFinite(saved.best) ? `<p>بهترین نمرهٔ شما تا حالا: <strong>${L(saved.best + "%")}</strong>${saved.date ? ` (${L(esc(saved.date))})` : ""}</p>` : "";
    card.innerHTML = `<p><strong>${L(qs.length)} پرسش</strong> · <strong>${L(minutes)} دقیقه</strong> · ${L(totalPts)} نمره</p>` +
      `<p>زمان بعد از شروع متوقف نمی‌شود و در پایان، آزمون خودکار تحویل داده می‌شود. تا تحویل، هیچ جوابی تصحیح نمی‌شود.</p>${best}` +
      `<p><button type="button" class="btn primary start">شروع آزمون</button></p>`;
    exam.insertBefore(card, exam.firstChild);

    const bar = document.createElement("div");
    bar.className = "exam-bar";
    bar.hidden = true;
    bar.innerHTML = `<span>زمان باقی‌مانده: <span class="time">${mmss(minutes * 60)}</span></span><span class="sr" aria-live="polite"></span>`;
    exam.insertBefore(bar, card.nextSibling);

    const submitRow = document.createElement("p");
    submitRow.hidden = true;
    submitRow.innerHTML = `<button type="button" class="btn primary submit">تحویل آزمون</button>`;
    exam.appendChild(submitRow);

    const result = document.createElement("div");
    result.className = "exam-card result";
    result.hidden = true;
    result.setAttribute("aria-live", "polite");
    exam.insertBefore(result, bar.nextSibling);

    let deadline = 0, timer = null, finished = false;
    const timeEl = bar.querySelector(".time"), sr = bar.querySelector(".sr");

    function tick() {
      const left = (deadline - Date.now()) / 1000;
      timeEl.textContent = mmss(left);
      timeEl.classList.toggle("low", left <= 120);
      const m = Math.ceil(left / 60);
      if (left > 0 && left % 60 < 1 && (m === 5 || m === 1)) sr.textContent = `${m} دقیقه مانده است`;
      if (left <= 0) submit(true);
    }

    card.querySelector(".start").addEventListener("click", () => {
      qs.forEach((q) => { const o = q.querySelector(".options"); if (o) shuffle(o); });
      exam.classList.add("running");
      card.hidden = true;
      bar.hidden = false;
      submitRow.hidden = false;
      deadline = Date.now() + minutes * 60 * 1000;
      tick();
      timer = setInterval(tick, 1000);
      const first = qs[0] && qs[0].querySelector("input, button");
      if (first) first.focus();
    });

    function submit(timeUp) {
      if (finished) return;
      finished = true;
      clearInterval(timer);
      exam.classList.remove("running");
      exam.classList.add("done");
      submitRow.hidden = true;
      bar.hidden = true;
      let got = 0;
      const review = new Map();
      qs.forEach((q) => {
        const pts = Number(q.dataset.points) || 1;
        let ok = false;
        const fb = document.createElement("p");
        if (q.dataset.kind === "num") {
          const inp = q.querySelector("input");
          inp.disabled = true;
          const v = toNumber(inp.value);
          const ans = toNumber(q.dataset.answer);
          const tol = Number(q.dataset.tol) || Math.max(1e-9, Math.abs(ans) * 1e-6);
          ok = Number.isFinite(v) && Math.abs(v - ans) <= tol + 1e-12;
          fb.innerHTML = `جواب شما: ${L(inp.value.trim() ? esc(inp.value.trim()) : "—")} · جواب درست: ${L(esc(q.dataset.answer))}`;
        } else {
          const btns = Array.from(q.querySelectorAll(".options button"));
          const chosen = btns.find((b) => b.getAttribute("aria-pressed") === "true");
          btns.forEach((b) => { b.disabled = true; if (b.hasAttribute("data-correct")) b.classList.add("right"); });
          ok = !!chosen && chosen.hasAttribute("data-correct");
          if (chosen && !ok) chosen.classList.add("wrong");
          if (!chosen) fb.textContent = "بی‌جواب ماند.";
        }
        if (ok) got += pts;
        q.classList.add(ok ? "ok" : "bad");
        q.querySelector(".mark").textContent = ok ? `✓ درست (${pts} نمره)` : "✗ نادرست";
        const sol = q.querySelector(".sol");
        if (fb.innerHTML) sol.parentNode.insertBefore(fb, sol);
        if (!ok && q.dataset.lesson) {
          const n = lessonNo(q.dataset.lesson);
          const p = document.createElement("p");
          p.className = "review";
          p.innerHTML = `دوباره بخوانید: <a href="../lessons/${esc(q.dataset.lesson)}">درس ${L(n)}</a>`;
          sol.appendChild(p);
          review.set(q.dataset.lesson, (review.get(q.dataset.lesson) || 0) + 1);
        }
      });
      const pct = Math.round((got / totalPts) * 100);
      const prevBest = saved && Number.isFinite(saved.best) ? saved.best : -1;
      const rec = { best: Math.max(prevBest, pct), last: pct, date: new Date().toISOString().slice(0, 10) };
      try { localStorage.setItem(key, JSON.stringify(rec)); } catch (e) {}
      const list = Array.from(review.entries()).sort((a, b) => a[0].localeCompare(b[0]))
        .map(([f, c]) => `<li><a href="../lessons/${esc(f)}">درس ${L(lessonNo(f))}</a>: ${L(c)} پرسش نادرست</li>`).join("");
      const verdict = pct >= 85 ? "عالی. این جلسه را بلدید؛ یک هفتهٔ دیگر دوباره امتحان کنید." :
        pct >= 60 ? "خوب، ولی هنوز جای کار دارد. درس‌های زیر را مرور کنید و فردا دوباره امتحان دهید." :
        "این جلسه هنوز جا نیفتاده. درس‌های زیر را دوباره بخوانید و تمرین‌هایشان را حل کنید، بعد دوباره امتحان دهید.";
      result.innerHTML = `${timeUp ? "<p><strong>زمان تمام شد؛ آزمون خودکار تحویل داده شد.</strong></p>" : ""}` +
        `<p class="result-big">${L(got + " / " + totalPts)} · ${L(pct + "%")}</p><p>${verdict}</p>` +
        (list ? `<h3>درس‌هایی که باید مرور کنید</h3><ul class="review-list">${list}</ul>` : "<p>همهٔ جواب‌ها درست بود.</p>") +
        `<p>حل همهٔ پرسش‌ها پایین صفحه است. <button type="button" class="btn retry">از اول</button></p>`;
      result.querySelector(".retry").addEventListener("click", () => location.reload());
      result.hidden = false;
      result.scrollIntoView({ block: "start" });
    }

    submitRow.querySelector(".submit").addEventListener("click", () => {
      const empty = qs.filter((q) => q.dataset.kind === "num" ? !q.querySelector("input").value.trim() : !q.querySelector('[aria-pressed="true"]')).length;
      if (empty && !confirm(`${empty} پرسش بی‌جواب مانده. تحویل می‌دهید؟`)) return;
      submit(false);
    });
  }

  document.querySelectorAll(".exam").forEach(setup);
})();
