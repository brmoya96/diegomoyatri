import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "../lib/seo";
import Header from "../components/Header";

export const metadata: Metadata = pageMetadata(
  "/coaching",
  "Coaching",
  "Planes de entrenamiento de running, ciclismo y triatlón de Trimoyas Cycling Team (TCT): planes personalizados, reunión con Diego Moya, entrenamientos en Intervals.icu y seguimiento.",
);

const disciplines = [
  {
    name: "Running",
    icon: "🏃",
    plans: [
      { name: "Base", price: "$29.990" },
      { name: "Pro", price: "$49.990" },
    ],
  },
  {
    name: "Ciclismo",
    icon: "🚴",
    plans: [
      { name: "Base", price: "$29.990" },
      { name: "Pro", price: "$49.990" },
    ],
  },
  {
    name: "Triatlón",
    icon: "🏊",
    plans: [
      { name: "Base", price: "$49.990" },
      { name: "Pro", price: "$79.990" },
      { name: "1 a 1", price: "$129.990" },
    ],
  },
];

const levels = [
  { name: "Base", items: ["Plan cargado mes a mes", "Feedback dos veces al mes"] },
  { name: "Pro", items: ["Plan personalizado", "Seguimiento semanal"] },
];

const included = [
  { title: "Reunión conmigo", desc: "Conversamos directamente sobre tus objetivos y tu preparación." },
  { title: "Todo en Intervals.icu", desc: "Tus entrenamientos cargados en Intervals.icu, listos para tu reloj o rodillo." },
];

const card = {
  padding: 22,
  borderRadius: 18,
  border: "1px solid rgba(255,255,255,.12)",
  background: "rgba(0,0,0,.25)",
};

export default function CoachingPage() {
  return (
    <div style={{ minHeight: "100vh" }}>
      <Header />
      <main style={{ maxWidth: 1200, margin: "0 auto", padding: "40px 24px", color: "white" }}>
        <p style={{ margin: 0, opacity: 0.6, letterSpacing: ".22em", fontSize: 13, textTransform: "uppercase" }}>
          Trimoyas Cycling Team · TCT
        </p>
        <h1 style={{ fontSize: 44, margin: "10px 0 12px" }}>Planes de entrenamiento</h1>
        <p style={{ opacity: 0.8, maxWidth: 720, lineHeight: 1.6 }}>
          Running, ciclismo y triatlón, con mi experiencia y el equipo TCT.
        </p>
        <a
          href="https://www.instagram.com/tct_cycling"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            marginTop: 16,
            padding: "10px 16px",
            borderRadius: 14,
            border: "1px solid rgba(255,255,255,.2)",
            background: "rgba(255,255,255,.06)",
            color: "white",
            textDecoration: "none",
            fontSize: 14,
          }}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
            <path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm5 5a5 5 0 1 0 .001 10.001A5 5 0 0 0 12 7Zm6-1a1 1 0 1 0 0 2 1 1 0 0 0 0-2Z" />
          </svg>
          Síguenos en Instagram @tct_cycling
        </a>

        {/* PLANES POR DISCIPLINA */}
        <div
          style={{
            marginTop: 32,
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: 18,
          }}
        >
          {disciplines.map((d) => (
            <section key={d.name} style={{ ...card, display: "flex", flexDirection: "column" }}>
              <h2 style={{ margin: 0, fontSize: 24, textTransform: "uppercase", letterSpacing: ".08em" }}>
                <span aria-hidden style={{ marginRight: 10 }}>{d.icon}</span>
                {d.name}
              </h2>
              <ul style={{ listStyle: "none", padding: 0, margin: "18px 0 0", display: "grid", gap: 4 }}>
                {d.plans.map((p) => (
                  <li
                    key={p.name}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      padding: "12px 0",
                      borderTop: "1px solid rgba(255,255,255,.08)",
                    }}
                  >
                    <span style={{ opacity: 0.85 }}>{p.name}</span>
                    <span style={{ display: "flex", alignItems: "center", gap: 14 }}>
                      <strong style={{ fontSize: 20 }}>
                        {p.price}
                        <span style={{ fontSize: 13, fontWeight: 400, opacity: 0.6 }}>/mes</span>
                      </strong>
                      <Link
                        href={`/contacto?plan=${encodeURIComponent(`${d.name} ${p.name}`)}`}
                        style={{
                          fontSize: 12,
                          color: "white",
                          textDecoration: "none",
                          padding: "6px 10px",
                          borderRadius: 10,
                          border: "1px solid rgba(255,255,255,.2)",
                        }}
                      >
                        Lo quiero
                      </Link>
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        {/* QUÉ INCLUYE CADA NIVEL */}
        <h2 style={{ fontSize: 28, margin: "44px 0 16px" }}>¿Qué incluye cada plan?</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 18 }}>
          {levels.map((l) => (
            <div key={l.name} style={card}>
              <div style={{ fontWeight: 700, fontSize: 20 }}>{l.name}</div>
              <ul style={{ margin: "10px 0 0", paddingLeft: 20, opacity: 0.8, lineHeight: 1.8 }}>
                {l.items.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <h2 style={{ fontSize: 28, margin: "44px 0 16px" }}>Todos los planes incluyen</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 18 }}>
          {included.map((f) => (
            <div key={f.title} style={card}>
              <div style={{ fontWeight: 700, fontSize: 17 }}>{f.title}</div>
              <p style={{ margin: "8px 0 0", opacity: 0.75, lineHeight: 1.6 }}>{f.desc}</p>
            </div>
          ))}
        </div>

        {/* QUIÉN ARMA LOS PLANES */}
        <section style={{ ...card, marginTop: 44, borderColor: "rgba(239,68,68,.35)", background: "rgba(239,68,68,.06)" }}>
          <h2 style={{ fontSize: 24, margin: 0 }}>¿Quién arma tus planes?</h2>
          <p style={{ margin: "12px 0 0", opacity: 0.85, lineHeight: 1.7, maxWidth: 820 }}>
            Quiero ser transparente: no soy profesor ni tengo estudios formales en entrenamiento. Lo que te entrego son
            más de 18 años de experiencia como deportista, compitiendo y entrenando al más alto nivel. Cada plan lo
            converso y lo reviso con mi hermano, Benjamín Moya, que sí tiene los estudios.
          </p>
        </section>

        <p style={{ marginTop: 32, opacity: 0.8 }}>
          Precios mensuales en pesos chilenos.{" "}
          <Link href="/contacto?plan=TCT" style={{ color: "white" }}>
            Escríbeme
          </Link>{" "}
          si tienes dudas sobre qué plan te conviene.
        </p>
      </main>
    </div>
  );
}
