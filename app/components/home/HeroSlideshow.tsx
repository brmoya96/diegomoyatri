"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const heroImages = [
  "/images/hero-1.JPG",
  "/images/hero-2.jpg",
  "/images/hero-3.JPG",
  "/images/hero-4.JPG",
];

// Fotos de fondo de la portada que cambian solas cada 4,5 segundos.
// Para que la portada cargue rápido en celular, primero se baja solo la primera foto;
// las demás se piden recién cuando la página terminó de cargar.
export default function HeroSlideshow() {
  const [active, setActive] = useState(0);
  const [loadRest, setLoadRest] = useState(false);

  useEffect(() => {
    const start = () => setLoadRest(true);
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => window.removeEventListener("load", start);
  }, []);

  useEffect(() => {
    if (!loadRest) return;
    const t = setInterval(() => setActive((v) => (v + 1) % heroImages.length), 4500);
    return () => clearInterval(t);
  }, [loadRest]);

  return (
    <div className="absolute inset-0" aria-hidden="true">
      {heroImages.map((img, index) =>
        index === 0 || loadRest ? (
          <Image
            key={img}
            src={img}
            alt=""
            fill
            priority={index === 0}
            fetchPriority={index === 0 ? "high" : "low"}
            sizes="100vw"
            className="object-cover transition-opacity duration-1000 ease-in-out"
            style={{ objectPosition: "center 40%", opacity: index === active ? 1 : 0 }}
          />
        ) : null,
      )}
    </div>
  );
}
