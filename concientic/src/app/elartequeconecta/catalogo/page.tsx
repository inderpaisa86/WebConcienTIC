import type { Metadata } from "next";

import "./catalogo-v38.css";
import { CatalogoV38 } from "./catalogo-v38";
import { CATALOGO_JSONLD } from "./jsonld-v38";

const TITULO = "Catálogo de macramé hecho a mano | El Arte que Conecta";
const DESCRIPCION =
  "Bolsos, accesorios, decoración y piezas navideñas en macramé, tejidas a mano. Elige tu pieza y pídela por WhatsApp.";

export const metadata: Metadata = {
  title: TITULO,
  description: DESCRIPCION,
  alternates: { canonical: "/elartequeconecta/catalogo" },
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: "/elartequeconecta/catalogo",
    title: TITULO,
    description: DESCRIPCION,
    images: ["/elartequeconecta/assets/catalogo/bol-santorini.webp"],
  },
};

export default function CatalogoPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(CATALOGO_JSONLD) }}
      />
      <CatalogoV38 />
    </>
  );
}
