import type { ReactNode } from "react";
import Link from "next/link";
import { collabItems, education, interest, stackItems, studies } from "@/config/content";
import { site } from "@/config/site";
import { LiveContours } from "@/features/home/components/live-contours";
import { FolderStack } from "@/features/home/components/folder-stack";
import { StudyExpandCards } from "@/features/home/components/study-expand-cards";
import { cn } from "@/lib/utils";

const hero = "text-[clamp(2rem,6vw,5rem)] font-bold leading-[1.1] tracking-[-0.035em]";
const fade = "animate-in fade-in duration-400 motion-reduce:animate-none";
const label = "font-mono text-sm text-brand-ink";
const link =
  "rounded-sm underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
const linkOnDark =
  "rounded-sm underline decoration-white/40 underline-offset-4 hover:decoration-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white";

// emailLink: features끼리 직접 import할 수 없어 app 쪽 페이지가 CopyLink를 넘긴다
export function NextHome({ emailLink }: { emailLink?: ReactNode }) {
  const heroSection = (
    <section className="max-w-[680px] space-y-6 pt-20 pb-14 lg:pt-28 lg:pb-16">
      <p className={cn("text-sm text-muted-foreground", fade)}>{site.name}, 프론트엔드 개발자</p>
      <h1 className={cn(hero, "animate-in fade-in slide-in-from-bottom-3 duration-500 motion-reduce:animate-none")}>
        어떻게 움직이는지 궁금한 UI가 많습니다.
      </h1>
      <p className={cn("text-lg font-medium sm:text-xl", fade)}>{site.tagline}</p>
      <div className={cn("flex flex-wrap items-center gap-2 text-sm", fade)}>
        <a href={site.github} target="_blank" rel="noopener noreferrer" className={link}>
          GitHub
        </a>
        {emailLink && (
          <>
            <span aria-hidden="true" className="text-muted-foreground">·</span>
            {emailLink}
          </>
        )}
      </div>
    </section>
  );

  return (
    <div className="paper mx-auto max-w-[1100px] px-4 pb-16">
      {heroSection}

      <section className={"relative isolate my-6 space-y-6 py-20 lg:py-24"}>
        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-1/2 -z-10 w-screen -translate-x-1/2 overflow-hidden bg-[#0a3a8c]">
          <LiveContours />
        </div>
        <h2 className={"text-2xl font-bold text-white"}>스터디</h2>
        <StudyExpandCards studies={studies} tone="onDark" />
        <p className={"text-sm text-white/70"}>
          프로젝트 전체:{" "}
          <Link href="/trego" className={cn(linkOnDark, "text-white")}>
            Trego
          </Link>{" "}
          ·{" "}
          <Link href="/surgiauth" className={cn(linkOnDark, "text-white")}>
            SurgiAuth
          </Link>
        </p>
      </section>

      <section id="about" className="space-y-8 py-12">
        <h2 className="text-2xl font-bold">소개</h2>
        <p className="max-w-[680px] leading-relaxed">{interest}</p>
        <div className="grid gap-x-8 gap-y-16 pt-10 sm:grid-cols-2">
          <FolderStack title="스택" description="주로 쓰는 언어·프레임워크·도구" items={stackItems} />
          <FolderStack title="협업" description="협업과 설계에 쓰는 도구" items={collabItems} />
        </div>
        <p className="text-sm leading-relaxed">
          <span className={label}>학력</span> <span className="ml-2">{education}</span>
        </p>
      </section>
    </div>
  );
}
