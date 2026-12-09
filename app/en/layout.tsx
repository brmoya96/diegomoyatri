import type { Metadata } from "next";
import RootShell from "@/app/components/RootShell";
import { SITE_URL, OG_IMAGE, languageAlternates } from "@/app/lib/seo";

const DESCRIPTION =
  "Official website of Diego Moya, Chilean Olympic triathlete (Tokyo 2020 and Paris 2024), 2025 Pan American champion and winner of IRONMAN 70.3 Pucón 2026.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Diego Moya | Chilean Olympic triathlete",
    template: "%s | Diego Moya",
  },
  description: DESCRIPTION,
  alternates: { canonical: "/en", languages: languageAlternates("home") },
  openGraph: {
    type: "website",
    locale: "en_US",
    alternateLocale: "es_CL",
    url: `${SITE_URL}/en`,
    siteName: "Diego Moya Triathlon",
    title: "Diego Moya | Chilean Olympic triathlete",
    description: DESCRIPTION,
    images: [{ ...OG_IMAGE, alt: "Diego Moya riding his bike in front of a volcano in southern Chile" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Diego Moya | Chilean Olympic triathlete",
    description: DESCRIPTION,
    images: [OG_IMAGE.url],
  },
};

export default function EnglishLayout({ children }: { children: React.ReactNode }) {
  return <RootShell lang="en">{children}</RootShell>;
}
