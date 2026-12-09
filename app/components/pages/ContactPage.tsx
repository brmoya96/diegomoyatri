import Link from "next/link";
import { SHOW_COACHING } from "@/app/lib/features";
import Header from "@/app/components/Header";
import PageIntro from "@/app/components/PageIntro";
import ContactForm from "@/app/components/ContactForm";
import { href, type Lang } from "@/app/lib/i18n";
import { InstagramIcon } from "@/app/components/SocialIcons";


const EMAIL = "diegomoyatri@gmail.com";

const t = {
  es: {
    kicker: "Contacto",
    title: "Hablemos",
    intro: "Escríbeme y te responderé lo antes posible.",
    reasons: [
      { title: "Auspicios y marcas", text: "Alianzas, campañas y activaciones." },
      { title: "Prensa y entrevistas", text: "Medios, podcasts y notas." },
      { title: "Eventos y charlas", text: "Charlas en colegios, empresas y clubes." },
    ],
    coaching: "Coaching TCT →",
    coachingText: "A cargo de Benjamín Moya, con asesoría mía.",
  },
  en: {
    kicker: "Contact",
    title: "Let's talk",
    intro: "Send me a message and I'll get back to you as soon as I can. English and Spanish are both welcome.",
    reasons: [
      { title: "Sponsorships & brands", text: "Partnerships, campaigns and activations." },
      { title: "Press & interviews", text: "Media, podcasts and features." },
      { title: "Events & talks", text: "Talks at schools, companies and clubs." },
    ],
    coaching: "TCT coaching →",
    coachingText: "Led by Benjamín Moya, with advice from me.",
  },
};

export default function ContactPage({ lang }: { lang: Lang }) {
  const tx = t[lang];
  return (
    <div className="min-h-screen">
      <Header />
      <main className="max-w-[1200px] mx-auto px-5 md:px-6 pb-16 text-white">
        <PageIntro kicker={tx.kicker} title={tx.title}>
          {tx.intro}
        </PageIntro>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-8 lg:gap-12 items-start">
          <div>
            <ul className="list-none m-0 p-0 grid gap-3">
              {tx.reasons.map((r) => (
                <li key={r.title} className="rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4">
                  <p className="m-0 font-semibold">{r.title}</p>
                  <p className="m-0 mt-1 text-sm text-white/65">{r.text}</p>
                </li>
              ))}
              {SHOW_COACHING && (
              <li>
                <Link
                  href={href("coaching", lang)}
                  className="block rounded-2xl border border-red-500/40 bg-red-600/10 hover:bg-red-600/20 px-5 py-4 text-white no-underline transition-colors"
                >
                  <p className="m-0 font-semibold">{tx.coaching}</p>
                  <p className="m-0 mt-1 text-sm text-white/65">{tx.coachingText}</p>
                </Link>
              </li>
              )}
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

          <ContactForm lang={lang} />
        </div>
      </main>
    </div>
  );
}
