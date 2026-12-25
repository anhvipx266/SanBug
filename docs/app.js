import { api } from "./data.mjs?v=17f95c63";
const $ = (s, el = document) => el.querySelector(s);
const main = $("#main");
let ST; // stats.mjs, nạp sau khi biết server là bản mới
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const num = (n) => String(n).replace(".", ",");
const shuffle = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const hash = (s) => {
  let h = [...s].reduce((x, c) => Math.imul(x ^ c.codePointAt(0), 16777619), 2166136261);
  h = Math.imul(h ^ (h >>> 16), 0x85ebca6b); h = Math.imul(h ^ (h >>> 13), 0xc2b2ae35);
  return (h ^ (h >>> 16)) >>> 0;
};
const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }, // chế độ riêng tư: vẫn chơi được, chỉ không nhớ
  del(k) { try { localStorage.removeItem(k); } catch {} },
};
/* ---------- Tùy chọn ---------- */
const prefs = { game: true, sound: true, fx: !matchMedia("(prefers-reduced-motion: reduce)").matches, ...store.get("quiz.prefs", {}) };
function applyPrefs() {
  for (const k of ["game", "sound", "fx"]) $(`#t-${k}`).setAttribute("aria-pressed", prefs[k]);
  document.body.classList.toggle("calm", !prefs.fx);
  $(".play")?.classList.toggle("plain", !prefs.game);
}
for (const k of ["game", "sound", "fx"]) $(`#t-${k}`).onclick = () => { prefs[k] = !prefs[k]; if (S && !prefs.game && !S.done) { S.armed = {}; save(); drawPowers(); orbit(); } if (!prefs.fx) FX.clear(); store.set("quiz.prefs", prefs); applyPrefs(); };

/* ---------- Âm thanh ---------- */
let audio;
// Tiếng chuông nhỏ: sóng sin kèm một bội âm tắt nhanh. Mỗi nốt là [tần số, lúc bắt đầu, độ dài, tần số trượt tới].
function beep(notes, vol = .1) {
  if (!prefs.sound) return;
  try {
    audio ??= new AudioContext();
    audio.resume();
    for (const [freq, at, len, to] of notes) {
      const t = audio.currentTime + at;
      for (const [mult, gain, decay] of [[1, vol, len], [3, vol * .18, len * .4]]) {
        const o = audio.createOscillator(), g = audio.createGain();
        o.type = "sine"; o.frequency.setValueAtTime(freq * mult, t);
        if (to) o.frequency.exponentialRampToValueAtTime(to * mult, t + len);
        g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(gain, t + .012); g.gain.exponentialRampToValueAtTime(0.0001, t + decay);
        o.connect(g).connect(audio.destination); o.start(t); o.stop(t + decay + .02);
      }
    }
  } catch {} // máy không có loa thì thôi
}
const sfx = {
  hit: (c) => { const f = 784 * 2 ** (Math.min(c, 12) / 12); beep([[f, 0, .16], [f * 1.5, .08, .3]]); },
  half: () => beep([[659, 0, .22, 587]]),
  miss: () => beep([[440, 0, .2, 392], [330, .16, .34, 277]], .08),
  scan: () => beep([[1047, 0, .12], [1319, .07, .12], [1568, .14, .12], [2093, .21, .35]], .07),
  undo: () => beep([[1568, 0, .12], [1319, .07, .12], [1047, .14, .12], [784, .21, .35]], .07),
  double: () => beep([[988, 0, .12], [1319, .05, .2], [988, .2, .12], [1568, .25, .4]], .08),
  shield: () => beep([[523, 0, .5], [659, .05, .5], [784, .1, .5], [1047, .15, .7]], .06),
  off: () => beep([[587, 0, .2, 440]], .06),
  evolve: () => beep([[784, 0, .1], [988, .08, .1], [1319, .16, .1], [1568, .24, .14], [2093, .34, .45]], .08),
  win: () => beep([[784, 0, .18], [988, .12, .18], [1175, .24, .18], [1568, .36, .5], [2093, .5, .6]]),
};

/* ---------- Markdown ---------- */
const KEYWORDS = "and break continue do else elseif end export false for function if in local nil not or repeat return self then true type until while const let class new implements private readonly constructor".split(" ");
function highlight(code) {
  const re = /(--\[\[[\s\S]*?\]\]|--[^\n]*|\/\/ [^\n]*)|("(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|`(?:\\.|[^`\\])*`)|(\b\d[\d_.]*\b)|([A-Za-z_]\w*)(?=(\s*\()?)/g;
  let out = "", at = 0;
  for (const m of code.matchAll(re)) {
    const cls = m[1] ? "c" : m[2] ? "s" : m[3] ? "n" : KEYWORDS.includes(m[4]) ? "k" : m[5] ? "f" : "";
    out += esc(code.slice(at, m.index)) + (cls ? `<span class="${cls}">${esc(m[0])}</span>` : esc(m[0]));
    at = m.index + m[0].length;
  }
  return out + esc(code.slice(at));
}
// Công thức kiểu LaTeX đơn giản trong $...$: phân số, chỉ số trên dưới, vài ký hiệu.
const SYMBOLS = { times: "×", Rightarrow: "⇒", approx: "≈", beta: "β", Delta: "Δ", sum: "Σ", infty: "∞", le: "≤", ge: "≥", ne: "≠", cdot: "·", alpha: "α", left: "", right: "" };
function math(tex) {
  let i = 0;
  const group = () => { // sau "{", đọc tới "}" tương ứng
    let depth = 1, from = ++i;
    while (i < tex.length && depth) { if (tex[i] === "{") depth++; else if (tex[i] === "}") depth--; i++; }
    return math(tex.slice(from, i - 1));
  };
  const arg = () => (tex[i] === "{" ? group() : esc(tex[i++] ?? ""));
  let out = "";
  while (i < tex.length) {
    const c = tex[i];
    if (c === "\\") {
      const name = tex.slice(i + 1).match(/^[a-zA-Z]+/)?.[0];
      if (!name) { out += esc(tex[i + 1] === "," || tex[i + 1] === " " ? " " : tex[i + 1] ?? ""); i += 2; continue; }
      i += name.length + 1;
      if (name === "frac") out += `<span class="frac"><span>${arg()}</span><span>${arg()}</span></span>`;
      else if (name === "text") out += arg();
      else { out += SYMBOLS[name] ?? esc(name); if (tex[i] === " " && /^(Delta|sum|beta|alpha|left|right)$/.test(name)) i++; }
    } else if (c === "_") { i++; out += `<sub>${arg()}</sub>`; }
    else if (c === "^") { i++; out += `<sup>${arg()}</sup>`; }
    else if (c === "{") out += group();
    else { out += c === "-" ? "−" : esc(c); i++; }
  }
  return out;
}
function inline(text, links) {
  const kept = [];
  const keep = (html) => `\u0001${kept.push(html) - 1}\u0002`;
  const open = (key, label) => links[key] ? `<a href="obsidian://open?vault=${encodeURIComponent(test?.vault ?? "")}&file=${encodeURIComponent(links[key])}">${esc(label)}</a>` : esc(label);
  let s = text
    .replace(/\$((?:\\.|[^$\\\n])+)\$/g, (_, m) => keep(`<span class="math">${math(m)}</span>`))
    .replace(/`([^`]+)`/g, (_, c) => keep(`<code>${esc(c)}</code>`))
    .replace(/\[\[([^\]]+)\]\]/g, (_, w) => keep(open(w, w.split("|").at(-1))))
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, l, u) => keep(/^https?:\/\//.test(u) ? `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(l)}</a>` : open(u, l)));
  s = esc(s).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>").replace(/\*([^*\s][^*]*)\*/g, "<em>$1</em>");
  while (/\u0001\d+\u0002/.test(s)) s = s.replace(/\u0001(\d+)\u0002/g, (_, i) => kept[i]);
  return s;
}
function md(text, links) {
  return text.split(/^(```[^\n]*\n[\s\S]*?\n```)$/m).map((part) => {
    const code = part.match(/^```[^\n]*\n([\s\S]*?)\n```$/);
    if (code) return `<pre tabindex="0"><code>${highlight(code[1])}</code></pre>`;
    let html = "", list = false, rows = [];
    const table = () => {
      if (!rows.length) return;
      const [head, ...body] = rows.filter((c) => !c.every((x) => /^:?-+:?$/.test(x)));
      const num = (x) => /^[\d.,%\s+−-]+$/.test(x);
      html += `<div class="scroll" tabindex="0"><table><thead><tr>${head.map((c) => `<th>${inline(c, links)}</th>`).join("")}</tr></thead><tbody>${body.map((r) => `<tr>${r.map((c) => `<td${num(c) ? ' class="num"' : ""}>${inline(c, links)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
      rows = [];
    };
    for (const l of [...part.split("\n"), ""]) {
      if (/^\s*\|.*\|\s*$/.test(l)) { if (list) { html += "</ul>"; list = false; } rows.push(l.trim().slice(1, -1).split("|").map((c) => c.trim())); continue; }
      table();
      const item = l.match(/^\s*(?:[-*]|\d+\.) (.+)/);
      if (list && !item) { html += "</ul>"; list = false; }
      if (item) { if (!list) html += "<ul>"; list = true; html += `<li>${inline(item[1], links)}</li>`; }
      else if (l.trim()) html += `<p>${inline(l, links)}</p>`;
    }
    return html + (list ? "</ul>" : "");
  }).join("");
}

