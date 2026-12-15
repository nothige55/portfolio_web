// 등고선 순수 함수: 3D value noise + marching squares. 의존성 없음.

function hash(x: number, y: number, z: number): number {
  let h = Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ Math.imul(z, 2147483647);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

const smooth = (t: number) => t * t * t * (t * (t * 6 - 15) + 10);

/** 3D value noise, 0..1 */
export function noise3(x: number, y: number, z: number): number {
  const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z);
  const u = smooth(x - xi), v = smooth(y - yi), w = smooth(z - zi);
  const l = (a: number, b: number, t: number) => a + (b - a) * t;
  return l(
    l(l(hash(xi, yi, zi), hash(xi + 1, yi, zi), u), l(hash(xi, yi + 1, zi), hash(xi + 1, yi + 1, zi), u), v),
    l(l(hash(xi, yi, zi + 1), hash(xi + 1, yi, zi + 1), u), l(hash(xi, yi + 1, zi + 1), hash(xi + 1, yi + 1, zi + 1), u), v),
    w,
  );
}

/** 3옥타브 fbm, 대략 0.1..0.9 */
export function fbm3(x: number, y: number, z: number): number {
  return (noise3(x, y, z) * 4 + noise3(x * 2 + 17, y * 2 + 3, z * 2) * 2 + noise3(x * 4 + 5, y * 4 + 29, z * 4)) / 7;
}

/**
 * field: (cols+1)*(rows+1) 꼭짓점 값(행 우선). 레벨 등위선 선분을 out에 x1,y1,x2,y2 순으로 push.
 * 좌표는 cell 단위 곱한 px.
 */
export function marchingSquares(
  field: ArrayLike<number>,
  cols: number,
  rows: number,
  level: number,
  cell: number,
  out: number[],
): void {
  const stride = cols + 1;
  for (let j = 0; j < rows; j++) {
    for (let i = 0; i < cols; i++) {
      const k = j * stride + i;
      const a = field[k], b = field[k + 1], c = field[k + stride + 1], d = field[k + stride]; // TL TR BR BL
      const idx = (a > level ? 8 : 0) | (b > level ? 4 : 0) | (c > level ? 2 : 0) | (d > level ? 1 : 0);
      if (idx === 0 || idx === 15) continue;
      const x = i * cell, y = j * cell;
      const t = (p: number, q: number) => (level - p) / (q - p);
      // 변 위 교점: 위, 오른쪽, 아래, 왼쪽
      const T = () => [x + t(a, b) * cell, y], R = () => [x + cell, y + t(b, c) * cell];
      const B = () => [x + t(d, c) * cell, y + cell], L = () => [x, y + t(a, d) * cell];
      const seg = (p: number[], q: number[]) => out.push(p[0], p[1], q[0], q[1]);
      switch (idx) {
        case 1: case 14: seg(L(), B()); break;
        case 2: case 13: seg(B(), R()); break;
        case 3: case 12: seg(L(), R()); break;
        case 4: case 11: seg(T(), R()); break;
        case 6: case 9: seg(T(), B()); break;
        case 7: case 8: seg(L(), T()); break;
        default: { // 5, 10: 안장. 중심값으로 연결 방향 결정
          const hi = (a + b + c + d) / 4 > level;
          if ((idx === 5) === hi) { seg(L(), T()); seg(B(), R()); } else { seg(L(), B()); seg(T(), R()); }
        }
      }
    }
  }
}

/**
 * marchingSquares가 낸 선분(x1,y1,x2,y2 …, start부터)을 끝점 해시로 이어 폴리라인으로 만든다.
 * 닫힌 루프는 첫 점을 반복하지 않는다. 열린 선은 그대로 돌려준다.
 */
export function chainLoops(segs: ArrayLike<number>, start = 0, end = segs.length): number[][] {
  const key = (x: number, y: number) => Math.round(x * 100) * 400003 + Math.round(y * 100);
  const ends = new Map<number, number[]>();
  const n = (end - start) / 4;
  for (let i = 0; i < n; i++) {
    const o = start + i * 4;
    for (const k of [key(segs[o], segs[o + 1]), key(segs[o + 2], segs[o + 3])]) {
      const l = ends.get(k);
      if (l) l.push(i); else ends.set(k, [i]);
    }
  }
  const used = new Uint8Array(n);
  const loops: number[][] = [];
  for (let i = 0; i < n; i++) {
    if (used[i]) continue;
    used[i] = 1;
    let o = start + i * 4;
    const pts = [segs[o], segs[o + 1], segs[o + 2], segs[o + 3]];
    const first = key(pts[0], pts[1]);
    for (;;) {
      const k = key(pts[pts.length - 2], pts[pts.length - 1]);
      if (k === first) { pts.length -= 2; break; }
      const next = ends.get(k)?.find((j) => !used[j]);
      if (next === undefined) break;
      used[next] = 1;
      o = start + next * 4;
      const forward = key(segs[o], segs[o + 1]) === k;
      pts.push(forward ? segs[o + 2] : segs[o], forward ? segs[o + 3] : segs[o + 1]);
    }
    loops.push(pts);
  }
  return loops;
}

/** 격자 가장자리 한 겹을 v로 덮는다. v를 모든 레벨보다 낮게 주면 모든 등위 영역이 가장자리 안에서 닫힌다. */
export function padLow(field: Float32Array, cols: number, rows: number, v: number): void {
  const stride = cols + 1;
  for (let i = 0; i <= cols; i++) { field[i] = v; field[rows * stride + i] = v; }
  for (let j = 0; j <= rows; j++) { field[j * stride] = v; field[j * stride + cols] = v; }
}

/** 루프 점들을 중점 이차 베지어로 부드럽게 이은 SVG path 조각(닫힘). (dx,dy)만큼 평행이동. */
export function loopsToPath(loops: number[][], dx = 0, dy = 0): string {
  let d = "";
  for (const l of loops) {
    const m = l.length / 2;
    if (m < 3) continue;
    const X = (i: number) => l[(i % m) * 2] + dx, Y = (i: number) => l[(i % m) * 2 + 1] + dy;
    d += `M${((X(0) + X(1)) / 2).toFixed(1)} ${((Y(0) + Y(1)) / 2).toFixed(1)}`;
    for (let i = 1; i <= m; i++) {
      d += `Q${X(i).toFixed(1)} ${Y(i).toFixed(1)} ${((X(i) + X(i + 1)) / 2).toFixed(1)} ${((Y(i) + Y(i + 1)) / 2).toFixed(1)}`;
    }
    d += "Z";
  }
  return d;
}
