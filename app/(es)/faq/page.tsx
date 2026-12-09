import type { Metadata } from "next";
import { pageMetadata } from "@/app/lib/seo";
import FaqPage from "@/app/components/pages/FaqPage";

export const metadata: Metadata = pageMetadata(
  "faq",
  "es",
  "Preguntas frecuentes",
  "Respuestas a las preguntas más comunes sobre el sitio, el contacto y el uso de datos.",
);

export default function Page() {
  return <FaqPage lang="es" />;
}