/* ---------- Boss ---------- */
// Boss là các bé thú vẽ bằng vector. Mỗi bài một loài, một màu và một tên, tính từ tên bài.
const SPECIES = ["cat", "bunny", "bear", "chick", "frog"];
// [thân, viền, phần sáng]
const SKINS = [["#ffb3d1", "#d9628f", "#fff0f6"], ["#d9c2ff", "#8f6bd1", "#f6efff"], ["#b5efd8", "#4fae8a", "#ecfff7"], ["#ffd6b0", "#d98a4f", "#fff4e8"], ["#fff3d6", "#d9a94f", "#ffffff"], ["#bfe3ff", "#5a9bd4", "#f0f9ff"]];
const NAMES = ["Mochi", "Bông Gòn", "Kẹo Dẻo", "Bánh Flan", "Sữa Dâu", "Đậu Đỏ"];
const LINES = {
  start: ["Hi hi, bắt được tớ không nào?", "Tớ đợi cậu nãy giờ đó nha!", "Hôm nay cậu học bài chưa đó?", "Chơi với tớ một lúc nha!", "Cậu tới rồi! Tớ mừng ghê."],
  hit: ["Ui da! Cậu học bài thật à?", "Á, nhột quá!", "Khoan khoan, cho tớ thở tí!", "Hức, cậu giỏi ghê…", "Oái, trúng má tớ rồi!", "Cậu thuộc bài ghê á.", "Từ từ thôi, tớ chóng mặt.", "Ơ kìa, câu này mà cậu cũng biết!"],
  crit: ["Cậu giỏi quá, tớ sợ rồi!", "Dừng lại đi mà, tớ xin đó!", "Đúng liên tục luôn, ghê thiệt!", "Tớ chạy không kịp nữa rồi!", "Cậu là học bá hả?"],
  half: ["Suýt trúng tớ rồi nha.", "Mới chạm được cái đuôi thôi.", "Gần lắm rồi đó!", "Trúng có xíu à, hông đau."],
  miss: ["Hì hì, trượt rồi nè!", "Đọc lời giải đi, tớ đợi cậu.", "Câu này tớ giữ nha!", "Hổng sao, lần sau cậu nhớ liền à.", "Lêu lêu, hụt rồi!", "Tớ né được rồi nha.", "Cậu coi lại câu này giùm tớ nhé."],
  low: ["Tớ mệt quá rồi…", "Nhẹ tay thôi nha, tớ sắp xỉu.", "Còn xíu tim thôi à, hu hu.", "Cho tớ nghỉ một tí được hông?"],
  dead: ["Tớ chịu thua… nhưng chờ xíu nha!", "Cậu thắng rồi! Giỏi quá à.", "Oa, tớ thua thiệt rồi.", "Hức, cho tớ đi thay đồ cái đã."],
  reborn: ["Tèn ten! Tớ xinh hơn chưa?", "Tớ quay lại rồi nè, đẹp hông?", "Thay đồ xong rồi, chơi tiếp nha!", "Cậu thấy bộ mới của tớ sao?", "Lần này tớ dễ thương gấp đôi đó!"],
  later: ["Để sau hả? Tớ nhớ đó nha.", "Lát mình gặp lại câu này nha!", "Ừa, từ từ cũng được."],
  power: ["Ớ, cậu có phép thuật hả?", "Chơi vậy ăn gian à nha!", "Oa, lấp lánh quá!"],
};
// Tên của bé thú ở từng hình dạng: mỗi lần thua là một bộ cánh mới, dễ thương hơn.
const FORMS = ["", "thắt nơ", "đội hoa", "thiên thần", "công chúa"];
const bossTitle = (name, form = 0) => [bossOf(name).name, (bossOf(name).forms ?? FORMS)[Math.min(form, 4)], form > 4 ? `cấp ${form - 3}` : ""].filter(Boolean).join(" ");
const EVOLVE_NEWS = "Bé thú có bộ cánh mới";
const AURA = 1;
const pick = (a) => a[Math.floor(Math.random() * a.length)];
// Boss nói một câu thuộc loại `kind`, tránh lặp lại câu vừa nói.
let lastLine = "";
function say(kind) {
  const el = $(".say");
  if (!el) return;
  const fresh = LINES[kind].filter((l) => l !== lastLine);
  el.textContent = lastLine = pick(fresh.length ? fresh : LINES[kind]);
}
// Máu của mỗi hình dạng: khoảng một phần năm số câu, để một lượt gặp được vài hình dạng.
const formHp = (n) => Math.max(30, Math.ceil(n / 5) * 10);
// Hình dạng càng cao thì quầng sáng quanh boss càng rõ.
function aura() {
  const b = $(".boss");
  if (!b) return;
  b.style.setProperty("--aura", bossOf(S.name, S.form).skin[AURA]);
  b.style.setProperty("--aura-size", `${Math.min(S.form, 4) * 4}px`);
}
// Bài có boss chọn riêng thay cho boss tính từ tên bài. Sâu róm tới hình dạng thứ ba thì hóa bướm.
const BOSS_FOR = { "Tài chính quốc tế": { kind: "worm", skin: SKINS[2], name: "Sâu Róm", forms: ["", "thắt nơ", "đội hoa", "hóa bướm", "bướm công chúa"] } };
const bossOf = (name) => { const h = hash(name); return { kind: SPECIES[(h >>> 13) % 5], skin: SKINS[(h >>> 4) % 6], name: NAMES[(h >>> 8) % 6], ...BOSS_FOR[name] }; };
// Phụ kiện theo hình dạng: 1 nơ, 2 vòng hoa, 3 vòng thánh và cánh, 4 vương miện, cánh và cầu vồng.
function bossSvg(name, form = 0) {
  const { kind, skin: [fill, line, pale] } = bossOf(name), lv = Math.min(form, 4);
  const ink = "#4a2340", pink = "#ff9ec4", gold = "#ffc94d", frog = kind === "frog", worm = kind === "worm";
  const shape = `fill="${fill}" stroke="${line}" stroke-width="3" stroke-linejoin="round"`;
  const pair = (s) => `${s}<g transform="translate(120 0) scale(-1 1)">${s}</g>`; // vẽ bên trái, soi gương sang phải
  const ex = frog ? 36 : 41, ey = frog ? 31 : 58, big = 1 + lv * .05;
  const star = (x, y, s, c) => `<path class="twinkle" fill="${c}" d="M${x} ${y - s}l${s * .3} ${s * .7} ${s * .7} ${s * .3}-${s * .7} ${s * .3}-${s * .3} ${s * .7}-${s * .3}-${s * .7}-${s * .7}-${s * .3} ${s * .7}-${s * .3}z"/>`;
  const flower = (x, y, c) => `<g transform="translate(${x} ${y})">${[0, 72, 144, 216, 288].map((a) => `<circle cy="-4.2" r="3.4" fill="${c}" transform="rotate(${a})"/>`).join("")}<circle r="2.5" fill="${gold}"/></g>`;
  const bow = `<g transform="translate(88 31) rotate(20)"><path fill="#ff6fa5" stroke="#c2356f" stroke-width="2" stroke-linejoin="round" d="M0 0l-13-8v16zM0 0l13-8v16z"/><circle r="4.2" fill="${pink}" stroke="#c2356f" stroke-width="2"/></g>`;
  const wings = worm
    ? pair(`<path fill="#ffc6de" stroke="#d9628f" stroke-width="2.5" stroke-linejoin="round" d="M22 58C14 22-8 24-3 46C-4 54 6 60 22 60zM22 62C4 62-5 72 2 83C9 91 20 80 22 64z"/><circle cx="6" cy="42" r="4.5" fill="#fff" opacity=".85"/><circle cx="9" cy="74" r="3.5" fill="#d2b4ff"/>`)
    : pair(`<path fill="#fff" stroke="#d9c2ff" stroke-width="2.5" stroke-linejoin="round" d="M20 58C6 40-8 50 0 62c-8 2-5 13 5 12c-3 8 9 11 17 2z"/>`);
  const rainbow = ["#ffd3e4", "#fff3a6", "#c5f7df"].map((c, i) => `<circle cx="60" cy="60" r="${57 - i * 5}" stroke="${c}" stroke-width="4" opacity=".85"/>`).join("");
  const behind = [``, ``, ``, wings, (worm ? "" : rainbow) + wings][lv];
  // Sâu róm: đầu thu nhỏ nằm bên trái, ba đốt thân có lông tơ nối ra sau.
  const hair = (x, y, r) => [-34, 0, 34].map((a) => { const t = a * Math.PI / 180, sx = Math.sin(t), cy = Math.cos(t); return `M${(x + r * sx).toFixed(1)} ${(y - r * cy).toFixed(1)}l${(5 * sx).toFixed(1)} ${(-5 * cy).toFixed(1)}`; }).join("");
  const seg = (x, y, r, c) => `<ellipse ${shape} cx="${x - 5}" cy="99" rx="4.5" ry="3"/><ellipse ${shape} cx="${x + 6}" cy="99" rx="4.5" ry="3"/><circle fill="${c}" stroke="${line}" stroke-width="3" cx="${x}" cy="${y}" r="${r}"/><path stroke="${line}" stroke-width="2.2" stroke-linecap="round" d="${hair(x, y, r)}"/>`;
  const tail = worm ? seg(108, 86, 11, fill) + seg(96, 81, 17, pale) + seg(78, 78, 20, fill) : "";
  const wear = [
    ``,
    bow,
    flower(33, 36, pink) + flower(45, 28, "#fff") + flower(60, 25, "#d2b4ff") + flower(75, 28, "#fff") + flower(87, 36, pink) + star(108, 20, 5, gold),
    `<ellipse cx="60" cy="9" rx="20" ry="5.5" stroke="${gold}" stroke-width="4.5"/><ellipse cx="60" cy="9" rx="20" ry="5.5" stroke="#fff6cc" stroke-width="1.5"/>` + bow + star(12, 24, 5, gold) + star(108, 84, 4, pink),
    `<path fill="${gold}" stroke="#d98a00" stroke-width="2" stroke-linejoin="round" d="M41 29l-4-19 11 9 12-15 12 15 11-9-4 19z"/><circle cx="60" cy="21" r="3.2" fill="#ff6fa5"/><circle cx="48" cy="23.5" r="2.2" fill="#7fd4ff"/><circle cx="72" cy="23.5" r="2.2" fill="#7fd4ff"/>` + star(10, 18, 6, gold) + star(111, 24, 5, pink) + star(106, 90, 4, gold) + star(13, 88, 4, "#d2b4ff"),
  ][lv];
  const back = {
    cat: pair(`<path ${shape} d="M20 46L25 13l27 17z"/><path fill="${pink}" d="M28 36l2.5-14 13 8.5z"/>`),
    bunny: pair(`<ellipse ${shape} cx="42" cy="20" rx="9.5" ry="23" transform="rotate(-9 42 20)"/><ellipse fill="${pink}" cx="42" cy="22" rx="4" ry="15" transform="rotate(-9 42 22)"/>`),
    bear: pair(`<circle ${shape} cx="24" cy="33" r="13"/><circle fill="${pale}" cx="24" cy="33" r="6"/>`),
    chick: `<path ${shape} d="M60 27q-10-14-1-18q-1 7 5 5q-1-6 6-6q-1 8-5 19z"/>` + pair(`<ellipse ${shape} cx="13" cy="72" rx="8" ry="13" transform="rotate(18 13 72)"/>`),
    frog: pair(`<circle ${shape} cx="36" cy="32" r="15"/>`),
    worm: pair(`<path stroke="${line}" stroke-width="3" stroke-linecap="round" d="M46 31q-9-11-5-21"/><circle cx="41" cy="9" r="5" fill="${pink}" stroke="${line}" stroke-width="2"/>`) + `<path stroke="${line}" stroke-width="2.6" stroke-linecap="round" d="M53 26l-3-8M60 25v-9M67 26l3-8"/>`,
  }[kind];
  const front = {
    cat: pair(`<path stroke="${line}" stroke-width="2" stroke-linecap="round" d="M9 60l13 2M10 70l12-2"/>`) + `<path fill="${pink}" d="M57 63h6l-3 3.5z"/>`,
    bunny: `<rect x="56.5" y="71" width="7" height="6" rx="1.5" fill="#fff" stroke="${line}" stroke-width="1.5"/>`,
    bear: `<ellipse cx="60" cy="70" rx="15" ry="11" fill="${pale}"/><ellipse cx="60" cy="64.5" rx="4.5" ry="3.2" fill="${ink}"/>`,
    chick: "", frog: "", worm: "",
  }[kind];
  const mouth = kind === "chick"
    ? `<path fill="#ffb347" stroke="#d98a4f" stroke-width="2" stroke-linejoin="round" d="M53 65h14l-7 8z"/>`
    : `<path class="idle-only" stroke="${ink}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" d="${frog ? "M42 68q18 12 36 0" : "M53 68q3.5 4.5 7 0q3.5 4.5 7 0"}"/>
       <path class="laugh-only" fill="#ff6f91" stroke="${ink}" stroke-width="2.4" stroke-linejoin="round" d="M52 67q8 12 16 0z"/>
       <ellipse class="hurt-only" cx="60" cy="71" rx="3.5" ry="4" fill="${ink}"/>`;
  const eyes = `<g class="idle-only blink">${pair(`<ellipse cx="${ex}" cy="${ey}" rx="${6 * big}" ry="${7.5 * big}" fill="${ink}"/>`)}
      <circle cx="${ex + 2}" cy="${ey - 3}" r="${2.4 * big}" fill="#fff"/><circle cx="${122 - ex}" cy="${ey - 3}" r="${2.4 * big}" fill="#fff"/><circle cx="${ex - 2}" cy="${ey + 3.5}" r="1.2" fill="#fff"/><circle cx="${118 - ex}" cy="${ey + 3.5}" r="1.2" fill="#fff"/></g>
    <g fill="none" stroke="${ink}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
      <g class="laugh-only">${pair(`<path d="M${ex - 6} ${ey + 3}q6-9 12 0"/>`)}</g><g class="hurt-only">${pair(`<path d="M${ex - 5} ${ey - 5}l10 5-10 5"/>`)}</g></g>`;
  return `<svg class="pal" viewBox="0 0 120 110" fill="none" aria-hidden="true"><ellipse cx="${worm ? 64 : 60}" cy="104" rx="${worm ? 52 : 36}" ry="5" fill="#0000002b"/>
    ${worm && lv === 4 ? rainbow : ""}${tail}<g${worm ? ' transform="translate(4 26) scale(.72)"' : ""}>${behind}${back}<ellipse ${shape} cx="60" cy="62" rx="46" ry="38"/><ellipse cx="60" cy="82" rx="24" ry="13" fill="${pale}" opacity=".8"/>
    <ellipse cx="35" cy="38" rx="9" ry="5" fill="#fff" opacity=".5" transform="rotate(-28 35 38)"/>
    ${worm ? "" : pair(`<ellipse ${shape} cx="40" cy="97" rx="11" ry="6.5"/>`)}${front}
    ${pair(`<ellipse cx="${frog ? 26 : 28}" cy="${frog ? 62 : 69}" rx="7" ry="4.2" fill="#ff8fb8" opacity=".75"/>`)}${eyes}${mouth}${wear}</g></svg>`;
}
function confetti() {
  if (!prefs.fx) return;
  const colors = ["#ffc94d", "#ff8fb8", "#d2b4ff", "#a8ead2"];
  for (let i = 0; i < 60; i++) {
    const b = document.createElement("i");
    b.className = "bit"; b.style.background = colors[i % 4]; b.style.left = Math.random() * 100 + "vw"; b.style.top = "-12px";
    document.body.append(b);
    b.animate([{ transform: "none" }, { transform: `translate(${Math.random() * 160 - 80}px, 105vh) rotate(${Math.random() * 900}deg)` }],
      { duration: 1400 + Math.random() * 1400, delay: Math.random() * 400, easing: "cubic-bezier(.3,.2,.7,1)", fill: "both" }).finished.finally(() => b.remove());
  }
}

