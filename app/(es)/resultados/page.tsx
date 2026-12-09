import type { Metadata } from "next";
import { pageMetadata } from "@/app/lib/seo";
import ResultsPage from "@/app/components/pages/ResultsPage";

export const metadata: Metadata = pageMetadata(
  "results",
  "es",
  "Resultados y ranking en triatlón",
  "Resultados y ranking de Diego Moya, triatleta chileno: IRONMAN 70.3 Pucón y Valdivia, World Triathlon Championship Series, Panamericanos y Juegos Olímpicos.",
);

export default function Page() {
  return <ResultsPage lang="es" />;
}
