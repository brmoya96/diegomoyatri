import type { Metadata } from "next";
import { pageMetadata } from "../lib/seo";

export const metadata: Metadata = pageMetadata(
  "/resultados",
  "Resultados",
  "Resultados y logros de Diego Moya: Ironman 70.3 Pucón y Valdivia, World Triathlon Championship Series, Juegos Panamericanos y Juegos Olímpicos.",
);

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
