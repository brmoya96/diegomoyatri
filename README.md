# diegomoyatri.com

Sitio oficial de Diego Moya Chamorro, triatleta profesional chileno.

- **Stack:** Next.js (App Router) + React + TypeScript + Tailwind CSS 3 (sin preflight).
- **Deploy:** Vercel publica automáticamente cada cambio en `main` en www.diegomoyatri.com.
- **Formularios:** Formspree (contacto y newsletter).
- **Analítica:** Google Analytics 4.

## Desarrollo local

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # verifica que compile antes de subir cambios
npm run lint
```

## Estructura

- `app/` — una carpeta por página (`presentacion`, `resultados`, `partners`, `coaching`, `media`, `contacto`, `faq`, `legal`).
- `app/components/` — `Header` y `Footer`.
- `app/lib/seo.ts` — títulos, descripciones e imagen para compartir de cada página.
- `app/sitemap.ts` y `app/robots.ts` — generan `/sitemap.xml` y `/robots.txt`.
- `public/` — imágenes. Antes de subir fotos nuevas, redúcelas a unos 2400 px de ancho (las fotos de cámara de 15 MB hacen lenta la web).
