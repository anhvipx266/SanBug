// Đọc đề Markdown. Không ghi gì ra đĩa.

const ANSWER = /^> \[!success\][-+]? *Đáp án *$/;

export function parseTest(source) {
  const text = source.replace(/^\uFEFF/, "").replace(/\r\n?/g, "\n");
  const title = text.match(/^# (.+)$/m)?.[1].trim() ?? "Bài test";
  const sections = [];
  const questions = [];
  const problems = [];
  let section = null;
  let block = null;
  let fenced = false;

  const close = () => {
    if (!block) return;
    const q = parseQuestion(block);
    if (q.error) problems.push({ id: block.id, error: q.error });
    else {
      questions.push(q);
      if (q.section && !sections.includes(q.section)) sections.push(q.section);
    }
    block = null;
  };

  for (const line of text.split("\n")) {
    if (/^(> ?)?```/.test(line)) fenced = !fenced;
    const heading = !fenced && line.match(/^### (\d+)\. (.+)$/);
    if (heading) {
      close();
      block = { id: Number(heading[1]), prompt: heading[2].trim(), section, lines: [] };
    } else if (!fenced && /^#{1,3} /.test(line)) {
      close();
      if (line.startsWith("## ")) section = line.slice(3).trim();
    } else if (block) block.lines.push(line);
  }
  close();
  return { title, sections, questions, problems };
}

function parseQuestion({ id, prompt, section, lines }) {
  const start = lines.findIndex((l) => ANSWER.test(l));
  if (start < 0) return { error: "không tìm thấy callout Đáp án" };

  const answer = [];
  for (const l of lines.slice(start + 1)) {
    if (!l.startsWith(">")) break;
    answer.push(l.replace(/^> ?/, ""));
  }
  const options = [];
  const body = [];
  for (const l of lines.slice(0, start)) {
    const o = l.match(/^- ([A-H])\. (.+)$/);
    if (o) options.push({ letter: o[1], text: o[2].trim() });
    else body.push(l);
  }
  const q = { id, prompt, section, body: body.join("\n").trim(), type: "open", explain: answer.join("\n").trim() };
  if (!options.length) return q;

  const key = q.explain.match(/^\*\*([A-H])\.\s*/);
  if (!key) return { error: "đáp án không bắt đầu bằng chữ cái in đậm" };
  const correct = options.findIndex((o) => o.letter === key[1]);
  if (correct < 0) return { error: `đáp án ${key[1]} không có trong các lựa chọn` };
  const rest = q.explain.slice(key[0].length);
  q.explain = rest.startsWith("**") ? rest.slice(2).trim() : "**" + rest;
  q.type = "choice";
  q.options = options.map((o) => o.text);
  q.correct = correct;
  // Lời giải nhắc tới chữ cái khác ("ngược với D") thì xáo lựa chọn sẽ làm sai nghĩa.
  q.fixed = /(^|[\s(])[A-H](?=[\s.,;:)]|$)/.test(q.explain) || options.some((o) => /đáp án trên|cả [A-H]\b/i.test(o.text));
  return q;
}
