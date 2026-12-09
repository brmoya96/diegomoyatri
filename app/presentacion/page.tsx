import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { pageMetadata } from "../lib/seo";
import Header from "../components/Header";
import PageIntro from "../components/PageIntro";

export const metadata: Metadata = pageMetadata(
  "/presentacion",
  "Presentación",
  "Conoce la historia de Diego Moya: 18 años en el triatlón, olímpico en Tokio 2020 y París 2024 y con la mira puesta en Los Ángeles 2028 y la distancia larga.",
);

const stats = [
  { value: "18", label: "años en el triatlón" },
  { value: "9", label: "años como profesional" },
  { value: "2 JJOO", label: "Tokio 2020 y París 2024" },
  { value: "LA 2028", label: "próximo gran objetivo" },
];

const pillars = [
  {
    title: "Misión",
    text: "Posicionar el triatlón chileno en lo más alto del escenario mundial, compitiendo al máximo nivel con profesionalismo, dedicación y una búsqueda constante de excelencia. A través del rendimiento deportivo, el trabajo diario y la representación internacional, demostrar que Chile puede estar presente entre los mejores del mundo.",
  },
  {
    title: "Visión",
    text: "Ser un referente del triatlón chileno dentro y fuera de la competencia, inspirando a nuevas generaciones y transmitiendo la pasión por el deporte a niños y jóvenes. Construir un legado que motive a creer que desde Chile es posible alcanzar el alto rendimiento internacional.",
  },
  {
    title: "Valores",
    text: "Disciplina, constancia y esfuerzo como base del trabajo diario. Humildad para seguir aprendiendo y creciendo, y gratitud hacia la familia, el equipo y quienes acompañan este proceso. Valores que definen mi camino deportivo y personal.",
  },
];

export default function PresentacionPage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="max-w-[1200px] mx-auto px-5 md:px-6 pb-16 text-white">
        <PageIntro kicker="Presentación" title="Mi historia">
          Triatleta olímpico chileno en Tokio 2020 y París 2024, campeón panamericano y ganador del Ironman 70.3 Pucón.
        </PageIntro>

        {/* Foto + historia */}
        <section className="mt-10 grid grid-cols-1 lg:grid-cols-[5fr_6fr] gap-8 lg:gap-12 items-start">
          <div className="relative w-full aspect-[4/3] lg:aspect-[4/5] lg:sticky lg:top-6 overflow-hidden rounded-3xl border border-white/10">
            <Image
              src="/images/hero-2.jpg"
              alt="Diego Moya en competencia"
              fill
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-black/80 to-transparent">
              <p className="m-0 text-sm text-white/85">Diego Moya Chamorro · Chile</p>
            </div>
          </div>

          <div>
            <ul className="list-none m-0 p-0 grid grid-cols-2 gap-3">
              {stats.map((s) => (
                <li key={s.label} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                  <p className="m-0 text-2xl md:text-3xl font-extrabold leading-none">{s.value}</p>
                  <p className="m-0 mt-2 text-xs md:text-sm text-white/65">{s.label}</p>
                </li>
              ))}
            </ul>

            <div className="mt-8 space-y-5 text-[15px] md:text-base leading-[1.8] text-white/80">
              <p className="m-0">
                Como deportista, el deporte ha sido el gran motor de mi vida y he tenido la suerte de crecer en una
                familia de deportistas que han apoyado mi carrera. A mis 28 años, llevo 18 años en el mundo del
                Triatlón, 9 de ellos en el circuito deportivo profesional, y he tenido la oportunidad de alcanzar
                muchas metas junto a mi familia y equipo. Además de lo que ya hemos logrado, estamos trabajando
                duro en nuevos objetivos para el futuro.
              </p>
              <blockquote className="m-0 border-l-2 border-red-500 pl-5 text-lg md:text-xl font-semibold leading-snug text-white">
                Tras París 2024, esto recién está empezando.
              </blockquote>
              <p className="m-0">
                Sin embargo, aunque ya he superado grandes desafíos, siempre hay nuevas metas por alcanzar. Tras
                participar en los Juegos Olímpicos de Tokio 2020 y París 2024, sé que esto recién está empezando. Ahora,
                mi preparación está enfocada en los Juegos Olímpicos de Los Ángeles 2028, con la misma dedicación y
                pasión que me han llevado hasta aquí.
              </p>
              <p className="m-0">
                Además, sigo comprometido a transmitir mi pasión por el deporte a niños y jóvenes, asumiendo con
                responsabilidad el ser considerado un referente del deporte nacional. Como parte de este continuo
                crecimiento, me estoy preparando para nuevos desafíos: compitiendo en la distancia larga. Seguiré
                trabajando arduamente para seguir creciendo, alcanzar nuevos logros y superar mis propias expectativas
                en el mundo del deporte.
              </p>
            </div>

            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <Link
                href="/resultados"
                className="inline-flex items-center justify-center rounded-full bg-red-600 hover:bg-red-500 px-6 py-3 text-sm font-semibold text-white no-underline transition-colors"
              >
                Ver resultados
              </Link>
              <Link
                href="/contacto"
                className="inline-flex items-center justify-center rounded-full border border-white/30 hover:border-white/60 bg-white/5 px-6 py-3 text-sm font-semibold text-white no-underline transition-colors"
              >
                Contáctame
              </Link>
            </div>
          </div>
        </section>

        {/* Misión / Visión / Valores */}
        <section className="mt-16">
          <h2 className="m-0 text-[28px] md:text-4xl font-bold tracking-tight">Lo que me mueve</h2>
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
            {pillars.map((p, i) => (
              <div key={p.title} className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
                <p className="m-0 text-sm font-bold text-red-400">0{i + 1}</p>
                <h3 className="m-0 mt-2 text-2xl font-bold">{p.title}</h3>
                <p className="m-0 mt-3 text-[15px] leading-relaxed text-white/75">{p.text}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