/* ---------- Trạng thái ---------- */
let test = null; // đề đang làm
let S = null;    // lượt làm, lưu được để làm tiếp
let locked = false;
let asked = 0;     // lúc câu hiện ra, để đo thời gian trả lời
let leave = () => {}; // dọn trang thống kê khi rời đi
// Power dùng không giới hạn: Quét lỗi bấm là chạy, ba power còn lại bật một lần, giữ tới khi tắt.
const POWERS = {
  scan: { key: "Q", name: "Kính lúp", text: "Bỏ 2 lựa chọn sai. Đúng thì tính một phần." },
  undo: { key: "W", name: "Quay ngược", text: "Sai được chọn lại. Đúng lần hai tính một phần." },
  double: { key: "E", name: "Đũa thần", text: "Gấp đôi điểm và sát thương." },
  shield: { key: "R", name: "Trái tim", text: "Trả lời sai vẫn giữ chuỗi đúng." },
};
const WAND = `<rect x="29.5" y="20" width="5" height="41" rx="2.5" fill="#ff8fb8"/><rect x="29.5" y="20" width="2.2" height="41" rx="1.1" fill="#ffd3e4"/><path fill="#ffc94d" stroke="#fff3c4" stroke-width="1.2" stroke-linejoin="round" d="M32-2l4.1 8.6 9.4 1.2-6.9 6.5 1.8 9.3L32 19l-8.4 4.6 1.8-9.3-6.9-6.5 9.4-1.2z"/><circle cx="29.5" cy="9.5" r="1.1" fill="#7a4b00"/><circle cx="34.5" cy="9.5" r="1.1" fill="#7a4b00"/><path stroke="#7a4b00" stroke-width="1" stroke-linecap="round" d="M30.5 12.5q1.5 1.5 3 0"/>`;
const ICONS = {
  // Kính lúp hồng soi một bé bọ rùa
  scan: `<g class="lens"><path stroke="#ff8fb8" stroke-width="9" stroke-linecap="round" d="M43 43l12 12"/><path stroke="#ffd3e4" stroke-width="3" stroke-linecap="round" d="M45.5 43.5l8.5 8.5"/><circle cx="27" cy="27" r="19" fill="#ecfaff"/>
    <path stroke="#4a2340" stroke-width="1.8" stroke-linecap="round" d="M24 15l-2.5-4M30 15l2.5-4"/><circle cx="27" cy="18.5" r="5.5" fill="#4a2340"/><ellipse cx="27" cy="29" rx="10.5" ry="10" fill="#ff6f91"/><path stroke="#4a2340" stroke-width="1.5" d="M27 19.5v19"/>
    <circle cx="22" cy="26.5" r="2.1" fill="#4a2340"/><circle cx="32" cy="26.5" r="2.1" fill="#4a2340"/><circle cx="23.5" cy="33.5" r="1.7" fill="#4a2340"/><circle cx="30.5" cy="33.5" r="1.7" fill="#4a2340"/><circle cx="24.8" cy="17.8" r="1.2" fill="#fff"/><circle cx="29.2" cy="17.8" r="1.2" fill="#fff"/>
    <path class="ray" stroke="#5fc8e8" stroke-width="2.5" d="M11 27h32"/><circle cx="27" cy="27" r="19" stroke="#5fc8e8" stroke-width="5"/><path stroke="#fff" stroke-width="2.5" stroke-linecap="round" d="M9.5 21A18.5 18.5 0 0 1 21 9.5"/></g>
    <path class="twinkle" fill="#ffc94d" d="M55 5l1.8 4.2 4.2 1.8-4.2 1.8-1.8 4.2-1.8-4.2-4.2-1.8 4.2-1.8z"/><path class="twinkle" fill="#ff8fb8" d="M8 48l1.2 2.8 2.8 1.2-2.8 1.2-1.2 2.8-1.2-2.8-2.8-1.2 2.8-1.2z"/>`,
  // Đồng hồ má hồng với mũi tên quay ngược
  undo: `<g class="turn"><path stroke="#b98af5" stroke-width="7" stroke-linecap="round" d="M17.9 19.9A20 20 0 1 1 14.7 44"/><path fill="#b98af5" stroke="#b98af5" stroke-width="3" stroke-linejoin="round" d="M7 31l2.5-19.5L26 28z"/></g><circle cx="32" cy="34" r="13.5" fill="#fff" stroke="#e3d0ff" stroke-width="2"/><path stroke="#4a2340" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" d="M32 25.5v7l4.5 2"/><circle cx="24.5" cy="38.5" r="2.4" fill="#ffb3cf"/><circle cx="39.5" cy="38.5" r="2.4" fill="#ffb3cf"/><path stroke="#4a2340" stroke-width="1.6" stroke-linecap="round" d="M29 40q3 3 6 0"/><path class="twinkle" fill="#ffc94d" d="M55 8l1.5 3.5 3.5 1.5-3.5 1.5-1.5 3.5-1.5-3.5-3.5-1.5 3.5-1.5z"/><path class="twinkle" fill="#d2b4ff" d="M9 50.5l1.1 2.4 2.4 1.1-2.4 1.1-1.1 2.4-1.1-2.4-2.4-1.1 2.4-1.1z"/>`,
  // Hai cây đũa phép ngôi sao bắt chéo
  double: `<g class="swords"><g transform="rotate(-42 32 34)"><g class="s1">${WAND}</g></g><g transform="rotate(42 32 34)"><g class="s2">${WAND}</g></g></g><path class="twinkle" fill="#ff8fb8" d="M32 47l1.5 3.5 3.5 1.5-3.5 1.5-1.5 3.5-1.5-3.5-3.5-1.5 3.5-1.5z"/><path class="twinkle" fill="#ffe9a8" d="M32 4.5l1.1 2.4 2.4 1.1-2.4 1.1-1.1 2.4-1.1-2.4-2.4-1.1 2.4-1.1z"/>`,
  // Khiên hình trái tim biết cười
  shield: `<defs><linearGradient id="g-heart" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a6f2cf"/><stop offset="1" stop-color="#52cf99"/></linearGradient></defs><path fill="url(#g-heart)" stroke="#2f9e73" stroke-width="3" stroke-linejoin="round" d="M32 57C13 43.5 6 32 6 22a13 13 0 0 1 26-3.5A13 13 0 0 1 58 22c0 10-7 21.5-26 35z"/><path fill="#c5f7df" d="M13 22a7 7 0 0 1 7-7 1.5 1.5 0 0 1 0 3 4 4 0 0 0-4 4 1.5 1.5 0 0 1-3 0z"/><circle cx="24.5" cy="29" r="2.3" fill="#1d5c43"/><circle cx="39.5" cy="29" r="2.3" fill="#1d5c43"/><circle cx="20" cy="34.5" r="2.8" fill="#ffb3cf"/><circle cx="44" cy="34.5" r="2.8" fill="#ffb3cf"/><path stroke="#1d5c43" stroke-width="2" stroke-linecap="round" d="M27.5 35q4.5 4.5 9 0"/><path class="glint" fill="#fff" d="M12 24l13-11h5L13 28z"/><path class="twinkle" fill="#ffc94d" d="M56 4l1.5 3.5 3.5 1.5-3.5 1.5-1.5 3.5-1.5-3.5-3.5-1.5 3.5-1.5z"/><path class="twinkle" fill="#ff8fb8" d="M8 46.5l1.1 2.4 2.4 1.1-2.4 1.1-1.1 2.4-1.1-2.4-2.4-1.1 2.4-1.1z"/>`,
};
const icon = (k) => `<svg class="ico" viewBox="0 0 64 64" fill="none" aria-hidden="true">${ICONS[k]}</svg>`;

