import type { MetadataRoute } from "next";

import { SITE_URL } from "./lib/seo";

const routes = [
  { path: "", priority: 1 },
  { path: "/presentacion", priority: 0.9 },
  { path: "/resultados", priority: 0.9 },
  { path: "/partners", priority: 0.8 },
  { path: "/media", priority: 0.7 },
  { path: "/coaching", priority: 0.6 },
  { path: "/contacto", priority: 0.6 },
  { path: "/faq", priority: 0.3 },
  { path: "/legal", priority: 0.2 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map(({ path, priority }) => ({
    url: `${SITE_URL}${path}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority,
  }));
}
