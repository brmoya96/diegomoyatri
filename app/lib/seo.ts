import type { Metadata } from "next";
import { routes, type Lang, type RouteKey } from "./i18n";

export const SITE_URL = "https://www.diegomoyatri.com";
export const SITE_NAME = "Diego Moya Triathlon";
export const OG_IMAGE = {
  url: "/og-image.jpg",
  width: 1200,
  height: 630,
  alt: "Diego Moya en bicicleta frente a un volcán en el sur de Chile",
};

/** Enlaces hreflang entre la versión en español y en inglés de una página. */
export function languageAlternates(key: RouteKey) {
  const r = routes[key];
  if (r.es === r.en) return undefined;
  return { "es-CL": r.es, en: r.en, "x-default": r.es };
}

/** Título, descripción, URL canónica, hreflang e imagen para compartir de una página. */
export function pageMetadata(key: RouteKey, lang: Lang, title: string, description: string): Metadata {
  const path = routes[key][lang];
  const fullTitle = `${title} | ${SITE_NAME}`;
  return {
    title,
    description,
    alternates: { canonical: path, languages: languageAlternates(key) },
    openGraph: {
      type: "website",
      locale: lang === "en" ? "en_US" : "es_CL",
      alternateLocale: lang === "en" ? "es_CL" : "en_US",
      siteName: SITE_NAME,
      url: path,
      title: fullTitle,
      description,
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [OG_IMAGE.url],
    },
  };
}
