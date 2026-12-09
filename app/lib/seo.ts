import type { Metadata } from "next";

export const SITE_URL = "https://www.diegomoyatri.com";
export const SITE_NAME = "Diego Moya Triathlon";
export const OG_IMAGE = {
  url: "/og-image.jpg",
  width: 1200,
  height: 630,
  alt: "Diego Moya en bicicleta frente a un volcán en el sur de Chile",
};

/** Título, descripción, URL canónica e imagen para compartir de una página. */
export function pageMetadata(path: string, title: string, description: string): Metadata {
  const fullTitle = `${title} | ${SITE_NAME}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "es_CL",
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
