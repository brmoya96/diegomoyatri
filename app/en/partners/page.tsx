import type { Metadata } from "next";
import { pageMetadata } from "@/app/lib/seo";
import PartnersPage from "@/app/components/pages/PartnersPage";

export const metadata: Metadata = pageMetadata(
  "partners",
  "en",
  "Partners",
  "The brands that support Diego Moya: Adidas, Itaú, Subaru, Factor, Blueseventy, Alemana Sport and Socks Labs.",
);

export default function Page() {
  return <PartnersPage lang="en" />;
}
