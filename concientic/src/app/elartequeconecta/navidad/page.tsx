import type { Metadata } from "next";

import { PaginaCurso } from "../_paginas/pagina-curso";
import { CuerpoNavidad } from "./cuerpo-navidad";

export const metadata: Metadata = {
  title: "Navidad Mágica · Curso de Navidad en macramé · 30%",
  description:
    "Navidad Mágica: 7 proyectos navideños en macramé, incluido el Árbol de Navidad 3D. Decora, regala o vende esta temporada. 30% de descuento por Navidad hasta el 31 de diciembre.",
  alternates: { canonical: "/elartequeconecta/navidad" },
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: "/elartequeconecta/navidad",
    title: "Navidad Mágica · Curso de Navidad en macramé · 30%",
    description:
      "7 proyectos navideños en macramé, incluido el Árbol de Navidad 3D. 30% de descuento por Navidad hasta el 31 de diciembre.",
    images: ["/elartequeconecta/assets/fotos/v3_3.webp"],
  },
};

// Override solo para esta página: el video del Árbol de Navidad 3D ocupa todo
// el ancho de la sección y se ve sin recortes. El reproductor de Google Drive
// ajusta el video dentro del marco (con bandas si hace falta) en vez de
// recortarlo, así que quitamos el tope de ancho y el aspect-ratio 16/9 fijo
// que lo recortaba, dándole un alto amplio.
const navidadExtraCss = `
  #video .video {
    max-width: 100%;
    width: 100%;
    aspect-ratio: auto;
    height: min(85vh, 900px);
  }
  #video .video iframe {
    width: 100%;
    height: 100%;
  }
`;

export default function NavidadPage() {
  return (
    <PaginaCurso extraCss={navidadExtraCss}>
      <CuerpoNavidad />
    </PaginaCurso>
  );
}
