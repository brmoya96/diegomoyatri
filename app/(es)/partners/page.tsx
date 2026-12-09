import type { Metadata } from "next";
import { pageMetadata } from "@/app/lib/seo";
import PartnersPage from "@/app/components/pages/PartnersPage";

export const metadata: Metadata = pageMetadata(
  "partners",
  "es",
  "Auspiciadores y partners",
  "Las marcas que acompañan a Diego Moya: Adidas, Itaú, Subaru, Factor, Blueseventy, Alemana Sport y Socks Labs.",
);

export default function Page() {
  return <PartnersPage lang="es" />;
}
