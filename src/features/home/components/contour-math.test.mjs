import assert from "node:assert/strict";
import { test } from "node:test";
import { chainLoops, marchingSquares, noise3, padLow } from "./contour-math.ts";

test("한 꼭짓점만 레벨 위면 선분 1개", () => {
  const out = [];
  marchingSquares([1, 0, 0, 0], 1, 1, 0.5, 10, out);
  assert.equal(out.length, 4);
});
test("전부 아래/위면 선분 없음", () => {
  const out = [];
  marchingSquares([0, 0, 0, 0], 1, 1, 0.5, 10, out);
  marchingSquares([1, 1, 1, 1], 1, 1, 0.5, 10, out);
  assert.equal(out.length, 0);
});
test("noise3는 0..1", () => {
  for (let i = 0; i < 200; i++) {
    const v = noise3(i * 0.37, i * 0.11, i * 0.05);
    assert.ok(v >= 0 && v <= 1);
  }
});
test("사각형 위 값 영역은 닫힌 루프 1개", () => {
  const cols = 6, rows = 6, f = new Float32Array((cols + 1) * (rows + 1));
  for (let j = 2; j <= 4; j++) for (let i = 2; i <= 4; i++) f[j * (cols + 1) + i] = 1;
  const segs = [];
  marchingSquares(f, cols, rows, 0.5, 10, segs);
  const loops = chainLoops(segs);
  assert.equal(loops.length, 1);
  assert.equal(loops[0].length / 2, segs.length / 4); // 선분 수 = 루프 점 수 → 닫힘
});
test("동심 원뿔: 레벨 2개 → 고리 2개, 가장자리에서 잘려도 padLow 뒤에는 닫힘", () => {
  const cols = 20, rows = 20, f = new Float32Array((cols + 1) * (rows + 1));
  const cone = (cx) => {
    for (let j = 0; j <= rows; j++) for (let i = 0; i <= cols; i++) f[j * (cols + 1) + i] = 10 - Math.hypot(i - cx, j - 10);
  };
  cone(10);
  let segs = [], marks = [];
  for (const lv of [4, 7]) { marks.push(segs.length); marchingSquares(f, cols, rows, lv, 10, segs); }
  marks.push(segs.length);
  assert.equal(chainLoops(segs, marks[0], marks[1]).length + chainLoops(segs, marks[1], marks[2]).length, 2);
  cone(2); // 레벨 4 영역이 왼쪽 가장자리에서 잘린다
  padLow(f, cols, rows, -100);
  segs = [];
  marchingSquares(f, cols, rows, 4, 10, segs);
  const loops = chainLoops(segs);
  assert.equal(loops.length, 1);
  assert.equal(loops[0].length / 2, segs.length / 4);
});
