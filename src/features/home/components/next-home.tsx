import type { ReactNode } from "react";
import Link from "next/link";
import { collabItems, education, interest, stackItems, studies } from "@/config/content";
import { site } from "@/config/site";
import { InkReveal } from "@/features/home/components/ink-reveal";
import { LiveContours } from "@/features/home/components/live-contours";
import { FolderStack } from "@/features/home/components/folder-stack";
import { StudyExpandCards } from "@/features/home/components/study-expand-cards";
import { cn } from "@/lib/utils";

const hero = "break-keep text-[clamp(2.75rem,8vw,7.25rem)] font-bold leading-[1.05] tracking-[-0.04em]";
const fade = "animate-in fade-in duration-400 motion-reduce:animate-none";
const label = "font-mono text-sm text-brand-ink";
const link =
  "rounded-sm underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
const linkOnDark =
  "rounded-sm underline decoration-white/40 underline-offset-4 hover:decoration-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white";

// emailLink: features끼리 직접 import할 수 없어 app 쪽 페이지가 CopyLink를 넘긴다
export function NextHome({ emailLink }: { emailLink?: ReactNode }) {
  // 원본과 복제본이 같은 레이아웃이 되도록 한 함수로 그린다. 복제본은 애니메이션·링크 없이 최종 위치.
  const heroContent = (isClone: boolean) => {
    const Title = isClone ? "div" : "h1";
    const Anchor = isClone ? "span" : "a";
    return (
      <div className="mx-auto max-w-[1100px] px-4">
        <section className="space-y-6 pt-[7.75rem] pb-14 lg:pt-[9.75rem] lg:pb-16">
          <p className={cn("text-sm", isClone ? "text-white/70" : cn("text-muted-foreground", fade))}>{site.name}, 프론트엔드 개발자</p>
          <Title className={cn(hero, !isClone && "animate-in fade-in slide-in-from-bottom-3 duration-500 motion-reduce:animate-none")}>
            어떻게 움직이는지
            <br className="hidden sm:block" /> 궁금한 UI가 많습니다.
          </Title>
          <p className={cn("max-w-[680px] text-lg font-medium sm:text-xl", !isClone && fade)}>{site.tagline}</p>
          <div className={cn("flex flex-wrap items-center gap-2 text-sm", !isClone && fade)}>
            <Anchor {...(isClone ? {} : { href: site.github, target: "_blank", rel: "noopener noreferrer" })} className={link}>
              GitHub
            </Anchor>
            {site.email && (
              <>
                <span aria-hidden="true" className={isClone ? "text-white/70" : "text-muted-foreground"}>·</span>
                {isClone ? <span className="underline-offset-4">{site.email}</span> : emailLink}
              </>
            )}
          </div>
        </section>
      </div>
    );
  };

  return (
    <div className="paper pb-16">
      {/* 헤더 높이(pt-11)만큼 끌어올려 히어로 배경이 페이지 맨 위부터 시작한다 */}
      <div className="-mt-11">
        <InkReveal
          background={<LiveContours tone="ink" reveal />}
          clone={heroContent(true)}>
          {heroContent(false)}
        </InkReveal>
      </div>
      <div className="mx-auto max-w-[1100px] px-4">
      <section className={"relative isolate mb-6 space-y-6 py-20 lg:py-24"}>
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
    </div>
  );
}
