import type { Metadata } from "next";
import { pageMetadata } from "@/app/lib/seo";
import ResultsPage from "@/app/components/pages/ResultsPage";

export const metadata: Metadata = pageMetadata(
  "results",
  "es",
  "Resultados",
  "Resultados y logros de Diego Moya: Ironman 70.3 Pucón y Valdivia, World Triathlon Championship Series, Juegos Panamericanos y Juegos Olímpicos.",
);

export default function Page() {
  return <ResultsPage lang="es" />;
}
