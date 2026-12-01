import type { Metadata } from "next";

import { PaginaCurso } from "../_paginas/pagina-curso";
import { bolsosHtmlB64 } from "../_paginas/bolsos.html";

export const metadata: Metadata = {
  title: "Curso de Bolsos en macramé · 30% por Navidad",
  description:
    "8 proyectos de bolsos y accesorios en macramé: Maxibolso, Tula Verona, Maxitula, Bolso París, Bahía, Santorini, Accesorio Corazón e Infinito. 30% de descuento por Navidad hasta el 31 de diciembre.",
  alternates: { canonical: "/elartequeconecta/bolsos" },
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: "/elartequeconecta/bolsos",
    title: "Curso de Bolsos en macramé · 30% por Navidad",
    description:
      "8 proyectos de bolsos y accesorios en macramé. 30% de descuento por Navidad hasta el 31 de diciembre.",
    images: ["/elartequeconecta/assets/fotos/v3_2.webp"],
  },
};

export default function BolsosPage() {
  return <PaginaCurso htmlB64={bolsosHtmlB64} />;
}
