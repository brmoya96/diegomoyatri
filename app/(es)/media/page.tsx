import type { Metadata } from "next";
import { pageMetadata } from "@/app/lib/seo";
import MediaPage from "@/app/components/pages/MediaPage";

export const metadata: Metadata = pageMetadata(
  "media",
  "es",
  "Redes, videos y podcast",
  "Instagram, YouTube, TikTok, Strava y el podcast de Diego Moya, triatleta olímpico chileno.",
);

export default function Page() {
  return <MediaPage lang="es" />;
}
