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
