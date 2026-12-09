// Idiomas del sitio: español (por defecto, sin prefijo) e inglés (bajo /en).
export type Lang = "es" | "en";

// Rutas equivalentes en cada idioma. Legal existe solo en español.
export const routes = {
  home: { es: "/", en: "/en" },
  about: { es: "/presentacion", en: "/en/about" },
  results: { es: "/resultados", en: "/en/results" },
  partners: { es: "/partners", en: "/en/partners" },
  coaching: { es: "/coaching", en: "/en/coaching" },
  community: { es: "/comunidad", en: "/en/community" },
  media: { es: "/media", en: "/en/media" },
  contact: { es: "/contacto", en: "/en/contact" },
  faq: { es: "/faq", en: "/en/faq" },
  legal: { es: "/legal", en: "/legal" },
} as const;

export type RouteKey = keyof typeof routes;

export const href = (key: RouteKey, lang: Lang) => routes[key][lang];

export const langFromPath = (pathname: string): Lang =>
  pathname === "/en" || pathname.startsWith("/en/") ? "en" : "es";

/** La misma página en el otro idioma (o la portada si no hay equivalente). */
export function pathIn(pathname: string, to: Lang): string {
  const from = langFromPath(pathname);
  const clean = pathname.replace(/\/$/, "") || "/";
  for (const r of Object.values(routes)) {
    if (r[from] === clean) return r[to];
  }
  return routes.home[to];
}

const monthsEs = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
const monthsEn = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

/** "Diciembre 2026" -> "December 2026" */
export function monthYearEn(text: string): string {
  const [m, ...rest] = text.split(" ");
  const i = monthsEs.indexOf(m.toLowerCase());
  return i >= 0 ? [monthsEn[i], ...rest].join(" ") : text;
}

/** Posición: "16°" en español, "16th" en inglés. Deja "LAP", "DNF", etc. igual. */
export function ordinal(pos: string, lang: Lang): string {
  if (!/^\d+$/.test(pos)) return pos;
  if (lang === "es") return `${pos}°`;
  const n = Number(pos);
  const s = n % 100 >= 11 && n % 100 <= 13 ? "th" : ["th", "st", "nd", "rd"][n % 10] ?? "th";
  return `${pos}${s}`;
}

// Nombres de las etiquetas de ranking en inglés (las de app/data/ranking.ts están en español).
const rankingEn: Record<string, string> = {
  "Ranking Mundial": "World Ranking",
  "Championship Series (WTCS)": "Championship Series (WTCS)",
  "Clasificación Olímpica": "Olympic Qualification",
  "Ranking Américas": "Americas Ranking",
};
export const rankingLabel = (label: string, lang: Lang) => (lang === "en" ? rankingEn[label] ?? label : label);
