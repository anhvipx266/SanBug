// Tính điểm, thống kê và vẽ trang Thống kê. Phần tính toán không đụng tới DOM nên test được bằng node.

/* ---------- Điểm và cấp ---------- */
export const KILL_BONUS = 200;
export const multiplier = (combo) => Math.min(2, 1 + 0.1 * Math.max(0, combo - 1));
export function pointsFor(mark, combo, double) {
  const base = mark === "ok" ? 100 * multiplier(combo) : mark === "half" ? 50 : 0;
  return Math.round(base) * (double ? 2 : 1);
}
const RANKS = ["Thực tập sinh", "Lập trình viên", "Thợ săn bug", "Kỹ sư chính", "Trưởng nhóm", "Kiến trúc sư", "Huyền thoại"];
export function levelOf(xp) {
  const floor = (n) => 500 * n * (n - 1); // cấp 2 cần 1.000, cấp 3 cần 3.000, cấp 4 cần 6.000…
  let n = 1;
  while (xp >= floor(n + 1)) n++;
  return { n, rank: RANKS[Math.min(n, RANKS.length) - 1], xp, from: floor(n), to: floor(n + 1) };
}
export const creditOf = (a) => a.asked.length - a.wrong.length - a.partial.length / 2;
// Lượt làm từ trước khi có điểm game: 100 điểm mỗi câu đúng.
export const xpOf = (a) => a.points ?? Math.round(creditOf(a) * 100);
export const totalXp = (attempts) => attempts.reduce((n, a) => n + xpOf(a), 0);

/* ---------- Thống kê ---------- */
export const dayKey = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
export function summarize({ attempts, tests }, only = "", now = new Date()) {
  const runs = attempts.filter((a) => !only || a.test === only);
  const seen = new Map(); // "bài\nsố câu" → số lần gặp, số lần chưa đúng, kết quả gần nhất
  for (const a of runs) for (const id of a.asked) {
    const k = `${a.test}\n${id}`, q = seen.get(k) ?? { times: 0, missed: 0 };
    q.last = a.wrong.includes(id) ? "no" : a.partial.includes(id) ? "half" : "ok";
    q.times++; if (q.last !== "ok") q.missed++;
    seen.set(k, q);
  }
  const sections = [], weak = [];
  for (const t of tests) {
    if (only && t.name !== only) continue;
    const by = new Map();
    for (const q of t.questions) {
      const s = by.get(q.section) ?? { test: t.title, name: q.section ?? "Khác", total: 0, ok: 0, half: 0, no: 0 };
      by.set(q.section, s); s.total++;
      const r = seen.get(`${t.name}\n${q.id}`);
      if (!r) continue;
      s[r.last]++;
      if (r.last !== "ok") weak.push({ ...r, id: q.id, prompt: q.prompt, test: t.title });
    }
    sections.push(...[...by.values()].filter((s) => s.ok + s.half + s.no));
  }
  for (const s of sections) s.percent = Math.round((s.ok / s.total) * 100);
  sections.sort((a, b) => a.percent - b.percent);
  weak.sort((a, b) => b.missed - a.missed || (a.last === "no" ? 0 : 1) - (b.last === "no" ? 0 : 1));
  const days = Array.from({ length: 14 }, (_, i) => ({ day: dayKey(new Date(now.getFullYear(), now.getMonth(), now.getDate() - 13 + i)), count: 0 }));
  for (const a of runs) { const d = days.find((x) => a.date.startsWith(x.day)); if (d) d.count += a.asked.length; }
  const sum = (f) => runs.reduce((n, a) => n + f(a), 0);
  const timed = runs.filter((a) => a.seconds != null);
  const asked = sum((a) => a.asked.length);
  return {
    runs, sections, weak, days, asked,
    percent: asked ? Math.round((sum(creditOf) / asked) * 100) : 0,
    activeDays: new Set(runs.map((a) => a.date.slice(0, 10))).size,
    streak: Math.max(0, ...runs.map((a) => a.streak ?? 0)),
    best: Math.max(0, ...runs.map((a) => a.points ?? 0)),
    pace: timed.length ? Math.round(timed.reduce((n, a) => n + a.seconds, 0) / timed.reduce((n, a) => n + a.asked.length, 0)) : null,
  };
}

