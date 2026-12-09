"use client";

import { useEffect, useState } from "react";
import type { Lang } from "@/app/lib/i18n";

const FORMSPREE_URL = "https://formspree.io/f/maqqzowz";

// text-base (16px) evita que el iPhone haga zoom al escribir
const inputClass =
  "w-full rounded-xl border border-white/15 bg-black/35 px-4 py-3.5 text-base text-white placeholder:text-white/40 font-[inherit] outline-none focus:border-red-400 transition-colors";
const labelClass = "grid gap-1.5 text-sm text-white/70";

const t = {
  es: {
    prefill: (plan: string) => `Hola, me interesa el coaching ${plan} de TCT. `,
    event: (name: string) => `Hola, quiero inscribirme en: ${name}. `,
    talk: "Hola, me interesa una charla o actividad para (colegio, club o empresa): ",
    name: "Nombre",
    email: "Email",
    phone: "Teléfono (opcional)",
    topic: "Asunto",
    topicPh: "Ej.: auspicio, entrevista, charla",
    eventTopic: (name: string) => `Inscripción: ${name}`,
    talkTopic: "Charla",
    message: "Mensaje",
    sending: "Enviando...",
    send: "Enviar mensaje",
    sent: "¡Gracias! Tu mensaje fue enviado. Te responderé pronto.",
    error: "No se pudo enviar. Inténtalo de nuevo o escríbeme por Instagram a @dieg0_moya.",
    subject: "Nuevo mensaje desde diegomoyatri.com",
  },
  en: {
    prefill: (plan: string) => `Hi, I'm interested in TCT ${plan} coaching. `,
    event: (name: string) => `Hi, I'd like to sign up for: ${name}. `,
    talk: "Hi, I'm interested in a talk or activity for (school, club or company): ",
    name: "Name",
    email: "Email",
    phone: "Phone (optional)",
    topic: "Subject",
    topicPh: "E.g. sponsorship, interview, talk",
    eventTopic: (name: string) => `Sign-up: ${name}`,
    talkTopic: "Talk",
    message: "Message",
    sending: "Sending...",
    send: "Send message",
    sent: "Thank you! Your message was sent. I'll get back to you soon.",
    error: "Your message couldn't be sent. Please try again or DM me on Instagram at @dieg0_moya.",
    subject: "New message from diegomoyatri.com (English)",
  },
};

type Status = "idle" | "sending" | "sent" | "error";

export default function ContactForm({ lang = "es" }: { lang?: Lang }) {
  const tx = t[lang];
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const [topic, setTopic] = useState("");

  // Deja el mensaje pre-escrito si llega desde Coaching (?plan=...),
  // desde un evento de Comunidad (?evento=...) o pidiendo una charla (?tema=charla).
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const plan = q.get("plan");
    const event = q.get("evento");
    if (plan) {
      setMessage(tx.prefill(plan));
      setTopic(`Coaching ${plan}`);
    } else if (event) {
      setMessage(tx.event(event));
      setTopic(tx.eventTopic(event));
    } else if (q.get("tema") === "charla") {
      setMessage(tx.talk);
      setTopic(tx.talkTopic);
    }
  }, [tx]);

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
      setTopic("");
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
      {/* El asunto escrito también va en el asunto del correo que llega. */}
      <input type="hidden" name="_subject" value={topic.trim() ? `${topic.trim()} | ${tx.subject}` : tx.subject} />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <label className={labelClass}>
          {tx.name}
          <input type="text" name="name" autoComplete="name" required className={inputClass} />
        </label>
        <label className={labelClass}>
          {tx.email}
          <input type="email" name="email" autoComplete="email" required className={inputClass} />
        </label>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <label className={labelClass}>
          {tx.topic}
          <input
            type="text"
            name="asunto"
            required
            maxLength={120}
            placeholder={tx.topicPh}
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            className={inputClass}
          />
        </label>
        <label className={labelClass}>
          {tx.phone}
          <input type="tel" name="phone" autoComplete="tel" className={inputClass} />
        </label>
      </div>
      <label className={labelClass}>
        {tx.message}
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
        {status === "sending" ? tx.sending : tx.send}
      </button>

      <p role="status" className="m-0 min-h-5 text-sm">
        {status === "sent" && (
          <span className="text-green-300">{tx.sent}</span>
        )}
        {status === "error" && (
          <span className="text-red-300">{tx.error}</span>
        )}
      </p>
    </form>
  );
}
