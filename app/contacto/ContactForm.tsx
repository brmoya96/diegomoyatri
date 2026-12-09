"use client";

import { useEffect, useState } from "react";

const FORMSPREE_URL = "https://formspree.io/f/maqqzowz";

// text-base (16px) evita que el iPhone haga zoom al escribir
const inputClass =
  "w-full rounded-xl border border-white/15 bg-black/35 px-4 py-3.5 text-base text-white placeholder:text-white/40 font-[inherit] outline-none focus:border-red-400 transition-colors";
const labelClass = "grid gap-1.5 text-sm text-white/70";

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
      className="w-full grid gap-4 rounded-3xl border border-white/10 bg-white/[0.03] p-5 md:p-7"
    >
      <input type="hidden" name="_subject" value="Nuevo mensaje desde diegomoyatri.com" />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <label className={labelClass}>
          Nombre
          <input type="text" name="name" autoComplete="name" required className={inputClass} />
        </label>
        <label className={labelClass}>
          Email
          <input type="email" name="email" autoComplete="email" required className={inputClass} />
        </label>
      </div>
      <label className={labelClass}>
        Teléfono (opcional)
        <input type="tel" name="phone" autoComplete="tel" className={inputClass} />
      </label>
      <label className={labelClass}>
        Mensaje
        <textarea
          name="message"
          rows={6}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className={`${inputClass} resize-y`}
        />
      </label>

      <button
        type="submit"
        disabled={status === "sending"}
        className="mt-1 w-full sm:w-auto sm:justify-self-start rounded-full border-0 bg-red-600 hover:bg-red-500 disabled:opacity-60 px-7 py-3.5 text-sm font-semibold text-white cursor-pointer disabled:cursor-wait font-[inherit] transition-colors"
      >
        {status === "sending" ? "Enviando..." : "Enviar mensaje"}
      </button>

      <p role="status" className="m-0 min-h-5 text-sm">
        {status === "sent" && (
          <span className="text-green-300">¡Gracias! Tu mensaje fue enviado. Te responderemos pronto.</span>
        )}
        {status === "error" && (
          <span className="text-red-300">
            No se pudo enviar. Inténtalo de nuevo o escribe por Instagram a @dieg0_moya.
          </span>
        )}
      </p>
    </form>
  );
}
