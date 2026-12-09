import type { Metadata } from "next";
import { pageMetadata } from "@/app/lib/seo";
import ResultsPage from "@/app/components/pages/ResultsPage";

export const metadata: Metadata = pageMetadata(
  "results",
  "en",
  "Results",
  "Race results and career highlights of Diego Moya: IRONMAN 70.3 Pucón and Valdivia, World Triathlon Championship Series, Pan American Championships and the Olympic Games.",
);

export default function Page() {
  return <ResultsPage lang="en" />;
}
