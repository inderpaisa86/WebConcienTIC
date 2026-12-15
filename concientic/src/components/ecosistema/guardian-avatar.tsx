import Image from "next/image";

import type { guardians } from "@/content/guardians";

export type GuardianSlug = (typeof guardians)[number]["slug"];

/** Dimensiones reales de los PNG de public/guardians/. */
const DIMENSIONES: Record<GuardianSlug, { width: number; height: number }> = {
  emi: { width: 653, height: 1234 },
  locky: { width: 607, height: 1386 },
  lex: { width: 506, height: 1389 },
  byte: { width: 572, height: 1422 },
  "detective-dq": { width: 694, height: 1403 },
  nexo: { width: 614, height: 1378 },
  nova: { width: 906, height: 1411 },
};

type GuardianAvatarProps = {
  /** Slug del Guardián; acepta "dq" como alias de "detective-dq" (dato de normas.ts). */
  slug: GuardianSlug | "dq";
  /** Texto alternativo; vacío si la imagen es decorativa. */
  alt: string;
  className?: string;
  sizes?: string;
};

export function GuardianAvatar({ slug, alt, className, sizes = "160px" }: GuardianAvatarProps) {
  const slugReal: GuardianSlug = slug === "dq" ? "detective-dq" : slug;
  const { width, height } = DIMENSIONES[slugReal];
  return (
    <Image
      className={`eco-avatar${className ? ` ${className}` : ""}`}
      src={`/guardians/${slugReal}.png`}
      alt={alt}
      width={width}
      height={height}
      sizes={sizes}
    />
  );
}
