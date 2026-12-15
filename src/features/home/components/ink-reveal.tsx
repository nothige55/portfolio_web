"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { chainLoops } from "./contour-math";
import { onReveal, type RevealFrame } from "./contour-cursor";

const HIDDEN = "path('M0 0')";

/**
 * 히어로 영역 전체(화면 폭)를 감싼다. background는 배경 층(등고선 canvas), children은 원본, clone은 같은 내용의 복제본.
 * 공개 영역(커서 흔적이 높이장을 기준 높이 위로 올린 곳)은 히어로 canvas가 계산해 같은 프레임에 넘겨 주고,
 * 여기서는 그 clip-path를 층에 적용하고 canvas에 파랑 바탕과 연하늘 등고선을 직접 칠한다(clip은 canvas와 글자에 함께 걸린다).
 */
export function InkReveal({ background, children, clone }: { background: ReactNode; children: ReactNode; clone: ReactNode }) {
  const layer = useRef<HTMLDivElement>(null);
  const cv = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = layer.current, canvas = cv.current, ctx = canvas?.getContext("2d");
    if (!el || !canvas || !ctx || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const size = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(el.clientWidth * dpr);
      canvas.height = Math.round(el.clientHeight * dpr);
    };
    size();
    const ro = new ResizeObserver(size);
    ro.observe(el);

    const draw = (f: RevealFrame | null) => {
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (!f) {
        el.style.clipPath = HIDDEN;
        return;
      }
      el.style.clipPath = f.clip;
      const [x0, y0, x1, y1] = f.box, s = f.segs;
      ctx.setTransform(f.dpr, 0, 0, f.dpr, f.tx * f.dpr, f.ty * f.dpr);
      ctx.fillStyle = "#0a3a8c";
      ctx.fillRect(x0 - 2, y0 - 2, x1 - x0 + 4, y1 - y0 + 4);
      // 레벨 k 영역(값 ≥ 레벨)의 닫힌 고리를 전부 evenodd로 모으면 레벨 패리티대로 층이 번갈아 칠해진다
      ctx.save();
      ctx.beginPath();
      ctx.rect(x0 - 2, y0 - 2, x1 - x0 + 4, y1 - y0 + 4);
      ctx.clip();
      const bands = new Path2D();
      for (let k = 0; k + 1 < f.levels.length; k++) {
        for (const l of chainLoops(s, f.levels[k], f.levels[k + 1])) {
          bands.moveTo(l[0], l[1]);
          for (let i = 2; i < l.length; i += 2) bands.lineTo(l[i], l[i + 1]);
          bands.closePath();
        }
      }
      ctx.fillStyle = "#1449a8";
      ctx.fill(bands, "evenodd");
      ctx.restore();
      const path = new Path2D();
      for (let i = 0; i < s.length; i += 4) {
        if ((s[i] < x0 - 12 && s[i + 2] < x0 - 12) || (s[i] > x1 + 12 && s[i + 2] > x1 + 12)) continue;
        if ((s[i + 1] < y0 - 12 && s[i + 3] < y0 - 12) || (s[i + 1] > y1 + 12 && s[i + 3] > y1 + 12)) continue;
        path.moveTo(s[i], s[i + 1]);
        path.lineTo(s[i + 2], s[i + 3]);
      }
      ctx.lineWidth = 1;
      ctx.strokeStyle = "rgba(180,210,255,0.35)";
      ctx.stroke(path);
    };
    const off = onReveal(draw);
    return () => { off(); ro.disconnect(); el.style.clipPath = HIDDEN; };
  }, []);

  return (
    <div className="relative bg-[#e8eef6]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {background}
      </div>
      <div className="relative">{children}</div>
      <div
        ref={layer}
        aria-hidden="true"
        inert
        className="pointer-events-none absolute inset-0 select-none text-white motion-reduce:hidden"
        style={{ clipPath: HIDDEN }}
      >
        <canvas ref={cv} className="absolute inset-0 h-full w-full" />
        <div className="relative">{clone}</div>
      </div>
    </div>
  );
}