/* ---------- Trang thống kê ---------- */
export const fmt = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
export const clock = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
const shortDay = (d) => `${d.slice(8, 10)}/${d.slice(5, 7)}`;

export function levelBar(xp) {
  const l = levelOf(xp);
  return `<div class="level"><div><strong>Cấp ${l.n}: ${l.rank}</strong><span>${fmt(xp)}/${fmt(l.to)} điểm</span></div>
    <div class="track" role="img" aria-label="Còn ${fmt(l.to - xp)} điểm để lên cấp ${l.n + 1}"><i style="width:${((xp - l.from) / (l.to - l.from)) * 100}%"></i></div></div>`;
}

// Khung chung: lưới ngang, trục, và một vùng bắt chuột cao hết biểu đồ cho mỗi cột dữ liệu.
function frame({ width, ticks, max, unit, points, marks, esc }) {
  const L = 44, R = 26, T = 24, H = 190, w = Math.max(200, width - L - R), slot = w / points.length;
  const x = (i) => L + slot * (i + .5), y = (v) => T + H - (v / max) * H;
  const every = Math.ceil(points.length / Math.max(2, Math.floor(w / 58)));
  return `<svg width="${L + w + R}" height="${T + H + 30}" role="group">
    ${ticks.map((t) => `<line class="grid" x1="${L}" x2="${L + w}" y1="${y(t)}" y2="${y(t)}"/><text x="${L - 8}" y="${y(t) + 4}" text-anchor="end">${t}${unit}</text>`).join("")}
    ${points.map((p, i) => (points.length - 1 - i) % every ? "" : `<text x="${x(i)}" y="${T + H + 21}" text-anchor="middle">${esc(p.label)}</text>`).join("")}
    ${marks(x, y, slot)}
    ${points.map((p, i) => `<g class="hit" tabindex="0" role="img" aria-label="${esc(`${p.value}, ${p.detail}`)}" data-value="${esc(p.value)}" data-detail="${esc(p.detail)}"><rect x="${L + slot * i}" y="${T}" width="${slot}" height="${H}"/><line x1="${x(i)}" x2="${x(i)}" y1="${T}" y2="${T + H}"/></g>`).join("")}</svg>`;
}
function trend(runs, titles, width, esc) {
  const shown = runs.slice(-20);
  const points = shown.map((a) => ({ label: shortDay(a.date), value: `${a.percent}%`, detail: `${titles[a.test] ?? a.test}, ${a.scope}, ${a.date}` }));
  return frame({ width, max: 100, ticks: [0, 25, 50, 75, 100], unit: "%", points, esc, marks: (x, y) => {
    const last = shown.length - 1, v = shown[last].percent;
    const below = last > 0 && shown[last - 1].percent > v && v > 12; // tránh đè lên nét đi xuống
    return `<polyline class="line" points="${shown.map((a, i) => `${x(i)},${y(a.percent)}`).join(" ")}"/>
      ${shown.map((a, i) => `<circle class="dot" cx="${x(i)}" cy="${y(a.percent)}" r="5"/>`).join("")}
      <text class="value" x="${x(last)}" y="${y(v) + (below ? 22 : -12)}" text-anchor="middle">${v}%</text>`;
  } });
}
function daily(days, width, esc) {
  const top = Math.max(...days.map((d) => d.count)), step = [5, 10, 20, 25, 50, 100, 200, 500].find((s) => top <= s * 4) ?? 1000;
  const max = Math.max(1, Math.ceil(top / step)) * step;
  const points = days.map((d) => ({ label: shortDay(d.day), value: `${d.count} câu`, detail: shortDay(d.day) }));
  return frame({ width, max, ticks: Array.from({ length: max / step + 1 }, (_, i) => i * step), unit: "", points, esc, marks: (x, y, slot) => {
    const w = Math.min(24, slot - 4), peak = days.findIndex((d) => d.count === top);
    return days.map((d, i) => {
      if (!d.count) return "";
      const a = x(i) - w / 2, t = y(d.count), b = y(0), r = Math.min(4, b - t);
      return `<path class="col" d="M${a} ${b}V${t + r}q0 ${-r} ${r} ${-r}H${a + w - r}q${r} 0 ${r} ${r}V${b}Z"/>${i === peak ? `<text class="value" x="${x(i)}" y="${t - 8}" text-anchor="middle">${d.count}</text>` : ""}`;
    }).join("");
  } });
}

