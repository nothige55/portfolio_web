import type { Metadata } from "next";
import Link from "next/link";
import { Separator } from "@/components/ui/separator";
import { StudySummary } from "@/components/ui/study-summary";
import { site } from "@/config/site";
import { ChapterSection } from "@/features/dnd/components/chapter-section";
import { StageTabs } from "@/features/dnd/components/stage-tabs";
import { ZoneCompare } from "@/features/dnd/components/zone-compare";
import { chapters, dragProblems } from "@/features/dnd/config/chapters";
import {
  treeDndAlternatives,
  treeDndAlternativesNote,
  treeDndChecks,
  treeDndCosts,
  treeDndRules,
  treeDndSummary,
} from "@/features/dnd/config/study";
import { PathBar } from "@/features/variant-story/components/path-bar";
import { TocRail, type TocItem } from "@/features/variant-story/components/toc-rail";

const title = "트리 드래그 앤 드롭 판정";

export const metadata: Metadata = {
  title,
  description: treeDndSummary.problem,
  openGraph: {
    title: `${title} · ${site.name}`,
    description: treeDndSummary.problem,
    url: "/studies/tree-dnd",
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
  { id: "process", label: "과정", depth: 0 },
];
const entries = [
  { id: "top", path: [] },
  ...toc.map((t) => ({ id: t.id, path: ["스터디"] })),
];

export default function TreeDndStudyPage() {
  const { columns, rows } = treeDndAlternatives;
  return (
    <div className="mx-auto max-w-[1100px] px-4 pb-16">
      <PathBar name={site.name} entries={entries} />
      <TocRail items={toc} />
      <div id="top" className="mx-auto max-w-[680px] space-y-4 py-16">
        <p className="font-mono text-xs text-muted-foreground">스터디 · Trego 2025.05 – 2026.09</p>
        <h1 className="text-[clamp(2rem,5.5vw,4.5rem)] font-bold leading-[1.1] tracking-[-0.035em]">
          {title}
        </h1>
        <StudySummary {...treeDndSummary} />
      </div>

      <section id="conditions" className={`${section} ${body}`}>
        <h2 className={h2}>조건</h2>
        <p>일정은 폴더 → 날짜 → 장소 트리입니다. 평면 목록의 순서 변경과 세 가지가 다릅니다.</p>
        <ul className="list-disc space-y-1 pl-5">
          {dragProblems.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      </section>

      <Separator />
      <section id="decision" className={`${section} py-12`}>
        <div className="mx-auto max-w-[680px] space-y-4 leading-relaxed">
          <h2 className={h2}>결정</h2>
          <ul className="list-disc space-y-1 pl-5">
            {treeDndRules.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
          <p>
            세 단계를 같은 과제로 비교해 볼 수 있습니다. 8/14의 동문시장을 8/12의 공항과 이호테우 사이로 옮겨
            보세요.
          </p>
        </div>
        <div className="mt-6">
          <StageTabs />
        </div>
      </section>

      <Separator />
      <section id="alternatives" className={`${section} py-12`}>
        <div className="mx-auto max-w-[680px] space-y-4 leading-relaxed">
          <h2 className={h2}>다른 선택지</h2>
          <p>
            같은 데이터와 같은 계층 규칙에 세 라이브러리를 붙였습니다. 규칙은 라이브러리 밖에 두고, 라이브러리가
            낸 드롭 위치만 바꿔 넣었습니다.
          </p>
        </div>
        <div className="mx-auto mt-6 max-w-[900px]">
          <ZoneCompare />
        </div>
        <div className="mx-auto mt-8 max-w-[900px] overflow-x-auto">
          <table className="w-full min-w-[720px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b">
                {columns.map((c, i) => (
                  <th key={i} scope="col" className="px-3 py-2 align-bottom font-medium">
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map(([head, ...cells]) => (
                <tr key={head} className="border-b align-top">
                  <th scope="row" className="px-3 py-2 font-medium">
                    {head}
                  </th>
                  {cells.map((c, i) => (
                    <td key={i} className="px-3 py-2">
                      {c}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mx-auto mt-4 max-w-[680px] text-sm text-muted-foreground">{treeDndAlternativesNote}</p>
      </section>

      <Separator />
      <section id="costs" className={`${section} ${body}`}>
        <h2 className={h2}>비용과 한계</h2>
        <ul className="list-disc space-y-1 pl-5">
          {treeDndCosts.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
      </section>

      <Separator />
      <section id="checks" className={`${section} ${body}`}>
        <h2 className={h2}>어떻게 확인했나</h2>
        <ul className="list-disc space-y-1 pl-5">
          {treeDndChecks.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
      </section>

      <Separator />
      <section id="process" className={`${section} py-12`}>
        <div className="mx-auto max-w-[680px] space-y-4 leading-relaxed">
          <h2 className={h2}>과정</h2>
          <p>드롭 판정과 동작 방식을 10번 가까이 바꿨고, 크게 세 단계로 나눴습니다.</p>
          <details>
            <summary className="cursor-pointer rounded-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
              V1~V6 반복 과정 펼치기
            </summary>
            {chapters.map((chapter) => (
              <ChapterSection key={chapter.id} chapter={chapter} />
            ))}
          </details>
        </div>
      </section>

      <p className="mx-auto max-w-[680px] pt-4">
        <Link href="/trego" className={link}>
          Trego 프로젝트 전체 보기
        </Link>
      </p>
    </div>
  );
}
