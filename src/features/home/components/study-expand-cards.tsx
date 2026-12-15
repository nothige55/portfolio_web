"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { BreadcrumbScene, HandCoverageScene, TreeDndScene } from "@/features/home/components/study-scenes";
import { cn } from "@/lib/utils";

type Study = {
  href: string;
  project: string;
  title: string;
  problem: string;
  result: string;
  scene: "tree-dnd" | "breadcrumb" | "hand-coverage";
  imageAlt: string;
};

const SCENES = { "tree-dnd": TreeDndScene, breadcrumb: BreadcrumbScene, "hand-coverage": HandCoverageScene };

// lg 미만은 카드가 세로로 쌓여 모두 펼친 상태라, 화면에 보이는 카드만 재생한다. 탭이 숨겨지면 멈춘다
function useVisiblePlaying() {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [tabVisible, setTabVisible] = useState(true);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.4 });
    io.observe(el);
    const onVis = () => setTabVisible(!document.hidden);
    onVis();
    document.addEventListener("visibilitychange", onVis);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);
  return { ref, inView, tabVisible };
}

function StudyScene({ scene, alt, active }: { scene: Study["scene"]; alt: string; active: boolean }) {
  const { ref, inView, tabVisible } = useVisiblePlaying();
  const Scene = SCENES[scene];
  // lg 이상은 펼친 카드만, 미만은 화면에 보이는 카드만 재생
  const [wide, setWide] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const on = () => setWide(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return (
    <div
      ref={ref}
      className="absolute inset-0 transition-transform duration-300 group-hover/card:scale-[1.02]"
    >
      <Scene playing={tabVisible && (wide ? active : inView)} />
      <span className="sr-only">{alt}</span>
    </div>
  );
}

export function StudyExpandCards({
  studies,
  tone = "default",
}: {
  studies: readonly Study[];
  tone?: "default" | "onDark";
}) {
  const [active, setActive] = useState(0);
  const cols = studies.map((_, i) => (i === active ? "3fr" : "1fr")).join(" ");

  return (
    <ul
      className="grid gap-4 lg:h-[520px] lg:gap-3 lg:[container-type:inline-size] lg:transition-[grid-template-columns] lg:duration-[320ms] lg:ease-[cubic-bezier(0.23,1,0.32,1)] lg:[grid-template-columns:var(--cols)] motion-reduce:transition-none"
      style={{ "--cols": cols } as React.CSSProperties}
    >
      {studies.map((s, i) => (
        <li key={s.href} data-active={i === active} className="group/card min-w-0">
          <Link
            href={s.href}
            onPointerEnter={() => setActive(i)}
            onFocus={() => setActive(i)}
            className={cn(
              "flex h-full flex-col gap-3 rounded-2xl border bg-card p-3 transition-transform duration-[160ms] ease-[cubic-bezier(0.23,1,0.32,1)] hover:-translate-y-0.5 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none",
              tone === "onDark" && "border-transparent focus-visible:ring-white",
            )}
          >
            <div className="relative aspect-[16/10] overflow-hidden rounded-lg bg-muted lg:aspect-auto lg:flex-1">
              <StudyScene scene={s.scene} alt={s.imageAlt} active={i === active} />
            </div>
            <div className="min-w-0 space-y-1 px-1">
              <p className="font-mono text-xs text-brand-ink">{s.project}</p>
              <h3 className="line-clamp-2 text-lg leading-7 font-semibold lg:h-14">{s.title}</h3>
              {/* lg: 펼친 카드의 최종 내부 폭(3fr)으로 고정해 너비 전환 중 재줄바꿈을 막고, 높이도 항상 예약한다 */}
              <div className="lg:h-20 lg:overflow-hidden">
                <div
                  className={cn(
                    "space-y-1 text-sm lg:w-[calc((100cqw-24px)*0.6-32px)] lg:transition-opacity lg:duration-200 motion-reduce:transition-none",
                    i === active ? "lg:opacity-100" : "lg:opacity-0",
                  )}
                >
                  <p>
                    <span className="font-medium">문제</span> {s.problem}
                  </p>
                  <p>
                    <span className="font-medium">결과</span> {s.result}
                  </p>
                </div>
              </div>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
