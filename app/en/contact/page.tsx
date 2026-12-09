import type { Metadata } from "next";
import { pageMetadata } from "@/app/lib/seo";
import ContactPage from "@/app/components/pages/ContactPage";

export const metadata: Metadata = pageMetadata(
  "contact",
  "en",
  "Contact for sponsorships and press",
  "Contact Diego Moya, Chilean Olympic triathlete, for sponsorships, press, events and talks at schools, clubs and companies.",
);

export default function Page() {
  return <ContactPage lang="en" />;
}
