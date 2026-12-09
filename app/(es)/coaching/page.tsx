import type { Metadata } from "next";
import { pageMetadata } from "@/app/lib/seo";
import { notFound } from "next/navigation";
import CoachingPage from "@/app/components/pages/CoachingPage";
import { SHOW_COACHING } from "@/app/lib/features";

export const metadata: Metadata = !SHOW_COACHING
  ? { robots: { index: false } }
  : pageMetadata(
  "coaching",
  "es",
  "Coaching",
  "Coaching de running, ciclismo y triatlón de Trimoyas Cycling Team (TCT): a cargo de Benjamín Moya, con asesoría de Diego Moya, entrenamientos en Intervals.icu y seguimiento.",
);

export default function Page() {
  // Coaching oculto por ahora: ver app/lib/features.ts
  if (!SHOW_COACHING) notFound();
  return <CoachingPage lang="es" />;
}
