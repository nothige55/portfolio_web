import type { Metadata } from "next";
import Link from "next/link";
import { Card } from "@/components/ui/card";
import { collabTools, education, interest, stack, studies } from "@/config/content";
import { site } from "@/config/site";
import { CopyLink } from "@/features/interaction-demos/components/copy-link";

export const metadata: Metadata = {
  title: "홈 시안",
  robots: { index: false, follow: false },
};

const hero = "text-[clamp(2rem,6vw,5rem)] font-bold leading-[1.1] tracking-[-0.035em]";
const label = "font-mono text-sm text-project-ink";
const link =
  "rounded-sm underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

export default function NextHomePage() {
  return (
    <div className="mx-auto max-w-[1100px] px-4 pb-16">
      <section className="mx-auto flex min-h-[calc(100svh-2.75rem)] max-w-[680px] flex-col justify-center space-y-6 py-20">
        <p className="font-mono text-sm text-muted-foreground">{site.name} · Frontend Developer</p>
        <h1 className={hero}>어떻게 움직이는지 궁금한 UI가 많습니다.</h1>
        <p className="text-lg font-medium sm:text-xl">{site.tagline}</p>
        <p className="leading-relaxed text-muted-foreground">{interest}</p>
        <div className="flex flex-wrap items-center gap-2 text-sm">
          <a href={site.github} target="_blank" rel="noopener noreferrer" className={link}>
            GitHub
          </a>
          {site.email && (
            <>
              <span aria-hidden="true" className="text-muted-foreground">·</span>
              <CopyLink text={site.email} />
            </>
          )}
        </div>
      </section>

      <section className="space-y-6 py-12">
        <ul className="grid gap-4 md:grid-cols-3">
          {studies.map((s) => (
            <li key={s.href} className="flex">
              <Link
                href={s.href}
                className="flex w-full rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <Card className="w-full transition-colors hover:bg-muted motion-reduce:transition-none">
                  <div className="space-y-3 px-(--card-spacing)">
                    <p className="font-mono text-xs text-muted-foreground">{s.project}</p>
                    <h2 className="text-lg font-semibold">{s.title}</h2>
                    <p>
                      <span className="font-medium">문제</span> {s.problem}
                    </p>
                    <p>
                      <span className="font-medium">결과</span> {s.result}
                    </p>
                  </div>
                </Card>
              </Link>
            </li>
          ))}
        </ul>
        <p className="text-sm">
          프로젝트 전체:{" "}
          <Link href="/trego" className={link}>
            Trego
          </Link>{" "}
          ·{" "}
          <Link href="/surgiauth" className={link}>
            SurgiAuth
          </Link>
        </p>
      </section>

      <section className="mx-auto max-w-3xl py-12">
        <dl className="grid gap-8 sm:grid-cols-2">
          <div className="space-y-3">
            <dt className={label}>스택</dt>
            <dd className="flex flex-wrap gap-1.5">
              {stack.map((s) => (
                <span key={s} className="rounded-full bg-background px-2.5 py-1 text-xs font-medium text-brand-ink">
                  {s}
                </span>
              ))}
            </dd>
          </div>
          <div className="space-y-3">
            <dt className={label}>학력</dt>
            <dd className="text-sm leading-relaxed">{education}</dd>
          </div>
          <div className="space-y-3">
            <dt className={label}>협업</dt>
            <dd className="text-sm leading-relaxed">{collabTools}</dd>
          </div>
          <div className="space-y-3">
            <dt className={label}>연락처</dt>
            <dd className="space-y-1">
              {site.email && <CopyLink text={site.email} />}
              <p>
                <a href={site.github} target="_blank" rel="noopener noreferrer" className={link}>
                  GitHub
                </a>
              </p>
            </dd>
          </div>
        </dl>
      </section>
    </div>
  );
}