/* ---------- Hiệu ứng power ---------- */
function flash(parent, cls, html, ms) {
  if (!prefs.fx || !parent) return;
  const el = document.createElement("div");
  el.className = cls; el.innerHTML = html; el.setAttribute("aria-hidden", "true");
  parent.append(el);
  setTimeout(() => el.remove(), ms);
}
// Lớp hạt: một canvas phủ màn hình, chỉ chạy khi còn hạt sống.
const FX = (() => {
  const TAU = 2 * Math.PI, rnd = (a, b) => a + Math.random() * (b - a), out = (k) => 1 - (1 - k) ** 3;
  const halos = {};
  let cv, g, list = [], last = 0, raf = 0;
  const halo = (c) => halos[c] ??= (() => {
    const s = document.createElement("canvas"), x = s.getContext("2d"), f = x.createRadialGradient(32, 32, 0, 32, 32, 32);
    s.width = s.height = 64;
    f.addColorStop(0, "#fff"); f.addColorStop(.18, c); f.addColorStop(.45, c + "55"); f.addColorStop(1, c + "00");
    x.fillStyle = f; x.fillRect(0, 0, 64, 64);
    return s;
  })();
  function size() {
    const q = Math.min(devicePixelRatio, 2), w = Math.round(innerWidth * q), h = Math.round(innerHeight * q);
    if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
    g.setTransform(q, 0, 0, q, 0, 0);
  }
  function loop(now) {
    const gap = (now - last) / 1000, dt = Math.max(0, Math.min(.05, gap)), old = gap > .4 ? [] : list; // thẻ vừa bị ẩn: bỏ hạt cũ
    last = now; list = []; size(); g.clearRect(0, 0, innerWidth, innerHeight);
    for (const a of old) {
      a.t += dt;
      if (a.t < 0) { list.push(a); continue; }
      if (a.t >= a.life) { a.end?.(); continue; }
      g.save(); a.draw(g, a.t / a.life, dt, a); g.restore();
      list.push(a);
    }
    raf = list.length ? requestAnimationFrame(loop) : 0;
  }
  function add(life, draw, delay = 0, more = {}) {
    if (!prefs.fx || list.length > 1200) return;
    if (!cv) { cv = document.createElement("canvas"); cv.className = "fx"; cv.setAttribute("aria-hidden", "true"); document.body.append(cv); g = cv.getContext("2d"); }
    list.push({ t: -delay, life, draw, ...more });
    if (!raf) { last = performance.now(); raf = requestAnimationFrame(loop); }
  }
  const dot = (g, c, x, y, r, alpha) => { g.globalAlpha = Math.max(0, alpha); g.drawImage(halo(c), x - r, y - r, r * 2, r * 2); };
  const fx = {
    rnd,
    clear() { list = []; },
    glow: (x, y, c, r, life = .4, delay = 0) => add(life, (g, k) => dot(g, c, x, y, r * (.6 + .4 * out(k)), 1 - k), delay),
    ring: (x, y, c, r, life = .6, delay = 0, w = 7) => add(life, (g, k) => {
      g.globalAlpha = (1 - k) ** 1.5; g.strokeStyle = c; g.shadowColor = c; g.shadowBlur = 14; g.lineWidth = .5 + w * (1 - k);
      g.beginPath(); g.arc(x, y, r * out(k), 0, TAU); g.stroke();
    }, delay),
    // Tia lửa: vệt sáng dài theo vận tốc, có lực cản và trọng lực.
    spark(x, y, c, { a = rnd(0, TAU), v = rnd(120, 420), life = rnd(.35, .8), w = rnd(1.5, 3), grav = 260, delay = 0 } = {}) {
      let vx = Math.cos(a) * v, vy = Math.sin(a) * v;
      add(life, (g, k, dt) => {
        const drag = Math.exp(-3 * dt); vx *= drag; vy = vy * drag + grav * dt; x += vx * dt; y += vy * dt;
        g.lineCap = "round"; g.beginPath(); g.moveTo(x, y); g.lineTo(x - vx * .06, y - vy * .06);
        g.globalAlpha = (1 - k) * .4; g.strokeStyle = c; g.lineWidth = w * 3; g.stroke();
        g.globalAlpha = 1 - k; g.strokeStyle = k < .35 ? "#fff" : c; g.lineWidth = w * (1 - k * .6); g.stroke();
      }, delay);
    },
    sparks: (n, x, y, c, o = {}) => { for (let i = 0; i < n; i++) fx.spark(x, y, c, { ...o, a: o.arc ? rnd(...o.arc) : undefined }); },
    // Mảnh vuông, cùng chất với boss pixel.
    chip(x, y, c, { vx = rnd(-160, 160), vy = rnd(-260, -40), s = rnd(4, 9), life = rnd(.5, .95), grav = 620, delay = 0 } = {}) {
      let q = 0; const spin = rnd(-9, 9);
      add(life, (g, k, dt) => {
        vy += grav * dt; x += vx * dt; y += vy * dt; q += spin * dt;
        g.globalAlpha = 1 - k ** 2; g.fillStyle = c; g.translate(x, y); g.rotate(q); g.fillRect(-s / 2, -s / 2, s, s);
      }, delay);
    },
    // Hạt bị hút xoáy ngược chiều kim đồng hồ về tâm.
    vortex(n, x, y, c, r, life = .8) {
      for (let i = 0; i < n; i++) {
        const a0 = rnd(0, TAU), r0 = r * rnd(.5, 1), s = rnd(3, 7);
        add(life * rnd(.7, 1), (g, k) => { for (let j = 0; j < 5; j++) { const q = Math.max(0, k - j * .025), p = r0 * (1 - q ** 1.6), a = a0 - 7 * q; dot(g, c, x + Math.cos(a) * p, y + Math.sin(a) * p * .6, s * (1 - j * .14), Math.min(1, k * 5) * (1 - j * .2)); } }, rnd(0, .18));
      }
    },
    // Luồng năng lượng bay cong từ A tới B rồi nổ.
    comet(from, to, c, end) {
      const bend = rnd(-60, 60), mx = (from.x + to.x) / 2 + bend, my = Math.min(from.y, to.y) - 90, at = (k) => { const u = 1 - k; return [u * u * from.x + 2 * u * k * mx + k * k * to.x, u * u * from.y + 2 * u * k * my + k * k * to.y]; };
      add(.45, (g, k) => {
        const q = k * k * (3 - 2 * k);
        for (let j = 40; j >= 0; j--) { const [x, y] = at(Math.max(0, q - j * .009)); dot(g, c, x, y, 22 * (1 - j / 46), (1 - j / 41) * .8); }
        const [x, y] = at(q); if (Math.random() < .7) fx.spark(x, y, c, { v: rnd(20, 90), life: .35, w: 1.4, grav: 60 });
      }, .1, { end });
    },
    // Vòm lục giác sáng dần ra từ tâm va chạm.
    dome(x, y, c, r) {
      const s = r / 6, cells = [];
      for (let j = -8; j <= 8; j++) for (let i = -8; i <= 8; i++) { const hx = (i + (j & 1) / 2) * s * 1.732, hy = j * s * 1.5, d = Math.hypot(hx, hy) / r; if (d < 1) cells.push([hx * (1 + .12 * d), hy * (1 + .12 * d), d]); }
      add(1.1, (g, k) => {
        g.translate(x, y); g.strokeStyle = c; g.fillStyle = c; g.lineWidth = 1.6;
        for (const [hx, hy, d] of cells) {
          const w = k * 2.2 - d, hot = Math.exp(-((w - .1) ** 2) * 28), a = (w > 0 ? .4 * (1 - k) : 0) + hot * (1 - k * .5);
          if (a < .02) continue;
          g.beginPath(); for (let q = 0; q < 6; q++) { const t = (q + .5) * TAU / 6; g.lineTo(hx + Math.cos(t) * s * .92, hy + Math.sin(t) * s * .92); } g.closePath();
          g.globalAlpha = a * .4; g.fill(); g.globalAlpha = Math.min(1, a); g.stroke();
        }
      });
      fx.ring(x, y, c, r * 1.15, .9, .05, 5);
    },
  };
  return fx;
})();
const COLOR = { scan: "#5fc8e8", undo: "#b98af5", double: "#f2bd2c", shield: "#5fdc9f" };
const mid = (el) => { const r = el.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2, w: r.width, h: r.height, l: r.x, t: r.y }; };

