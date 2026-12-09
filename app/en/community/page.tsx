import type { Metadata } from "next";
import { pageMetadata } from "@/app/lib/seo";
import CommunityPage from "@/app/components/pages/CommunityPage";

export const metadata: Metadata = pageMetadata(
  "community",
  "en",
  "Community, talks and events",
  "Social rides, clinics, talks and events with Diego Moya, Chilean Olympic triathlete. Talks for schools, clubs and companies.",
);

export default function Page() {
  return <CommunityPage lang="en" />;
}
