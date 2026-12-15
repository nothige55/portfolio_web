"use client";

import { useEffect, useRef } from "react";
import { chainLoops, fbm3, loopsToPath, marchingSquares, padLow } from "./contour-math";
import { bindTrailPointer, publishReveal, splatTrail } from "./contour-cursor";

const CELL = 10; // CSS px
const PAD = CELL; // 격자를 canvas 왼쪽/위로 한 칸 더 뻗어, 가장자리 링을 화면 밖에 둔다
const STEP_LEVEL = 0.05; // 등고선 간격
const SCALE = 1 / 450; // 언덕 하나 ≈ 450px
const TIME_SPEED = 0.1; // 노이즈 z가 1 오르는 데 10초
const TRAIL_LIFT = 0.3; // 흔적 언덕이 높이장을 올리는 최대치(크면 커서 주변 등고선이 촘촘해진다)
const REVEAL_LEVEL = 0.5; // 공개 영역 기준(노이즈만으로는 0.25*0.95 < 0.5라 넘지 못한다)
const FRAME_MS = 1000 / 30;

// onBlue: 파랑 바탕 위 흰 선, ink: 연한 바탕 위 파랑 선
const LINES = { onBlue: "rgba(255,255,255,0.10)", ink: "rgba(10,58,140,0.10)" };

// reveal: 흔적이 올린 높이장의 공개 영역 경계를 뽑아 InkReveal에 넘긴다(히어로 canvas 하나만)
export function LiveContours({ tone = "onBlue", reveal = false }: { tone?: keyof typeof LINES; reveal?: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const line = LINES[tone];
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let w = 0, h = 0, dpr = 1, cols = 0, rows = 0;
    let field = new Float32Array(0), trailSum = new Float32Array(0), revField = new Float32Array(0);
    const segs: number[] = [], revSegs: number[] = [], levelStarts: number[] = [];
    let visible = false, raf = 0, bucket = -1, shown = false;

    // 노이즈는 문서 좌표·벽시계 시간으로 샘플링해, 같은 장을 쓰는 다른 canvas와 경계에서 이어진다
    const draw = (time: number) => {
      const r = canvas.getBoundingClientRect();
      const ox = r.left + window.scrollX, oy = r.top + window.scrollY;
      const gx = ((ox % CELL) + CELL) % CELL, gy = ((oy % CELL) + CELL) % CELL; // 격자를 문서 기준 CELL 배수에 맞춘다
      const x0 = ox - gx - PAD, y0 = oy - gy - PAD; // 꼭짓점 (0,0)의 문서 좌표
      const z = ((performance.timeOrigin + time) / 1000) * TIME_SPEED;
      const stride = cols + 1;
      for (let j = 0; j <= rows; j++) {
        for (let i = 0; i <= cols; i++) field[j * stride + i] = fbm3((x0 + i * CELL) * SCALE, (y0 + j * CELL) * SCALE, z);
      }
      const has = !reduced && splatTrail(trailSum, cols, rows, CELL, x0, y0, time);
      if (has) {
        for (let k = 0; k < field.length; k++) {
          const mc = 1 - Math.exp(-1.5 * trailSum[k]); // 0..1로 눌러 담은 흔적 높이
          revField[k] = mc + 0.25 * field[k]; // 흔적 + 0.25*노이즈
          field[k] += TRAIL_LIFT * mc;
        }
      }
      segs.length = 0;
      let lo = Infinity, hi = -Infinity;
      for (let k = 0; k < field.length; k++) { lo = Math.min(lo, field[k]); hi = Math.max(hi, field[k]); }
      // 흔적이 올린 언덕 꼭대기까지 고리가 이어지도록 필드 범위 안의 레벨만 모두 긋는다
      padLow(field, cols, rows, -1); // 가장자리(화면 밖)를 낮춰 모든 레벨 영역이 닫힌 고리가 되게 한다
      levelStarts.length = 0;
      for (let n = Math.max(1, Math.ceil((lo - 0.18) / STEP_LEVEL)); 0.18 + n * STEP_LEVEL <= hi; n++) {
        levelStarts.push(segs.length);
        marchingSquares(field, cols, rows, 0.18 + n * STEP_LEVEL, CELL, segs);
      }
      levelStarts.push(segs.length);
      const path = new Path2D();
      for (let s = 0; s < segs.length; s += 4) {
        path.moveTo(segs[s], segs[s + 1]);
        path.lineTo(segs[s + 2], segs[s + 3]);
      }
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.setTransform(dpr, 0, 0, dpr, -(gx + PAD) * dpr, -(gy + PAD) * dpr);
      ctx.lineWidth = 1;
      ctx.strokeStyle = line;
      ctx.stroke(path);

      if (!reveal) return;
      if (!has) {
        if (shown) { shown = false; publishReveal(null); }
        return;
      }
      // 가장자리 링은 항상 아래로 둬서 모든 경계가 닫힌 루프가 되게 한다
      for (let i = 0; i <= cols; i++) { revField[i] = 0; revField[rows * stride + i] = 0; }
      for (let j = 0; j <= rows; j++) { revField[j * stride] = 0; revField[j * stride + cols] = 0; }
      revSegs.length = 0;
      marchingSquares(revField, cols, rows, REVEAL_LEVEL, CELL, revSegs);
      const loops = chainLoops(revSegs);
      const d = loopsToPath(loops, -(gx + PAD), -(gy + PAD));
      shown = d !== "";
      if (!shown) { publishReveal(null); return; }
      let bx0 = Infinity, by0 = Infinity, bx1 = -Infinity, by1 = -Infinity;
      for (const l of loops) {
        for (let i = 0; i < l.length; i += 2) {
          bx0 = Math.min(bx0, l[i]); bx1 = Math.max(bx1, l[i]);
          by0 = Math.min(by0, l[i + 1]); by1 = Math.max(by1, l[i + 1]);
        }
      }
      publishReveal({ clip: `path(evenodd,'${d}')`, segs, levels: levelStarts, tx: -(gx + PAD), ty: -(gy + PAD), dpr, box: [bx0, by0, bx1, by1] });
      // 공개 경계도 등고선 한 줄로 그려 바깥 선들과 같은 결로 이어 보이게 한다
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.stroke(new Path2D(d));
    };

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const b = Math.floor(now / FRAME_MS); // 같은 프레임 버킷이면 모든 canvas가 같은 상태로 그린다
      if (b === bucket) return;
      bucket = b;
      draw(now);
    };
    const sync = () => {
      const run = visible && !document.hidden && !reduced;
      if (run && !raf) raf = requestAnimationFrame(frame);
      else if (!run && raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    };

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      w = r.width;
      h = r.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      cols = Math.ceil(w / CELL) + 3; // 격자 이동·가장자리 링 여유
      rows = Math.ceil(h / CELL) + 3;
      field = new Float32Array((cols + 1) * (rows + 1));
      trailSum = new Float32Array(field.length);
      revField = new Float32Array(field.length);
      if (w && h) draw(performance.now());
    };
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      sync();
    });
    io.observe(canvas);
    document.addEventListener("visibilitychange", sync);
    const offPointer = reduced ? undefined : bindTrailPointer();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", sync);
      offPointer?.();
    };
  }, [tone, reveal]);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full" />;
}
