import type { Metadata } from "next";
import { pageMetadata } from "@/app/lib/seo";
import CommunityPage from "@/app/components/pages/CommunityPage";

export const metadata: Metadata = pageMetadata(
  "community",
  "es",
  "Comunidad, charlas y eventos",
  "Salidas sociales, clínicas, charlas y eventos con Diego Moya, triatleta olímpico chileno. Charlas para colegios, clubes y empresas.",
);

export default function Page() {
  return <CommunityPage lang="es" />;
}
