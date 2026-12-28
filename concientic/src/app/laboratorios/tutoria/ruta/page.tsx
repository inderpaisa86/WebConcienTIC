import type { Metadata } from "next";
import Link from "next/link";
import { AppTutoria } from "@/components/tutoria/app-tutoria";

export const metadata: Metadata = {
  title: { absolute: "Tu ruta · TutorIA | ConcienTIC" },
  description:
    "Arma tu ruta de cápsulas de máximo 10 minutos sobre qué es la IA, su impacto en el trabajo y las habilidades que necesitas.",
  alternates: { canonical: "/laboratorios/tutoria/ruta" },
  // Piloto: no se indexa hasta que Jeimy apruebe la publicación.
  robots: { index: false, follow: false },
};

export default function RutaTutoriaPage() {
  return (
    <div className="tv1-pagina">
      <header className="tv1-intro">
        <div className="tv1-intro__in">
          <Link href="/laboratorios/tutoria" className="tv1-intro__volver">
            ← TutorIA
          </Link>
          <h1>Tu ruta de TutorIA</h1>
          <p>
            TutorIA es una IA de ConcienTIC para personas mayores de 18 años. Tu avance se guarda
            solo en este navegador y no te pedimos datos personales.
          </p>
        </div>
      </header>
      <AppTutoria />
    </div>
  );
}