// Bật: nạp năng lượng ở biểu tượng, nổ, rồi luồng sáng bay tới chỗ power có tác dụng.
function burst(k) {
  const el = $(`[data-p=${k}] .ico`), to = $(k === "scan" ? ".opts" : ".boss");
  if (!prefs.fx || !el) return;
  const p = mid(el), c = COLOR[k];
  el.animate([{ transform: "scale(.7)" }, { transform: "scale(1.45) rotate(-6deg)" }, { transform: "none" }], { duration: 480, easing: "cubic-bezier(.2,1.6,.4,1)" });
  FX.glow(p.x, p.y, c, 110, .5); FX.ring(p.x, p.y, c, 90, .55); FX.ring(p.x, p.y, "#ffffff", 55, .35, .04, 3);
  FX.sparks(26, p.x, p.y, c);
  if (k === "scan") return;
  const b = mid(to);
  FX.comet(p, b, c, () => { FX.glow(b.x, b.y, c, b.w * .8, .5); FX.ring(b.x, b.y, c, b.w * .7, .6); FX.sparks(16, b.x, b.y, c); });
}
// Tắt: ánh sáng tắt dần, bụi rơi khỏi thẻ và khỏi boss.
function fade(k, orb) {
  const el = $(`[data-p=${k}] .ico`);
  if (!prefs.fx || !el) return;
  el.animate([{ transform: "scale(1.15)", filter: "brightness(1.6)" }, { transform: "scale(.82)", filter: "grayscale(1) brightness(.6)" }, { transform: "none", filter: "none" }], { duration: 520, easing: "ease-out" });
  FX.vortex(14, mid(el).x, mid(el).y, COLOR[k], 60, .4);
  for (const p of [mid(el), orb]) if (p) for (let i = 0; i < 16; i++) FX.chip(p.x + FX.rnd(-22, 22), p.y + FX.rnd(-18, 18), COLOR[k], { vx: FX.rnd(-30, 30), vy: FX.rnd(-50, 10), s: FX.rnd(2, 5), grav: 190, delay: FX.rnd(0, .15) });
}
// Power đang bật bay quanh boss, để vẫn thấy sau khi hàng thẻ biến mất.
function orbit() {
  const boss = $(".boss");
  if (!boss) return;
  ["undo", "double", "shield"].forEach((k, i) => {
    const el = $(`.orb.p-${k}`, boss);
    if (!S.armed[k]) return el?.remove();
    if (el) return;
    const orb = document.createElement("div");
    orb.className = `orb p-${k}`; orb.innerHTML = icon(k); orb.setAttribute("aria-hidden", "true");
    orb.style.cssText = `offset-distance:${10 + i * 15}%;animation-delay:${-((performance.now() / 1000 + i * 2) % 6)}s`;
    boss.append(orb);
  });
}
const zap = (o, k, delay = 0) => { const b = $(`.opt[data-o="${o}"]`); b.classList.add("zap", `p-${k}`); b.style.setProperty("--d", `${delay}ms`); };
// Quét lỗi: tia quét tóe lửa hai đầu, lựa chọn sai vỡ thành mảnh khi tia chạm tới.
function sweep(q, outs) {
  const box = $(".opts");
  flash(box, "beam", "", 900);
  outs.forEach((o) => {
    const at = (S.order[q.id].indexOf(o) + .5) / q.options.length * 750, r = mid($(`.opt[data-o="${o}"]`));
    drop(o); zap(o, "scan", at);
    for (let i = 0; i < 46; i++) FX.chip(FX.rnd(r.l, r.l + r.w), FX.rnd(r.t, r.t + r.h), Math.random() < .3 ? "#ff6a4d" : COLOR.scan, { vx: FX.rnd(-90, 90), vy: FX.rnd(-190, 20), s: FX.rnd(3, 8), delay: at / 1000 + FX.rnd(0, .12) });
    FX.ring(r.x, r.y, COLOR.scan, 130, .5, at / 1000, 4);
  });
  const b = mid(box);
  for (let i = 0; i < 44; i++) { const f = i / 44, left = i % 2; FX.spark(left ? b.l : b.l + b.w, b.t + f * b.h, COLOR.scan, { a: left ? FX.rnd(2.4, 3.9) : FX.rnd(-.75, .75), v: FX.rnd(60, 260), delay: f * .75, life: .45 }); }
}
// Hoàn tác: thời gian tua ngược, mọi thứ bị hút về lựa chọn vừa sai.
function rewind(o) {
  const el = $(`.opt[data-o="${o}"]`), r = mid(el), x = r.l + r.w - 42;
  zap(o, "undo"); flash(el, "rewind", icon("undo"), 1000);
  FX.vortex(60, x, r.y, COLOR.undo, Math.min(260, r.w * .6), .9);
  [0, .14, .28].forEach((d) => FX.ring(x, r.y, COLOR.undo, 150 - d * 200, .6, d, 4));
  FX.glow(x, r.y, COLOR.undo, 120, .45, .85); FX.sparks(24, x, r.y, COLOR.undo, { delay: .85 });
}
// Đòn kép: hai nhát chém, tia lửa dọc vết chém, mảnh boss văng ra.
function strike() {
  const boss = $(".boss"), b = mid(boss), skin = bossOf(S.name).skin;
  flash(boss, "slash", `<svg viewBox="0 0 100 100"><path d="M4 10Q56 40 97 93Q46 58 4 10z"/><path d="M96 10Q44 40 3 93Q54 58 96 10z"/></svg>`, 800);
  if (!prefs.fx) return;
  $(".stage").animate([0, -11, 9, -7, 5, -2, 0].map((x) => ({ transform: `translate(${x}px, ${-x / 2}px) rotate(${x / 14}deg)` })), { duration: 460, delay: 110 });
  [[1, .1], [-1, .26]].forEach(([dir, d]) => {
    for (let i = 0; i < 26; i++) { const f = i / 26 - .5; FX.spark(b.x + dir * f * b.w * 1.1, b.y + f * b.h * 1.2, Math.random() < .4 ? "#ff8a6b" : COLOR.double, { a: Math.atan2(b.h, dir * b.w) + FX.rnd(-.6, .6), v: FX.rnd(140, 520), delay: d + (f + .5) * .07 }); }
    for (let i = 0; i < 12; i++) FX.chip(b.x + FX.rnd(-.3, .3) * b.w, b.y + FX.rnd(-.3, .3) * b.h, pick(skin), { vx: dir * FX.rnd(40, 240), s: FX.rnd(.03, .065) * b.w, delay: d });
    FX.glow(b.x, b.y, "#ffe9a8", b.w * .9, .28, d); FX.ring(b.x, b.y, COLOR.double, b.w * .85, .5, d + .03);
  });
  const hit = $(".opt.ok"); // trên điện thoại boss có thể nằm ngoài màn hình
  if (hit) { const r = mid(hit); for (let i = 0; i < 24; i++) FX.spark(FX.rnd(r.l, r.l + r.w), r.t, COLOR.double, { a: FX.rnd(-2, -1.1), v: FX.rnd(80, 260), delay: .1 }); }
}
// Khiên: vòm lục giác chặn cú phản đòn, tia đỏ bật ngược ra.
function block() {
  const boss = $(".boss"), b = mid(boss), c = COLOR.shield;
  flash(boss, "guard p-shield", icon("shield"), 1300);
  FX.glow(b.x, b.y, "#ff6a4d", b.w * .6, .22); FX.dome(b.x, b.y, c, Math.max(80, b.w * .62));
  FX.sparks(20, b.x, b.y, "#ff6a4d", { v: 380, delay: .12 }); FX.sparks(26, b.x, b.y, c, { delay: .16 });
  const n = mid($("#combo")); FX.ring(n.x, n.y, c, 46, .6, .35, 4); FX.sparks(12, n.x, n.y, c, { delay: .35, life: .5 });
}

