"use client";

// 판정 영역 띠. getZoneBands가 getDropZone과 같은 경계로 나눈다. 놓기 판정과 같은 dndCondition 결과로 불가를 표시한다
import { type ZoneKind, zoneLabels, zoneTone } from "@/features/dnd/config/study";
import { type DropZone, type OverRect, getZoneBands } from "@/features/dnd/stage-a/utils/drop-zone";

export type ZoneViewState = {
  rect: OverRect;
  zone: DropZone | null;
  isInvalidDrop: boolean;
  isInvalidChildDrop: boolean;
};

// 판정 구역을 비교 띠와 같은 이름·색으로 보여 준다. 첫 자식은 안으로의 한 갈래라 이름만 따로 둔다
const kindOf: Record<DropZone, ZoneKind> = { top: "before", middle: "inside", bottom: "after", firstChild: "inside" };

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
        const kind = kindOf[band.zone];
        const blocked = isInvalidDrop || (kind === "inside" && isInvalidChildDrop);
        const color = zoneTone[blocked ? "blocked" : kind];
        const current = band.zone === zone;
        return (
          <div
            key={band.start}
            className={`absolute inset-x-0 flex items-center justify-end pr-1 text-[10px] leading-none text-foreground ${color[current ? 0 : 1]}`}
            style={{ top: band.start, height: band.end - band.start }}
          >
            {current && (blocked ? zoneLabels.blocked : band.zone === "firstChild" ? "첫 자식" : zoneLabels[kind])}
          </div>
        );
      })}
    </div>
  );
}
