import type { Metadata } from "next";
import { pageMetadata } from "@/app/lib/seo";
import CoachingPage from "@/app/components/pages/CoachingPage";

export const metadata: Metadata = pageMetadata(
  "coaching",
  "en",
  "Coaching",
  "Online running, cycling and triathlon training plans by Trimoyas Cycling Team (TCT): plans designed by Benjamín Moya, advice from Diego Moya, workouts on Intervals.icu and ongoing follow-up.",
);

export default function Page() {
  return <CoachingPage lang="en" />;
}
