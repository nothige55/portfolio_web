"use client";

import { type PointerEvent, useState } from "react";

import { treeDndZones, type ZoneKind, zoneLabels } from "../config/study";

const BAR_PX = 48;
// [현재 띠, 나머지 띠]. 판정 영역 띠(stage-a)와 같은 팔레트
const tone: Record<ZoneKind, readonly [string, string]> = {
  before: ["bg-sky-500/50", "bg-sky-500/15"],
  after: ["bg-sky-500/50", "bg-sky-500/15"],
  inside: ["bg-emerald-500/50", "bg-emerald-500/15"],
  blocked: ["bg-rose-500/50", "bg-rose-500/15"],
};

type Zone = (typeof treeDndZones)[number];

// 띠를 px 구간으로 바꾼다. edgePx가 있으면 위아래만 그 높이로 고정하고 가운데가 나머지다
function segments(zone: Zone, kind: "container" | "leaf") {
  const parts = zone[kind];
  const px =
    "edgePx" in zone && kind === "container"
      ? [zone.edgePx, BAR_PX - zone.edgePx * 2, zone.edgePx]
      : parts.map(([, pct]) => (pct / 100) * BAR_PX);
  let start = 0;
  return parts.map(([kindName], i) => {
    const seg = { kind: kindName as ZoneKind, start, end: start + px[i] };
    start = seg.end;
    return seg;
  });
}

function Group({ title, kind }: { title: string; kind: "container" | "leaf" }) {
  // 같은 묶음의 막대 4개가 공유하는 행 안 세로 위치(0~100%). 없으면 null
  const [ratio, setRatio] = useState<number | null>(null);
  const y = ratio === null ? null : (ratio / 100) * BAR_PX;

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    setRatio(Math.min(100, Math.max(0, ((e.clientY - r.top) / r.height) * 100)));
  };

  return (
    <div className="space-y-2">
      <h3 className="text-sm font-medium">{title}</h3>
      <ul className="space-y-1.5">
        {treeDndZones.map((zone) => {
          const segs = segments(zone, kind);
          const hit = y === null ? null : (segs.find((s) => y >= s.start && y < s.end) ?? segs[segs.length - 1]);
          return (
            <li key={zone.name} className="grid grid-cols-[9rem_1fr_3.5rem] items-center gap-3">
              <div>
                <p className="text-sm">{zone.name}</p>
                <p className="text-[11px] text-muted-foreground">{zone.basis}</p>
              </div>
              <div
                className="relative overflow-hidden rounded-sm"
                style={{ height: BAR_PX }}
                onPointerMove={onMove}
                onPointerLeave={() => setRatio(null)}
              >
                {segs.map((s) => (
                  <div
                    key={s.start}
                    className={`absolute inset-x-0 motion-safe:transition-colors ${tone[s.kind][s === hit ? 0 : 1]}`}
                    style={{ top: s.start, height: s.end - s.start }}
                  />
                ))}
                {y !== null && (
                  <div
                    className="pointer-events-none absolute inset-x-0 border-t border-dashed border-foreground/60"
                    style={{ top: y }}
                  />
                )}
              </div>
              <span className="text-xs">{hit ? zoneLabels[hit.kind] : ""}</span>
            </li>
          );
        })}
      </ul>
      <input
        type="range"
        min={0}
        max={100}
        value={ratio ?? 0}
        aria-label="행 안 세로 위치"
        onChange={(e) => setRatio(Number(e.target.value))}
        onBlur={() => setRatio(null)}
        className="ml-[calc(9rem+0.75rem)] w-[calc(100%-9rem-0.75rem-3.5rem-0.75rem)]"
      />
    </div>
  );
}

export function ZoneCompare() {
  return (
    <div className="space-y-8">
      <Group title="자식을 받는 행(날짜)" kind="container" />
      <Group title="자식을 못 받는 행(장소)" kind="leaf" />
    </div>
  );
}
