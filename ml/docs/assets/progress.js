/* Learner progress, stored only in this browser (localStorage). Persian UI.
 *
 * Storage keys
 *   progress:<course>   course = "ml" | "math"
 *     {"lessons": {"0003-data-mining-tasks.html": {"done": true, "doneAt": "2026-12-12", "mastered": true}}}
 *   exam:<course>:<file>   written by exam.js: {"best": 85, "last": 70, "date": "2026-12-12"}
 *
 * What it does on any page that loads it
 *   - Lesson page (…/<course>/docs/lessons/…): adds a card before nav.footer-nav with a
 *     "done" toggle; if the page has a .drill, marks the lesson "mastered" when the drill's
 *     .streak reaches its data-goal (default 8).
 *   - Every link to a lesson file (…/lessons/00NN-….html) gets a ✓ badge if done
 *     (★ if the drill was mastered). The course comes from the link's resolved URL,
 *     so an ml page linking a math lesson reads the math progress.
 *   - Every link to an exam page (…/reference/exam-….html) shows the best saved score.
 *   - An element with id="progress-summary" (or any element with data-progress-summary) shows "N از M درس تمام شده" with a bar.
 *     Optional attributes: data-course="ml|math" (default: this page's course),
 *     data-total="14" (default: number of distinct lesson links of that course on the page).
 */
