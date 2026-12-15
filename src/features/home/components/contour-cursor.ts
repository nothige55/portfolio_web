// 등고선 canvas들이 함께 쓰는 커서 흔적(문서 좌표). 흔적 점마다 가우시안 언덕을 높이장에 더한다.
export const SIGMA = 72; // 언덕 반경(px)
export const REACH = SIGMA * 3;
const LIFE = 900; // 점 수명(ms)
const AMP = 0.06; // 점 하나의 세기(겹쳐 쌓이므로 작게)
const STEP = 24; // 보간 간격(px)
const MAX_POINTS = 48;

type Pt = { x: number; y: number; t: number };
const trail: Pt[] = [];

const prune = (now: number) => {
  while (trail.length && now - trail[0].t >= LIFE) trail.shift();
};

function addPoint(x: number, y: number, t: number) {
  prune(t);
  const last = trail[trail.length - 1];
  // 스크롤 뒤나 멀리 떨어진 두 번 탭처럼 크게 뛴 점은 잇지 않는다(가짜 붓 자국 방지)
  if (last && Math.hypot(x - last.x, y - last.y) <= REACH) {
    const steps = Math.floor(Math.hypot(x - last.x, y - last.y) / STEP);
    for (let i = 1; i <= steps; i++) {
      const k = i / (steps + 1);
      trail.push({ x: last.x + (x - last.x) * k, y: last.y + (y - last.y) * k, t: last.t + (t - last.t) * k });
    }
    if (Math.hypot(x - last.x, y - last.y) < 1) { last.t = t; return; }
  }
  trail.push({ x, y, t });
  while (trail.length > MAX_POINTS) trail.shift();
}

/**
 * m(꼭짓점 격자)에 흔적 언덕 합을 쓴다. 꼭짓점 (i,j)의 문서 좌표는 (x0 + i*cell, y0 + j*cell).
 * 흔적이 없으면 false(m은 건드리지 않음).
 */
export function splatTrail(m: Float32Array, cols: number, rows: number, cell: number, x0: number, y0: number, now: number): boolean {
  prune(now);
  if (!trail.length) return false;
  m.fill(0);
  const k = 1 / (2 * SIGMA * SIGMA), stride = cols + 1;
  for (const p of trail) {
    const f = 1 - Math.max(0, now - p.t) / LIFE;
    const a = AMP * f * f; // ease-out 감쇠
    const i0 = Math.max(0, Math.ceil((p.x - REACH - x0) / cell)), i1 = Math.min(cols, Math.floor((p.x + REACH - x0) / cell));
    const j0 = Math.max(0, Math.ceil((p.y - REACH - y0) / cell)), j1 = Math.min(rows, Math.floor((p.y + REACH - y0) / cell));
    for (let j = j0; j <= j1; j++) {
      const dy = y0 + j * cell - p.y;
      for (let i = i0; i <= i1; i++) {
        const dx = x0 + i * cell - p.x;
        m[j * stride + i] += a * Math.exp(-(dx * dx + dy * dy) * k);
      }
    }
  }
  return true;
}

// 공개 영역을 InkReveal에 넘기는 통로(히어로 canvas가 계산해 같은 프레임에 동기 호출, InkReveal이 그린다).
// segs는 히어로 canvas가 방금 뽑은 등고선 선분(격자 좌표), levels는 레벨별 선분 시작 위치(마지막은 끝), (tx,ty)는 이를 canvas px로 옮기는 평행이동, box는 붓 bbox(격자 좌표).
export type RevealFrame = { clip: string; segs: number[]; levels: number[]; tx: number; ty: number; dpr: number; box: [number, number, number, number] };
let sink: ((f: RevealFrame | null) => void) | null = null;
export const onReveal = (fn: (f: RevealFrame | null) => void) => {
  sink = fn;
  return () => { if (sink === fn) sink = null; };
};
export const publishReveal = (f: RevealFrame | null) => sink?.(f);

let users = 0;
const onPointer = (e: PointerEvent) => addPoint(e.clientX + window.scrollX, e.clientY + window.scrollY, performance.now());

/** 포인터 구독(참조 수 세기). 반환값은 해제 함수. */
export function bindTrailPointer(): () => void {
  if (users++ === 0) {
    window.addEventListener("pointermove", onPointer, { passive: true });
    window.addEventListener("pointerdown", onPointer, { passive: true });
  }
  return () => {
    if (--users === 0) {
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("pointerdown", onPointer);
    }
  };
}
