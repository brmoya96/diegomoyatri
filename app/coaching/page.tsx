import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "../lib/seo";
import Header from "../components/Header";

export const metadata: Metadata = pageMetadata(
  "/coaching",
  "Coaching",
  "Planes de entrenamiento de running, ciclismo y triatlón de Trimoyas Cycling Team (TCT): planes personalizados, carga en Intervals.icu y seguimiento semanal.",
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

const features = [
  { title: "Planes personalizados", desc: "Entrenamiento adaptado a tu nivel, objetivos y disponibilidad." },
  { title: "Carga en Intervals.icu", desc: "Tus sesiones cargadas en Intervals.icu, listas para tu reloj o rodillo." },
  { title: "Seguimiento semanal", desc: "Revisión de tu semana y ajustes según cómo vas respondiendo." },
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
          Running, ciclismo y triatlón, con la experiencia de Diego Moya y el equipo TCT.
        </p>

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
                      <strong style={{ fontSize: 20 }}>{p.price}</strong>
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

        {/* QUÉ INCLUYE */}
        <h2 style={{ fontSize: 28, margin: "44px 0 16px" }}>Todos los planes incluyen</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 18 }}>
          {features.map((f) => (
            <div key={f.title} style={card}>
              <div style={{ fontWeight: 700, fontSize: 17 }}>{f.title}</div>
              <p style={{ margin: "8px 0 0", opacity: 0.75, lineHeight: 1.6 }}>{f.desc}</p>
            </div>
          ))}
        </div>

        <p style={{ marginTop: 32, opacity: 0.8 }}>
          Precios en pesos chilenos.{" "}
          <Link href="/contacto?plan=TCT" style={{ color: "white" }}>
            Escríbenos
          </Link>{" "}
          si tienes dudas sobre qué plan te conviene.
        </p>
      </main>
    </div>
  );
}
