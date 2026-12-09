import Script from "next/script";
import "@/app/globals.css";
import Footer from "./Footer";
import { SITE_URL, OG_IMAGE } from "@/app/lib/seo";
import type { Lang } from "@/app/lib/i18n";

// Datos estructurados para que Google entienda quién es Diego.
const personJsonLd = (lang: Lang) => ({
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Diego Moya Chamorro",
  alternateName: "Diego Moya",
  url: lang === "en" ? `${SITE_URL}/en` : SITE_URL,
  image: `${SITE_URL}${OG_IMAGE.url}`,
  jobTitle: lang === "en" ? "Professional triathlete" : "Triatleta profesional",
  nationality: { "@type": "Country", name: "Chile" },
  sameAs: [
    "https://www.instagram.com/dieg0_moya",
    "https://www.youtube.com/@DiegoMoyaTRI",
    "https://www.tiktok.com/@dieg0_moya",
    "https://www.facebook.com/diego.moyachamorro",
    "https://www.strava.com/athletes/61792800",
    "https://triathlon.org/athletes/profile/56027",
  ],
});

// Estructura común de todas las páginas (español e inglés).
export default function RootShell({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return (
    <html lang={lang}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd(lang)) }}
        />

        {/* Google Analytics */}
        <Script src="https://www.googletagmanager.com/gtag/js?id=G-DTKQQE1W68" strategy="afterInteractive" />
        <Script id="ga4" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-DTKQQE1W68', { page_path: window.location.pathname });
          `}
        </Script>

        {children}
        <Footer lang={lang} />
      </body>
    </html>
  );
}
