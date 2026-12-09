import type { Metadata } from "next";
import { pageMetadata } from "@/app/lib/seo";
import ContactPage from "@/app/components/pages/ContactPage";

export const metadata: Metadata = pageMetadata(
  "contact",
  "en",
  "Contact",
  "Contact Diego Moya for sponsorships, press, events or coaching.",
);

export default function Page() {
  return <ContactPage lang="en" />;
}
