import assert from "node:assert/strict";
import { test } from "node:test";
import { getDropZone, getZoneBands } from "./drop-zone.ts";

const rect = (height) => ({ top: 0, left: 0, width: 0, height });
const plain = (bands) => bands.map(({ start, end, zone }) => [start, end, zone]);

test("30px 행은 앞·안·뒤 세 띠로 나뉜다", () => {
  assert.deepEqual(plain(getZoneBands(30)), [
    [0, 10, "top"],
    [10, 20, "middle"],
    [20, 30, "bottom"],
  ]);
});

test("30px보다 큰 행은 20~30px에 첫 자식 띠가 끼어든다", () => {
  assert.deepEqual(plain(getZoneBands(60)), [
    [0, 10, "top"],
    [10, 20, "middle"],
    [20, 30, "firstChild"],
    [30, 50, "middle"],
    [50, 60, "bottom"],
  ]);
});

test("띠 안의 모든 1px 위치가 판정 함수와 같은 구역을 낸다", () => {
  for (const height of [30, 45, 60, 120]) {
    for (const band of getZoneBands(height)) {
      for (let y = band.start; y < band.end; y++) {
        assert.equal(getDropZone(rect(height), y + 0.5), band.zone, `h=${height} y=${y}`);
      }
    }
  }
});
