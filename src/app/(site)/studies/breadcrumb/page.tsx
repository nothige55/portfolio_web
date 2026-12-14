import type { Metadata } from "next";
import Link from "next/link";
import { Separator } from "@/components/ui/separator";
import { StudySummary } from "@/components/ui/study-summary";
import { tregoStories } from "@/config/content";
import { site } from "@/config/site";
import { BreadcrumbDemo } from "@/features/dnd/breadcrumb/components/breadcrumb-demo";
import {
  breadcrumbAlternatives,
  breadcrumbAlternativesClose,
  breadcrumbChecks,
  breadcrumbDecisions,
  breadcrumbDemoIntro,
  breadcrumbDemoNote,
  breadcrumbPatternConditions,
  breadcrumbPatternsIntro,
  breadcrumbProcess,
  breadcrumbProcessIntro,
  breadcrumbSummary,
} from "@/features/dnd/breadcrumb/config/study";
import { PathBar } from "@/features/variant-story/components/path-bar";
import { TocRail, type TocItem } from "@/features/variant-story/components/toc-rail";

const title = "스크롤 문맥 breadcrumb";

export const metadata: Metadata = {
  title,
  description: breadcrumbSummary.problem,
  openGraph: {
    title: `${title} · ${site.name}`,
    description: breadcrumbSummary.problem,
    url: "/studies/breadcrumb",
    images: "/opengraph-image",
  },
};

const link =
  "rounded-sm underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
const section = "scroll-mt-8";
const body = "mx-auto max-w-[680px] space-y-4 py-12 leading-relaxed";
const h2 = "font-heading text-2xl font-bold";

const toc: TocItem[] = [
  { id: "patterns", label: "기존 패턴", depth: 0 },
  { id: "decision", label: "결정", depth: 0 },
  { id: "alternatives", label: "다른 선택지", depth: 0 },
  { id: "costs", label: "비용과 한계", depth: 0 },
  { id: "checks", label: "어떻게 확인했나", depth: 0 },
  { id: "process", label: "과정", depth: 0 },
];
const entries = [
  { id: "top", path: [] },
  ...toc.map((t) => ({ id: t.id, path: ["스터디"] })),
];

export default function BreadcrumbStudyPage() {
  return (
    <div className="mx-auto max-w-[1100px] px-4 pb-16">
      <PathBar name={site.name} entries={entries} />
      <TocRail items={toc} />
      <div id="top" className="mx-auto max-w-[680px] space-y-4 py-16">
        <p className="font-mono text-xs text-muted-foreground">스터디 · Trego 2025.08 – 2026.09</p>
        <h1 className="text-[clamp(2rem,5.5vw,4.5rem)] font-bold leading-[1.1] tracking-[-0.035em]">
          {title}
        </h1>
        <StudySummary {...breadcrumbSummary} />
      </div>

      <section id="patterns" className={`${section} ${body}`}>
        <h2 className={h2}>기존 패턴</h2>
        <p>{breadcrumbPatternsIntro}</p>
        <ul className="list-disc space-y-1 pl-5">
          {breadcrumbPatternConditions.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
      </section>

      <Separator />
      <section id="decision" className={`${section} py-12`}>
        <div className="mx-auto max-w-[680px] space-y-4 leading-relaxed">
          <h2 className={h2}>결정</h2>
          <ul className="list-disc space-y-1 pl-5">
            {breadcrumbDecisions.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
          <p>{breadcrumbDemoIntro}</p>
        </div>
        <div className="mt-6">
          <BreadcrumbDemo xray />
        </div>
        <p className="mx-auto mt-4 max-w-[680px] text-sm text-muted-foreground">{breadcrumbDemoNote}</p>
      </section>

      <Separator />
      <section id="alternatives" className={`${section} ${body}`}>
        <h2 className={h2}>다른 선택지</h2>
        <ul className="list-disc space-y-1 pl-5">
          {breadcrumbAlternatives.map((a) => (
            <li key={a.option}>
              <strong>{a.option}</strong>: {a.reason}
            </li>
          ))}
        </ul>
        <p>{breadcrumbAlternativesClose}</p>
      </section>

      <Separator />
      <section id="costs" className={`${section} ${body}`}>
        <h2 className={h2}>비용과 한계</h2>
        <p>{tregoStories.nav.limit}</p>
      </section>

      <Separator />
      <section id="checks" className={`${section} ${body}`}>
        <h2 className={h2}>어떻게 확인했나</h2>
        <ul className="list-disc space-y-1 pl-5">
          {breadcrumbChecks.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
      </section>

      <Separator />
      <section id="process" className={`${section} ${body}`}>
        <h2 className={h2}>과정</h2>
        <p>{breadcrumbProcessIntro}</p>
        <details>
          <summary className="cursor-pointer rounded-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
            2025.08 – 2026.09 반복 과정 펼치기
          </summary>
          <ul className="mt-3 list-disc space-y-2 pl-5">
            {breadcrumbProcess.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </details>
      </section>

      <p className="mx-auto max-w-[680px] pt-4">
        <Link href="/trego" className={link}>
          Trego 프로젝트 전체 보기
        </Link>
      </p>
    </div>
  );
}
