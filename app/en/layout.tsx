import type { Metadata } from "next";
import RootShell from "@/app/components/RootShell";
import { SITE_URL, OG_IMAGE, languageAlternates } from "@/app/lib/seo";

const DESCRIPTION =
  "Official website of Diego Moya Chamorro, Chilean professional triathlete. Olympian at Tokyo 2020 and Paris 2024, Pan American champion and winner of IRONMAN 70.3 Pucón 2026. Results, partners, media and contact.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Diego Moya | Chilean professional triathlete",
    template: "%s | Diego Moya Triathlon",
  },
  description: DESCRIPTION,
  alternates: { canonical: "/en", languages: languageAlternates("home") },
  openGraph: {
    type: "website",
    locale: "en_US",
    alternateLocale: "es_CL",
    url: `${SITE_URL}/en`,
    siteName: "Diego Moya Triathlon",
    title: "Diego Moya | Chilean professional triathlete",
    description: DESCRIPTION,
    images: [{ ...OG_IMAGE, alt: "Diego Moya riding his bike in front of a volcano in southern Chile" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Diego Moya | Chilean professional triathlete",
    description: DESCRIPTION,
    images: [OG_IMAGE.url],
  },
};

export default function EnglishLayout({ children }: { children: React.ReactNode }) {
  return <RootShell lang="en">{children}</RootShell>;
}
