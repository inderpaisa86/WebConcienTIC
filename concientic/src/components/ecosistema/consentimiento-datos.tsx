import Link from "next/link";

type ConsentimientoDatosProps = {
  name: string;
  invalido?: boolean;
};

/** Casilla de autorización de tratamiento de datos (Ley 1581 de 2012), común a los formularios. */
export function ConsentimientoDatos({ name, invalido }: ConsentimientoDatosProps) {
  return (
    <label className="eco-form__check">
      <input type="checkbox" name={name} required aria-invalid={invalido || undefined} />
      <span>
        Autorizo el tratamiento de mis datos personales conforme a la Ley 1581 de 2012 y la{" "}
        <Link href="/privacidad" target="_blank" rel="noopener noreferrer">
          política de tratamiento de datos de ConcienTIC
        </Link>
        .
      </span>
    </label>
  );
}
