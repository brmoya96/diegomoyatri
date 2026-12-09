import type { MetadataRoute } from "next";

import { SITE_URL } from "./lib/seo";
import { routes, type RouteKey } from "./lib/i18n";
import { SHOW_COACHING } from "./lib/features";

const priority: Record<RouteKey, number> = {
  home: 1,
  about: 0.9,
  results: 0.9,
  partners: 0.8,
  media: 0.7,
  community: 0.7,
  coaching: 0.6,
  contact: 0.6,
  faq: 0.3,
  legal: 0.2,
};

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];
  for (const key of Object.keys(routes) as RouteKey[]) {
    if (key === "coaching" && !SHOW_COACHING) continue;
    const r = routes[key];
    const url = (p: string) => `${SITE_URL}${p === "/" ? "" : p}`;
    const languages = r.es === r.en ? undefined : { "es-CL": url(r.es), en: url(r.en), "x-default": url(r.es) };
    const paths = r.es === r.en ? [r.es] : [r.es, r.en];
    for (const p of paths) {
      entries.push({
        url: url(p),
        lastModified: new Date(),
        changeFrequency: "monthly",
        priority: p.startsWith("/en") ? priority[key] * 0.9 : priority[key],
        alternates: languages ? { languages } : undefined,
      });
    }
  }
  return entries;
}
