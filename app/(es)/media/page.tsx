import type { Metadata } from "next";
import { pageMetadata } from "@/app/lib/seo";
import MediaPage from "@/app/components/pages/MediaPage";

export const metadata: Metadata = pageMetadata(
  "media",
  "es",
  "Media",
  "Redes sociales, YouTube, Strava y el podcast de Diego Moya, triatleta profesional chileno.",
);

export default function Page() {
  return <MediaPage lang="es" />;
}
