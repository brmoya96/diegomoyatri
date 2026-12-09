import type { Metadata } from "next";
import { pageMetadata } from "../lib/seo";
import Header from "../components/Header";
import ContactForm from "./ContactForm";

export const metadata: Metadata = pageMetadata(
  "/contacto",
  "Contacto",
  "Contacta a Diego Moya para auspicios, prensa, eventos o coaching.",
);

export default function ContactoPage() {
  return (
    <div style={{ minHeight: "100vh" }}>
      <Header />

      <main
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "40px 24px",
          color: "white",
        }}
      >
        <h1 style={{ fontSize: 44, marginBottom: 12 }}>Contacto</h1>

        {/* WRAPPER PARA CENTRAR EL FORM */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            marginTop: 40,
          }}
        >
          <ContactForm />
        </div>
      </main>
    </div>
  );
}
