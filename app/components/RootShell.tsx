import Script from "next/script";
import "@/app/globals.css";
import Footer from "./Footer";
import { siteJsonLd } from "@/app/lib/seo";
import JsonLd from "./JsonLd";
import type { Lang } from "@/app/lib/i18n";

// Estructura común de todas las páginas (español e inglés).
export default function RootShell({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return (
    <html lang={lang === "es" ? "es-CL" : "en"}>
      <body>
        <JsonLd data={siteJsonLd(lang)} />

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
