import type { Metadata } from "next";
import { pageMetadata } from "@/app/lib/seo";
import { notFound } from "next/navigation";
import CoachingPage from "@/app/components/pages/CoachingPage";
import { SHOW_COACHING } from "@/app/lib/features";

export const metadata: Metadata = !SHOW_COACHING
  ? { robots: { index: false } }
  : pageMetadata(
  "coaching",
  "en",
  "Coaching",
  "Online running, cycling and triathlon coaching by Trimoyas Cycling Team (TCT): led by Benjamín Moya, with advice from Diego Moya, workouts on Intervals.icu and ongoing follow-up.",
);

export default function Page() {
  // Coaching oculto por ahora: ver app/lib/features.ts
  if (!SHOW_COACHING) notFound();
  return <CoachingPage lang="en" />;
}
