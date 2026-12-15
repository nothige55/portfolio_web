"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

type Item = { name: string; icon?: string };

// 인덱스별 고정 배치. x는 320px 폭 기준 px(컨테이너 폭에 비례해 줄어듦), y는 폴더 윗변에서 위로 띄운 px, r은 도(deg).
// 닫힘: 앞면 뒤에 겹쳐 윗변 위로 y만큼 삐져나옴. 열림: 폴더 위·양옆 아치(가운데에서 바깥 순서).
// 닫힘 y는 윗변 위 32~36px = 뒤판 윗변(8px 위) 위로 24~28px 노출. 열림은 인덱스가 가운데→바깥 순.
const layouts = {
  5: {
    closed: [
      { x: -64, y: 34, r: -12 },
      { x: -32, y: 36, r: -5 },
      { x: 0, y: 32, r: 3 },
      { x: 32, y: 35, r: -8 },
      { x: 64, y: 33, r: 10 },
    ],
    open: [
      { x: 0, y: 60, r: 2 },
      { x: -62, y: 40, r: -6 },
      { x: 64, y: 38, r: 5 },
      { x: -122, y: 8, r: -8 },
      { x: 124, y: 6, r: 8 },
    ],
    delays: [0, 30, 40, 70, 80],
  },
  6: {
    closed: [
      { x: -70, y: 34, r: -12 },
      { x: -42, y: 36, r: -6 },
      { x: -14, y: 32, r: 4 },
      { x: 14, y: 35, r: -3 },
      { x: 42, y: 33, r: 8 },
      { x: 70, y: 36, r: 12 },
    ],
    open: [
      { x: -28, y: 58, r: -5 },
      { x: 22, y: 56, r: 6 },
      { x: -84, y: 34, r: -7 },
      { x: 88, y: 46, r: 4 },
      { x: -136, y: -2, r: -8 },
      { x: 136, y: -2, r: 8 },
    ],
    delays: [0, 30, 55, 75, 90, 100],
  },
};
// 5·6개 외에는 6개용, 6개보다 많으면 마지막 값을 이어 쓴다.
const at = <T,>(a: readonly T[], i: number) => a[Math.min(i, a.length - 1)];

const cqw = (px: number) => `${(px / 3.2).toFixed(3)}cqw`;
const pose = (x: number, up: number, r: number, open: boolean) =>
  // 칸 아래쪽이 폴더 윗변에 닿는 자리가 기준: 열림은 위로 up, 닫힘은 칸 높이에서 삐져나온 만큼만 빼고 아래로.
  `translateX(-50%) translate(${cqw(x)}, ${open ? `${-up}px` : `calc(var(--t) - ${up}px)`}) rotate(${r}deg)`;

export function FolderStack({
  title,
  description,
  items,
  label,
}: {
  title: string;
  description: string;
  items: readonly Item[];
  label?: string;
}) {
  const [isOpen, setOpen] = useState(false);
  // 데스크톱 마우스로 클릭해 고정하면 포인터가 나가도 닫지 않는다.
  const [pinned, setPinned] = useState(false);
  const layout = items.length === 5 ? layouts[5] : layouts[6];
  const hoverable = () => window.matchMedia("(hover: hover)").matches;

  return (
    <div
      className="relative h-40 w-full max-w-xs [container-type:inline-size]"
      onPointerEnter={(e) => e.pointerType === "mouse" && hoverable() && setOpen(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && hoverable() && !pinned && setOpen(false)}
    >
      {/* 뒤판: 앞면보다 진하게, 위로 조금 보이고 왼쪽에 탭이 솟는다 */}
      <div className="absolute bottom-0 left-1/2 h-28 w-52 -translate-x-1/2">
        <div className="absolute inset-x-0 -top-2 bottom-0 rounded-xl bg-[color-mix(in_oklab,var(--color-brand-ink)_20%,white)]" />
        <div className="absolute -top-4 left-0 h-5 w-20 rounded-t-xl bg-[color-mix(in_oklab,var(--color-brand-ink)_20%,white)]" />
      </div>

      <ul className="pointer-events-none absolute inset-0 z-10 [--t:min(44px,13.75cqw)]">
        {items.map(({ name, icon }, i) => {
          const p = at(isOpen ? layout.open : layout.closed, i);
          return (
            <li
              key={name}
              className={cn(
                "absolute bottom-28 left-1/2 flex h-[var(--t)] min-w-[var(--t)] items-center justify-center transition-transform motion-reduce:transition-none",
                isOpen ? "duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)]" : "duration-250 ease-out",
                icon && "rounded-xl border bg-background shadow-[0_1px_2px_rgb(0_0_0/0.06)]",
              )}
              style={{
                transform: pose(p.x, p.y, p.r, isOpen),
                transitionDelay: isOpen ? `${at(layout.delays, i)}ms` : "0ms",
              }}
            >
              {icon ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={icon} alt={name} title={name} className="h-[55%] w-[55%]" />
              ) : (
                <span className="rounded-full border bg-background px-3 py-1.5 text-xs font-medium whitespace-nowrap text-brand-ink">
                  {name}
                </span>
              )}
            </li>
          );
        })}
      </ul>

      {/* 앞면 = 버튼. 윗변은 왼쪽이 탭처럼 높고 오른쪽이 11px 낮다 */}
      <button
        type="button"
        aria-expanded={isOpen}
        aria-label={`${label ?? title} ${isOpen ? "접기" : "펼치기"}`}
        onClick={(e) => {
          if ((e.nativeEvent as PointerEvent).pointerType === "mouse" && hoverable()) {
            setOpen(!pinned);
            setPinned(!pinned);
          } else {
            setPinned(false);
            setOpen(!isOpen);
          }
        }}
        className="absolute bottom-0 left-1/2 z-20 h-28 w-52 -translate-x-1/2 rounded-xl text-left outline-none focus-visible:ring-2 focus-visible:ring-brand-ink focus-visible:ring-offset-2 focus-visible:ring-offset-background"
      >
        <span className="absolute inset-x-0 top-[11px] bottom-0 rounded-xl bg-[color-mix(in_oklab,var(--color-brand-ink)_10%,white)] shadow-[0_-1px_0_rgb(0_0_0/0.04)]" />
        <span className="absolute top-0 left-0 h-10 w-[55%] rounded-t-xl rounded-br-xl bg-[color-mix(in_oklab,var(--color-brand-ink)_10%,white)]" />
        <span className="absolute inset-x-4 bottom-4 block">
          <span className="block font-semibold text-foreground">{title}</span>
          <span className="block text-xs leading-snug text-muted-foreground">{description}</span>
        </span>
      </button>
    </div>
  );
}
