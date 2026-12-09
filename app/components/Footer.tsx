"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { social, podcast } from "../data/social";
import { href, type Lang } from "../lib/i18n";
import { SHOW_COACHING } from "../lib/features";
import {
  FacebookIcon,
  InstagramIcon,
  SpotifyIcon,
  StravaIcon,
  TikTokIcon,
  YouTubeIcon,
} from "./SocialIcons";

// Formulario de Formspree donde llegan los correos del newsletter.
const FORMSPREE_URL = "https://formspree.io/f/xlggkboz";
const EMAIL = "diegomoyatri@gmail.com";

const t = {
  es: {
    nav: ["Inicio", "Presentación", "Resultados", "Partners", "Coaching", "Comunidad", "Media", "FAQ", "Contacto"],
    site: "Sitio",
    contact: "Contacto",
    writeMe: "Escríbeme →",
    news: "Novedades",
    newsText: "Recibe por correo mis próximas carreras, resultados y noticias.",
    emailLabel: "Tu correo",
    placeholder: "tu@correo.com",
    subscribe: "Suscribirme",
    sent: "¡Listo! Te avisaré de las novedades.",
    error: "No se pudo guardar tu correo. Inténtalo de nuevo.",
    bio: "Triatleta profesional chileno. Olímpico en Tokio 2020 y París 2024, camino a Los Ángeles 2028.",
    social: "Redes sociales",
    podcast: "Podcast en Spotify",
    rights: "Todos los derechos reservados",
    legal: "Términos y privacidad",
    footerNav: "Pie de página",
    home: "Inicio",
  },
  en: {
    nav: ["Home", "About", "Results", "Partners", "Coaching", "Community", "Media", "FAQ", "Contact"],
    site: "Site",
    contact: "Contact",
    writeMe: "Get in touch →",
    news: "Newsletter",
    newsText: "Get my upcoming races, results and news straight to your inbox.",
    emailLabel: "Your email",
    placeholder: "you@email.com",
    subscribe: "Subscribe",
    sent: "Done! I'll keep you posted.",
    error: "Your email couldn't be saved. Please try again.",
    bio: "Chilean professional triathlete. Olympian at Tokyo 2020 and Paris 2024, on the road to LA 2028.",
    social: "Social media",
    podcast: "Podcast on Spotify",
    rights: "All rights reserved",
    legal: "Terms & privacy (in Spanish)",
    footerNav: "Footer",
    home: "Home",
  },
};

const navKeys = ["home", "about", "results", "partners", "coaching", "community", "media", "faq", "contact"] as const;

const icons = {
  instagram: InstagramIcon,
  youtube: YouTubeIcon,
  tiktok: TikTokIcon,
  strava: StravaIcon,
  facebook: FacebookIcon,
};

type Status = "idle" | "sending" | "sent" | "error";

