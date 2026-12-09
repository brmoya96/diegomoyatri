import type { Metadata } from "next";
import { pageMetadata } from "@/app/lib/seo";
import MediaPage from "@/app/components/pages/MediaPage";

export const metadata: Metadata = pageMetadata(
  "media",
  "en",
  "Social media, videos and podcast",
  "Instagram, YouTube, TikTok, Strava and the podcast of Diego Moya, Chilean Olympic triathlete.",
);

export default function Page() {
  return <MediaPage lang="en" />;
}