const freshGame = () => ({ points: 0, seconds: 0, used: 0, armed: {}, aid: null });
const key = (name) => `quiz.run.${name}`;
const save = () => store.set(key(S.name), S);
const byId = (id) => test.questions.find((q) => q.id === id);
const missed = () => S.ids.filter((id) => (S.fixes[id] ?? S.answers[id]?.mark) !== "ok");
const points = (ids = S.ids) => ids.reduce((n, id) => n + ({ ok: 1, half: .5 }[S.answers[id]?.mark] ?? 0), 0);

/* ---------- Trang chọn bài ---------- */
let page = 0;
async function home() {
  const mine = ++page;
  S = test = null; leave(); leave = () => {};
  document.title = "Mochi Quiz";
  main.innerHTML = `<p class="soft">Đang đọc các bài test…</p>`;
  let tests, runs;
  try { [tests, { attempts: runs }] = await Promise.all([api("/api/tests"), api("/api/stats")]); }
  catch (e) { if (mine === page) { main.innerHTML = `<p class="error">${esc(e.message)}</p><p><button class="btn" id="again">Thử lại</button></p>`; $("#again").onclick = home; } return; }
  if (mine !== page) return;
  main.innerHTML = `<div class="home"><h1>Hôm nay ôn bài với bé nào?</h1>${runs.length ? `<section class="stage-panel">${ST.levelBar(ST.totalXp(runs))}</section>` : ""}${tests.length ? `<div class="tests">${tests.map(card).join("")}</div>` : `<p>Chưa có bài test nào.</p>`}</div>`;
  tests.forEach((t, i) => {
    const el = main.querySelectorAll(".test")[i];
    const part = $("[name=part]", el), size = $("[name=size]", el);
    $(".go", el)?.addEventListener("click", () => start(t, part.value, Number(size.value)));
    $(".resume", el)?.addEventListener("click", () => resume(t));
  });
}
function savedRun(t) {
  const r = store.get(key(t.name));
  return r && r.rev === t.rev && !r.done && !(r.saved && r.i >= r.queue.length) ? r : null;
}
function card(t) {
  const last = t.attempts.at(-1), run = savedRun(t);
  const best = Math.max(...t.attempts.map((a) => a.percent)), record = Math.max(0, ...t.attempts.map((a) => a.points ?? 0));
  const facts = [`${t.count} câu${t.open ? `, ${t.open} câu tự trả lời` : ""}`, last ? `lần gần nhất ${last.score}` : "chưa làm lần nào", t.attempts.length > 1 && `cao nhất ${best}%`, record && `kỷ lục ${ST.fmt(record)} điểm`].filter(Boolean).join(" · ");
  return `<article class="test"><div class="portrait">${bossSvg(t.name)}</div><div class="info">
    <div><h2>${esc(t.title)}</h2><p class="soft small">${esc(facts)}</p></div>
    ${t.problems.length ? `<p class="error small">Bỏ qua ${t.problems.length} câu không đọc được: ${t.problems.map((p) => `câu ${p.id} (${esc(p.error)})`).join("; ")}</p>` : ""}
    ${t.count ? `<div class="fields">
      <label>Phạm vi<select name="part"><option value="">Cả bài</option>
        ${t.weak.length ? `<option value="weak">Các câu còn sai (${t.weak.length})</option>` : ""}
        ${t.sections.map((s) => `<option value="${esc(s.name)}">${esc(s.name)} (${s.count})</option>`).join("")}</select></label>
      <label>Số câu<select name="size"><option value="0">Tất cả</option><option value="5">5 câu</option><option value="10">10 câu</option><option value="20">20 câu</option><option value="40">40 câu</option></select></label>
      ${run ? `<button class="btn main resume">Làm tiếp câu ${Math.min(run.i + 1, run.queue.length)}/${run.queue.length}</button><button class="btn go">Làm lượt mới</button>` : `<button class="btn main go">Bắt đầu</button>`}
    </div>` : ""}</div></article>`;
}
async function load(t) {
  const mine = ++page;
  try { const got = await api("/api/test?name=" + encodeURIComponent(t.name)); if (mine !== page) return false; test = got; return true; }
  catch (e) { main.innerHTML = `<p class="error">${esc(e.message)}</p>`; return false; }
}
async function start(t, part, size) {
  if (!(await load(t))) return;
  let qs = test.questions.filter((q) => !part || (part === "weak" ? t.weak.includes(q.id) : q.section === part));
  if (size && size < qs.length) qs = shuffle([...qs]).slice(0, size);
  // Trắc nghiệm trộn trước, câu tự trả lời để cuối.
  const ids = [...shuffle(qs.filter((q) => q.type === "choice")), ...shuffle(qs.filter((q) => q.type === "open"))].map((q) => q.id);
  const order = {};
  for (const q of qs) if (q.options) { const o = q.options.map((_, i) => i); order[q.id] = q.fixed ? o : shuffle(o); }
  const scope = (part === "weak" ? "Câu còn sai" : part || "Cả bài") + (size && ids.length === size ? `, ${size} câu` : "");
  const hp = formHp(ids.length);
  S = { rid: crypto.randomUUID(), name: test.name, rev: test.rev, scope, ids, order, queue: ids, i: 0, answers: {}, fixes: {}, drafts: {}, retry: false, combo: 0, best: 0, hp, max: hp, form: 0, saved: false, done: false, ...freshGame() };
  save(); play();
}
async function resume(t) {
  const run = savedRun(t);
  if (!run || !(await load(t))) return;
  S = { ...freshGame(), ...run };
  S.form ??= 0;
  if (S.hp <= 0) { S.form++; S.hp = S.max = formHp(S.ids.length); } // lượt lưu từ bản cũ: boss đã gục thì sang hình dạng kế
  if (test.rev !== S.rev) return home();
  if (S.i >= S.queue.length) finish(); else play();
}

