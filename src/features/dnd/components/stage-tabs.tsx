"use client";

import { type KeyboardEvent, useRef, useState } from "react";

import { dragSteps } from "@/config/content";
import { DemoSlot } from "./demo-slot";
import { SharedRouteMapProvider } from "./shared-route-map";

export function StageTabs() {
  const [index, setIndex] = useState(0);
  const [zones, setZones] = useState(true);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const current = dragSteps[index];

  function select(i: number) {
    setIndex(i);
    tabs.current[i]?.focus();
  }
  function onKeyDown(e: KeyboardEvent) {
    const n = dragSteps.length;
    const next =
      e.key === "ArrowRight" ? (index + 1) % n
      : e.key === "ArrowLeft" ? (index + n - 1) % n
      : e.key === "Home" ? 0
      : e.key === "End" ? n - 1
      : -1;
    if (next < 0) return;
    e.preventDefault();
    select(next);
  }

  return (
    <div className="space-y-4">
      <div role="tablist" aria-label="드래그 단계" className="flex flex-wrap gap-2" onKeyDown={onKeyDown}>
        {dragSteps.map((s, i) => (
          <button
            key={s.id}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`stage-tab-${s.id}`}
            aria-selected={i === index}
            aria-controls="stage-panel"
            tabIndex={i === index ? 0 : -1}
            onClick={() => setIndex(i)}
            className="rounded-full border px-3 py-1 font-mono text-xs transition-colors hover:border-brand hover:text-brand-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring aria-selected:border-brand aria-selected:bg-brand aria-selected:font-semibold aria-selected:text-white aria-selected:hover:border-brand-hover aria-selected:hover:bg-brand-hover"
          >
            {s.versions} · {s.title}
          </button>
        ))}
      </div>
      <div aria-live="polite" className="space-y-1">
        <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">{current.body}</p>
        {current.id === "a" && (
          <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
            V1~V3은 30px 행을 위 10px, 가운데, 아래 10px로 나눠 판정했습니다. 띠는 실제 판정 함수와 같은 경계로 그립니다.
          </p>
        )}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <p className="text-xs text-project-ink">{current.hint}</p>
          {current.id === "a" && (
            <button
              type="button"
              role="switch"
              aria-checked={zones}
              onClick={() => setZones((v) => !v)}
              className="flex items-center gap-2 rounded-sm text-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span
                aria-hidden
                className={`relative h-4 w-7 rounded-full border motion-safe:transition-colors ${zones ? "border-brand bg-brand" : "bg-muted"}`}
              >
                <span
                  className={`absolute left-0.5 top-0.5 size-2.5 rounded-full bg-white motion-safe:transition-transform ${zones ? "translate-x-3" : ""}`}
                />
              </span>
              판정 영역 보기
            </button>
          )}
        </div>
      </div>
      <div
        role="tabpanel"
        id="stage-panel"
        aria-labelledby={`stage-tab-${current.id}`}
        className="flex flex-col overflow-hidden rounded-2xl border bg-card lg:h-[640px]"
      >
        <SharedRouteMapProvider>
          <DemoSlot key={current.id} id={current.id} showZones={current.id === "a" && zones} />
        </SharedRouteMapProvider>
      </div>
    </div>
  );
}
