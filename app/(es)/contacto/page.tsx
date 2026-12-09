import type { Metadata } from "next";
import { pageMetadata } from "@/app/lib/seo";
import ContactPage from "@/app/components/pages/ContactPage";

export const metadata: Metadata = pageMetadata(
  "contact",
  "es",
  "Contacto para auspicios y prensa",
  "Contacta a Diego Moya, triatleta olímpico chileno, para auspicios, prensa, eventos y charlas en colegios, clubes y empresas.",
);

export default function Page() {
  return <ContactPage lang="es" />;
}
