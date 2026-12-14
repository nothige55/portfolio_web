import assert from "node:assert/strict";
import { test } from "node:test";
import { marchingSquares, noise3 } from "./contour-math.ts";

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
