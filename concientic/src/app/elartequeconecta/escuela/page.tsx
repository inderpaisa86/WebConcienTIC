import type { Metadata } from "next";

import "./escuela-v38.css";
import { EscuelaV38 } from "./escuela-v38";

const TITULO = "Escuela de Macramé: aprende y emprende · 40% por Navidad | El Arte que Conecta";
const DESCRIPCION =
  "Aprende macramé desde cero con la Escuela de Macramé: proyectos paso a paso en video, ebooks, comunidad y acceso de por vida. 40% de descuento por Navidad con el cupón NAVIDAD, hasta el 31 de diciembre.";

export const metadata: Metadata = {
  title: TITULO,
  description: DESCRIPCION,
  alternates: { canonical: "/elartequeconecta/escuela" },
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: "/elartequeconecta/escuela",
    title: TITULO,
    description: DESCRIPCION,
    images: ["/elartequeconecta/assets/fotos/v3_1.webp"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Course",
  name: "Escuela de Macramé · 40% por Navidad",
  description: DESCRIPCION,
  inLanguage: "es",
  provider: { "@type": "Organization", name: "Escuela de Macramé" },
};

export default function EscuelaPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <EscuelaV38 />
    </>
  );
}
