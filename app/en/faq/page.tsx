import type { Metadata } from "next";
import { pageMetadata } from "@/app/lib/seo";
import FaqPage from "@/app/components/pages/FaqPage";

export const metadata: Metadata = pageMetadata(
  "faq",
  "en",
  "FAQ",
  "Answers to common questions about contacting Diego Moya, coaching and how your data is handled.",
);

export default function Page() {
  return <FaqPage lang="en" />;
}
