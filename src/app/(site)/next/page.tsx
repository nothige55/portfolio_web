import type { Metadata } from "next";
import { site } from "@/config/site";
import { CopyLink } from "@/features/interaction-demos/components/copy-link";
import { NextHome } from "@/features/home/components/next-home";

export const metadata: Metadata = {
  title: "홈 시안",
  robots: { index: false, follow: false },
};

export default function NextHomePage() {
  return <NextHome emailLink={site.email ? <CopyLink text={site.email} /> : null} />;
}
