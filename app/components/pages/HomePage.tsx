import Link from "next/link";
import { SHOW_COACHING } from "@/app/lib/features";
import Header from "@/app/components/Header";
import JsonLd from "@/app/components/JsonLd";
import { profilePageJsonLd } from "@/app/lib/seo";
import HeroSlideshow from "@/app/components/home/HeroSlideshow";
import { ranking } from "@/app/data/ranking";
import { records, recordsEn, resultsByYear } from "@/app/data/results";
import { nextRace } from "@/app/data/nextRace";
import { href, monthYearEn, ordinal, rankingLabel, type Lang } from "@/app/lib/i18n";

// Textos de la portada en cada idioma (siempre en primera persona).
const t = {
  es: {
    kicker: "Triatleta olímpico chileno",
    tagline: "Olímpico en Tokio 2020 y París 2024, Campeón Panamericano 2025 y ganador del Ironman 70.3 Pucón 2026.",
    rankingAria: "Ranking actual",
    ranking: "Ranking",
    seeResults: "Ver resultados",
    trainWithMe: "Coaching",
    aboutMe: "Conóceme",
    nextRace: "Próxima carrera",
    seeRace: "Ver la carrera →",
    seasonTitle: "Temporada 2027",
    seasonText: "Calendario de carreras próximamente.",
    support: "¿Quieres apoyarme? Escríbeme →",
    latest: "Últimos resultados",
    allResults: "Ver todos los resultados →",
    highlights: "Logros clave",
    sponsors: "Auspiciadores",
  },
  en: {
    kicker: "Chilean Olympic triathlete",
    tagline: "Olympian at Tokyo 2020 and Paris 2024, 2025 Pan American Champion and winner of IRONMAN 70.3 Pucón 2026.",
    rankingAria: "Current ranking",
    ranking: "Ranking",
    seeResults: "See my results",
    trainWithMe: "Coaching",
    aboutMe: "About me",
    nextRace: "Next race",
    seeRace: "Race info →",
    seasonTitle: "2027 season",
    seasonText: "Race calendar coming soon.",
    support: "Want to partner with me? Get in touch →",
    latest: "Latest results",
    allResults: "See all results →",
    highlights: "Career highlights",
    sponsors: "Partners",
  },
};
type T = (typeof t)["es"];

const sponsors = [
  { name: "Adidas", file: "adidas.png" },
  { name: "Alemana Sport", file: "alemana-sport.png" },
  { name: "Itaú", file: "itau.png" },
  { name: "Subaru", file: "subaru.png" },
  { name: "Factor", file: "factor.png" },
  { name: "Blueseventy", file: "blueseventy.png" },
  { name: "Socks Labs", file: "socks-labs.png" },
];

// Separa "Pos 5 - 2026 World Triathlon Cup ..." en posición y nombre de la carrera.
function parseResult(text: string) {
  const m = text.match(/^(?:Pos:?\s*)?(\S+)\s*(?:Elite\s*)?[-—]\s*(.+)$/);
  if (!m) return { pos: "", race: text };
  return { pos: m[1], race: m[2].replace(/\s*-\s*Elite Men$/, "") };
}

const latestYear = resultsByYear[0];
const latestResults = latestYear.items
  .filter((t) => !t.startsWith("LAP")) // sin carreras no terminadas (doblado)
  .slice(0, 4)
  .map(parseResult);

