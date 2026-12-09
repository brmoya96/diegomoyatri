import type { Metadata } from "next";
import { pageMetadata } from "@/app/lib/seo";
import AboutPage from "@/app/components/pages/AboutPage";

export const metadata: Metadata = pageMetadata(
  "about",
  "es",
  "Biografía, triatleta olímpico chileno",
  "La historia de Diego Moya, triatleta chileno: 18 años en el triatlón, olímpico en Tokio 2020 y París 2024 y con la mira puesta en Los Ángeles 2028 y la distancia larga.",
);

export default function Page() {
  return <AboutPage lang="es" />;
}
