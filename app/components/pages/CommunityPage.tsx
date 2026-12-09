import Image from "next/image";
import Link from "next/link";
import Header from "@/app/components/Header";
import PageIntro from "@/app/components/PageIntro";
import { href, type Lang } from "@/app/lib/i18n";
import { introPhoto, pastEvents, talkPhotos, upcomingEvents, type EventType, type UpcomingEvent } from "@/app/data/community";

const t = {
  es: {
    kicker: "Comunidad",
    title: "Compartamos el deporte",
    intro:
      "Salidas sociales, clínicas, charlas y eventos para entrenar juntos, aprender y disfrutar del triatlón fuera de la competencia.",
    support: "También me gusta estar del otro lado: acompañar y alentar a cada persona que va por su propia meta.",
    upcoming: "Próximos eventos",
    types: { salida: "Salida social", clinica: "Clínica", charla: "Charla" } as Record<EventType, string>,
    spots: (n: number) => `${n} cupos`,
    full: "Cupos agotados",
    signUp: "Inscribirme",
    emptyTitle: "Pronto anunciaré nuevas fechas",
    emptyText:
      "Por ahora no hay eventos confirmados. Publico las próximas salidas, clínicas y charlas en Instagram y en las novedades por correo (al final de la página).",
    instagram: "Ver Instagram",
    ask: "Escríbeme",
    talksKicker: "Charlas y empresas",
    talksTitle: "Lleva mi experiencia a tu equipo",
    talksText:
      "Doy charlas en colegios, clubes y empresas sobre lo que he aprendido en 18 años de triatlón y dos Juegos Olímpicos. También participo en eventos corporativos y actividades deportivas con equipos de trabajo.",
    topics: [
      "El camino a Tokio 2020 y París 2024",
      "Disciplina, constancia y manejo de la frustración",
      "Alto rendimiento y trabajo en equipo",
      "Salidas y actividades deportivas para empresas",
    ],
    talksCta: "Quiero una charla",
    past: "Eventos pasados",
  },
  en: {
    kicker: "Community",
    title: "Let's share the sport",
    intro:
      "Social rides, clinics, talks and events to train together, learn and enjoy triathlon beyond racing.",
    support: "I also love being on the other side: cheering on everyone who is chasing their own finish line.",
    upcoming: "Upcoming events",
    types: { salida: "Social ride", clinica: "Clinic", charla: "Talk" } as Record<EventType, string>,
    spots: (n: number) => `${n} spots`,
    full: "Fully booked",
    signUp: "Sign me up",
    emptyTitle: "New dates coming soon",
    emptyText:
      "There are no confirmed events right now. I announce upcoming rides, clinics and talks on Instagram and in my email updates (at the bottom of the page).",
    instagram: "See Instagram",
    ask: "Get in touch",
    talksKicker: "Talks & companies",
    talksTitle: "Bring my experience to your team",
    talksText:
      "I give talks at schools, clubs and companies about what I've learned in 18 years of triathlon and two Olympic Games. I also take part in corporate events and sports activities with teams.",
    topics: [
      "The road to Tokyo 2020 and Paris 2024",
      "Discipline, consistency and dealing with setbacks",
      "High performance and teamwork",
      "Rides and sports activities for companies",
    ],
    talksCta: "Book a talk",
    past: "Past events",
  },
};

