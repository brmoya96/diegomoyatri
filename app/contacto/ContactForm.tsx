"use client";

import { useEffect, useState } from "react";

const FORMSPREE_URL = "https://formspree.io/f/maqqzowz";

const inputStyle = {
  padding: "14px 16px",
  borderRadius: 12,
  border: "1px solid rgba(255,255,255,.14)",
  background: "rgba(0,0,0,.35)",
  color: "white",
  fontSize: 16, // 16px evita que el iPhone haga zoom al escribir
  fontFamily: "inherit",
};

type Status = "idle" | "sending" | "sent" | "error";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  // Si llega desde Coaching (/contacto?plan=...), deja el mensaje pre-escrito.
  useEffect(() => {
    const plan = new URLSearchParams(window.location.search).get("plan");
    if (plan) setMessage(`Hola Diego, me interesa el plan ${plan} de TCT. `);
  }, []);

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
      setMessage("");
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form
      onSubmit={onSubmit}
      style={{
        width: "100%",
        maxWidth: 600,
        padding: 24,
        borderRadius: 18,
        border: "1px solid rgba(255,255,255,.12)",
        background: "rgba(0,0,0,.22)",
        display: "grid",
        gap: 14,
      }}
    >
      <input type="hidden" name="_subject" value="Nuevo mensaje desde diegomoyatri.com" />
      <input type="text" name="name" placeholder="Nombre" required style={inputStyle} />
      <input type="email" name="email" placeholder="Email" required style={inputStyle} />
      <input type="tel" name="phone" placeholder="Teléfono" style={inputStyle} />
      <textarea
        name="message"
        placeholder="Mensaje"
        rows={5}
        required
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        style={inputStyle}
      />

      <button
        type="submit"
        disabled={status === "sending"}
        style={{
          marginTop: 8,
          padding: "14px 18px",
          borderRadius: 14,
          border: "1px solid rgba(255,255,255,.18)",
          background: "rgba(255,255,255,.08)",
          color: "white",
          cursor: status === "sending" ? "wait" : "pointer",
          fontSize: 14,
          letterSpacing: ".08em",
          textTransform: "uppercase",
        }}
      >
        {status === "sending" ? "Enviando..." : "Enviar mensaje"}
      </button>

      <p role="status" style={{ margin: 0, minHeight: 20, fontSize: 14 }}>
        {status === "sent" && (
          <span style={{ color: "#86efac" }}>¡Gracias! Tu mensaje fue enviado. Te responderemos pronto.</span>
        )}
        {status === "error" && (
          <span style={{ color: "#fca5a5" }}>
            No se pudo enviar. Inténtalo de nuevo o escribe por Instagram a @dieg0_moya.
          </span>
        )}
      </p>
    </form>
  );
}
