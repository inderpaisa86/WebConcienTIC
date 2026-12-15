import type { Metadata } from "next";
import { ComoTrabajamos } from "@/components/home/como-trabajamos";
import { ContactoHome } from "@/components/home/contacto-home";
import { Filosofia } from "@/components/home/filosofia";
import { GuardianesHome } from "@/components/home/guardianes-home";
import { HeroV14 } from "@/components/home/hero-v14";
import { LaboratoriosHome } from "@/components/home/laboratorios-home";
import { homeMeta } from "@/content/home";
import "./home-v14.css";

export const metadata: Metadata = {
  title: { absolute: homeMeta.title },
  description: homeMeta.description,
  alternates: { canonical: "/" },
  openGraph: {
    title: homeMeta.title,
    description: homeMeta.description,
    url: "/",
    images: ["/guardians/nova.png"],
  },
};

export default function Home() {
  return (
    <div className="eco v14-home">
      <HeroV14 />
      <Filosofia />
      <LaboratoriosHome />
      <GuardianesHome />
      <ComoTrabajamos />
      <ContactoHome />
    </div>
  );
}
