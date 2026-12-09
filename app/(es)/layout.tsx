import type { Metadata } from "next";
import RootShell from "@/app/components/RootShell";
import { SITE_URL, OG_IMAGE, languageAlternates } from "@/app/lib/seo";

const DESCRIPTION =
  "Sitio oficial de Diego Moya Chamorro, triatleta profesional chileno. Olímpico en Tokio 2020 y París 2024, campeón panamericano y ganador del Ironman 70.3 Pucón 2026. Resultados, partners, media y contacto.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Diego Moya | Triatleta profesional chileno",
    template: "%s | Diego Moya Triathlon",
  },
  description: DESCRIPTION,
  alternates: { canonical: "/", languages: languageAlternates("home") },
  openGraph: {
    type: "website",
    locale: "es_CL",
    alternateLocale: "en_US",
    url: SITE_URL,
    siteName: "Diego Moya Triathlon",
    title: "Diego Moya | Triatleta profesional chileno",
    description: DESCRIPTION,
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "Diego Moya | Triatleta profesional chileno",
    description: DESCRIPTION,
    images: [OG_IMAGE.url],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <RootShell lang="es">{children}</RootShell>;
}
