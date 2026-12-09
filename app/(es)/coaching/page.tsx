import type { Metadata } from "next";
import { pageMetadata } from "@/app/lib/seo";
import CoachingPage from "@/app/components/pages/CoachingPage";

export const metadata: Metadata = pageMetadata(
  "coaching",
  "es",
  "Coaching",
  "Coaching de running, ciclismo y triatlón de Trimoyas Cycling Team (TCT): a cargo de Benjamín Moya, con asesoría de Diego Moya, entrenamientos en Intervals.icu y seguimiento.",
);

export default function Page() {
  return <CoachingPage lang="es" />;
}
