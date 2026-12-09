import Link from "next/link";
import Header from "./Header";
import { href, type Lang } from "@/app/lib/i18n";

// Página 404 con el diseño del sitio.
export default function NotFoundView({ lang }: { lang: Lang }) {
  const en = lang === "en";
  return (
    <div className="min-h-screen">
      <Header />
      <main className="max-w-[1200px] mx-auto px-5 md:px-6 py-20 text-white text-center">
        <p className="m-0 text-sm uppercase tracking-[0.28em] text-red-300">404</p>
        <h1 className="m-0 mt-3 text-4xl md:text-6xl font-extrabold tracking-tight">
          {en ? "Page not found" : "Página no encontrada"}
        </h1>
        <p className="m-0 mt-4 text-white/70">
          {en ? "This page doesn't exist or has moved." : "Esta página no existe o cambió de lugar."}
        </p>
        <Link
          href={href("home", lang)}
          className="inline-flex mt-8 items-center justify-center rounded-full bg-red-600 hover:bg-red-500 px-6 py-3 text-sm font-semibold text-white no-underline transition-colors"
        >
          {en ? "Back to home" : "Volver al inicio"}
        </Link>
      </main>
    </div>
  );
}
