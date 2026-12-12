/* Machine Learning course (foundations): exercise widgets with instant feedback (Persian UI)
 *
 * 1) Multiple choice:
 *   <div class="exercise" data-kind="mcq">
 *     <p class="q">Question</p>
 *     <div class="options">
 *       <button data-correct data-why="Explanation">Option</button>
 *       <button data-why="Why this is wrong">Option</button>
 *     </div>
 *   </div>
 *   Options are shuffled on every load so position is never a clue.
 *
 * 2) Matching (one <select> per row):
 *   <div class="exercise" data-kind="match" data-choices="a:Label A|b:Label B">
 *     <p class="q">Question</p>
 *     <div class="match-row" data-answer="a">
 *       <span>Row text</span><p class="why">Shown after checking</p>
 *     </div>
 *   </div>
 *
 * 3) Numeric answers (compute by hand, then check):
 *   <div class="exercise" data-kind="num">
 *     <p class="q">Question</p>
 *     <div class="num-row" data-answer="7.07" data-tol="0.01">
 *       <span>Standard deviation</span><p class="why">Worked answer</p>
 *     </div>
 *   </div>
 *   data-tol is the allowed absolute error (default 0.01). Persian digits and "." are accepted.
 *
 * 4) Checklist (state stays in your own browser):
 *   <ul class="checklist" data-key="l01"><li>Step</li></ul>
 */
(function () {
  function shuffle(container) {
    const items = Array.from(container.children);
    for (let i = items.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [items[i], items[j]] = [items[j], items[i]];
    }
    items.forEach((el) => container.appendChild(el));
  }

  function toNumber(s) {
    s = String(s).trim()
      .replace(/[۰-۹]/g, (d) => d.charCodeAt(0) - 1776)
      .replace(/[٠-٩]/g, (d) => d.charCodeAt(0) - 1632)
      .replace(/٫/g, ".").replace(/[−–]/g, "-").replace(/,/g, "");
    if (s === "") return NaN;
    if (s.includes("/")) {
      const [a, b] = s.split("/").map(Number);
      return a / b;
    }
    return Number(s);
  }

  function checkBar(ex, onCheck) {
    const bar = document.createElement("p");
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn primary";
    btn.textContent = "بررسی";
    const score = document.createElement("span");
    score.className = "score";
    bar.append(btn, score);
    ex.appendChild(bar);
    btn.addEventListener("click", () => { score.textContent = onCheck(); });
  }

  function mcq(ex) {
    const opts = ex.querySelector(".options");
    shuffle(opts);
    const fb = document.createElement("p");
    fb.className = "feedback";
    fb.setAttribute("aria-live", "polite");
    ex.appendChild(fb);
    opts.querySelectorAll("button").forEach((btn) => {
      btn.type = "button";
      btn.addEventListener("click", () => {
        const ok = btn.hasAttribute("data-correct");
        btn.classList.add(ok ? "correct" : "wrong");
        fb.className = "feedback " + (ok ? "good" : "bad");
        fb.textContent = (ok ? "درست است. " : "هنوز نه. ") + (btn.dataset.why || "");
        if (ok) opts.querySelectorAll("button").forEach((b) => (b.disabled = true));
        else btn.disabled = true;
      });
    });
  }

  function match(ex) {
    const choices = ex.dataset.choices.split("|").map((c) => c.split(":"));
    const rows = Array.from(ex.querySelectorAll(".match-row"));
    rows.forEach((row) => {
      const sel = document.createElement("select");
      const first = document.createElement("option");
      first.value = "";
      first.textContent = "انتخاب کنید…";
      sel.appendChild(first);
      choices.forEach(([v, label]) => {
        const o = document.createElement("option");
        o.value = v;
        o.textContent = label;
        sel.appendChild(o);
      });
      const why = row.querySelector(".why");
      row.insertBefore(sel, why);
      sel.addEventListener("change", () => row.classList.remove("checked", "correct", "wrong"));
    });
    checkBar(ex, () => {
      let right = 0;
      rows.forEach((row) => {
        const ok = row.querySelector("select").value === row.dataset.answer;
        if (ok) right++;
        row.classList.add("checked");
        row.classList.toggle("correct", ok);
        row.classList.toggle("wrong", !ok);
      });
      return `${right} از ${rows.length}`;
    });
  }

  function num(ex) {
    const rows = Array.from(ex.querySelectorAll(".num-row"));
    rows.forEach((row) => {
      const inp = document.createElement("input");
      inp.type = "text";
      inp.inputMode = "decimal";
      inp.autocomplete = "off";
      inp.setAttribute("aria-label", row.firstElementChild ? row.firstElementChild.textContent : "پاسخ");
      const why = row.querySelector(".why");
      row.insertBefore(inp, why);
      inp.addEventListener("input", () => row.classList.remove("checked", "correct", "wrong"));
    });
    checkBar(ex, () => {
      let right = 0;
      rows.forEach((row) => {
        const v = toNumber(row.querySelector("input").value);
        const ans = Number(row.dataset.answer);
        const tol = row.dataset.tol ? Number(row.dataset.tol) : 0.01;
        const ok = Number.isFinite(v) && Math.abs(v - ans) <= tol + 1e-9;
        if (ok) right++;
        row.classList.add("checked");
        row.classList.toggle("correct", ok);
        row.classList.toggle("wrong", !ok);
      });
      return `${right} از ${rows.length}`;
    });
  }

  function checklist(ul) {
    const key = "ml-course:" + ul.dataset.key;
    let saved = [];
    try { saved = JSON.parse(localStorage.getItem(key) || "[]"); } catch (e) { saved = []; }
    const items = Array.from(ul.children);
    const counter = document.createElement("p");
    counter.className = "score";
    const update = () => {
      const done = items.filter((li) => li.querySelector("input").checked).length;
      counter.textContent = `${done} از ${items.length} انجام شد`;
      try { localStorage.setItem(key, JSON.stringify(items.map((li) => li.querySelector("input").checked))); } catch (e) {}
    };
    items.forEach((li, i) => {
      const box = document.createElement("input");
      box.type = "checkbox";
      box.checked = !!saved[i];
      box.addEventListener("change", update);
      const label = document.createElement("label");
      label.append(box, ...Array.from(li.childNodes));
      li.appendChild(label);
    });
    ul.after(counter);
    update();
  }

  document.querySelectorAll('.exercise[data-kind="mcq"]').forEach(mcq);
  document.querySelectorAll('.exercise[data-kind="match"]').forEach(match);
  document.querySelectorAll('.exercise[data-kind="num"]').forEach(num);
  document.querySelectorAll("ul.checklist").forEach(checklist);
})();
