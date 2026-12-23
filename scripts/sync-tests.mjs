// Gom các đề trong vault thành docs/data/tests.json cho web tĩnh.
// Tệp này công khai trên GitHub Pages, kể cả đáp án. Đừng soạn đề chứa thông tin riêng tư.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath, pathToFileURL } from 'node:url';

export const VAULT = path.resolve(process.env.SANBUG_VAULT ?? 'D:/Data/Knowledge/Knowledge');
const TESTS = path.join(VAULT, 'tests');
const OUT = fileURLToPath(new URL('../docs/data/tests.json', import.meta.url));

// Dùng chung bộ đọc đề với web chạy trên máy, để hai nơi hiểu định dạng như nhau.
const { parseTest } = await import(pathToFileURL(path.join(TESTS, 'app', 'parse.mjs')));

function walk(dir, keep, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.name.startsWith('.') || e.name === 'node_modules') continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, keep, out);
    else if (e.isFile() && keep(p)) out.push(p);
  }
  return out;
}
const rel = (p) => path.relative(VAULT, p).split(path.sep).join('/');

// Đường dẫn trong vault của các trang được nhắc tới, để mở bằng obsidian://open?vault=...&file=...
let pages;
function resolveLinks(file, source) {
  const links = {};
  const wiki = [...source.matchAll(/\[\[([^\]]+)\]\]/g)].map((m) => m[1]);
  if (wiki.length) {
    pages ??= new Map(walk(VAULT, (p) => p.endsWith('.md')).map((p) => [path.basename(p, '.md').normalize('NFC'), p]));
    for (const w of wiki) {
      const target = w.split('|')[0];
      const hit = pages.get(target.normalize('NFC')) ?? pages.get(target.split('#')[0].trim().normalize('NFC'));
      if (hit) links[w] = rel(hit);
    }
  }
  for (const m of source.matchAll(/\]\(((?!\w+:)[^)\s]+\.md)\)/g)) {
    try {
      const p = path.resolve(path.dirname(file), decodeURIComponent(m[1]));
      if (p.startsWith(VAULT + path.sep) && fs.existsSync(p)) links[m[1]] = rel(p);
    } catch { /* liên kết mã hóa sai: hiện như chữ thường */ }
  }
  return links;
}

const files = walk(TESTS, (p) => /^\d{4}[\\/]\d{2}[\\/][^\\/]+\.md$/.test(path.relative(TESTS, p))).sort().reverse();
const tests = files.map((file) => {
  const source = fs.readFileSync(file, 'utf8');
  return {
    name: path.basename(file, '.md'),
    rev: crypto.createHash('sha1').update(source).digest('hex').slice(0, 12),
    ...parseTest(source),
    links: resolveLinks(file, source),
  };
});

fs.writeFileSync(OUT, JSON.stringify({ vault: path.basename(VAULT), tests }));
for (const t of tests) console.log(`${t.questions.length} câu  ${t.name}${t.problems.length ? `  (bỏ qua ${t.problems.length} câu lỗi)` : ''}`);
console.log(`Đã gom ${tests.length} đề từ ${TESTS}`);
