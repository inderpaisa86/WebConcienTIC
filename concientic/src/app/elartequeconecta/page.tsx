import { preload } from "react-dom";

import "./home-v38.css";
import { HomeV38 } from "./home-v38";

const PAGE_URL = "https://www.concientic.com/elartequeconecta";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  name: "El Arte que Conecta",
  description:
    "Escuela de macramé online: programa principal, cursos de bolsos y Navidad, catálogo de piezas y una comunidad artesanal.",
  url: PAGE_URL,
  image: "https://www.concientic.com/elartequeconecta/logomacrame.jpg",
  sameAs: ["https://elartequeconecta.hotmart.host/"],
};

export default function ElArteQueConectaPage() {
  // El póster del video de portada suele ser el LCP: se pide cuanto antes y con prioridad alta.
  preload("/elartequeconecta/assets/catalogo/video/hero.jpg", {
    as: "image",
    fetchPriority: "high",
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HomeV38 />
    </>
  );
}