function Hero({ lang, tx }: { lang: Lang; tx: T }) {
  return (
    <section className="relative isolate overflow-hidden md:min-h-[640px] flex items-end">
      <HeroSlideshow />
      {/* Degradado para que el texto se lea sobre cualquier foto */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(5,6,11,.15) 0%, rgba(5,6,11,.35) 40%, rgba(5,6,11,.92) 85%, #05060b 100%)",
        }}
        aria-hidden="true"
      />

      <div className="relative w-full max-w-[1200px] mx-auto px-5 md:px-6 pb-8 md:pb-14 pt-48 md:pt-40">
        {/* El título incluye "triatleta olímpico chileno" para que Google asocie el nombre con el deporte */}
        <h1 className="m-0 text-white">
          <span className="block text-[11px] md:text-xs font-normal uppercase tracking-[0.28em] text-white/75">
            {tx.kicker}
          </span>
          <span className="block mt-3 text-[44px] leading-[0.95] md:text-[88px] font-extrabold tracking-tight">
            Diego Moya
          </span>
        </h1>
        <p className="m-0 mt-4 max-w-[640px] text-[15px] md:text-lg leading-relaxed text-white/85">
          {tx.tagline}
        </p>

        {/* Ranking World Triathlon */}
        <ul className="list-none m-0 p-0 mt-6 grid grid-cols-2 md:flex md:flex-wrap gap-2.5" aria-label={tx.rankingAria}>
          {ranking.items.map((r) => (
            <li
              key={r.label}
              className="flex items-center gap-3 rounded-2xl border border-red-500/40 bg-black/40 backdrop-blur px-3.5 py-2.5"
            >
              <span className="text-2xl md:text-[28px] font-extrabold leading-none text-white">#{r.position}</span>
              <span className="text-[11px] md:text-xs leading-tight text-white/75">{rankingLabel(r.label, lang)}</span>
            </li>
          ))}
        </ul>
        <p className="m-0 mt-2.5 text-[11px] text-white/50">
          {tx.ranking}{" "}
          <a href={ranking.source} target="_blank" rel="noopener noreferrer" className="text-white/60 underline">
            World Triathlon
          </a>{" "}
          · {lang === "en" ? monthYearEn(ranking.updatedAt) : ranking.updatedAt}
        </p>

        <div className="mt-6 flex flex-col sm:flex-row gap-3">
          <Link
            href={href("results", lang)}
            className="inline-flex items-center justify-center rounded-full bg-red-600 hover:bg-red-500 px-6 py-3 text-sm font-semibold text-white no-underline transition-colors"
          >
            {tx.seeResults}
          </Link>
          <Link
            href={href(SHOW_COACHING ? "coaching" : "about", lang)}
            className="inline-flex items-center justify-center rounded-full border border-white/30 hover:border-white/60 bg-white/5 px-6 py-3 text-sm font-semibold text-white no-underline transition-colors"
          >
            {SHOW_COACHING ? tx.trainWithMe : tx.aboutMe}
          </Link>
        </div>
      </div>
    </section>
  );
}

function NextRaceCard({ lang, tx }: { lang: Lang; tx: T }) {
  return (
    <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-red-600/25 to-white/[0.03] p-6 md:p-7 flex flex-col">
      <p className="m-0 text-[11px] uppercase tracking-[0.24em] text-red-300">{tx.nextRace}</p>
      {nextRace ? (
        <>
          <h2 className="m-0 mt-3 text-2xl md:text-3xl font-bold text-white">{nextRace.name}</h2>
          <p className="m-0 mt-2 text-white/80">{lang === "en" ? nextRace.dateEn ?? nextRace.date : nextRace.date}</p>
          <p className="m-0 mt-1 text-sm text-white/60">{nextRace.place}</p>
          {nextRace.link && (
            <a
              href={nextRace.link}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 text-sm text-white no-underline hover:underline"
            >
              {tx.seeRace}
            </a>
          )}
        </>
      ) : (
        <>
          <h2 className="m-0 mt-3 text-2xl md:text-3xl font-bold text-white">{tx.seasonTitle}</h2>
          <p className="m-0 mt-2 text-white/75">{tx.seasonText}</p>
        </>
      )}
      <Link href={href("contact", lang)} className="mt-auto pt-6 text-sm text-white/70 no-underline hover:text-white">
        {tx.support}
      </Link>
    </div>
  );
}

