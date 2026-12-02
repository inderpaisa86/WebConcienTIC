import type { Metadata } from "next";

import "./bolsos-v38.css";
import { BolsosV38 } from "./bolsos-v38";

const TITULO = "Curso de Bolsos en macramé · 40% por Navidad | El Arte que Conecta";
const DESCRIPCION =
  "8 proyectos de bolsos y accesorios en macramé: Maxibolso, Tula Verona, Maxitula, Bolso París, Bahía, Santorini, Accesorio Corazón e Infinito. 40% de descuento por Navidad con el cupón NAVIDAD, hasta el 31 de diciembre.";

export const metadata: Metadata = {
  title: TITULO,
  description: DESCRIPCION,
  alternates: { canonical: "/elartequeconecta/bolsos" },
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: "/elartequeconecta/bolsos",
    title: TITULO,
    description: DESCRIPCION,
    images: ["/elartequeconecta/assets/fotos/v3_2.webp"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Course",
  name: "Curso de Bolsos en macramé · 40% por Navidad",
  description: DESCRIPCION,
  inLanguage: "es",
  provider: { "@type": "Organization", name: "Escuela de Macramé" },
};

export default function BolsosPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <BolsosV38 />
    </>
  );
}
