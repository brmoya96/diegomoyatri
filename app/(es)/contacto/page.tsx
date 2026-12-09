import type { Metadata } from "next";
import { pageMetadata } from "@/app/lib/seo";
import ContactPage from "@/app/components/pages/ContactPage";

export const metadata: Metadata = pageMetadata(
  "contact",
  "es",
  "Contacto",
  "Contacta a Diego Moya para auspicios, prensa, eventos o coaching.",
);

export default function Page() {
  return <ContactPage lang="es" />;
}
