import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "../lib/seo";
import Header from "../components/Header";
import PageIntro from "../components/PageIntro";
import ContactForm from "./ContactForm";
import { InstagramIcon } from "../components/SocialIcons";

export const metadata: Metadata = pageMetadata(
  "/contacto",
  "Contacto",
  "Contacta a Diego Moya para auspicios, prensa, eventos o coaching.",
);

const EMAIL = "diegomoyatri@gmail.com";

const reasons = [
  { title: "Auspicios y marcas", text: "Alianzas, campañas y activaciones." },
  { title: "Prensa y entrevistas", text: "Medios, podcasts y notas." },
  { title: "Eventos y charlas", text: "Charlas en colegios, empresas y clubes." },
];

export default function ContactoPage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="max-w-[1200px] mx-auto px-5 md:px-6 pb-16 text-white">
        <PageIntro kicker="Contacto" title="Hablemos">
          Escríbele a Diego y te responderá lo antes posible.
        </PageIntro>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-8 lg:gap-12 items-start">
          <div>
            <ul className="list-none m-0 p-0 grid gap-3">
              {reasons.map((r) => (
                <li key={r.title} className="rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4">
                  <p className="m-0 font-semibold">{r.title}</p>
                  <p className="m-0 mt-1 text-sm text-white/65">{r.text}</p>
                </li>
              ))}
              <li>
                <Link
                  href="/coaching"
                  className="block rounded-2xl border border-red-500/40 bg-red-600/10 hover:bg-red-600/20 px-5 py-4 text-white no-underline transition-colors"
                >
                  <p className="m-0 font-semibold">Coaching con Diego →</p>
                  <p className="m-0 mt-1 text-sm text-white/65">Revisa los planes de Trimoyas Cycling Team.</p>
                </Link>
              </li>
            </ul>

            <div className="mt-6 grid gap-2 text-sm">
              <a href={`mailto:${EMAIL}`} className="text-white/80 hover:text-white no-underline">
                ✉ {EMAIL}
              </a>
              <a
                href="https://instagram.com/dieg0_moya"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-white/80 hover:text-white no-underline"
              >
                <InstagramIcon size={16} /> @dieg0_moya
              </a>
            </div>
          </div>

          <ContactForm />
        </div>
      </main>
    </div>
  );
}