function Newsletter({ lang }: { lang: Lang }) {
  const tx = t[lang];
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    try {
      const res = await fetch(FORMSPREE_URL, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <div>
      <h3 className="m-0 text-sm font-semibold uppercase tracking-[0.2em] text-white/50">{tx.news}</h3>
      <p className="m-0 mt-4 text-[15px] leading-relaxed text-white/75">
        {tx.newsText}
      </p>
      <form onSubmit={onSubmit} className="mt-4 flex gap-2">
        <input type="hidden" name="_subject" value="Nueva suscripción al newsletter" />
        <label htmlFor="footer-email" className="sr-only">
          {tx.emailLabel}
        </label>
        <input
          id="footer-email"
          type="email"
          name="email"
          placeholder={tx.placeholder}
          autoComplete="email"
          required
          className="min-w-0 flex-1 rounded-full border border-white/20 bg-white/5 px-4 py-3 text-base text-white placeholder:text-white/40 outline-none focus:border-red-400 font-[inherit] transition-colors"
        />
        <button
          type="submit"
          disabled={status === "sending"}
          className="shrink-0 rounded-full border-0 bg-red-600 hover:bg-red-500 disabled:opacity-60 px-5 py-3 text-sm font-semibold text-white cursor-pointer font-[inherit] transition-colors"
        >
          {status === "sending" ? "..." : tx.subscribe}
        </button>
      </form>
      <p role="status" className="m-0 mt-2 min-h-5 text-xs">
        {status === "sent" && <span className="text-green-300">{tx.sent}</span>}
        {status === "error" && <span className="text-red-300">{tx.error}</span>}
      </p>
    </div>
  );
}

export default function Footer({ lang = "es" }: { lang?: Lang }) {
  const tx = t[lang];
  return (
    <footer className="bg-[#050505] text-white border-t border-white/10">
      <div className="max-w-[1200px] mx-auto px-5 md:px-6 pt-14 md:pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1.3fr] gap-10 lg:gap-14">
          {/* Marca + redes */}
          <div>
            <Link href={href("home", lang)} aria-label={tx.home} className="inline-block">
              <Image src="/logo-diego-4.png" alt="Diego Moya" width={768} height={512} className="h-28 w-auto block -ml-7 -my-4" />
            </Link>
            <p className="m-0 mt-4 max-w-[320px] text-[15px] leading-relaxed text-white/70">
              {tx.bio}
            </p>
            <ul className="list-none m-0 p-0 mt-5 flex flex-wrap gap-2" aria-label={tx.social}>
              {social.map((s) => {
                const Icon = icons[s.key];
                return (
                  <li key={s.key}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={s.label}
                      title={s.label}
                      className="grid place-items-center w-10 h-10 rounded-full border border-white/15 text-white/75 hover:text-white hover:bg-red-600 hover:border-red-600 transition-colors"
                    >
                      <Icon size={18} />
                    </a>
                  </li>
                );
              })}
              <li>
                <a
                  href={podcast.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={tx.podcast}
                  title={tx.podcast}
                  className="grid place-items-center w-10 h-10 rounded-full border border-white/15 text-white/75 hover:text-white hover:bg-green-600 hover:border-green-600 transition-colors"
                >
                  <SpotifyIcon size={18} />
                </a>
              </li>
            </ul>
          </div>

          {/* Navegación + contacto */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 lg:grid-cols-1">
            <nav aria-label={tx.footerNav}>
              <h3 className="m-0 text-sm font-semibold uppercase tracking-[0.2em] text-white/50">{tx.site}</h3>
              <ul className="list-none m-0 p-0 mt-4 grid grid-cols-2 sm:grid-cols-1 lg:grid-cols-2 gap-2.5 gap-x-6">
                {navKeys.map((k, i) => (k === "coaching" && !SHOW_COACHING ? null : (
                  <li key={k}>
                    <Link href={href(k, lang)} className="text-[15px] text-white/75 hover:text-white no-underline transition-colors">
                      {tx.nav[i]}
                    </Link>
                  </li>
                )))}
              </ul>
            </nav>
            <div>
              <h3 className="m-0 text-sm font-semibold uppercase tracking-[0.2em] text-white/50">{tx.contact}</h3>
              <a
                href={`mailto:${EMAIL}`}
                className="block mt-4 text-[15px] text-white/75 hover:text-white no-underline break-words transition-colors"
              >
                {EMAIL}
              </a>
              <Link
                href={href("contact", lang)}
                className="inline-block mt-2 text-[15px] text-red-300 hover:text-red-200 no-underline transition-colors"
              >
                {tx.writeMe}
              </Link>
            </div>
          </div>

          {/* Newsletter */}
          <div className="md:col-span-2 lg:col-span-1">
            <Newsletter lang={lang} />
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between text-xs text-white/45">
          <p className="m-0">© {new Date().getFullYear()} Diego Moya Chamorro · {tx.rights}</p>
          <Link href={href("legal", lang)} className="text-white/55 hover:text-white no-underline transition-colors">
            {tx.legal}
          </Link>
        </div>
      </div>
    </footer>
  );
}
