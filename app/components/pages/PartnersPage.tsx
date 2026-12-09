"use client";
import Image from "next/image";
import Header from "@/app/components/Header";
import type { Lang } from "@/app/lib/i18n";

// Auspiciadores: texto en español (text) y en inglés (textEn).
const partners = [
  {
    key: "adidas",
    name: "ADIDAS",
    logo: "/sponsors/adidas-w-3.png",
    text: "Adidas me acompaña en cada etapa del alto rendimiento, entregando equipamiento de competencia y entrenamiento diseñado para exigencias máximas. Compartimos una visión clara: innovar, superar límites y rendir al más alto nivel, en cada sesión y en cada carrera.",
    photo: "/partners/adidas.jpeg",
    focus: "50% 8%", // foto vertical: encuadre arriba para que se vea la cara
    textEn: "Adidas supports me through every stage of high performance, providing race and training gear designed for the toughest demands. We share a clear vision: innovate, push limits and perform at the highest level, in every session and every race.",
    ctaEn: "Visit Adidas",
    cta: { href: "https://www.adidas.cl", label: "Ver Adidas" },
  },
  {
    key: "itau",
    name: "ITAU",
    logo: "/sponsors/itau.png",
    text: "Itaú me acompaña como partner estratégico a largo plazo, entregando respaldo y visión para seguir desarrollando mi carrera deportiva con estabilidad y proyección. Un apoyo clave para competir al más alto nivel, dentro y fuera de la pista.",
    photo: "/partners/itau.png",
    textEn: "Itaú stands with me as a long-term strategic partner, giving me the support and vision to keep building my sporting career with stability and a clear path forward. Key backing to compete at the highest level, on and off the course.",
    ctaEn: "Visit Itaú",
    cta: { href: "https://www.itau.cl/personas", label: "Ver Itaú" },
  },
  {
    key: "subaru",
    name: "SUBARU",
    logo: "/sponsors/subaru.png",
    text: "Subaru representa confiabilidad, rendimiento y seguridad, valores fundamentales tanto en el deporte como en la vida diaria. Su apoyo me permite enfocarme en entrenar y competir, sabiendo que cuento con un partner sólido en cada desafío.",
    photo: "/partners/subaru.JPEG",
    textEn: "Subaru stands for reliability, performance and safety, values that matter just as much in sport as in everyday life. Their support lets me focus on training and racing, knowing I have a solid partner for every challenge.",
    ctaEn: "Visit Subaru",
    cta: { href: "https://www.subaru.cl/", label: "Ver Subaru" },
  },
  {
    key: "alemanasport",
    name: "ALEMANA SPORT",
    logo: "/sponsors/alemana-sport.png",
    text: "Alemana Sport me acompaña como aliado técnico, entregando equipamiento y soporte especializado para el alto rendimiento. Compartimos una visión clara: cuidar cada detalle para competir al máximo nivel.",
    photo: "/partners/alemana-sport.png",
    textEn: "Alemana Sport supports me as a technical ally, providing specialized equipment and support for high performance. We share a clear vision: take care of every detail to compete at the highest level.",
    ctaEn: "Visit Alemana Sport",
    cta: { href: "https://www.alemanasport.cl/", label: "Ver Alemana Sport" },
  },
  {
    key: "factor",
    name: "FACTOR",
    logo: "/sponsors/factor.png",
    text: "Factor representa ingeniería, velocidad y precisión. Competir sobre una bicicleta diseñada sin compromisos me permite expresar todo mi potencial, tanto en entrenamientos como en las carreras más exigentes del circuito internacional.",
    photo: "/partners/factor.jpg",
    textEn: "Factor means engineering, speed and precision. Racing on a bike designed without compromise lets me reach my full potential, both in training and in the toughest races on the international circuit.",
    ctaEn: "Visit Factor",
    cta: { href: "https://www.weltek.cl/102-factor-bikes", label: "Ver Factor" },
  },
  {
    key: "blueseventy",
    name: "BLUESEVENTY",
    logo: "/sponsors/blueseventy.png",
    text: "Blueseventy ha sido clave en mi desarrollo en el agua. Sus trajes y equipamiento me entregan eficiencia, confianza y rendimiento en cada brazada, marcando la diferencia desde el inicio de la competencia.",
    photo: "/partners/blueseventys.jpg",
    textEn: "Blueseventy has been key to my development in the water. Their wetsuits and gear give me efficiency, confidence and performance in every stroke, making a difference from the very start of the race.",
    ctaEn: "Visit Blueseventy",
    cta: { href: "https://weltek.cl/12-wetsuits", label: "Ver Blueseventy" },
  },
  {
    key: "sockslabs",
    name: "SOCKS LAB",
    logo: "/sponsors/socks-labs.png",
    text: "Socks Labs cuida uno de los aspectos más subestimados del rendimiento: la comodidad y protección durante largas horas de esfuerzo. Un detalle que marca la diferencia en entrenamientos intensos y días de carrera.",
    photo: "/partners/socks-labs.jpg",
    textEn: "Socks Labs takes care of one of the most underrated parts of performance: comfort and protection through long hours of effort. A detail that makes the difference in hard training sessions and on race day.",
    ctaEn: "Visit Socks Labs",
    cta: { href: "https://sockslab.cl/", label: "Ver Socks Labs" },
  },
];

const t = {
  es: { title: "Auspiciadores", intro: "Marcas que impulsan mi proyecto.", all: "Todos los partners", goTo: "Ir a", up: "Subir" },
  en: { title: "Partners", intro: "The brands that power my journey.", all: "All partners", goTo: "Go to", up: "Back to top" },
};

