"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import Header from "./components/Header";

const sponsors = [
  { name: "Adidas", file: "adidas.png" },
  { name: "Alemana Sport", file: "alemana-sport.png" },
  { name: "Itaú", file: "itau.png" },
  { name: "Subaru", file: "subaru.png" },
  { name: "Factor", file: "factor.png" },
  { name: "Blueseventy", file: "blueseventy.png" },
  { name: "Z2", file: "z2.png" },
  { name: "Socks Labs", file: "socks-labs.png" },
];

const heroImages = [
  "/images/hero-1.JPG",
  "/images/hero-2.jpg",
  "/images/hero-3.JPG",
  "/images/hero-4.JPG",
];

function Banner() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const t = setInterval(() => {
      setActive((v) => (v + 1) % heroImages.length);
    }, 4500);
    return () => clearInterval(t);
  }, []);

  return (
    <div style={{ width: "100%", height: 520, position: "relative", overflow: "hidden" }}>
      {heroImages.map((img, index) => (
        <Image
          key={img}
          src={img}
          alt={`Diego Moya compitiendo, foto ${index + 1}`}
          fill
          priority={index === 0}
          sizes="100vw"
          style={{
            objectFit: "cover",
            objectPosition: "center 40%",
            opacity: index === active ? 1 : 0,
            transition: "opacity 1s ease-in-out",
          }}
        />
      ))}
    </div>
  );
}

function SponsorsGrid() {
  return (
    <section style={{ background: "white" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "70px 24px" }}>
        <h2
          style={{
            fontSize: 48,
            margin: 0,
            letterSpacing: "-0.02em",
            color: "#000",
            opacity: 1,
            fontWeight: 500,
          }}
        >
          Auspiciadores
        </h2>

        <div
          className="grid-cols-2 sm:grid-cols-4"
          style={{
            marginTop: 40,
            display: "grid",
            gap: 40,
            alignItems: "center",
          }}
        >
          {sponsors.map((s) => (
            <div key={s.name} style={{ display: "flex", justifyContent: "center" }}>
              <img
                src={`/sponsors/${s.file}`}
                alt={s.name}
                style={{
                  height: 46,
                  width: "auto",
                  maxWidth: 170,
                  objectFit: "contain",
                  filter: "grayscale(100%)",
                  opacity: 0.85,
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.filter = "grayscale(0%)";
                  e.currentTarget.style.opacity = "1";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.filter = "grayscale(100%)";
                  e.currentTarget.style.opacity = "0.85";
                }}
              />
            </div>
          ))}
        </div>

        <div style={{ marginTop: 50 }}>
          <Link
            href="/partners"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              color: "#111",
              textDecoration: "none",
              fontSize: 16,
            }}
          >
            Auspiciadores <span style={{ fontSize: 18 }}>→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

export default function Page() {
  return (
    <div className="min-h-screen">
      <Header />
      <Banner />
      <SponsorsGrid />
    </div>
  );
}

