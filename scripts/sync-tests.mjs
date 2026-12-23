// Gom các đề trong tests/*.md thành docs/data/tests.json cho web tĩnh.
// Tệp này công khai trên GitHub Pages, kể cả đáp án. Đừng soạn đề chứa thông tin riêng tư.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { parseTest } from './parse.mjs';

const TESTS = fileURLToPath(new URL('../tests', import.meta.url));
const OUT = fileURLToPath(new URL('../docs/data/tests.json', import.meta.url));

const tests = fs.readdirSync(TESTS).filter((f) => f.endsWith('.md')).sort().map((f) => {
  const source = fs.readFileSync(path.join(TESTS, f), 'utf8');
  return {
    name: path.basename(f, '.md'),
    rev: crypto.createHash('sha1').update(source).digest('hex').slice(0, 12),
    ...parseTest(source),
    links: {},
  };
});

fs.writeFileSync(OUT, JSON.stringify({ tests }));

// Gắn mã phiên bản vào đường dẫn các tệp mã, để trình duyệt không dùng lại bản cũ sau khi đăng bản mới.
const DOCS = fileURLToPath(new URL('../docs', import.meta.url));
const STAMPED = ['index.html', 'app.js'];
const bare = (f) => fs.readFileSync(path.join(DOCS, f), 'utf8').replace(/\?v=[0-9a-f]{8}/g, '');
const version = crypto.createHash('sha1').update(['index.html', 'app.js', 'data.mjs', 'stats.mjs', 'style.css'].map(bare).join('\0')).digest('hex').slice(0, 8);
for (const f of STAMPED) {
  const text = bare(f).replace(/(["'])(\.\/(?:app\.js|data\.mjs|stats\.mjs|style\.css))\1/g, `$1$2?v=${version}$1`);
  fs.writeFileSync(path.join(DOCS, f), text);
}
console.log(`Phiên bản mã: ${version}`);
for (const t of tests) console.log(`${t.questions.length} câu  ${t.name}${t.problems.length ? `  (bỏ qua ${t.problems.length} câu lỗi: ${t.problems.map((p) => p.id).join(', ')})` : ''}`);
console.log(`Đã gom ${tests.length} đề từ ${TESTS}`);
