import type { Metadata } from "next";
import { pageMetadata } from "@/app/lib/seo";
import AboutPage from "@/app/components/pages/AboutPage";

export const metadata: Metadata = pageMetadata(
  "about",
  "en",
  "About",
  "Diego Moya's story: 18 years in triathlon, Olympian at Tokyo 2020 and Paris 2024, now targeting Los Angeles 2028 and long-distance racing.",
);

export default function Page() {
  return <AboutPage lang="en" />;
}
