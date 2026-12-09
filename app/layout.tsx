import type { Metadata } from "next";
import "./globals.css";
import Footer from "./components/Footer";
import Script from "next/script";

import { SITE_URL, OG_IMAGE } from "./lib/seo";
const DESCRIPTION =
  "Sitio oficial de Diego Moya Chamorro, triatleta profesional chileno. Olímpico en Tokio 2020 y París 2024, campeón panamericano y ganador del Ironman 70.3 Pucón 2026. Resultados, partners, media y contacto.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Diego Moya | Triatleta profesional chileno",
    template: "%s | Diego Moya Triathlon",
  },
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "es_CL",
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

// Datos estructurados para que Google entienda quién es Diego.
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Diego Moya Chamorro",
  alternateName: "Diego Moya",
  url: SITE_URL,
  image: `${SITE_URL}${OG_IMAGE.url}`,
  jobTitle: "Triatleta profesional",
  nationality: { "@type": "Country", name: "Chile" },
  sameAs: [
    "https://www.instagram.com/dieg0_moya",
    "https://www.youtube.com/@DiegoMoyaTRI",
    "https://www.tiktok.com/@dieg0_moya",
    "https://www.facebook.com/diego.moyachamorro",
    "https://www.strava.com/athletes/61792800",
    "https://triathlon.org/athletes/profile/56027",
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />

        {/* Google Analytics */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-DTKQQE1W68"
          strategy="afterInteractive"
        />
        <Script id="ga4" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-DTKQQE1W68', { page_path: window.location.pathname });
          `}
        </Script>

        {children}
        <Footer />
      </body>
    </html>
  );
}
