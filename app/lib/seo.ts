import type { Metadata } from "next";
import { routes, type Lang, type RouteKey } from "./i18n";

export const SITE_URL = "https://www.diegomoyatri.com";
export const SITE_NAME = "Diego Moya Triathlon";
/** Lo que va después de "|" en el título de cada página. */
export const TITLE_SUFFIX = "Diego Moya";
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
  const fullTitle = `${title} | ${TITLE_SUFFIX}`;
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

// ---------------------------------------------------------------------------
// Datos estructurados (JSON-LD): le explican a Google quién es Diego,
// para que pueda mostrar su ficha (panel de conocimiento) en las búsquedas.
// Validar en https://search.google.com/test/rich-results
// ---------------------------------------------------------------------------
const PERSON_ID = `${SITE_URL}/#diego`;
const WEBSITE_ID = `${SITE_URL}/#website`;

const personText = {
  es: {
    jobTitle: "Triatleta profesional",
    description:
      "Triatleta olímpico chileno. Compitió en los Juegos Olímpicos de Tokio 2020 y París 2024, es campeón panamericano 2025 y ganó el IRONMAN 70.3 Pucón 2026.",
    awards: [
      "1° IRONMAN 70.3 Pucón 2026",
      "1° IRONMAN 70.3 Valdivia 2025",
      "Campeón Panamericano Elite 2025",
      "Juegos Olímpicos Tokio 2020",
      "Juegos Olímpicos París 2024",
    ],
    knowsAbout: ["Triatlón", "Natación", "Ciclismo", "Running"],
  },
  en: {
    jobTitle: "Professional triathlete",
    description:
      "Chilean Olympic triathlete. He raced at the Tokyo 2020 and Paris 2024 Olympic Games, is the 2025 Pan American champion and won IRONMAN 70.3 Pucón 2026.",
    awards: [
      "1st IRONMAN 70.3 Pucón 2026",
      "1st IRONMAN 70.3 Valdivia 2025",
      "2025 Pan American Elite Champion",
      "Tokyo 2020 Olympic Games",
      "Paris 2024 Olympic Games",
    ],
    knowsAbout: ["Triathlon", "Swimming", "Cycling", "Running"],
  },
};

/** Datos de Diego y del sitio, en todas las páginas. */
export function siteJsonLd(lang: Lang) {
  const tx = personText[lang];
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: SITE_URL,
        name: SITE_NAME,
        alternateName: ["Diego Moya", "Diego Moya Tri"],
        inLanguage: ["es-CL", "en"],
        publisher: { "@id": PERSON_ID },
      },
      {
        "@type": "Person",
        "@id": PERSON_ID,
        name: "Diego Moya",
        alternateName: "Diego Moya Chamorro",
        givenName: "Diego",
        familyName: "Moya Chamorro",
        url: SITE_URL,
        image: `${SITE_URL}${OG_IMAGE.url}`,
        description: tx.description,
        jobTitle: tx.jobTitle,
        birthDate: "1998-10-19",
        birthPlace: { "@type": "Place", name: "Santiago, Chile" },
        nationality: { "@type": "Country", name: "Chile" },
        gender: "Male",
        knowsAbout: tx.knowsAbout,
        award: tx.awards,
        email: "mailto:diegomoyatri@gmail.com",
        sameAs: [
          "https://www.instagram.com/dieg0_moya",
          "https://www.youtube.com/@DiegoMoyaTRI",
          "https://www.tiktok.com/@dieg0_moya",
          "https://www.facebook.com/diego.moyachamorro",
          "https://www.strava.com/athletes/61792800",
          "https://triathlon.org/athletes/profile/56027",
          "https://en.wikipedia.org/wiki/Diego_Moya",
        ],
      },
    ],
  };
}

/** Marca una página como "perfil" de Diego (portada y biografía). */
export function profilePageJsonLd(key: RouteKey, lang: Lang) {
  const path = routes[key][lang];
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: `${SITE_URL}${path === "/" ? "" : path}`,
    inLanguage: lang === "en" ? "en" : "es-CL",
    isPartOf: { "@id": WEBSITE_ID },
    mainEntity: { "@id": PERSON_ID },
  };
}
