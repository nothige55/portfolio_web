import type { Metadata } from "next";
import Link from "next/link";
import { Separator } from "@/components/ui/separator";
import { StudySummary } from "@/components/ui/study-summary";
import { handCoverageSummary, projects, surgiNotes, surgiStories } from "@/config/content";
import { site } from "@/config/site";
import { CoverageGrid } from "@/features/interaction-demos/components/coverage-grid";
import { PathBar } from "@/features/variant-story/components/path-bar";
import { TocRail, type TocItem } from "@/features/variant-story/components/toc-rail";

const title = "손 각도 수집 격자";
const gesture = surgiStories.gesture;

export const metadata: Metadata = {
  title,
  description: handCoverageSummary.problem,
  openGraph: {
    title: `${title} · ${site.name}`,
    description: handCoverageSummary.problem,
    url: "/studies/hand-coverage",
    images: "/opengraph-image",
  },
};

const link =
  "rounded-sm underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
const section = "scroll-mt-8";
const body = "mx-auto max-w-[680px] space-y-4 py-12 leading-relaxed";
const h2 = "font-heading text-2xl font-bold";

const toc: TocItem[] = [
  { id: "conditions", label: "조건", depth: 0 },
  { id: "decision", label: "결정", depth: 0 },
  { id: "alternatives", label: "다른 선택지", depth: 0 },
  { id: "costs", label: "비용과 한계", depth: 0 },
  { id: "checks", label: "어떻게 확인했나", depth: 0 },
];
const entries = [
  { id: "top", path: [] },
  ...toc.map((t) => ({ id: t.id, path: ["스터디"] })),
];

export default function HandCoverageStudyPage() {
  return (
    <div className="mx-auto max-w-[1100px] px-4 pb-16">
      <PathBar name={site.name} entries={entries} />
      <TocRail items={toc} />
      <div id="top" className="mx-auto max-w-[680px] space-y-4 py-16">
        <p className="font-mono text-xs text-muted-foreground">스터디 · SurgiAuth 2026.04 – 2026.10</p>
        <h1 className="text-[clamp(2rem,5.5vw,4.5rem)] font-bold leading-[1.1] tracking-[-0.035em]">
          {title}
        </h1>
        <StudySummary {...handCoverageSummary} />
      </div>

      <section id="conditions" className={`${section} ${body}`}>
        <h2 className={h2}>조건</h2>
        <p>{projects[1].summary}</p>
        <p>{gesture.problem}</p>
      </section>

      <Separator />
      <section id="decision" className={`${section} py-12`}>
        <div className="mx-auto max-w-[680px] space-y-4 leading-relaxed">
          <h2 className={h2}>결정</h2>
          <ul className="list-disc space-y-1 pl-5">
            {gesture.design.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
        </div>
        <div className="mt-6">
          <CoverageGrid />
        </div>
        <dl className="mx-auto mt-6 grid max-w-[680px] gap-6 sm:grid-cols-3">
          {surgiNotes.map((n) => (
            <div key={n.value}>
              <dt className="text-lg font-semibold tabular-nums">{n.value}</dt>
              <dd className="mt-1 text-sm text-muted-foreground">{n.label}</dd>
            </div>
          ))}
        </dl>
      </section>

      <Separator />
      <section id="alternatives" className={`${section} ${body}`}>
        <h2 className={h2}>다른 선택지</h2>
        <ul className="list-disc space-y-1 pl-5">
          {gesture.rejected.map((r) => (
            <li key={r.option}>
              <strong>{r.option}</strong>: {r.reason}
            </li>
          ))}
        </ul>
      </section>

      <Separator />
      <section id="costs" className={`${section} ${body}`}>
        <h2 className={h2}>비용과 한계</h2>
        <p>{gesture.limit}</p>
      </section>

      <Separator />
      <section id="checks" className={`${section} ${body}`}>
        <h2 className={h2}>어떻게 확인했나</h2>
        <p>{gesture.process}</p>
      </section>

      <p className="mx-auto max-w-[680px] pt-4">
        <Link href="/surgiauth" className={link}>
          SurgiAuth 프로젝트 전체 보기
        </Link>
      </p>
    </div>
  );
}
