"use client";

// 판정 영역 띠. getZoneBands가 getDropZone과 같은 경계로 나눈다. 놓기 판정과 같은 dndCondition 결과로 불가를 표시한다
import { type DropZone, type OverRect, getZoneBands } from "@/features/dnd/stage-a/utils/drop-zone";

export type ZoneViewState = {
  rect: OverRect;
  zone: DropZone | null;
  isInvalidDrop: boolean;
  isInvalidChildDrop: boolean;
};

const labels: Record<DropZone, string> = { top: "앞", middle: "안", bottom: "뒤", firstChild: "첫 자식" };
// [현재 띠, 나머지 띠]
const tone = {
  sky: ["bg-sky-500/50", "bg-sky-500/15"],
  emerald: ["bg-emerald-500/50", "bg-emerald-500/15"],
  rose: ["bg-rose-500/50", "bg-rose-500/15"],
} as const;

export function ZoneOverlay({ rect, zone, isInvalidDrop, isInvalidChildDrop }: ZoneViewState) {
  return (
    <div
      aria-hidden
      style={{
        position: "fixed",
        top: rect.top,
        left: rect.left,
        width: rect.width,
        height: rect.height,
        zIndex: 9999,
        pointerEvents: "none",
      }}
    >
      {getZoneBands(rect.height).map((band) => {
        const child = band.zone === "middle" || band.zone === "firstChild";
        const blocked = isInvalidDrop || (child && isInvalidChildDrop);
        const color = blocked ? tone.rose : child ? tone.emerald : tone.sky;
        const current = band.zone === zone;
        return (
          <div
            key={band.start}
            className={`absolute inset-x-0 flex items-center justify-end pr-1 text-[10px] leading-none text-foreground ${color[current ? 0 : 1]}`}
            style={{ top: band.start, height: band.end - band.start }}
          >
            {current && (blocked ? "불가" : labels[band.zone])}
          </div>
        );
      })}
    </div>
  );
}
