"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { href, langFromPath, pathIn } from "@/app/lib/i18n";
import { SHOW_COACHING } from "@/app/lib/features";

export default function Header() {
  const [open, setOpen] = useState(false);

  const pathname = usePathname() || "/";
  const lang = langFromPath(pathname);
  const en = lang === "en";

  const items = [
    { href: href("about", lang), label: en ? "About" : "Presentación" },
    { href: href("partners", lang), label: "Partners" },
    { href: href("results", lang), label: en ? "Results" : "Resultados" },
    ...(SHOW_COACHING ? [{ href: href("coaching", lang), label: "Coaching" }] : []),
    { href: href("community", lang), label: en ? "Community" : "Comunidad" },
    { href: href("media", lang), label: "Media" },
    { href: href("contact", lang), label: en ? "Contact" : "Contacto" },
  ];

  // Selector de idioma: lleva a la misma página en el otro idioma.
  const langLink = (to: "es" | "en", label: string) => (
    <Link
      href={pathIn(pathname, to)}
      hrefLang={to}
      lang={to}
      aria-current={lang === to ? "true" : undefined}
      style={{
        color: "inherit",
        textDecoration: "none",
        opacity: lang === to ? 1 : 0.55,
        fontWeight: lang === to ? 600 : 400,
      }}
    >
      {label}
    </Link>
  );

  return (
    <header style={{ width: "100%", position: "relative", zIndex: 50 }}>
      {/* TOP BAR (igual) */}
      <div style={{ width: "100%", padding: "14px 24px", color: "rgba(255,255,255,.75)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", justifyContent: "space-between" }}>
          <span aria-label={en ? "Language" : "Idioma"}>
            CHL | {langLink("es", "Español")} · {langLink("en", "English")}
          </span>
          <Link href={href("contact", lang)} style={{ color: "inherit", textDecoration: "none", opacity: 0.9 }}>
            {en ? "Contact" : "Contacto"}
          </Link>
        </div>
      </div>

      {/* LOGO CENTRADO (igual, pero le agregamos burger SOLO en mobile) */}
      <div className="dm-logo-row" style={{ width: "100%", padding: "14px 24px" }}>
        <div
          style={{
            maxWidth: 1200,
            margin: "0 auto",
            display: "flex",
            justifyContent: "center",
            position: "relative",
            alignItems: "center",
          }}
        >
          {/* BURGER (solo mobile) */}
          <button
            className="dm-burger"
            onClick={() => setOpen((v) => !v)}
            aria-label={en ? (open ? "Close menu" : "Open menu") : open ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={open}
            style={{
              position: "absolute",
              right: 0,
              top: "50%",
              transform: "translateY(-50%)",
              width: 44,
              height: 44,
              borderRadius: 12,
              border: "1px solid rgba(255,255,255,.14)",
              background: "rgba(0,0,0,.25)",
              color: "white",
              display: "none",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div style={{ display: "grid", gap: 6 }}>
              <span style={{ width: 18, height: 2, background: "white", display: "block", opacity: 0.9 }} />
              <span style={{ width: 18, height: 2, background: "white", display: "block", opacity: 0.9 }} />
              <span style={{ width: 18, height: 2, background: "white", display: "block", opacity: 0.9 }} />
            </div>
          </button>

          {/* LOGO (UN SOLO LOGO, NUNCA SE DUPLICA) */}
          <Link
            href={href("home", lang)}
            aria-label={en ? "Home" : "Inicio"}
            style={{ display: "inline-block", transition: "opacity .2s ease" }}
            onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.85")}
            onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
          >
            <Image
              src="/logo-diego-4.png"
              alt="Diego Moya"
              width={768}
              height={512}
              priority
              className="dm-logo"
              style={{
                height: 150,
                width: "auto",
                objectFit: "contain",
                display: "block",
                cursor: "pointer",
                transform: "scale(1.35)",
                transformOrigin: "center",
              }}
            />
          </Link>
        </div>
      </div>

      {/* MENU CENTRADO (igual, solo que en mobile lo ocultamos con CSS) */}
      <div className="dm-desktop-nav-wrap" style={{ width: "100%", padding: "16px 24px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <ul
            className="dm-desktop-nav"
            style={{
              listStyle: "none",
              margin: 0,
              padding: 0,
              display: "flex",
              justifyContent: "center",
              gap: 40,
              textTransform: "uppercase",
              letterSpacing: "0.22em",
              fontSize: 13,
              color: "rgba(255,255,255,.75)",
            }}
          >
            {items.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  style={{
                    color: "inherit",
                    textDecoration: "none",
                    opacity: 0.75,
                    transition: "opacity .2s ease",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.opacity = "1")}
                  onMouseLeave={(e) => (e.currentTarget.style.opacity = "0.75")}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* PANEL MOBILE (solo aparece si open=true y estás en mobile) */}
      {open && (
        <div className="dm-mobile-panel">
          <div className="dm-mobile-panel-inner">
            {items.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="dm-mobile-link"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      )}

      
    </header>
  );
}
