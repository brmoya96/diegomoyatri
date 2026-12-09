import Link from "next/link";
import Header from "./components/Header";
import HeroSlideshow from "./components/home/HeroSlideshow";
import { ranking } from "./data/ranking";
import { records, resultsByYear } from "./data/results";
import { nextRace } from "./data/nextRace";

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

function posLabel(pos: string) {
  return /^\d+$/.test(pos) ? `${pos}°` : pos;
}

const latestYear = resultsByYear[0];
const latestResults = latestYear.items
  .filter((t) => !t.startsWith("LAP")) // sin carreras no terminadas (doblado)
  .slice(0, 4)
  .map(parseResult);

function Hero() {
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
        <p className="m-0 text-[11px] md:text-xs uppercase tracking-[0.28em] text-white/75">
          Triatleta profesional · Chile
        </p>
        <h1 className="m-0 mt-3 text-[44px] leading-[0.95] md:text-[88px] font-extrabold tracking-tight text-white">
          Diego Moya
        </h1>
        <p className="m-0 mt-4 max-w-[640px] text-[15px] md:text-lg leading-relaxed text-white/85">
          Olímpico en Tokio 2020 y París 2024, Campeón Panamericano 2025 y ganador del Ironman 70.3 Pucón 2026.
        </p>

        {/* Ranking World Triathlon */}
        <ul className="list-none m-0 p-0 mt-6 grid grid-cols-2 md:flex md:flex-wrap gap-2.5" aria-label="Ranking actual">
          {ranking.items.map((r) => (
            <li
              key={r.label}
              className="flex items-center gap-3 rounded-2xl border border-red-500/40 bg-black/40 backdrop-blur px-3.5 py-2.5"
            >
              <span className="text-2xl md:text-[28px] font-extrabold leading-none text-white">#{r.position}</span>
              <span className="text-[11px] md:text-xs leading-tight text-white/75">{r.label}</span>
            </li>
          ))}
        </ul>
        <p className="m-0 mt-2.5 text-[11px] text-white/50">
          Ranking{" "}
          <a href={ranking.source} target="_blank" rel="noopener noreferrer" className="text-white/60 underline">
            World Triathlon
          </a>{" "}
          · {ranking.updatedAt}
        </p>

        <div className="mt-6 flex flex-col sm:flex-row gap-3">
          <Link
            href="/resultados"
            className="inline-flex items-center justify-center rounded-full bg-red-600 hover:bg-red-500 px-6 py-3 text-sm font-semibold text-white no-underline transition-colors"
          >
            Ver resultados
          </Link>
          <Link
            href="/coaching"
            className="inline-flex items-center justify-center rounded-full border border-white/30 hover:border-white/60 bg-white/5 px-6 py-3 text-sm font-semibold text-white no-underline transition-colors"
          >
            Entrena conmigo
          </Link>
        </div>
      </div>
    </section>
  );
}

function NextRaceCard() {
  return (
    <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-red-600/25 to-white/[0.03] p-6 md:p-7 flex flex-col">
      <p className="m-0 text-[11px] uppercase tracking-[0.24em] text-red-300">Próxima carrera</p>
      {nextRace ? (
        <>
          <h2 className="m-0 mt-3 text-2xl md:text-3xl font-bold text-white">{nextRace.name}</h2>
          <p className="m-0 mt-2 text-white/80">{nextRace.date}</p>
          <p className="m-0 mt-1 text-sm text-white/60">{nextRace.place}</p>
          {nextRace.link && (
            <a
              href={nextRace.link}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 text-sm text-white no-underline hover:underline"
            >
              Ver la carrera →
            </a>
          )}
        </>
      ) : (
        <>
          <h2 className="m-0 mt-3 text-2xl md:text-3xl font-bold text-white">Temporada 2027</h2>
          <p className="m-0 mt-2 text-white/75">Calendario de carreras próximamente.</p>
        </>
      )}
      <Link href="/contacto" className="mt-auto pt-6 text-sm text-white/70 no-underline hover:text-white">
        ¿Quieres apoyarme? Escríbeme →
      </Link>
    </div>
  );
}

function LatestResults() {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 md:p-7">
      <div className="flex items-baseline justify-between gap-4">
        <h2 className="m-0 text-xl md:text-2xl font-bold text-white">Últimos resultados</h2>
        <span className="text-xs text-white/50">{latestYear.year}</span>
      </div>
      <ul className="list-none m-0 p-0 mt-4 divide-y divide-white/10">
        {latestResults.map((r, i) => (
          <li key={i} className="flex items-center gap-4 py-3">
            <span className="w-12 shrink-0 text-xl font-extrabold text-white">{posLabel(r.pos)}</span>
            <span className="text-sm leading-snug text-white/80">{r.race}</span>
          </li>
        ))}
      </ul>
      <Link href="/resultados" className="inline-block mt-4 text-sm text-white/70 no-underline hover:text-white">
        Ver todos los resultados →
      </Link>
    </div>
  );
}

function Highlights() {
  return (
    <section className="max-w-[1200px] mx-auto px-5 md:px-6 py-12 md:py-16">
      <h2 className="m-0 text-[28px] md:text-4xl font-bold tracking-tight text-white">Logros clave</h2>
      {/* En celular se deslizan hacia el lado; en pantallas grandes van en grilla */}
      <ul className="list-none m-0 p-0 mt-6 -mx-5 px-5 sm:mx-0 sm:px-0 flex sm:grid sm:grid-cols-2 lg:grid-cols-5 gap-3 overflow-x-auto sm:overflow-visible snap-x snap-mandatory scroll-px-5 sm:scroll-px-0 [scrollbar-width:none]">
        {records.map((r) => (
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
        <NextRaceCard />
        <LatestResults />
      </div>
    </section>
  );
}

function SponsorsGrid() {
  return (
    <section className="bg-white">
      <div className="max-w-[1100px] mx-auto px-6 py-14 md:py-[70px]">
        <h2 className="m-0 text-[34px] md:text-5xl font-medium tracking-tight text-black">Auspiciadores</h2>

        <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-8 md:gap-10 items-center">
          {sponsors.map((s) => (
            <div key={s.name} className="flex justify-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`/sponsors/${s.file}`}
                alt={s.name}
                className="h-10 md:h-[46px] w-auto max-w-[150px] md:max-w-[170px] object-contain grayscale opacity-[.85] hover:grayscale-0 hover:opacity-100 transition"
              />
            </div>
          ))}
        </div>

        <div className="mt-12">
          <Link href="/partners" className="inline-flex items-center gap-2.5 text-base text-neutral-900 no-underline">
            Auspiciadores <span className="text-lg">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

export default function Page() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <Highlights />
      </main>
      <SponsorsGrid />
    </div>
  );
}
