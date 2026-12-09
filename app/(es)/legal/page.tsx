import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/app/lib/seo";
import Header from "@/app/components/Header";
import { SHOW_COACHING } from "@/app/lib/features";

// Texto según si el coaching está visible (ver app/lib/features.ts).
// Si no hay texto alternativo, la línea se omite.
const co = (conCoaching: string, sinCoaching = "") => (SHOW_COACHING ? conCoaching : sinCoaching);

export const metadata: Metadata = pageMetadata(
  "legal",
  "es",
  "Términos y privacidad",
  co(
    "Términos de uso, política de privacidad y cookies, y condiciones del coaching del sitio de Diego Moya, conforme a la legislación chilena.",
    "Términos de uso y política de privacidad y cookies del sitio de Diego Moya, conforme a la legislación chilena.",
  ),
);

/* ------------------------------------------------------------------
   DATOS DEL RESPONSABLE: completa o corrige aquí.
   Los campos vacíos ("") no se muestran en la página.
------------------------------------------------------------------- */
const LEGAL = {
  titular: "Diego Alonso Moya Chamorro",
  responsableCoaching: "Benjamín Moya Chamorro", // quien está a cargo del coaching TCT
  rut: "", // opcional, ej. "12.345.678-9"
  domicilio: "", // ej. "Santiago, Chile"
  email: "diegomoyatri@gmail.com",
  actualizado: "9 de diciembre de 2026",
};

type Block = { h?: string; intro?: string; li?: string[]; p?: string[] };
type Section = { id: string; title: string; blocks: Block[] };

