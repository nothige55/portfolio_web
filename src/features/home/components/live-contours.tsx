"use client";

import { useEffect, useRef } from "react";
import { fbm3, marchingSquares } from "./contour-math";

const CELL = 10; // CSS px
const LEVELS = 13;
const SCALE = 1 / 450; // 언덕 하나 ≈ 450px
const TIME_SPEED = 0.1; // 노이즈 z가 1 오르는 데 10초
const SIGMA = 140;
const HILL = 0.35;
const GLOW_R = 260;
const FRAME_MS = 1000 / 30;

export function LiveContours() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const section = canvas?.closest("section");
    const ctx = canvas?.getContext("2d");
    if (!canvas || !section || !ctx) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let w = 0, h = 0, dpr = 1, cols = 0, rows = 0;
    let field = new Float32Array(0);
    const segs: number[] = [];
    // 커서: 목표/현재 위치(canvas 기준 px), 언덕 진폭
    const target = { x: 0, y: 0, on: false };
    const cur = { x: 0, y: 0, amp: 0 };
    const t0 = performance.now();
    let visible = false, raf = 0, last = 0, lastAmp = t0;

    const draw = (time: number) => {
      const z = time * TIME_SPEED;
      const hill = cur.amp > 0.002;
      const k = 1 / (2 * SIGMA * SIGMA), reach = SIGMA * 3.5;
      const stride = cols + 1;
      for (let j = 0; j <= rows; j++) {
        for (let i = 0; i <= cols; i++) {
          const x = i * CELL, y = j * CELL;
          let v = fbm3(x * SCALE, y * SCALE, z);
          if (hill) {
            const dx = x - cur.x, dy = y - cur.y;
            if (dx > -reach && dx < reach && dy > -reach && dy < reach) v += cur.amp * Math.exp(-(dx * dx + dy * dy) * k);
          }
          field[j * stride + i] = v;
        }
      }
      segs.length = 0;
      for (let n = 1; n <= LEVELS; n++) marchingSquares(field, cols, rows, 0.18 + (0.7 * n) / (LEVELS + 1), CELL, segs);
      const path = new Path2D();
      for (let s = 0; s < segs.length; s += 4) {
        path.moveTo(segs[s], segs[s + 1]);
        path.lineTo(segs[s + 2], segs[s + 3]);
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      ctx.lineWidth = 1;
      ctx.strokeStyle = "rgba(255,255,255,0.10)";
      ctx.stroke(path);
      if (hill) {
        const g = ctx.createRadialGradient(cur.x, cur.y, 0, cur.x, cur.y, GLOW_R);
        g.addColorStop(0, `rgba(255,255,255,${0.4 * Math.min(1, cur.amp / HILL)})`);
        g.addColorStop(1, "rgba(255,255,255,0)");
        ctx.strokeStyle = g;
        ctx.save();
        ctx.beginPath();
        ctx.arc(cur.x, cur.y, GLOW_R, 0, Math.PI * 2);
        ctx.clip(); // 글로우 반경 밖은 알파 0이라 그릴 필요 없음
        ctx.stroke(path);
        ctx.restore();
      }
    };

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      if (now - last < FRAME_MS) return;
      last = now;
      const dt = now - lastAmp;
      lastAmp = now;
      cur.amp += ((target.on ? HILL : 0) - cur.amp) * (1 - Math.exp(-dt / 200)); // ≈600ms에 안착
      cur.x += (target.x - cur.x) * 0.1;
      cur.y += (target.y - cur.y) * 0.1;
      draw((now - t0) / 1000);
    };
    const sync = () => {
      const run = visible && !document.hidden && !reduced;
      if (run && !raf) {
        lastAmp = performance.now();
        raf = requestAnimationFrame(frame);
      } else if (!run && raf) {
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
      cols = Math.ceil(w / CELL);
      rows = Math.ceil(h / CELL);
      field = new Float32Array((cols + 1) * (rows + 1));
      if (reduced) draw(0);
      else if (w && h) draw((performance.now() - t0) / 1000);
    };
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      sync();
    });
    io.observe(section);
    document.addEventListener("visibilitychange", sync);

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      // 띠는 화면 폭 전체인데 section은 본문 폭이라, 여백에서도 받도록 window에서 받고 canvas 영역으로 거른다
      const r = canvas.getBoundingClientRect();
      const inside = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
      if (!inside) { target.on = false; return; }
      target.x = e.clientX - r.left;
      target.y = e.clientY - r.top;
      if (!target.on) {
        if (cur.amp < 0.01) { cur.x = target.x; cur.y = target.y; }
        target.on = true;
      }
    };
    const onLeave = () => { target.on = false; };
    if (!reduced) {
      window.addEventListener("pointermove", onMove, { passive: true });
      document.documentElement.addEventListener("pointerleave", onLeave);
    }

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", sync);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full" />;
}
