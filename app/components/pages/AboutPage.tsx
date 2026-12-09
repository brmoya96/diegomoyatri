import Image from "next/image";
import Link from "next/link";
import Header from "@/app/components/Header";
import JsonLd from "@/app/components/JsonLd";
import { profilePageJsonLd } from "@/app/lib/seo";
import PageIntro from "@/app/components/PageIntro";
import { href, type Lang } from "@/app/lib/i18n";

// Textos de Presentación en cada idioma (primera persona).
const t = {
  es: {
    kicker: "Presentación",
    title: "Mi historia",
    intro: "Triatleta olímpico chileno en Tokio 2020 y París 2024, campeón panamericano y ganador del Ironman 70.3 Pucón.",
    photoAlt: "Diego Moya, triatleta olímpico chileno, en competencia",
    stats: [
      { value: "18", label: "años en el triatlón" },
      { value: "9", label: "años como profesional" },
      { value: "2 JJOO", label: "Tokio 2020 y París 2024" },
      { value: "LA 2028", label: "próximo gran objetivo" },
    ],
    p1: "Como deportista, el deporte ha sido el gran motor de mi vida y he tenido la suerte de crecer en una familia de deportistas que han apoyado mi carrera. A mis 28 años, llevo 18 años en el mundo del Triatlón, 9 de ellos en el circuito deportivo profesional, y he tenido la oportunidad de alcanzar muchas metas junto a mi familia y equipo. Además de lo que ya hemos logrado, estamos trabajando duro en nuevos objetivos para el futuro.",
    quote: "Tras París 2024, esto recién está empezando.",
    p2: "Sin embargo, aunque ya he superado grandes desafíos, siempre hay nuevas metas por alcanzar. Tras participar en los Juegos Olímpicos de Tokio 2020 y París 2024, sé que esto recién está empezando. Ahora, mi preparación está enfocada en los Juegos Olímpicos de Los Ángeles 2028, con la misma dedicación y pasión que me han llevado hasta aquí.",
    p3: "Además, sigo comprometido a transmitir mi pasión por el deporte a niños y jóvenes, asumiendo con responsabilidad el ser considerado un referente del deporte nacional. Como parte de este continuo crecimiento, me estoy preparando para nuevos desafíos: compitiendo en la distancia larga. Seguiré trabajando arduamente para seguir creciendo, alcanzar nuevos logros y superar mis propias expectativas en el mundo del deporte.",
    seeResults: "Ver resultados",
    contact: "Contáctame",
    pillarsTitle: "Lo que me mueve",
    pillars: [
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
    ],
  },
  en: {
    kicker: "About me",
    title: "My story",
    intro: "Chilean Olympic triathlete at Tokyo 2020 and Paris 2024, Pan American champion and IRONMAN 70.3 Pucón winner.",
    photoAlt: "Diego Moya, Chilean Olympic triathlete, racing",
    stats: [
      { value: "18", label: "years in triathlon" },
      { value: "9", label: "years as a professional" },
      { value: "2 Olympics", label: "Tokyo 2020 and Paris 2024" },
      { value: "LA 2028", label: "my next big goal" },
    ],
    p1: "Sport has always been the driving force in my life, and I was lucky to grow up in a family of athletes who have backed my career from day one. I'm 28, I've spent 18 years in triathlon, 9 of them racing on the professional circuit, and together with my family and team I've been able to reach many of the goals we set. Beyond what we've already achieved, we're working hard on new goals for the future.",
    quote: "After Paris 2024, this is only the beginning.",
    p2: "I've overcome big challenges, but there are always new goals ahead. After racing at the Tokyo 2020 and Paris 2024 Olympic Games, I know this is only the beginning. My preparation is now focused on the Los Angeles 2028 Olympic Games, with the same dedication and passion that got me here.",
    p3: "I'm also committed to sharing my passion for sport with kids and young people, and I take the responsibility of being a role model in Chilean sport seriously. As part of that growth, I'm getting ready for a new challenge: long-distance racing. I'll keep working to grow, achieve new results and push past my own expectations.",
    seeResults: "See my results",
    contact: "Get in touch",
    pillarsTitle: "What drives me",
    pillars: [
      {
        title: "Mission",
        text: "To put Chilean triathlon at the top of the world stage, racing at the highest level with professionalism, dedication and a constant pursuit of excellence. Through performance, daily work and representing my country internationally, I want to show that Chile can stand among the best in the world.",
      },
      {
        title: "Vision",
        text: "To be a role model for Chilean triathlon on and off the course, inspiring new generations and sharing my passion for sport with kids and young people. To build a legacy that shows it is possible to reach world-class performance from Chile.",
      },
      {
        title: "Values",
        text: "Discipline, consistency and hard work as the foundation of every day. Humility to keep learning and growing, and gratitude to my family, my team and everyone who supports this journey. These values define my path in sport and in life.",
      },
    ],
  },
};

export default function AboutPage({ lang }: { lang: Lang }) {
  const tx = t[lang];
  return (
    <div className="min-h-screen">
      <JsonLd data={profilePageJsonLd("about", lang)} />
      <Header />
      <main className="max-w-[1200px] mx-auto px-5 md:px-6 pb-16 text-white">
        <PageIntro kicker={tx.kicker} title={tx.title}>
          {tx.intro}
        </PageIntro>

        {/* Foto + historia */}
        <section className="mt-10 grid grid-cols-1 lg:grid-cols-[5fr_6fr] gap-8 lg:gap-12 items-start">
          <div className="relative w-full aspect-[4/3] lg:aspect-[4/5] lg:sticky lg:top-6 overflow-hidden rounded-3xl border border-white/10">
            <Image
              src="/images/hero-2.jpg"
              alt={tx.photoAlt}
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
              {tx.stats.map((s) => (
                <li key={s.label} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                  <p className="m-0 text-2xl md:text-3xl font-extrabold leading-none">{s.value}</p>
                  <p className="m-0 mt-2 text-xs md:text-sm text-white/65">{s.label}</p>
                </li>
              ))}
            </ul>

            <div className="mt-8 space-y-5 text-[15px] md:text-base leading-[1.8] text-white/80">
              <p className="m-0">{tx.p1}</p>
              <blockquote className="m-0 border-l-2 border-red-500 pl-5 text-lg md:text-xl font-semibold leading-snug text-white">
                {tx.quote}
              </blockquote>
              <p className="m-0">{tx.p2}</p>
              <p className="m-0">{tx.p3}</p>
            </div>

            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <Link
                href={href("results", lang)}
                className="inline-flex items-center justify-center rounded-full bg-red-600 hover:bg-red-500 px-6 py-3 text-sm font-semibold text-white no-underline transition-colors"
              >
                {tx.seeResults}
              </Link>
              <Link
                href={href("contact", lang)}
                className="inline-flex items-center justify-center rounded-full border border-white/30 hover:border-white/60 bg-white/5 px-6 py-3 text-sm font-semibold text-white no-underline transition-colors"
              >
                {tx.contact}
              </Link>
            </div>
          </div>
        </section>

        {/* Misión / Visión / Valores */}
        <section className="mt-16">
          <h2 className="m-0 text-[28px] md:text-4xl font-bold tracking-tight">{tx.pillarsTitle}</h2>
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
            {tx.pillars.map((p, i) => (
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
