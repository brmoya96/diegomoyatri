import { type Lang } from "@/app/lib/i18n";
import Header from "@/app/components/Header";
import PageIntro from "@/app/components/PageIntro";
import { social, podcast } from "@/app/data/social";
import {
  FacebookIcon,
  InstagramIcon,
  SpotifyIcon,
  StravaIcon,
  TikTokIcon,
  YouTubeIcon,
} from "@/app/components/SocialIcons";


const icons = {
  instagram: InstagramIcon,
  youtube: YouTubeIcon,
  tiktok: TikTokIcon,
  strava: StravaIcon,
  facebook: FacebookIcon,
};

const t = {
  es: {
    title: "Sígueme",
    intro: "Carreras, entrenamientos y el día a día de un triatleta profesional.",
    podcastText: "Conversaciones sobre deporte y alto rendimiento.",
    listen: "Escuchar en Spotify",
  },
  en: {
    title: "Follow me",
    intro: "Racing, training and the day-to-day life of a professional triathlete.",
    podcastText: "Conversations about sport and high performance (in Spanish).",
    listen: "Listen on Spotify",
  },
};

export default function MediaPage({ lang }: { lang: Lang }) {
  const tx = t[lang];
  return (
    <div className="min-h-screen">
      <Header />
      <main className="max-w-[1200px] mx-auto px-5 md:px-6 pb-16 text-white">
        <PageIntro kicker="Media" title={tx.title}>
          {tx.intro}
        </PageIntro>

        {/* Redes */}
        <ul className="list-none m-0 p-0 mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {social.map((s) => {
            const Icon = icons[s.key];
            return (
              <li key={s.key}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-full items-start gap-4 rounded-3xl border border-white/10 bg-white/[0.03] hover:bg-white/[0.07] hover:border-white/25 p-5 text-white no-underline transition-colors"
                >
                  <span className="grid place-items-center shrink-0 w-12 h-12 rounded-2xl bg-red-600/20 text-red-300 group-hover:bg-red-600 group-hover:text-white transition-colors">
                    <Icon size={22} />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-lg font-bold">{s.label}</span>
                    <span className="block text-sm text-white/60 break-words">{s.handle}</span>
                    <span className="block mt-2 text-sm leading-snug text-white/75">{lang === "en" ? s.textEn : s.text}</span>
                  </span>
                  <span className="ml-auto text-white/40 group-hover:text-white transition-colors" aria-hidden="true">
                    →
                  </span>
                </a>
              </li>
            );
          })}
        </ul>

        {/* Podcast */}
        <section className="mt-14 grid grid-cols-1 lg:grid-cols-[1fr_1.4fr] gap-6 items-center rounded-3xl border border-white/10 bg-gradient-to-br from-green-600/15 to-white/[0.02] p-6 md:p-8">
          <div>
            <p className="m-0 flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-green-300">
              <SpotifyIcon size={16} /> Podcast
            </p>
            <h2 className="m-0 mt-3 text-[28px] md:text-4xl font-bold tracking-tight">{podcast.name}</h2>
            <p className="m-0 mt-3 text-white/75 leading-relaxed">{tx.podcastText}</p>
            <a
              href={podcast.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex mt-5 items-center justify-center rounded-full bg-green-600 hover:bg-green-500 px-6 py-3 text-sm font-semibold text-white no-underline transition-colors"
            >
              {tx.listen}
            </a>
          </div>
          <iframe
            title={`${podcast.name} en Spotify`}
            src={podcast.embed}
            width="100%"
            height="232"
            loading="lazy"
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            className="block w-full border-0 rounded-2xl"
          />
        </section>
      </main>
    </div>
  );
}