const allSections: Section[] = [
  {
    id: "terminos",
    title: "1. Términos de uso",
    blocks: [
      {
        h: "Aceptación",
        p: [
          "Al navegar o usar www.diegomoyatri.com (el «Sitio») aceptas estos términos. Si no estás de acuerdo con ellos, te pedimos no usar el Sitio.",
        ],
      },
      {
        h: "Uso permitido",
        p: [
          `El Sitio es informativo: presenta la trayectoria deportiva de Diego Moya, sus resultados, auspiciadores y contenido${co(" y servicios de entrenamiento")}. Te comprometes a usarlo de forma lícita y a no intentar dañarlo, sobrecargarlo, acceder sin autorización a sus sistemas ni usar los formularios para enviar spam o contenido ilícito.`,
        ],
      },
      {
        h: "Contenido y exactitud",
        p: [
          "Los resultados y rankings se basan en fuentes oficiales como World Triathlon y organizadores de cada carrera, y se actualizan periódicamente. Aunque procuramos que estén al día, pueden existir diferencias temporales con la fuente oficial, que siempre prevalece.",
        ],
      },
      {
        h: "Enlaces a terceros",
        p: [
          "El Sitio enlaza a redes sociales, auspiciadores y otros sitios que no controlamos. No somos responsables de su contenido ni de sus políticas de privacidad; te recomendamos revisarlas al visitarlos.",
        ],
      },
      {
        h: "Responsabilidad",
        p: [
          "El Sitio se ofrece «tal cual». Hacemos esfuerzos razonables para que esté disponible y libre de errores, pero no garantizamos que funcione sin interrupciones. Nada en estos términos limita los derechos irrenunciables que te otorga la Ley N° 19.496 sobre Protección de los Derechos de los Consumidores.",
        ],
      },
    ],
  },
  {
    id: "propiedad",
    title: "2. Propiedad intelectual e imágenes",
    blocks: [
      {
        p: [
          "Los textos, fotografías, videos, logotipos (incluidos el logo «DM Diego Moya» y la marca TCT) y el diseño del Sitio pertenecen a Diego Moya o a sus respectivos autores y titulares, y están protegidos por la Ley N° 17.336 sobre Propiedad Intelectual y demás normas aplicables.",
          "Las marcas y logotipos de los auspiciadores pertenecen a cada empresa y se muestran solo para identificar la relación de auspicio.",
          "No está permitido copiar, reproducir, modificar ni usar con fines comerciales el contenido o la imagen de Diego Moya sin autorización previa y por escrito. Para solicitudes de prensa o uso de imágenes, escríbenos desde Contacto.",
        ],
      },
    ],
  },
  {
    id: "privacidad",
    title: "3. Política de privacidad",
    blocks: [
      {
        h: "Marco legal",
        p: [
          "Tratamos tus datos personales conforme a la Ley N° 19.628 sobre Protección de la Vida Privada y a su reforma, la Ley N° 21.719, vigente desde el 1 de diciembre de 2026. Esa ley crea la Agencia de Protección de Datos Personales, ante la cual puedes reclamar si consideras que no hemos respetado tus derechos.",
        ],
      },
      {
        h: "Qué datos recopilamos",
        li: [
          "Formulario de contacto: nombre, correo electrónico, teléfono (opcional) y el mensaje que escribes.",
          "Suscripción a novedades: tu correo electrónico.",
          co("Coaching: los datos necesarios para entrenarte, como edad, nivel, objetivos, disponibilidad y la información de entrenamiento que compartas en Intervals.icu."),
          "Datos de navegación: páginas visitadas, tipo de dispositivo y navegador, ubicación aproximada y otras estadísticas que recopila Google Analytics (ver Cookies).",
        ],
      },
      {
        h: "Para qué los usamos",
        li: [
          co(
            "Responder tus mensajes y solicitudes (prensa, auspicios, eventos o coaching).",
            "Responder tus mensajes y solicitudes (prensa, auspicios, eventos o charlas).",
          ),
          "Enviarte novedades, solo si te suscribiste. Puedes darte de baja cuando quieras.",
          co("Prestar el servicio de coaching que contrates y cobrarlo."),
          "Medir de forma agregada cómo se usa el Sitio para mejorarlo.",
        ],
        p: [
          `La base de estos tratamientos es tu consentimiento, que entregas al enviar un formulario o suscribirte${co(", y, en el caso del coaching, la ejecución del contrato")}. No vendemos ni arrendamos tus datos ni los usamos para decisiones automatizadas que te afecten.`,
        ],
      },
      ...(SHOW_COACHING ? [{
        h: "Datos de salud",
        p: [
          "Si contratas un plan, puedes compartir información sobre tu condición física, lesiones o métricas fisiológicas. Son datos sensibles: solo los usamos para planificar tu entrenamiento, con tu consentimiento expreso, y no los compartimos con terceros fuera de las plataformas necesarias para el servicio.",
        ],
      }] : []),
      {
        h: "Con quién los compartimos",
        intro:
          "Usamos proveedores que tratan datos por nuestra cuenta y con sus propias medidas de seguridad. Algunos están fuera de Chile, principalmente en Estados Unidos, lo que implica una transferencia internacional de datos:",
        li: [
          "Formspree: recibe los formularios de contacto y suscripción y nos los envía por correo.",
          "Google Analytics (Google LLC): estadísticas de uso del Sitio.",
          "Vercel: alojamiento del Sitio.",
          co("Intervals.icu: plataforma donde se cargan los entrenamientos del coaching."),
        ],
      },
      {
        h: "Cuánto tiempo los guardamos",
        p: [
          `Los mensajes de contacto, hasta 24 meses después de la última comunicación. Los correos de suscripción, hasta que te des de baja.${co(" Los datos de coaching, mientras el coaching esté vigente y luego el tiempo que exijan las obligaciones tributarias.")} Después los eliminamos o anonimizamos.`,
        ],
      },
      {
        h: "Tus derechos",
        p: [
          "Puedes ejercer en cualquier momento, de forma gratuita, tus derechos de acceso, rectificación, supresión, oposición, portabilidad y bloqueo, y retirar tu consentimiento. Escríbenos al correo indicado abajo con el asunto «Datos personales», indicando tu nombre y lo que solicitas. Responderemos dentro de los plazos legales, que en general son de 30 días corridos.",
        ],
      },
      {
        h: "Seguridad",
        p: [
          "El Sitio funciona con conexión cifrada (HTTPS) y limitamos el acceso a tus datos a quienes los necesitan para responderte o prestarte el servicio.",
        ],
      },
      {
        h: "Menores de edad",
        p: [
          `Si eres menor de 18 años, tu madre, padre o tutor debe enviar el formulario${co(" o contratar el coaching")} en tu nombre. Los datos de menores de 14 años solo se tratan con autorización de quien tenga su cuidado personal.`,
        ],
      },
    ],
  },
  {
    id: "cookies",
    title: "4. Cookies",
    blocks: [
      {
        p: [
          "El Sitio no usa cookies publicitarias. Usa Google Analytics, que instala cookies de medición (como _ga) para contar visitas y entender, de forma agregada, cómo se navega el Sitio.",
          "Puedes bloquear o borrar las cookies desde la configuración de tu navegador, o instalar el complemento de inhabilitación de Google Analytics (tools.google.com/dlpage/gaoptout). El Sitio seguirá funcionando con normalidad.",
        ],
      },
    ],
  },
  {
    id: "coaching",
    title: "5. Condiciones del coaching (TCT)",
    blocks: [
      {
        h: "Servicio",
        p: [
          `El coaching de running, ciclismo y triatlón se ofrece bajo la marca Trimoyas Cycling Team (TCT). Está a cargo de ${LEGAL.responsableCoaching}, quien lo presta directamente como persona natural y es responsable de su contenido. ${LEGAL.titular} revisa el coaching y aporta asesorías y consejos desde su experiencia como deportista; no es entrenador ni prescribe entrenamientos. Las consultas se reciben en ${LEGAL.email}. El contenido de cada modalidad (Base, Pro o 1 a 1) es el que se describe en la página de Coaching al momento de contratar.`,
        ],
      },
      {
        h: "Precio y cobro",
        p: [
          "Los precios están en pesos chilenos. El coaching se paga mes a mes, por adelantado, mediante el medio de pago que se informe al contratar. Cualquier cambio de precio se avisará con al menos 30 días de anticipación y no afectará el mes ya pagado.",
        ],
      },
      {
        h: "Cancelación",
        p: [
          "No hay permanencia mínima ni multas. Para terminar tu coaching basta con avisar por correo o por el mismo canal de contratación y no pagar el mes siguiente. El mes en curso ya pagado no se reembolsa y el servicio se presta hasta su término, salvo lo indicado en el derecho de retracto.",
        ],
      },
      {
        h: "Derecho de retracto",
        p: [
          "Si contrataste a distancia (por internet, correo o redes sociales), tienes derecho a retractarte dentro de los 10 días siguientes a la contratación, conforme al artículo 3 bis de la Ley N° 19.496, mientras el servicio no haya comenzado a prestarse. En ese caso te devolveremos lo pagado a más tardar dentro de 45 días.",
        ],
      },
      {
        h: "Salud y responsabilidad",
        p: [
          "El entrenamiento de resistencia exige un buen estado de salud. Antes de comenzar te recomendamos un control médico. Debes informarnos de cualquier lesión, enfermedad o molestia. El coaching es una guía: cada atleta es responsable de entrenar con prudencia, respetar las normas del tránsito y usar el equipamiento de seguridad adecuado.",
        ],
      },
    ],
  },
  {
    id: "contacto",
    title: "6. Contacto y cambios",
    blocks: [
      {
        p: [
          "Si tienes preguntas sobre estos términos o sobre tus datos, escríbenos al correo indicado abajo o desde la página de Contacto.",
          "Podemos actualizar este documento para reflejar cambios legales o del Sitio. La versión vigente siempre estará publicada en esta página con su fecha de actualización.",
          "Estos términos se rigen por las leyes de la República de Chile.",
        ],
      },
    ],
  },
];

