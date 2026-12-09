import type { Metadata } from "next";
import { pageMetadata } from "@/app/lib/seo";
import MediaPage from "@/app/components/pages/MediaPage";

export const metadata: Metadata = pageMetadata(
  "media",
  "en",
  "Media",
  "Instagram, YouTube, TikTok, Strava and podcast of Diego Moya, Chilean professional triathlete.",
);

export default function Page() {
  return <MediaPage lang="en" />;
}