export default function PartnersPage({ lang }: { lang: Lang }) {
  const tx = t[lang];
  return (
    <div className="min-h-screen">
      <div id="top" />
      <Header />

      {/* CONTENEDOR PRINCIPAL (MISMO FORMATO QUE RESULTADOS) */}
      <main
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "40px 24px",
          color: "white",
        }}
      >
        {/* HERO / título */}
        <h1 style={{ fontSize: 44, marginBottom: 12 }}>{tx.title}</h1>
        <p style={{ opacity: 0.8, maxWidth: 720 }}>
          {tx.intro}
        </p>

        {/* LOGOS GRID (clickeables -> bajan a su sección) */}
        <section style={{ marginTop: 28 }}>
          <div
            style={{
              borderRadius: 18,
              border: "1px solid rgba(255,255,255,.12)",
              background: "rgba(0,0,0,.22)",
              padding: 22,
            }}
          >
            <div
              className="grid-cols-2 sm:grid-cols-4 lg:grid-cols-7"
              style={{
                display: "grid",
                gap: 12,
                alignItems: "center",
              }}
            >
              {partners.map((p) => (
                <a
                  key={p.key}
                  href={`#${p.key}`}
                  aria-label={`${tx.goTo} ${p.name}`}
                  style={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    padding: 10,
                    borderRadius: 14,
                    border: "1px solid rgba(255,255,255,.08)",
                    background: "rgba(0,0,0,.18)",
                    cursor: "pointer",
                    textDecoration: "none",
                    transition: "opacity .2s ease, transform .2s ease",
                    opacity: 0.95,
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.opacity = "1";
                    e.currentTarget.style.transform = "translateY(-1px)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.opacity = "0.95";
                    e.currentTarget.style.transform = "translateY(0)";
                  }}
                >
                  <Image
                    src={p.logo}
                    alt={p.name}
                    width={140}
                    height={60}
                    style={{ height: 34, width: "auto", objectFit: "contain" }}
                  />
                </a>
              ))}
            </div>

            <div style={{ marginTop: 18 }}>
              <a
                href="#all"
                style={{
                  color: "rgba(255,255,255,.8)",
                  textDecoration: "none",
                  transition: "opacity .2s ease",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.opacity = "1")}
                onMouseLeave={(e) => (e.currentTarget.style.opacity = "0.8")}
              >
                {tx.all} <span aria-hidden>→</span>
              </a>
            </div>
          </div>
        </section>

        {/* STORIES por marca (foto + texto al lado, alternado, mismo look oscuro) */}
        <section id="all" style={{ marginTop: 28, display: "grid", gap: 22 }}>
          {partners.map((p, idx) => {
            const reverse = idx % 2 === 1;

            return (
              <div
                key={p.key}
                id={p.key} // destino para el click del logo
                className="grid grid-cols-1 items-center lg:grid-cols-12"
                style={{
                  scrollMarginTop: 140, // para que no quede tapado por el header
                  gap: 18,
                  padding: 18,
                  borderRadius: 18,
                  border: "1px solid rgba(255,255,255,.12)",
                  background: "rgba(0,0,0,.22)",
                }}
              >
                {/* FOTO */}
                <div
                  className={`min-h-[220px] lg:col-span-7 lg:min-h-[320px] ${reverse ? "lg:order-2" : "lg:order-1"}`}
                  style={{
                    borderRadius: 16,
                    overflow: "hidden",
                    border: "1px solid rgba(255,255,255,.10)",
                    background: "rgba(255,255,255,.04)",
                    position: "relative",
                  }}
                >
                  {p.photo ? (
                    <Image
                      src={p.photo}
                      alt={lang === "en" ? `Diego Moya with ${p.name}` : `Diego Moya con ${p.name}`}
                      fill
                      style={{
                        objectFit: "cover",
                        objectPosition: "focus" in p ? p.focus : "50% 50%",
                      }}
                      sizes="(max-width: 1024px) 100vw, 60vw"
                    />
                  ) : (
                    <div
                      style={{
                        height: 320,
                        display: "grid",
                        placeItems: "center",
                        opacity: 0.7,
                      }}
                    >
                      Agrega una foto en <code>p.photo</code>
                    </div>
                  )}
                </div>

                {/* TEXTO */}
                <div
                  className={`min-w-0 lg:col-span-5 ${reverse ? "lg:order-1" : "lg:order-2"}`}
                  style={{
                    padding: 8,
                  }}
                >
                  <h3 style={{ fontSize: "clamp(28px, 7vw, 40px)", fontWeight: 600, margin: 0, overflowWrap: "anywhere" }}>
                    {p.name}
                  </h3>
                  <p style={{ marginTop: 12, opacity: 0.8, lineHeight: 1.7 }}>
                    {lang === "en" ? p.textEn : p.text}
                  </p>

                  <div style={{ marginTop: 14, display: "flex", gap: 10 }}>
                    <a
                      href={p.cta.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        padding: "12px 18px",
                        borderRadius: 14,
                        border: "1px solid rgba(255,255,255,.14)",
                        background: "rgba(255,255,255,.06)",
                        color: "white",
                        textDecoration: "none",
                        transition: "opacity .2s ease",
                      }}
                      onMouseEnter={(e) =>
                        (e.currentTarget.style.opacity = "0.9")
                      }
                      onMouseLeave={(e) =>
                        (e.currentTarget.style.opacity = "1")
                      }
                    >
                      {lang === "en" ? p.ctaEn : p.cta.label}
                    </a>

                    {/* Botón opcional: volver arriba a los logos */}
                    <a
                      href="#top"
                      aria-label={tx.up}
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        padding: "12px 14px",
                        borderRadius: 14,
                        border: "1px solid rgba(255,255,255,.10)",
                        background: "transparent",
                        color: "rgba(255,255,255,.75)",
                        textDecoration: "none",
                      }}
                    >
                      ↑
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </section>
      </main>


    </div>
  );
}