// Sin coaching se omite su sección y se renumeran las demás.
const sections = allSections
  .filter((s) => SHOW_COACHING || s.id !== "coaching")
  .map((s, i) => ({ ...s, title: s.title.replace(/^\d+\./, `${i + 1}.`) }));

const card = {
  border: "1px solid rgba(255,255,255,0.12)",
  background: "rgba(255,255,255,0.03)",
  borderRadius: 18,
  padding: 28,
};

export default function LegalPage() {
  const responsable = [
    ["Responsable del sitio", LEGAL.titular],
    ["Responsable del coaching TCT", co(LEGAL.responsableCoaching)],
    ["RUT", LEGAL.rut],
    ["Domicilio", LEGAL.domicilio],
    ["Correo", LEGAL.email],
  ].filter(([, v]) => v);

  return (
    <>
      <Header />
      <main style={{ maxWidth: 980, margin: "0 auto", padding: "40px 24px 56px", color: "white" }}>
        {/* Aviso para visitantes de la versión en inglés */}
        <p lang="en" className="m-0 mb-6 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white/75">
          This page is only available in Spanish, as it is governed by Chilean law.{" "}
          <Link href="/en" className="text-white underline">
            Back to the English site
          </Link>
          .
        </p>
        <header style={{ marginBottom: 28 }}>
          <h1 style={{ fontSize: 40, fontWeight: 600, margin: "0 0 10px" }}>Términos y privacidad</h1>
          <p style={{ opacity: 0.7, lineHeight: 1.6, maxWidth: 760, margin: 0 }}>
            Cómo funciona este sitio
            {SHOW_COACHING
              ? ", cómo tratamos tus datos personales y en qué condiciones se ofrece el coaching."
              : " y cómo tratamos tus datos personales."}{" "}
            Última actualización: {LEGAL.actualizado}.
          </p>
        </header>

        {/* ÍNDICE */}
        <nav aria-label="Secciones" style={{ ...card, padding: 20, marginBottom: 22 }}>
          <ol style={{ margin: 0, paddingLeft: 20, display: "grid", gap: 6, opacity: 0.85 }}>
            {sections.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} style={{ color: "inherit" }}>
                  {s.title.replace(/^\d+\.\s*/, "")}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div style={{ display: "grid", gap: 22 }}>
          {sections.map((s) => (
            <section key={s.id} id={s.id} style={{ ...card, scrollMarginTop: 24 }}>
              <h2 style={{ fontSize: 24, fontWeight: 600, margin: "0 0 18px" }}>{s.title}</h2>
              <div style={{ display: "grid", gap: 18 }}>
                {s.blocks.map((b, i) => (
                  <div key={i}>
                    {b.h && <h3 style={{ fontSize: 17, fontWeight: 600, margin: "0 0 6px" }}>{b.h}</h3>}
                    {b.intro && <p style={{ opacity: 0.75, lineHeight: 1.7, margin: "0 0 8px" }}>{b.intro}</p>}
                    {b.li && (
                      <ul style={{ opacity: 0.75, lineHeight: 1.7, paddingLeft: 20, margin: "0 0 8px" }}>
                        {b.li.filter(Boolean).map((t) => (
                          <li key={t}>{t}</li>
                        ))}
                      </ul>
                    )}
                    {b.p?.map((t) => (
                      <p key={t} style={{ opacity: 0.75, lineHeight: 1.7, margin: "0 0 8px" }}>
                        {t}
                      </p>
                    ))}
                  </div>
                ))}
              </div>
            </section>
          ))}

          {/* RESPONSABLE */}
          <section style={card}>
            <h2 style={{ fontSize: 20, fontWeight: 600, margin: "0 0 12px" }}>Responsable del sitio y de los datos</h2>
            <dl style={{ margin: 0, display: "grid", gap: 6, opacity: 0.8 }}>
              {responsable.map(([k, v]) => (
                <div key={k}>
                  <dt style={{ display: "inline", fontWeight: 600 }}>{k}: </dt>
                  <dd style={{ display: "inline", margin: 0 }}>
                    {k === "Correo" ? (
                      <a href={`mailto:${v}`} style={{ color: "white" }}>
                        {v}
                      </a>
                    ) : (
                      v
                    )}
                  </dd>
                </div>
              ))}
            </dl>
            <p style={{ margin: "14px 0 0", opacity: 0.7 }}>
              También puedes escribirnos desde <Link href="/contacto" style={{ color: "white" }}>Contacto</Link>.
            </p>
          </section>
        </div>
      </main>
    </>
  );
}