/* ---------- Màn chơi ---------- */
function play() {
  document.title = `${test.title} – Mochi Quiz`;
  main.innerHTML = `<div class="play">
    <aside class="stage" aria-label="Bé thú">
      <h2>${esc(bossTitle(S.name, S.form))}</h2>
      <div><div class="hp"></div><div class="hpnum"><span>Tim</span><span id="hpnum"></span></div></div>
      <div class="boss">${bossSvg(S.name, S.form)}</div>
      <p class="say"></p>
      <div class="combo"><span>Đúng liên tiếp</span><b id="combo"></b></div>
      <div class="combo pts"><span>Điểm</span><b id="points"></b></div>
    </aside>
    <section class="q"></section></div>`;
  aura(); say(S.form ? "reborn" : "start");
  applyPrefs(); stats(); orbit(); question();
}
function stats(hold = false) { // hold: giữ thanh máu ở 0 trong lúc hình dạng cũ đang tan
  const left = hold ? 0 : Math.ceil((S.hp / S.max) * 20);
  $(".hp").innerHTML = Array.from({ length: 20 }, (_, i) => `<i class="${i < left ? "on" : ""}"></i>`).join("");
  $(".hp").classList.toggle("low", left <= 6);
  $("#hpnum").textContent = `${hold ? 0 : S.hp}/${S.max}`;
  $("#combo").textContent = S.combo;
  $("#points").textContent = ST.fmt(S.points);
  $(".combo").classList.toggle("hot", S.combo >= 3);
  $(".combo").classList.remove("kept");
}
function question() {
  locked = false; FX.clear();
  const q = byId(S.queue[S.i]);
  const marks = S.retry ? S.fixes : Object.fromEntries(Object.entries(S.answers).map(([k, v]) => [k, v.mark]));
  const seen = S.queue.slice(0, S.i);
  $(".q").innerHTML = `
    <div class="meta"><span>${S.retry ? "Làm lại câu sai" : esc(q.section ?? "")}</span><span>${S.i + 1}/${S.queue.length}</span></div>
    <div class="progress${S.queue.length > 60 ? " many" : ""}" aria-hidden="true">${S.queue.map((id, i) => `<i class="${seen.includes(id) ? marks[id] : i === S.i ? "now" : ""}"></i>`).join("")}</div>
    <h1 tabindex="-1">${inline(q.prompt, test.links)}</h1>
    ${q.body ? `<div class="body md">${md(q.body, test.links)}</div>` : ""}
    <div id="input"></div>${S.retry ? "" : `<div class="powers" role="group" aria-label="Power"></div><p class="phint soft small" aria-hidden="true"></p>`}<div id="result"></div>`;
  if (q.type === "choice") {
    $("#input").innerHTML = `<div class="opts">${S.order[q.id].map((o, i) => `<button class="opt" data-o="${o}"><kbd>${i + 1}</kbd><span>${inline(q.options[o], test.links)}</span></button>`).join("")}</div>`;
    main.querySelectorAll(".opt").forEach((b) => { b.onclick = () => choose(q, Number(b.dataset.o)); });
  } else {
    $("#input").innerHTML = `<label class="sr" for="text">Câu trả lời của bạn</label><textarea id="text" placeholder="Gõ câu trả lời của bạn, ngắn gọn cũng được"></textarea>
      <div class="row"><button class="btn main" id="reveal">Xem đáp án</button><span class="soft small keyhint">Ctrl + Enter</span></div>`;
    $("#text").value = S.retry ? "" : S.drafts[q.id] ?? "";
    const grow = () => { const t = $("#text"); t.style.height = "auto"; t.style.height = `${t.scrollHeight + 4}px`; }; // câu trả lời dài vẫn thấy hết
    $("#text").oninput = (e) => { S.drafts[q.id] = e.target.value; save(); grow(); };
    grow();
    $("#reveal").onclick = () => reveal(q);
  }
  if (S.i < S.queue.length - 1) { // câu cuối thì không còn chỗ nào để dời
    $("#input").insertAdjacentHTML("beforeend", `<div class="row skip"><button class="btn quiet" id="skip">Để sau</button><span class="soft small"><span class="keyhint">phím S · </span>câu này sẽ quay lại ở cuối</span></div>`);
    $("#skip").onclick = () => skip(q);
  }
  if (S.aid?.id !== q.id) S.aid = null;
  S.aid?.out.forEach(drop);
  drawPowers(); asked = Date.now();
  window.scrollTo({ top: 0 });
  $(".q h1").focus({ preventScroll: true });
}
const drop = (o) => { const b = $(`.opt[data-o="${o}"]`); b.disabled = true; b.classList.add("gone"); };
// Mỗi câu chỉ Quét lỗi hoặc Hoàn tác một lần, nếu không thì chỉ còn đúng một lựa chọn.
const canUse = (k, q) => (k === "scan" || k === "undo" ? q.type === "choice" && q.options.length > 2 && !S.aid : true);
function drawPowers() {
  const box = $(".powers"), q = byId(S.queue[S.i]);
  if (!box) return;
  const at = document.activeElement?.dataset?.p;
  box.innerHTML = Object.entries(POWERS).map(([k, p]) => `<button class="p-${k}" data-p="${k}" title="${p.text}" ${k === "scan" ? "" : `aria-pressed="${!!S.armed[k]}"`} ${canUse(k, q) ? "" : "disabled"}>${icon(k)}<strong>${p.name}</strong><small>${p.text}</small><kbd>${p.key}</kbd></button>`).join("");
  box.querySelectorAll("button").forEach((b) => { b.onclick = () => usePower(b.dataset.p); });
  if (at) $(`[data-p=${at}]`, box)?.focus({ preventScroll: true });
}
function usePower(k) {
  const q = byId(S.queue[S.i]);
  if (locked || S.retry || !prefs.game || !canUse(k, q)) return;
  if (k === "scan") {
    const wrong = shuffle(q.options.map((_, i) => i).filter((i) => i !== q.correct));
    S.used++;
    S.aid = { id: q.id, out: wrong.slice(0, Math.min(2, wrong.length - 1)) };
    sweep(q, S.aid.out);
  } else S.armed[k] = !S.armed[k];
  const on = k === "scan" || S.armed[k];
  $("#live").textContent = `${POWERS[k].name}: ${k === "scan" ? "đã bỏ bớt lựa chọn sai" : on ? "đã bật" : "đã tắt"}`;
  if ($(".phint")) $(".phint").textContent = on ? `${POWERS[k].name}: ${POWERS[k].text}` : "";
  sfx[on ? k : "off"](); save(); drawPowers();
  const orb = $(`.orb.p-${k}`), was = !on && orb && mid(orb);
  orbit();
  if (on) { burst(k); say("power"); } else fade(k, was);
}
const tick = () => { S.seconds += Math.min(300, Math.round((Date.now() - asked) / 1000)); };
function choose(q, o) {
  if (locked || S.aid?.out.includes(o)) return;
  if (S.armed.undo && !S.aid && !S.retry && canUse("undo", q) && o !== q.correct) {
    S.used++;
    S.aid = { id: q.id, out: [o] };
    drop(o); rewind(o); sfx.undo(); save(); drawPowers();
    $("#result").innerHTML = `<p class="notice">Sai rồi, nhưng Quay ngược đã cứu bạn. Chọn lại nhé.</p>`;
    $("#live").textContent = "Sai rồi. Chọn lại một lần.";
    return;
  }
  locked = true;
  main.querySelectorAll(".opt").forEach((b) => {
    b.disabled = true;
    const i = Number(b.dataset.o);
    if (i === q.correct) b.classList.add("ok"); else if (i === o) b.classList.add("no");
  });
  settle(q, o !== q.correct ? "no" : S.aid && !S.retry ? "half" : "ok", o);
}
function reveal(q) {
  if (locked) return;
  $(".skip")?.remove();
  if (!S.retry) tick();
  $("#text").readOnly = true;
  $("#reveal").parentElement.hidden = true;
  $("#result").innerHTML = `<div class="answer"><h2>Đáp án mẫu</h2><div class="md">${md(q.explain, test.links)}</div></div>
    <p style="margin-bottom:10px">So với đáp án mẫu, câu của bạn:</p>
    <div class="row grade"><button class="btn" data-m="ok"><span class="key">1. </span>Đúng</button><button class="btn" data-m="half"><span class="key">2. </span>Đúng một phần</button><button class="btn" data-m="no"><span class="key">3. </span>Chưa đúng</button></div>`;
  main.querySelectorAll(".grade button").forEach((b) => { b.onclick = () => { if (locked) return; locked = true; settle(q, b.dataset.m, null); }; });
  $(".grade button").focus({ preventScroll: true });
  $("#result").scrollIntoView({ block: "nearest", behavior: prefs.fx ? "smooth" : "auto" });
}
// Để sau: câu này chuyển xuống cuối lượt và sẽ được hỏi lại, không tính là sai.
function skip(q) {
  if (locked || S.i >= S.queue.length - 1) return;
  if (!S.retry) tick();
  S.queue = [...S.queue.slice(0, S.i), ...S.queue.slice(S.i + 1), q.id];
  save(); question();
  $("#live").textContent = "Đã để câu này xuống cuối.";
  say("later");
}
function settle(q, mark, chosen) {
  $(".skip")?.remove();
  if (S.retry) S.fixes[q.id] = mark; else S.answers[q.id] = { mark, chosen };
  if (!S.retry && q.type === "choice") tick();
  const double = !S.retry && !!S.armed.double, saved = !S.retry && mark === "no" && S.combo > 0 && !!S.armed.shield;
  if (double && mark !== "no") S.used++;
  if (saved) S.used++;
  if (!saved) S.combo = mark === "ok" ? S.combo + 1 : mark === "half" ? S.combo : 0;
  if (!S.retry) S.best = Math.max(S.best, S.combo);
  const dmg = (mark === "half" ? 5 : mark === "no" ? 0 : S.combo >= 6 ? 15 : S.combo >= 3 ? 12 : 10) * (double ? 2 : 1);
  S.hp = Math.max(0, S.hp - dmg);
  const evolved = S.hp <= 0; // hết máu: sang hình dạng kế, máu đầy lại
  const news = [];
  if (!S.retry) {
    const got = ST.pointsFor(mark, S.combo, double), bonus = evolved ? ST.KILL_BONUS : 0;
    S.points += got + bonus;
    if (got) news.push(`+${ST.fmt(got)} điểm${double ? " nhờ Đũa thần" : ""}`);
    if (bonus) news.push(`+${bonus} điểm thắng bé thú`);
    if (saved) news.push(`Trái tim giữ lại chuỗi ${S.combo}`);
  }
  const helped = !!S.aid && !S.retry && mark === "half";
  S.aid = null;
  S.i++;
  $(".powers")?.remove(); $(".phint")?.remove();
  if (evolved) { S.form++; S.hp = S.max = formHp(S.ids.length); news.push(EVOLVE_NEWS); }
  save(); stats(evolved); act(mark, dmg, evolved);
  if (double && dmg) strike();
  if (saved) { block(); $(".combo").classList.add("kept"); }
  if (prefs.fx) navigator.vibrate?.(mark === "ok" ? 15 : mark === "half" ? [10, 40, 10] : [30, 60, 30]); // rung nhẹ trên điện thoại Android
  if (saved) sfx.shield(); else if (double && dmg) sfx.double(); else if (mark === "ok") sfx.hit(S.combo); else if (mark === "half") sfx.half(); else sfx.miss();

  const title = { ok: S.combo >= 3 ? `Đúng, ${S.combo} câu liên tiếp` : "Đúng", half: helped ? "Đúng nhờ power, tính một phần" : "Đúng một phần", no: "Chưa đúng" }[mark];
  $("#live").textContent = [title, ...(prefs.game ? news : [])].join(". ");
  const last = S.i >= S.queue.length;
  if (q.type === "choice") $("#result").innerHTML = `<div class="answer ${{ ok: "good", no: "bad", half: "" }[mark]}"><h2>${title}</h2><div class="md">${md(q.explain, test.links)}</div></div><div class="row next"></div>`;
  else $(".grade").classList.add("next");
  $(".next").innerHTML = `<button class="btn main" id="next">${last ? "Xem kết quả" : "Câu tiếp"}</button><span class="soft small keyhint">Enter</span>${news.length ? `<span class="gain">${news.join(" · ")}</span>` : ""}`;
  $("#next").onclick = next;
  main.querySelectorAll(".progress i")[S.i - 1].className = mark;
  $("#next").focus({ preventScroll: true });
  // Điện thoại: nút Câu tiếp đã dính đáy, nên cuộn tới đáp án đúng để đọc luôn lời giải bên dưới.
  const phone = matchMedia("(max-width: 820px)").matches, to = (phone && $(".opt.ok, .answer")) || $("#next");
  to.scrollIntoView({ block: phone ? "start" : "nearest", behavior: prefs.fx ? "smooth" : "auto" });
}
function act(mark, dmg, evolved) {
  const boss = $(".boss");
  boss.classList.remove("hurt", "laugh", "born");
  void boss.offsetWidth; // chạy lại hiệu ứng
  if (dmg && prefs.fx) {
    $(".dmg")?.remove();
    const d = document.createElement("span");
    d.className = dmg >= 20 ? "dmg big" : "dmg"; d.textContent = `−${dmg}`; d.onanimationend = () => d.remove();
    boss.append(d);
  }
  if (evolved) { // hình dạng cũ tan đi, rồi hình dạng kế hiện ra
    boss.classList.add("dead"); say("dead");
    if (prefs.game) { sfx.win(); confetti(); }
    const run = S;
    setTimeout(() => { if (S === run && boss.isConnected) reborn(boss); }, prefs.fx ? 1100 : 300);
    return;
  }
  boss.classList.add(mark === "no" ? "laugh" : "hurt");
  boss.onanimationend = (e) => { if (e.target.tagName === "svg") boss.classList.remove("hurt", "laugh", "born"); };
  say(mark === "ok" ? (S.combo >= 3 ? "crit" : S.hp / S.max <= .3 ? "low" : "hit") : mark === "half" ? "half" : "miss");
}
function reborn(boss) {
  boss.querySelector(":scope > svg").outerHTML = bossSvg(S.name, S.form);
  boss.classList.remove("dead", "hurt", "laugh");
  boss.classList.add("born");
  $(".stage h2").textContent = bossTitle(S.name, S.form);
  aura(); stats(); say("reborn");
  if (prefs.game) sfx.evolve();
}
function next() { if (S.i >= S.queue.length) finish(); else question(); }