function LatestResults({ lang, tx }: { lang: Lang; tx: T }) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 md:p-7">
      <div className="flex items-baseline justify-between gap-4">
        <h2 className="m-0 text-xl md:text-2xl font-bold text-white">{tx.latest}</h2>
        <span className="text-xs text-white/50">{latestYear.year}</span>
      </div>
      <ul className="list-none m-0 p-0 mt-4 divide-y divide-white/10">
        {latestResults.map((r, i) => (
          <li key={i} className="flex items-center gap-4 py-3">
            <span className="w-12 shrink-0 text-xl font-extrabold text-white">{ordinal(r.pos, lang)}</span>
            <span className="text-sm leading-snug text-white/80">{r.race}</span>
          </li>
        ))}
      </ul>
      <Link href={href("results", lang)} className="inline-block mt-4 text-sm text-white/70 no-underline hover:text-white">
        {tx.allResults}
      </Link>
    </div>
  );
}

function Highlights({ lang, tx }: { lang: Lang; tx: T }) {
  const list = lang === "en" ? recordsEn : records;
  return (
    <section className="max-w-[1200px] mx-auto px-5 md:px-6 py-12 md:py-16">
      <h2 className="m-0 text-[28px] md:text-4xl font-bold tracking-tight text-white">{tx.highlights}</h2>
      {/* En celular se deslizan hacia el lado; en pantallas grandes van en grilla */}
      <ul className="list-none m-0 p-0 mt-6 -mx-5 px-5 sm:mx-0 sm:px-0 flex sm:grid sm:grid-cols-2 lg:grid-cols-5 gap-3 overflow-x-auto sm:overflow-visible snap-x snap-mandatory scroll-px-5 sm:scroll-px-0 [scrollbar-width:none]">
        {list.map((r) => (
          <li key={r.title} className="snap-start shrink-0 w-[75%] sm:w-auto rounded-2xl border border-white/10 bg-white/[0.03] p-5">
            <p className="m-0 font-semibold text-white leading-snug">{r.title}</p>
            {r.lines.map((line, i) => (
              <p key={i} className={`m-0 mt-1.5 text-sm leading-snug ${i === 0 ? "text-red-300" : "text-white/65"}`}>
                {line}
              </p>
            ))}
          </li>
        ))}
      </ul>

      <div className="mt-10 grid grid-cols-1 lg:grid-cols-[1fr_1.4fr] gap-4">
        <NextRaceCard lang={lang} tx={tx} />
        <LatestResults lang={lang} tx={tx} />
      </div>
    </section>
  );
}

function SponsorsGrid({ lang, tx }: { lang: Lang; tx: T }) {
  return (
    <section className="bg-white">
      <div className="max-w-[1100px] mx-auto px-6 py-14 md:py-[70px]">
        <h2 className="m-0 text-[34px] md:text-5xl font-medium tracking-tight text-black">{tx.sponsors}</h2>

        <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-8 md:gap-10 items-center">
          {sponsors.map((s) => (
            <div key={s.name} className="flex justify-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`/sponsors/${s.file}`}
                alt={s.name}
                width={170}
                height={46}
                loading="lazy"
                decoding="async"
                className="h-10 md:h-[46px] w-auto max-w-[150px] md:max-w-[170px] object-contain grayscale opacity-[.85] hover:grayscale-0 hover:opacity-100 transition"
              />
            </div>
          ))}
        </div>

        <div className="mt-12">
          <Link href={href("partners", lang)} className="inline-flex items-center gap-2.5 text-base text-neutral-900 no-underline">
            {tx.sponsors} <span className="text-lg">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

export default function HomePage({ lang }: { lang: Lang }) {
  const tx = t[lang];
  return (
    <div className="min-h-screen">
      <JsonLd data={profilePageJsonLd("home", lang)} />
      <Header />
      <main>
        <Hero lang={lang} tx={tx} />
        <Highlights lang={lang} tx={tx} />
      </main>
      <SponsorsGrid lang={lang} tx={tx} />
    </div>
  );
}
