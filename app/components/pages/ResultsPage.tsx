"use client";
import Header from "@/app/components/Header";
import { ranking } from "@/app/data/ranking";
import { records, recordsEn, resultsByYear } from "@/app/data/results";
import { monthYearEn, rankingLabel, type Lang } from "@/app/lib/i18n";

const t = {
  es: { title: "Resultados", intro: "Mi trayectoria como triatleta profesional chileno: World Triathlon, IRONMAN 70.3, Panamericanos y Juegos Olímpicos.", source: "Fuente", records: "Records", mine: "Mis resultados", rankingAria: "Ranking actual" },
  en: { title: "Results", intro: "My career as a Chilean professional triathlete: World Triathlon, IRONMAN 70.3, the Pan American Games and the Olympic Games.", source: "Source", records: "Highlights", mine: "My results", rankingAria: "Current ranking" },
};

export default function ResultsPage({ lang }: { lang: Lang }) {
  const tx = t[lang];
  const list = lang === "en" ? recordsEn : records;
  return (
    <div style={{ minHeight: "100vh" }}>
      <Header />

      <main
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "40px 24px",
          color: "white",
        }}
      >
        {/* TITULO */}
        <h1 style={{ fontSize: 44, marginBottom: 12 }}>{tx.title}</h1>
        <p style={{ opacity: 0.8, maxWidth: 720 }}>
          {tx.intro}
        </p>

        {/* RANKING ACTUAL (World Triathlon) */}
        <section style={{ marginTop: 28 }} aria-label={tx.rankingAria}>
          <div className="grid grid-cols-2 lg:grid-cols-4" style={{ gap: 12 }}>
            {ranking.items.map((r) => (
              <div
                key={r.label}
                style={{
                  borderRadius: 16,
                  border: "1px solid rgba(239,68,68,.35)",
                  background: "rgba(239,68,68,.08)",
                  padding: "16px 18px",
                }}
              >
                <div style={{ fontSize: 34, fontWeight: 800, lineHeight: 1 }}>#{r.position}</div>
                <div style={{ marginTop: 8, fontSize: 13, opacity: 0.8 }}>{rankingLabel(r.label, lang)}</div>
              </div>
            ))}
          </div>
          <p style={{ margin: "10px 0 0", fontSize: 12, opacity: 0.6 }}>
            {tx.source}:{" "}
            <a href={ranking.source} target="_blank" rel="noopener noreferrer" style={{ color: "inherit" }}>
              World Triathlon
            </a>{" "}
            · {lang === "en" ? monthYearEn(ranking.updatedAt) : ranking.updatedAt}
          </p>
        </section>

        {/* BLOQUE 1: RECORDS */}
        <section style={{ marginTop: 28 }}>
          <div
            style={{
              borderRadius: 18,
              border: "1px solid rgba(255,255,255,.12)",
              background: "rgba(0,0,0,.22)",
              padding: 26,
            }}
          >
            <div
              style={{
                textAlign: "center",
                marginBottom: 18,
              }}
            >
              <div
                style={{
                  letterSpacing: ".18em",
                  textTransform: "uppercase",
                  fontSize: 12,
                  opacity: 0.7,
                  marginBottom: 8,
                }}
              >
              
              </div>
              <h2 style={{ margin: 0, fontSize: 34, fontWeight: 700 }}>
                {tx.records}
              </h2>
            </div>

            <div style={{ display: "grid", gap: 14, maxWidth: 760, margin: "0 auto" }}>
              {list.map((r) => (
                <div key={r.title} style={{ textAlign: "center" }}>
                  <div style={{ fontWeight: 700, marginBottom: 6 }}>
                    {r.title}
                  </div>
                  <div style={{ opacity: 0.8, lineHeight: 1.6, fontSize: 14 }}>
                    {r.lines.map((line, i) => (
                      <div key={i}>{line}</div>
                    ))}
                  </div>

                  <div
                    style={{
                      height: 1,
                      background: "rgba(255,255,255,.10)",
                      margin: "14px auto",
                      maxWidth: 520,
                    }}
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* BLOQUE 2: RESULTADOS POR AÑO (ACORDEÓN) */}
        <section style={{ marginTop: 28 }}>
          <div
            style={{
              borderRadius: 18,
              border: "1px solid rgba(255,255,255,.12)",
              background: "rgba(0,0,0,.22)",
              padding: 26,
            }}
          >
            <div style={{ textAlign: "center", marginBottom: 18 }}>
              <div
                style={{
                  letterSpacing: ".18em",
                  textTransform: "uppercase",
                  fontSize: 12,
                  opacity: 0.7,
                  marginBottom: 8,
                }}
              >
              
              </div>
              <h2 style={{ margin: 0, fontSize: 34, fontWeight: 700 }}>
                {tx.mine}
              </h2>
            </div>

            <div style={{ maxWidth: 760, margin: "0 auto", display: "grid", gap: 10 }}>
              {resultsByYear.map((block, idx) => (
                <details
                  key={block.year}
                  open={idx === 0} // el primero abierto (cámbialo si quieres)
                  style={{
                    borderRadius: 14,
                    border: "1px solid rgba(255,255,255,.12)",
                    background: "rgba(0,0,0,.18)",
                    overflow: "hidden",
                  }}
                >
                  <summary
                    style={{
                      listStyle: "none",
                      cursor: "pointer",
                      padding: "14px 16px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: 12,
                      userSelect: "none",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <span style={{ opacity: 0.8 }}>⚡</span>
                      <span style={{ fontWeight: 800 }}>{block.year}</span>
                    </div>

                    <span style={{ opacity: 0.7 }}>▾</span>
                  </summary>

                  <div
                    style={{
                      padding: "0 18px 16px",
                      opacity: 0.85,
                      lineHeight: 1.7,
                      fontSize: 14,
                    }}
                  >
                    <ul style={{ margin: 0, paddingLeft: 18 }}>
                      {block.items.map((txt, i) => (
                        <li key={i} style={{ marginTop: 8 }}>
                          {txt}
                        </li>
                      ))}
                    </ul>
                  </div>
                </details>
              ))}
            </div>

            {/* estilos para que el summary no muestre el triangulito default en algunos browsers */}
          </div>
        </section>
      </main>
    </div>
  );
}