/* ---------- Kết quả ---------- */
async function finish() {
  const left = missed();
  const sum = points(), total = S.ids.length, dead = (S.form ?? 0) > 0;
  const groups = [...new Set(test.questions.filter((q) => S.ids.includes(q.id)).map((q) => q.section))].map((s) => { const ids = S.ids.filter((id) => byId(id).section === s); return [s, points(ids), ids.length]; });
  const head = !prefs.game ? "Xong bài" : dead ? `Đã thắng bé ${bossOf(S.name).name} ${S.form} lần` : `Bé ${bossOf(S.name).name} còn ${S.hp} tim`;
  const note = left.length ? (dead || !prefs.game ? `Còn ${left.length} câu chưa vững. Làm lại ngay khi còn nhớ lời giải thích nhé.` : `Làm lại ${left.length} câu sai để thắng nốt nhé.`) : S.retry ? "Bạn đã sửa được hết các câu sai." : "Không sai câu nào.";
  main.innerHTML = `<div class="end ${prefs.game ? "" : "plain"}">
    <section class="verdict"><div><h1 tabindex="-1">${esc(head)}</h1><p>${note}</p><p class="small" style="color:var(--stage-soft)">Điểm tính theo lần trả lời đầu.</p></div>
      <div class="score">${num(sum)}/${total}</div>
      <dl class="recap"><div class="game"><dt>Điểm game</dt><dd>${ST.fmt(S.points)}</dd></div><div><dt>Chuỗi dài nhất</dt><dd>${S.best}</dd></div><div><dt>Thời gian trả lời</dt><dd>${ST.clock(S.seconds)}</dd></div><div class="game"><dt>Power đã dùng</dt><dd>${S.used}</dd></div></dl>
      <div id="reward" class="game" role="status"></div></section>
    <div class="row">${left.length ? `<button class="btn main" id="retry">Làm lại ${left.length} câu sai</button>` : ""}<button class="btn ${left.length ? "" : "main"}" id="back">Về trang chọn bài</button><button class="btn" id="see">Xem thống kê</button><span id="saved" class="small soft" role="status"></span></div>
    ${groups.length > 1 ? `<section><h2>Theo từng phần</h2><div class="bars">${groups.map(([s, p, n]) => `<div><span>${esc(s ?? "Khác")}</span><span>${num(p)}/${n}</span><meter min="0" max="${n}" low="${n * .5}" high="${n * .8}" optimum="${n}" value="${p}"></meter></div>`).join("")}</div></section>` : ""}
    ${left.length ? `<section><h2>Câu cần xem lại</h2>${left.map((id) => { const q = byId(id); return `<details><summary>${inline(q.prompt, {})}</summary><div class="md">${q.body ? md(q.body, test.links) : ""}${q.options ? `<p>Đáp án: <strong>${inline(q.options[q.correct], test.links)}</strong></p>` : ""}${md(q.explain, test.links)}</div></details>`; }).join("")}</section>` : ""}
  </div>`;
  $(".verdict h1").focus({ preventScroll: true });
  window.scrollTo({ top: 0 });
  $("#back").onclick = () => { S.done = true; save(); home(); };
  $("#see").onclick = () => { S.done = true; save(); showStats(); };
  if (left.length) $("#retry").onclick = () => { S.queue = shuffle([...left]); S.i = 0; S.retry = true; S.combo = 0; S.armed = {}; for (const id of left) delete S.fixes[id]; save(); play(); };
  await record();
}
async function record() {
  const run = S, out = $("#saved");
  if (run.saved) { reward(run); out.textContent = "Điểm đã lưu trên máy này"; return; }
  const of = (m) => run.ids.filter((id) => run.answers[id].mark === m);
  out.textContent = "Đang lưu điểm…";
  try {
    await api("/api/results", { rid: (run.rid ??= crypto.randomUUID()), name: run.name, scope: run.scope, asked: run.ids, wrong: of("no"), partial: of("half"), points: run.points, streak: run.best, seconds: run.seconds, powers: run.used });
    run.saved = true; store.set(key(run.name), run);
    out.textContent = "Điểm đã lưu trên máy này";
    reward(run);
  } catch (e) {
    out.innerHTML = `<span class="error">Chưa lưu được điểm. ${esc(e.message)}</span> <button class="btn" id="resave">Lưu lại</button>`;
    $("#resave").onclick = record;
  }
}

// Cấp và kỷ lục, tính lại từ bảng điểm vừa lưu.
async function reward(run) {
  const box = $("#reward");
  try {
    run.reward ??= await api("/api/stats").then(({ attempts }) => {
      const now = attempts.at(-1), old = attempts.slice(0, -1), xp = ST.totalXp(attempts);
      const same = old.filter((a) => a.test === run.name && a.scope === now.scope && a.points != null);
      return { xp, up: ST.levelOf(xp).n > ST.levelOf(ST.totalXp(old)).n, record: same.length > 0 && now.points > Math.max(...same.map((a) => a.points)) };
    });
  } catch { return; } // điểm đã lưu rồi, thiếu phần này không sao
  store.set(key(run.name), run);
  if (!box?.isConnected) return;
  const { xp, up, record } = run.reward;
  box.innerHTML = `${up || record ? `<p class="up">${[up && `Lên cấp ${ST.levelOf(xp).n}!`, record && "Kỷ lục mới cho bài này!"].filter(Boolean).join(" ")}</p>` : ""}${ST.levelBar(xp)}`;
}

/* ---------- Thống kê ---------- */
async function showStats() {
  const mine = ++page;
  S = test = null; leave(); leave = () => {};
  document.title = "Thống kê – Mochi Quiz";
  main.innerHTML = `<p class="soft">Đang tính…</p>`;
  let data;
  try { data = await api("/api/stats"); }
  catch (e) { if (mine === page) { main.innerHTML = `<p class="error">${esc(e.message)}</p><p><button class="btn" id="again">Thử lại</button></p>`; $("#again").onclick = showStats; } return; }
  if (mine !== page) return;
  leave = ST.statsPage(main, data, { esc, inline, go: home });
  window.scrollTo({ top: 0 });
  $("h1", main).focus({ preventScroll: true });
}

/* ---------- Phím tắt ---------- */
document.addEventListener("keydown", (e) => {
  if (!S || e.altKey || e.metaKey || e.repeat) return;
  if (e.target.matches("textarea")) {
    if (e.ctrlKey && e.key === "Enter" && !e.target.readOnly) { e.preventDefault(); $("#reveal").click(); }
    if (!e.target.readOnly) return;
  }
  if (e.ctrlKey || e.target.matches("select, input")) return;
  if (e.key === "Enter" && !e.target.closest("button, a, summary")) $("#next")?.click();
  if (e.code === "KeyS" && !locked && $("#skip")) return $("#skip").click();
  const power = Object.keys(POWERS).find((k) => e.code === `Key${POWERS[k].key}`); // e.code để bộ gõ tiếng Việt không đổi phím
  if (power && $(".powers")) return usePower(power);
  const n = Number(e.key);
  if (n >= 1 && n <= 8 && !locked) (main.querySelectorAll(".opt")[n - 1] ?? main.querySelectorAll(".grade button")[n - 1])?.click();
});
applyPrefs();
async function boot() {
  try {
    ST = await import("./stats.mjs?v=17f95c63");
  } catch (e) {
    main.innerHTML = `<p class="error">${esc(e.message)}</p><p><button class="btn" id="again">Thử lại</button></p>`;
    $("#again").onclick = boot;
    return;
  }
  $("#home").onclick = home;
  $("#stats").onclick = showStats;
  home();
}
boot();
