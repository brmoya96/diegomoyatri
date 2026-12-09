import Link from "next/link";
import Header from "@/app/components/Header";
import { href, type Lang } from "@/app/lib/i18n";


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

const t = {
  es: {
    title: "Planes de entrenamiento TCT",
    intro: "Planes de running, ciclismo y triatlón de Trimoyas Cycling Team, diseñados por Benjamín Moya. Yo aporto asesorías y consejos desde mi experiencia como deportista.",
    follow: "Síguenos en Instagram @tct_cycling",
    names: { Running: "Running", Ciclismo: "Ciclismo", Triatlón: "Triatlón" } as Record<string, string>,
    perMonth: "/mes",
    want: "Lo quiero",
    whatTitle: "¿Qué incluye cada plan?",
    levels: [
      { name: "Base", items: ["Plan cargado mes a mes", "Feedback dos veces al mes"] },
      { name: "Pro", items: ["Plan personalizado", "Seguimiento semanal"] },
    ],
    allTitle: "Todos los planes incluyen",
    included: [
      { title: "Plan diseñado por Benjamín Moya", desc: "Benjamín arma y ajusta tu plan según tus objetivos, tu nivel y tu tiempo disponible." },
      { title: "Asesoría con Diego", desc: "Una conversación conmigo para compartirte consejos desde lo que he vivido como deportista: carreras, equipamiento, viajes y mentalidad." },
      { title: "Todo en Intervals.icu", desc: "Tus entrenamientos cargados en Intervals.icu, listos para tu reloj o rodillo." },
    ],
    whoTitle: "¿Quién hace qué?",
    who: [
      { name: "Benjamín Moya · Planes de entrenamiento", text: "Mi hermano Benjamín es quien tiene los estudios en entrenamiento. Él diseña, ajusta y hace el seguimiento de todos los planes de TCT." },
      { name: "Diego Moya · Asesorías y consejos", text: "Yo no soy entrenador ni tengo estudios formales en entrenamiento, por eso no armo planes. Reviso los planes y aporto asesorías y consejos desde más de 18 años de experiencia como deportista." },
    ],
    prices: "Precios mensuales en pesos chilenos.",
    writeMe: "Escríbenos",
    doubts: "si tienes dudas sobre qué plan te conviene.",
  },
  en: {
    title: "TCT training plans",
    intro: "Online running, cycling and triathlon plans from Trimoyas Cycling Team, designed by Benjamín Moya. I contribute advice and guidance from my experience as an athlete.",
    follow: "Follow us on Instagram @tct_cycling",
    names: { Running: "Running", Ciclismo: "Cycling", Triatlón: "Triathlon" } as Record<string, string>,
    perMonth: "/month",
    want: "I want it",
    whatTitle: "What does each plan include?",
    levels: [
      { name: "Base", items: ["A new training block loaded every month", "Feedback twice a month"] },
      { name: "Pro", items: ["Fully personalized plan", "Weekly follow-up"] },
    ],
    allTitle: "Every plan includes",
    included: [
      { title: "A plan designed by Benjamín Moya", desc: "Benjamín builds and adjusts your plan around your goals, your level and the time you have." },
      { title: "An advisory call with Diego", desc: "A conversation with me where I share advice from my own experience as an athlete: racing, gear, travel and mindset." },
      { title: "Everything on Intervals.icu", desc: "Your workouts loaded on Intervals.icu, ready for your watch or smart trainer." },
    ],
    whoTitle: "Who does what?",
    who: [
      { name: "Benjamín Moya · Training plans", text: "My brother Benjamín is the one with the formal training background. He designs, adjusts and follows up on every TCT plan." },
      { name: "Diego Moya · Advice and guidance", text: "I'm not a coach and I don't have a formal degree in training, so I don't write training plans. I review the plans and bring advice and guidance from more than 18 years of experience as an athlete." },
    ],
    prices: "Monthly prices in Chilean pesos (CLP).",
    writeMe: "Message us",
    doubts: "if you're not sure which plan is right for you.",
  },
};

const card = {
  padding: 22,
  borderRadius: 18,
  border: "1px solid rgba(255,255,255,.12)",
  background: "rgba(0,0,0,.25)",
};

export default function CoachingPage({ lang }: { lang: Lang }) {
  const tx = t[lang];
  return (
    <div style={{ minHeight: "100vh" }}>
      <Header />
      <main style={{ maxWidth: 1200, margin: "0 auto", padding: "40px 24px", color: "white" }}>
        <p style={{ margin: 0, opacity: 0.6, letterSpacing: ".22em", fontSize: 13, textTransform: "uppercase" }}>
          Trimoyas Cycling Team · TCT
        </p>
        <h1 style={{ fontSize: 44, margin: "10px 0 12px" }}>{tx.title}</h1>
        <p style={{ opacity: 0.8, maxWidth: 720, lineHeight: 1.6 }}>
          {tx.intro}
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
          {tx.follow}
        </a>

        {/* QUIÉN HACE QUÉ: los planes son de Benjamín; Diego solo asesora */}
        <section style={{ ...card, marginTop: 28, borderColor: "rgba(239,68,68,.35)", background: "rgba(239,68,68,.06)" }}>
          <h2 style={{ fontSize: 24, margin: 0 }}>{tx.whoTitle}</h2>
          <div style={{ marginTop: 14, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 18 }}>
            {tx.who.map((w) => (
              <div key={w.name}>
                <div style={{ fontWeight: 700 }}>{w.name}</div>
                <p style={{ margin: "6px 0 0", opacity: 0.85, lineHeight: 1.7 }}>{w.text}</p>
              </div>
            ))}
          </div>
        </section>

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
                {tx.names[d.name] ?? d.name}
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
                        <span style={{ fontSize: 13, fontWeight: 400, opacity: 0.6 }}>{tx.perMonth}</span>
                      </strong>
                      <Link
                        href={`${href("contact", lang)}?plan=${encodeURIComponent(`${tx.names[d.name] ?? d.name} ${p.name}`)}`}
                        style={{
                          fontSize: 12,
                          color: "white",
                          textDecoration: "none",
                          padding: "6px 10px",
                          borderRadius: 10,
                          border: "1px solid rgba(255,255,255,.2)",
                        }}
                      >
                        {tx.want}
                      </Link>
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        {/* QUÉ INCLUYE CADA NIVEL */}
        <h2 style={{ fontSize: 28, margin: "44px 0 16px" }}>{tx.whatTitle}</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 18 }}>
          {tx.levels.map((l) => (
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

        <h2 style={{ fontSize: 28, margin: "44px 0 16px" }}>{tx.allTitle}</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 18 }}>
          {tx.included.map((f) => (
            <div key={f.title} style={card}>
              <div style={{ fontWeight: 700, fontSize: 17 }}>{f.title}</div>
              <p style={{ margin: "8px 0 0", opacity: 0.75, lineHeight: 1.6 }}>{f.desc}</p>
            </div>
          ))}
        </div>

        <p style={{ marginTop: 32, opacity: 0.8 }}>
          {tx.prices}{" "}
          <Link href={`${href("contact", lang)}?plan=TCT`} style={{ color: "white" }}>
            {tx.writeMe}
          </Link>{" "}
          {tx.doubts}
        </p>
      </main>
    </div>
  );
}
