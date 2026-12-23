import test from 'node:test';
import assert from 'node:assert/strict';
import { addAttempt, stamp, toAttempt, weakOf } from '../docs/data.mjs';

const run = (o = {}) => ({ rid: 'r1', name: 'Bài', scope: 'Cả bài', asked: [3, 1, 2, 4], wrong: [2], partial: [3], points: 250, streak: 1, seconds: 40, powers: 2, ...o });

test('giờ của máy', () => {
  assert.equal(stamp(new Date(2026, 0, 5, 7, 3)), '2026-01-05 07:03');
});

test('lượt làm thành dòng điểm', () => {
  const a = toAttempt(run(), 0, '2026-12-23 09:00');
  assert.equal(a.score, '2,5/4');
  assert.equal(a.percent, 63);
  assert.deepEqual(a.asked, [1, 2, 3, 4]);
  assert.equal(toAttempt(run({ points: undefined }), 0).points, null);
});

test('gửi lại cùng mã thì không thêm dòng trùng', () => {
  const one = addAttempt([], run());
  assert.equal(addAttempt(one, run()).length, 1);
  const two = addAttempt(one, run({ rid: 'r2' }));
  assert.deepEqual(two.map((a) => a.order), [0, 1]);
});

test('câu còn yếu tính theo lần gặp gần nhất', () => {
  const a = toAttempt(run(), 0), b = toAttempt(run({ rid: 'r2', asked: [2, 3], wrong: [], partial: [3] }), 1);
  assert.deepEqual(weakOf([a, b]), [3]);
  assert.deepEqual(weakOf([]), []);
});
