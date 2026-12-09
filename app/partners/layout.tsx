import type { Metadata } from "next";
import { pageMetadata } from "../lib/seo";

export const metadata: Metadata = pageMetadata(
  "/partners",
  "Partners",
  "Las marcas que acompañan a Diego Moya: Adidas, Itaú, Subaru, Z2, Factor, Blueseventy, Alemana Sport y Socks Labs.",
);

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