function formatDate(iso: string, lang: Lang) {
  const d = new Date(`${iso}T12:00:00Z`);
  return new Intl.DateTimeFormat(lang === "en" ? "en-US" : "es-CL", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(d);
}

function EventCard({ ev, lang }: { ev: UpcomingEvent; lang: Lang }) {
  const tx = t[lang];
  const title = lang === "en" ? ev.titleEn ?? ev.title : ev.title;
  const text = lang === "en" ? ev.textEn ?? ev.text : ev.text;
  const contact = `${href("contact", lang)}?evento=${encodeURIComponent(title)}`;
  return (
    <li className="flex flex-col rounded-3xl border border-white/10 bg-white/[0.03] p-6">
      <p className="m-0 text-[11px] uppercase tracking-[0.24em] text-red-300">{tx.types[ev.type]}</p>
      <h3 className="m-0 mt-2 text-xl font-bold text-white">{title}</h3>
      <p className="m-0 mt-3 text-sm text-white/80 first-letter:uppercase">
        {formatDate(ev.date, lang)}
        {ev.time ? ` · ${ev.time}` : ""}
      </p>
      <p className="m-0 mt-1 text-sm text-white/60">{ev.place}</p>
      {text && <p className="m-0 mt-3 text-[15px] leading-relaxed text-white/75">{text}</p>}
      <div className="mt-auto pt-5 flex items-center justify-between gap-3">
        <span className="text-sm text-white/60">{ev.full ? tx.full : ev.spots ? tx.spots(ev.spots) : ""}</span>
        {!ev.full && (
          <Link
            href={contact}
            className="inline-flex items-center rounded-full bg-red-600 hover:bg-red-500 px-5 py-2.5 text-sm font-semibold text-white no-underline transition-colors"
          >
            {tx.signUp}
          </Link>
        )}
      </div>
    </li>
  );
}

export default function CommunityPage({ lang }: { lang: Lang }) {
  const tx = t[lang];
  const en = lang === "en";
  const sorted = [...upcomingEvents].sort((a, b) => a.date.localeCompare(b.date));

  return (
    <div className="min-h-screen">
      <Header />
      <main className="max-w-[1200px] mx-auto px-5 md:px-6 pb-16 text-white">
        <div className="pt-6 md:pt-10 grid grid-cols-1 md:grid-cols-[1.5fr_1fr] gap-8 md:gap-12 items-center">
          <PageIntro kicker={tx.kicker} title={tx.title} className="">
            {tx.intro}
          </PageIntro>
          <figure className="m-0">
            <Image
              src={introPhoto.src}
              alt={en ? introPhoto.altEn : introPhoto.alt}
              width={introPhoto.w}
              height={introPhoto.h}
              sizes="(min-width: 768px) 420px, 100vw"
              priority
              className={`w-full h-72 md:h-80 object-cover rounded-3xl ${introPhoto.pos ?? ""}`}
            />
            <figcaption className="mt-3 text-sm leading-relaxed text-white/70 italic">{tx.support}</figcaption>
          </figure>
        </div>

        {/* 1. Próximos eventos */}
        <section className="mt-12" aria-labelledby="proximos">
          <h2 id="proximos" className="m-0 text-2xl md:text-3xl font-bold">
            {tx.upcoming}
          </h2>
          {sorted.length > 0 ? (
            <ul className="list-none m-0 p-0 mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {sorted.map((ev) => (
                <EventCard key={`${ev.date}-${ev.title}`} ev={ev} lang={lang} />
              ))}
            </ul>
          ) : (
            <div className="mt-6 rounded-3xl border border-white/10 bg-gradient-to-br from-red-600/15 to-white/[0.02] p-6 md:p-8">
              <p className="m-0 text-xl font-bold">{tx.emptyTitle}</p>
              <p className="m-0 mt-2 max-w-[640px] text-[15px] leading-relaxed text-white/75">{tx.emptyText}</p>
              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href="https://instagram.com/dieg0_moya"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center rounded-full bg-red-600 hover:bg-red-500 px-5 py-2.5 text-sm font-semibold text-white no-underline transition-colors"
                >
                  {tx.instagram}
                </a>
                <Link
                  href={href("contact", lang)}
                  className="inline-flex items-center rounded-full border border-white/30 hover:border-white/60 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white no-underline transition-colors"
                >
                  {tx.ask}
                </Link>
              </div>
            </div>
          )}
        </section>

        {/* 2. Charlas y empresas */}
        <section
          className="mt-14 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center rounded-3xl border border-white/10 bg-white/[0.03] p-6 md:p-8"
          aria-labelledby="charlas"
        >
          <div>
            <p className="m-0 text-[11px] uppercase tracking-[0.24em] text-red-300">{tx.talksKicker}</p>
            <h2 id="charlas" className="m-0 mt-2 text-2xl md:text-3xl font-bold">
              {tx.talksTitle}
            </h2>
            <p className="m-0 mt-3 text-[15px] leading-relaxed text-white/75">{tx.talksText}</p>
            <ul className="m-0 mt-4 pl-5 grid gap-1.5 text-[15px] text-white/80">
              {tx.topics.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
            <Link
              href={`${href("contact", lang)}?tema=charla`}
              className="mt-6 inline-flex items-center rounded-full bg-red-600 hover:bg-red-500 px-6 py-3 text-sm font-semibold text-white no-underline transition-colors"
            >
              {tx.talksCta}
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {talkPhotos.map((p) => (
              <Image
                key={p.src}
                src={p.src}
                alt={en ? p.altEn : p.alt}
                width={p.w}
                height={p.h}
                sizes="(min-width: 1024px) 300px, 50vw"
                className="w-full h-48 md:h-64 object-cover rounded-2xl"
              />
            ))}
          </div>
        </section>

        {/* 3. Eventos pasados */}
        <section className="mt-14" aria-labelledby="pasados">
          <h2 id="pasados" className="m-0 text-2xl md:text-3xl font-bold">
            {tx.past}
          </h2>
          <div className="mt-6 grid gap-12">
            {pastEvents.map((ev) => (
              <article key={ev.id} id={ev.id}>
                <h3 className="m-0 text-xl font-bold">{en ? ev.titleEn : ev.title}</h3>
                <p className="m-0 mt-1 text-[15px] text-white/70">{en ? ev.textEn : ev.text}</p>
                <div className={`mt-4 grid gap-3 ${ev.photos.length < 3 ? "grid-cols-2" : "grid-cols-2 md:grid-cols-3"}`}>
                  {ev.photos.map((p, i) => (
                    <Image
                      key={p.src}
                      src={p.src}
                      alt={en ? p.altEn : p.alt}
                      width={p.w}
                      height={p.h}
                      sizes="(min-width: 768px) 400px, 50vw"
                      className={`w-full object-cover rounded-2xl ${p.pos ?? ""} ${
                        ev.photos.length === 2
                          ? "h-44 md:h-96"
                          : i > 0
                            ? "h-44 md:h-64"
                            : ev.photos.length === 1
                            ? "col-span-2 h-60 md:h-[480px]"
                            : "col-span-2 md:row-span-2 h-60 md:h-full"
                      }`}
                    />
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