(function () {
  const LESSON_RE = /\/(ml|math)\/docs\/lessons\/(00\d\d-[^/?#]+\.html)$/;
  const EXAM_RE = /\/(ml|math)\/docs\/reference\/(exam-[^/?#]+\.html)$/;

  const read = (key) => { try { return JSON.parse(localStorage.getItem(key) || "null"); } catch (e) { return null; } };
  const write = (key, val) => { try { localStorage.setItem(key, JSON.stringify(val)); return true; } catch (e) { return false; } };
  const load = (course) => { const p = read("progress:" + course); return p && p.lessons ? p : { lessons: {} }; };
  const save = (course, p) => write("progress:" + course, p);
  const today = () => { const d = new Date(); const z = (n) => String(n).padStart(2, "0"); return `${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())}`; };

  const resolve = (href) => { try { return new URL(href, location.href); } catch (e) { return null; } };
  const pageMatch = location.pathname.match(LESSON_RE);
  const pageCourse = (location.pathname.match(/\/(ml|math)\/docs\//) || [])[1] || null;

  /* ---------- link badges ---------- */
  function decorate() {
    const cache = {};
    const prog = (c) => cache[c] || (cache[c] = load(c));
    document.querySelectorAll("a[href]").forEach((a) => {
      if (a.closest(".prog-card")) return;
      a.querySelectorAll(".prog-done, .prog-exam").forEach((x) => x.remove());
      const u = resolve(a.getAttribute("href"));
      if (!u) return;
      let m = u.pathname.match(LESSON_RE);
      if (m) {
        const st = prog(m[1]).lessons[m[2]];
        if (st && (st.done || st.mastered)) {
          const b = document.createElement("span");
          b.className = "prog-done" + (st.mastered ? " mastered" : "");
          b.textContent = st.mastered ? "★" : "✓";
          b.title = st.mastered ? (st.done ? "تمام شده، با تسلط بر تمرین بی‌پایان" : "تسلط بر تمرین بی‌پایان") : "تمام شده";
          b.setAttribute("aria-label", b.title);
          a.appendChild(b);
        }
        return;
      }
      m = u.pathname.match(EXAM_RE);
      if (m) {
        const ex = read(`exam:${m[1]}:${m[2]}`);
        if (ex && Number.isFinite(Number(ex.best))) {
          const b = document.createElement("span");
          b.className = "prog-exam";
          b.textContent = `بهترین: ${Math.round(Number(ex.best))}%`;
          a.appendChild(b);
        }
      }
    });
  }

  /* ---------- summary ---------- */
  function summary() {
    document.querySelectorAll("#progress-summary, [data-progress-summary]").forEach(renderSummary);
  }
  function renderSummary(box) {
    const course = box.dataset.course || pageCourse;
    if (!course) return;
    const p = load(course);
    const files = new Set();
    document.querySelectorAll("a[href]").forEach((a) => {
      if (a.closest("#progress-summary, [data-progress-summary]")) return;
      const u = resolve(a.getAttribute("href"));
      const m = u && u.pathname.match(LESSON_RE);
      if (m && m[1] === course) files.add(m[2]);
    });
    const given = Number(box.dataset.total);
    const total = given || files.size;
    // With an explicit total, count every stored lesson; otherwise only lessons linked on this page.
    const pool = given || !files.size ? Object.keys(p.lessons) : [...files];
    const done = Math.min(total, pool.filter((f) => p.lessons[f] && p.lessons[f].done).length);
    const pct = total ? Math.round((done / total) * 100) : 0;
    box.setAttribute("aria-live", "polite");
    box.classList.add("prog-summary");
    box.innerHTML =
      `<div class="prog-line"><span><strong>${done} از ${total}</strong> درس تمام شده</span>` +
      `<button type="button" class="prog-reset">پاک کردن پیشرفت</button></div>` +
      `<div class="prog-bar" role="progressbar" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${done}"><span style="width:${pct}%"></span></div>` +
      `<p class="prog-note">پیشرفت فقط در همین مرورگر ذخیره می‌شود.</p>`;
    box.querySelector(".prog-reset").addEventListener("click", () => {
      if (!confirm("پیشرفت همهٔ درس‌های این دوره در این مرورگر پاک شود؟")) return;
      try { localStorage.removeItem("progress:" + course); } catch (e) {}
      refresh();
    });
  }

  function refresh() { decorate(); summary(); card && card.render(); }

  /* ---------- lesson card ---------- */
  let card = null;
  if (pageMatch) {
    const [, course, file] = pageMatch;
    const nav = document.querySelector("nav.footer-nav");
    const el = document.createElement("div");
    el.className = "prog-card";
    el.innerHTML =
      `<button type="button" class="prog-toggle" aria-pressed="false"></button>` +
      `<span class="prog-status" aria-live="polite"></span>`;
    if (nav) nav.parentNode.insertBefore(el, nav); else (document.querySelector("main") || document.body).appendChild(el);
    const btn = el.querySelector(".prog-toggle"), status = el.querySelector(".prog-status");
    card = {
      render() {
        const st = load(course).lessons[file] || {};
        btn.setAttribute("aria-pressed", st.done ? "true" : "false");
        btn.textContent = st.done ? "تمام شده — برگردان" : "این درس را تمام کردم ✓";
        btn.classList.toggle("on", !!st.done);
        const parts = [];
        if (st.done) parts.push(`تمام شده در <span class="l">${st.doneAt || ""}</span>`);
        if (st.mastered) parts.push("تسلط بر تمرین بی‌پایان ✓");
        status.innerHTML = parts.join(" · ");
      },
    };
    btn.addEventListener("click", () => {
      const p = load(course);
      const st = p.lessons[file] || {};
      if (st.done) { st.done = false; delete st.doneAt; } else { st.done = true; st.doneAt = today(); }
      p.lessons[file] = st;
      save(course, p);
      refresh();
    });

    /* drill mastery: watch the streak counter written by drill.js */
    document.querySelectorAll(".drill").forEach((box) => {
      const goal = Number(box.dataset.goal || 8);
      const check = () => {
        const s = box.querySelector(".streak");
        if (!s || Number(s.textContent) < goal) return;
        const p = load(course);
        const st = p.lessons[file] || {};
        if (st.mastered) return;
        st.mastered = true;
        p.lessons[file] = st;
        save(course, p);
        refresh();
      };
      new MutationObserver(check).observe(box, { subtree: true, childList: true, characterData: true });
      check();
    });
  }

  refresh();
  /* other tabs (e.g. a lesson marked done while the roadmap is open) */
  window.addEventListener("storage", (e) => { if (e.key && /^(progress|exam):/.test(e.key)) refresh(); });
})();