export function statsPage(el, data, { esc, inline, go }) {
  const titles = Object.fromEntries(data.tests.map((t) => [t.name, t.title]));
  const names = [...new Set(data.attempts.map((a) => a.test))];
  let only = "";
  if (!data.attempts.length) {
    el.innerHTML = `<div class="stats"><h1 tabindex="-1">Thống kê</h1><p>Chưa có lượt làm nào. Làm xong một bài là biểu đồ hiện ở đây.</p><p><button class="btn main" id="go">Chọn bài test</button></p></div>`;
    el.querySelector("#go").onclick = go;
    return () => {};
  }
  el.innerHTML = `<div class="stats"><h1 tabindex="-1">Thống kê</h1>
    <section class="stage-panel"><p class="hero">${fmt(totalXp(data.attempts))} <span>điểm</span></p>${levelBar(totalXp(data.attempts))}</section>
    ${names.length > 1 ? `<div class="fields"><label>Bài<select id="only"><option value="">Tất cả các bài</option>${names.map((n) => `<option value="${esc(n)}">${esc(titles[n] ?? n)}</option>`).join("")}</select></label></div>` : ""}
    <div id="slice"></div><div class="tip" hidden><strong></strong><span></span></div></div>`;
  const slice = el.querySelector("#slice"), tip = el.querySelector(".tip");

  const draw = () => {
    const s = summarize(data, only), many = new Set(s.sections.map((x) => x.test)).size > 1;
    const tile = (label, value) => `<div><dt>${label}</dt><dd>${value}</dd></div>`;
    slice.innerHTML = `
      <dl class="tiles">${tile("Tỉ lệ đúng", `${s.percent}%`)}${tile("Câu đã trả lời", fmt(s.asked))}${tile("Lượt làm", s.runs.length)}${tile("Ngày có ôn", s.activeDays)}${tile("Chuỗi đúng dài nhất", s.streak || "–")}${tile("Điểm cao nhất", s.best ? fmt(s.best) : "–")}${tile("Thời gian mỗi câu", s.pace == null ? "–" : `${s.pace} giây`)}</dl>
      <div class="charts">
        <section class="chart"><h2>Tỉ lệ đúng qua từng lượt</h2><p class="soft small">${s.runs.length === 1 ? "Mới có một lượt. Làm thêm để thấy xu hướng." : `Tính theo lần trả lời đầu${s.runs.length > 20 ? ", 20 lượt gần nhất" : ""}.`}</p><div class="plot" id="trend"></div></section>
        <section class="chart"><h2>Số câu trả lời mỗi ngày</h2><p class="soft small">14 ngày gần đây.</p><div class="plot" id="daily"></div></section>
      </div>
      <section class="chart"><h2>Độ vững theo phần</h2><p class="soft small">Phần trăm số câu bạn trả lời đúng hoàn toàn ở lần gặp gần nhất. Phần yếu nhất ở trên cùng.</p>
        ${s.sections.length ? `<div class="hbars">${s.sections.map((x) => {
          const rest = x.total - x.ok - x.half - x.no;
          const detail = `${x.ok} đúng, ${x.half} đúng một phần, ${x.no} sai${rest ? `, ${rest} chưa làm` : ""}`;
          return `<div class="hit" tabindex="0" role="img" aria-label="${esc(`${x.name}: ${x.percent}%, ${detail}`)}" data-value="${x.ok}/${x.total} câu vững" data-detail="${esc(detail)}"><span>${esc(x.name)}${many ? `<small>${esc(x.test)}</small>` : ""}</span><div class="bar"><i style="width:${x.percent}%"></i><b>${x.percent}%</b></div></div>`;
        }).join("")}</div>` : `<p>Không tìm thấy đề của các lượt này trong tests.</p>`}</section>
      ${s.weak.length ? `<section class="chart"><h2>Câu nên ôn trước</h2><ol class="weak">${s.weak.slice(0, 8).map((q) => `<li><span>${inline(q.prompt, {})}</span><span class="soft small">Câu ${q.id}, ${q.last === "no" ? "sai" : "đúng một phần"} ở lần gần nhất${q.times > 1 ? `, chưa đúng ${q.missed}/${q.times} lần` : ""}${many ? ` (${esc(q.test)})` : ""}</span></li>`).join("")}</ol>${s.weak.length > 8 ? `<p class="soft small">Còn ${s.weak.length - 8} câu nữa. Chọn phạm vi “Các câu còn sai” khi làm bài để gặp lại hết.</p>` : ""}</section>` : ""}
      <details><summary>Bảng các lượt làm</summary><div class="scroll" tabindex="0"><table><thead><tr><th>Ngày giờ</th><th>Bài</th><th>Phạm vi</th><th class="num">Số câu</th><th class="num">Tỉ lệ</th><th class="num">Điểm game</th><th class="num">Chuỗi</th><th class="num">Thời gian</th><th class="num">Power</th></tr></thead><tbody>
        ${[...s.runs].reverse().map((a) => `<tr><td>${esc(a.date)}</td><td>${esc(titles[a.test] ?? a.test)}</td><td>${esc(a.scope)}</td><td class="num">${esc(a.score)}</td><td class="num">${a.percent}%</td><td class="num">${a.points == null ? "–" : fmt(a.points)}</td><td class="num">${a.streak ?? "–"}</td><td class="num">${a.seconds == null ? "–" : clock(a.seconds)}</td><td class="num">${a.powers ?? "–"}</td></tr>`).join("")}</tbody></table></div>
        ${s.runs.some((a) => a.points == null) ? `<p class="soft small">Lượt không có điểm game được làm từ trước khi có tính năng này. Tổng điểm tính lượt đó 100 điểm mỗi câu đúng.</p>` : ""}</details>`;
    plots(s);
    slice.querySelectorAll(".hit").forEach((h) => {
      const show = (e) => {
        tip.firstChild.textContent = h.dataset.value; tip.lastChild.textContent = h.dataset.detail; tip.hidden = false;
        const r = h.getBoundingClientRect(), px = e.clientX ?? r.left + r.width / 2, py = e.clientY ?? r.top + 20;
        tip.style.left = `${Math.max(8, Math.min(innerWidth - tip.offsetWidth - 8, px + 14))}px`;
        tip.style.top = `${Math.max(8, py - tip.offsetHeight - 12)}px`;
      };
      h.onpointermove = show; h.onfocus = show;
      h.onpointerleave = h.onblur = () => { tip.hidden = true; };
    });
  };
  const plots = (s) => {
    for (const [id, svg] of [["#trend", (w) => trend(s.runs, titles, w, esc)], ["#daily", (w) => daily(s.days, w, esc)]]) {
      const box = slice.querySelector(id);
      box.innerHTML = svg(box.clientWidth);
    }
  };
  const pickTest = el.querySelector("#only");
  if (pickTest) pickTest.onchange = () => { only = pickTest.value; draw(); };
  draw();
  let width = innerWidth;
  const resize = () => { if (innerWidth !== width) { width = innerWidth; tip.hidden = true; draw(); } };
  addEventListener("resize", resize);
  return () => removeEventListener("resize", resize);
}
