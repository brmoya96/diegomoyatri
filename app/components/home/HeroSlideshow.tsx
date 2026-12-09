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
export default function HeroSlideshow() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setActive((v) => (v + 1) % heroImages.length), 4500);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="absolute inset-0" aria-hidden="true">
      {heroImages.map((img, index) => (
        <Image
          key={img}
          src={img}
          alt=""
          fill
          priority={index === 0}
          sizes="100vw"
          className="object-cover transition-opacity duration-1000 ease-in-out"
          style={{ objectPosition: "center 40%", opacity: index === active ? 1 : 0 }}
        />
      ))}
    </div>
  );
}
