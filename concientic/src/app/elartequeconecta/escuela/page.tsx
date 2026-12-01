import type { Metadata } from "next";

import { PaginaCurso } from "../_paginas/pagina-curso";
import { CuerpoEscuela } from "./cuerpo-escuela";

export const metadata: Metadata = {
  title: "Escuela de Macramé: aprende y emprende · 30% por Navidad",
  description:
    "Aprende macramé desde cero con la Escuela de Macramé: proyectos paso a paso en video, ebooks, comunidad y acceso de por vida. 30% de descuento por Navidad hasta el 31 de diciembre.",
  alternates: { canonical: "/elartequeconecta/escuela" },
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: "/elartequeconecta/escuela",
    title: "Escuela de Macramé: aprende y emprende · 30% por Navidad",
    description:
      "Aprende macramé desde cero con la Escuela de Macramé: proyectos paso a paso en video, ebooks, comunidad y acceso de por vida. 30% de descuento por Navidad hasta el 31 de diciembre.",
    images: ["/elartequeconecta/assets/fotos/v3_1.webp"],
  },
};

export default function EscuelaPage() {
  return (
    <PaginaCurso>
      <CuerpoEscuela />
    </PaginaCurso>
  );
}
