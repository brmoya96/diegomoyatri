import type { Metadata } from "next";
import { pageMetadata } from "@/app/lib/seo";
import CoachingPage from "@/app/components/pages/CoachingPage";

export const metadata: Metadata = pageMetadata(
  "coaching",
  "en",
  "Coaching",
  "Online running, cycling and triathlon coaching by Trimoyas Cycling Team (TCT): led by Benjamín Moya, with advice from Diego Moya, workouts on Intervals.icu and ongoing follow-up.",
);

export default function Page() {
  return <CoachingPage lang="en" />;
}
