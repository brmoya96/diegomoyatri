import Header from "@/app/components/Header";

import Link from "next/link";
import { href, type Lang } from "@/app/lib/i18n";
import { SHOW_COACHING } from "@/app/lib/features";



const t = {
  es: {
    intro: "Aquí encontrarás respuestas a preguntas frecuentes. Si no ves lo que buscas, contáctame desde la sección",
    contact: "Contacto",
    legalText: "Para más información sobre el uso de datos personales, revisa",
    faqs: [
    {
      q: "¿Cómo puedo contactarte?",
      a: "Puedes escribir a través del formulario de contacto del sitio. Respondo en el menor plazo posible, especialmente para solicitudes relacionadas con eventos, charlas o colaboraciones.",
    },
    {
      coaching: true,
      q: "¿Ofreces coaching?",
      a: "El coaching de running, ciclismo y triatlón es de Trimoyas Cycling Team (TCT) y está a cargo de mi hermano Benjamín Moya. Yo reviso el coaching y aporto asesorías y consejos desde mi experiencia como deportista. Los detalles y precios están en la sección Coaching.",
    },
    {
      q: "¿Cómo se gestionan mis datos?",
      a: "Solo utilizo tus datos para responder mensajes y, si lo autorizas, enviarte información relacionada con el sitio. Puedes revisar el detalle en la sección Legal.",
    },
    {
      q: "¿Puedo solicitar eliminación o corrección de mis datos?",
      a: "Sí. Puedes solicitar acceso, rectificación o eliminación de tus datos, además de retirar tu consentimiento para comunicaciones futuras. Escríbeme desde Contacto para gestionar tu solicitud.",
    },
  ],
  },
  en: {
    intro: "Here are answers to the most common questions. If you can't find what you're looking for, reach me through the",
    contact: "Contact page",
    legalText: "For more details on how personal data is handled, see the",
    faqs: [
      {
        q: "How can I contact you?",
        a: "Use the contact form on this site. I reply as soon as I can, especially to requests about events, talks or partnerships. English and Spanish are both welcome.",
      },
      {
        coaching: true,
        q: "Do you offer coaching?",
        a: "Online running, cycling and triathlon coaching is offered by Trimoyas Cycling Team (TCT) and led by my brother Benjamín Moya. I review the coaching and contribute advice from my experience as an athlete. Details and prices are on the Coaching page.",
      },
      {
        q: "How is my data handled?",
        a: "I only use your data to reply to your messages and, if you agree, to send you updates related to this site. You can read the details in the Legal section (in Spanish).",
      },
      {
        q: "Can I ask for my data to be corrected or deleted?",
        a: "Yes. You can request access to, correction or deletion of your data, and withdraw your consent to future communications at any time. Message me through the Contact page.",
      },
    ],
  },
};

export default function FaqPage({ lang }: { lang: Lang }) {
  const tx = t[lang];
  return (
    <>
    <Header />
    <main className="mx-auto max-w-5xl px-6 py-14">
      <header className="mb-10">
        <h1 className="text-4xl font-semibold tracking-tight text-white">FAQ</h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-white/70">
          {tx.intro}{" "}
          <Link href={href("contact", lang)} className="text-white underline underline-offset-4 hover:text-white/80">
            {tx.contact}
          </Link>
          .
        </p>
      </header>

      <section className="rounded-2xl border border-white/10 bg-white/[0.03] p-7 shadow-sm">
        <div className="divide-y divide-white/10">
          {tx.faqs.filter((item) => SHOW_COACHING || !("coaching" in item)).map((item) => (
            <details key={item.q} className="group py-5">
              <summary className="cursor-pointer list-none text-lg font-semibold text-white/90 hover:text-white">
                <span className="inline-flex items-center gap-2">
                  <span className="text-white/50 group-open:rotate-90 transition-transform">
                    ▶
                  </span>
                  {item.q}
                </span>
              </summary>

              <p className="mt-3 text-base leading-relaxed text-white/75">
                {item.a}
              </p>
            </details>
          ))}
        </div>

        <div className="mt-8 rounded-xl border border-white/10 bg-black/30 p-5">
          <p className="text-sm leading-relaxed text-white/70">
            {tx.legalText}{" "}
            <Link href={href("legal", lang)} className="text-white underline underline-offset-4 hover:text-white/80">
              Legal
            </Link>
            .
          </p>
        </div>
      </section>
    </main>
    </>
  );
}