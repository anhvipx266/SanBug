// Lớp dữ liệu của bản tĩnh: đề đọc từ data/tests.json, điểm chỉ nằm trong trình duyệt của máy này.
// Giữ cùng dạng lời gọi với bản có máy chủ (api("/api/...")) để phần giao diện không phải đổi.
const KEY = "quiz.attempts";

let loading;
function load() {
  loading ??= fetch("./data/tests.json", { cache: "no-cache" })
    .then((r) => { if (!r.ok) throw new Error(); return r.json(); })
    .catch(() => { loading = null; throw new Error("Không tải được đề. Kiểm tra mạng rồi thử lại."); });
  return loading;
}

function readAttempts() {
  try { const a = JSON.parse(localStorage.getItem(KEY)); return Array.isArray(a) ? a : []; } catch { return []; }
}

/** Giờ của máy, dạng 'YYYY-MM-DD HH:MM'. */
export function stamp(d = new Date()) {
  const p = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`;
}

/** Lượt làm vừa xong thành một dòng điểm. */
export function toAttempt(b, order, date = stamp()) {
  const sort = (a) => [...a].sort((x, y) => x - y);
  const score = b.asked.length - b.wrong.length - b.partial.length / 2;
  return {
    rid: b.rid, order, test: b.name, date, scope: b.scope || "Cả bài",
    score: `${String(score).replace(".", ",")}/${b.asked.length}`,
    percent: Math.round((score / b.asked.length) * 100),
    asked: sort(b.asked), wrong: sort(b.wrong), partial: sort(b.partial),
    points: b.points ?? null, streak: b.streak ?? null, seconds: b.seconds ?? null, powers: b.powers ?? null,
  };
}

/** Những câu còn sai ở lần gặp gần nhất. `attempts` của một bài, theo thứ tự thời gian. */
export function weakOf(attempts) {
  const weak = new Set();
  for (const a of attempts) {
    for (const id of a.asked) weak.delete(id);
    for (const id of [...a.wrong, ...a.partial]) weak.add(id);
  }
  return [...weak].sort((a, b) => a - b);
}

/** Thêm một lượt làm. Gửi lại cùng rid thì không thêm dòng trùng. */
export function addAttempt(list, body, date) {
  if (list.some((a) => a.rid === body.rid)) return list;
  return [...list, toAttempt(body, list.length, date)];
}

export async function api(url, body) {
  const { vault, tests } = await load();
  const u = new URL(url, location.href);
  const all = readAttempts();
  switch (u.pathname.replace(/^.*\/api\//, "")) {
    case "tests":
      return tests.map((t) => {
        const mine = all.filter((a) => a.test === t.name), known = new Set(t.questions.map((q) => q.id));
        return {
          name: t.name, title: t.title, rev: t.rev, problems: t.problems,
          sections: t.sections.map((s) => ({ name: s, count: t.questions.filter((q) => q.section === s).length })),
          count: t.questions.length, open: t.questions.filter((q) => q.type === "open").length,
          attempts: mine, weak: weakOf(mine).filter((id) => known.has(id)),
        };
      });
    case "test": {
      const t = tests.find((x) => x.name === u.searchParams.get("name"));
      if (!t) throw new Error("Không tìm thấy bài test.");
      return { ...t, vault: vault ?? "" };
    }
    case "stats":
      return { attempts: all, tests: tests.map((t) => ({ name: t.name, title: t.title, questions: t.questions.map(({ id, section, prompt }) => ({ id, section, prompt })) })) };
    case "results":
      try { localStorage.setItem(KEY, JSON.stringify(addAttempt(all, body))); }
      catch { throw new Error("Trình duyệt không cho lưu (có thể đang ở chế độ riêng tư)."); }
      return { ok: true };
  }
  throw new Error("Không có trang này.");
}
