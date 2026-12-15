import { Caveat } from "next/font/google";

// Caveat solo se usa en el lema manuscrito de esta landing ("Suelta la pantalla. Toma el hilo.").
// La página lee la variable a través de --ct-font-hand (ver emprendimiento-creativo.css).
const caveat = Caveat({
  variable: "--eac-font-hand",
  subsets: ["latin"],
  weight: ["600", "700"],
  display: "swap",
});

export default function EmprendimientoCreativoLayout({ children }: { children: React.ReactNode }) {
  return <div className={caveat.variable}>{children}</div>;
}
