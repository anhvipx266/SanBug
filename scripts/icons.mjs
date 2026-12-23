// Vẽ biểu tượng PNG không cần thư viện: con bọ pixel của trang, trên nền hồng của sân khấu.
import { writeFileSync } from 'node:fs';
import { deflateSync } from 'node:zlib';

const crcTable = Array.from({ length: 256 }, (_, n) => {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  return c >>> 0;
});
const crc = (buf) => {
  let c = 0xffffffff;
  for (const b of buf) c = crcTable[(c ^ b) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
};
function chunk(type, data) {
  const body = Buffer.concat([Buffer.from(type), data]);
  const out = Buffer.alloc(body.length + 8);
  out.writeUInt32BE(data.length, 0);
  body.copy(out, 4);
  out.writeUInt32BE(crc(body), body.length + 4);
  return out;
}
// Cùng hình với favicon trong index.html. # thân, w mắt.
const BUG = ['.#..#.', '######', '#w##w#', '######', '######', '#....#'];
function png(size) {
  const colors = { '#': [255, 214, 231], w: [74, 35, 64] }, bg = [194, 53, 111];
  const rows = Buffer.alloc(size * (size * 3 + 1));
  // Giữ hình trong vùng an toàn để biểu tượng maskable không bị cắt.
  const cell = Math.floor((size * 0.56) / 6), left = Math.floor((size - cell * 6) / 2);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const c = BUG[Math.floor((y - left) / cell)]?.[Math.floor((x - left) / cell)];
      rows.set((x >= left && y >= left && colors[c]) || bg, y * (size * 3 + 1) + 1 + x * 3);
    }
  }
  const head = Buffer.alloc(13);
  head.writeUInt32BE(size, 0);
  head.writeUInt32BE(size, 4);
  head.set([8, 2, 0, 0, 0], 8);
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk('IHDR', head), chunk('IDAT', deflateSync(rows)), chunk('IEND', Buffer.alloc(0)),
  ]);
}
for (const size of [180, 192, 512]) writeFileSync(new URL(`../docs/icon-${size}.png`, import.meta.url), png(size));
