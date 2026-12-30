"use client";

import { useEffect, useRef, useState } from "react";
import { capsulas, esFamilia } from "@/lib/tutoria/datos";
import { actualizarEstado } from "@/lib/tutoria/estado";
import { rutaDesdeRespuestas, siguienteCapsula } from "@/lib/tutoria/ruta";
import { CapsulaVista } from "./capsula-vista";
import { Diagnostico } from "./diagnostico";
import { MisRetos } from "./mis-retos";
import { RutaPlan } from "./ruta-plan";
import { useEsCelular, useHoy, useTutoria } from "./use-tutoria";
import "./tutoria-app.css";

/** Clase de <body> que oculta encabezado, pie y el resto de la página mientras la cápsula está enfocada. */
const CLASE_ENFOCADA = "tv1-lock";

function aRespuestas(diag: Array<string | null>) {
  const [familia, nivel, objetivo, ritmo] = diag;
  if (!esFamilia(familia)) return null;
  if (nivel !== "0" && nivel !== "1" && nivel !== "2") return null;
  if (objetivo !== "E" && objetivo !== "I" && objetivo !== "H") return null;
  if (ritmo !== "1" && ritmo !== "3" && ritmo !== "6") return null;
  return [familia, nivel, objetivo, ritmo] as const;
}

/** Aplicación de TutorIA: diagnóstico, ruta, cápsulas y retos. Todo el estado vive en el navegador. */
export function AppTutoria() {
  const { estado, persiste } = useTutoria();
  const hoy = useHoy();
  const esCelular = useEsCelular();
  const [abierta, setAbierta] = useState<string | null>(null);
  const raiz = useRef<HTMLDivElement>(null);

  const respuestas = aRespuestas(estado.diag);
  const ruta = respuestas
    ? rutaDesdeRespuestas(capsulas, [respuestas[0], respuestas[1], respuestas[2], respuestas[3]])
    : null;

  // En celular la cápsula es una vista enfocada: se oculta el resto de la página.
  const enfocada = esCelular && abierta !== null && respuestas !== null;

  useEffect(() => {
    if (!enfocada) return;
    document.body.classList.add(CLASE_ENFOCADA);
    window.scrollTo(0, 0);
    return () => document.body.classList.remove(CLASE_ENFOCADA);
  }, [enfocada]);

  const irA = (id: string) => {
    requestAnimationFrame(() =>
      raiz.current?.querySelector(`#${id}`)?.scrollIntoView({ behavior: "smooth" }),
    );
  };

  const abrirCapsula = (id: string) => {
    setAbierta(id);
    if (!esCelular) irA("capsula");
  };

  /** Cierra la cápsula (detiene la narración al desmontarse) y vuelve a la ruta. */
  const verRuta = () => {
    setAbierta(null);
    irA("ruta");
  };

  const aprobar = (id: string) =>
    actualizarEstado((actual) =>
      actual.hechas.includes(id) ? actual : { ...actual, hechas: [...actual.hechas, id] },
    );

  const alternarLetraGrande = () =>
    actualizarEstado((actual) => ({ ...actual, letraGrande: !actual.letraGrande }));

  const empezar = () => {
    if (!ruta) return;
    const primera = siguienteCapsula(ruta, estado.hechas);
    if (primera) abrirCapsula(primera);
  };

  const capsula =
    respuestas && ruta && abierta ? (
      <CapsulaVista
        key={abierta}
        idCapsula={abierta}
        familia={respuestas[0]}
        ruta={ruta}
        hechas={estado.hechas}
        enfocada={enfocada}
        alAprobar={aprobar}
        alAbrirCapsula={abrirCapsula}
        alVerRuta={verRuta}
      />
    ) : null;

  const claseRaiz = `tv1-raiz ${estado.letraGrande ? "tv1-raiz--grande" : ""}`;

  if (enfocada) {
    return (
      <div ref={raiz} className={claseRaiz}>
        {capsula}
      </div>
    );
  }

  return (
    <div ref={raiz} className={claseRaiz}>
      <div className="tv1-herramientas">
        <button
          type="button"
          className="tv1-btn tv1-btn--sec"
          aria-pressed={estado.letraGrande}
          onClick={alternarLetraGrande}
        >
          Letra grande
        </button>
      </div>

      {!persiste ? (
        <p className="tv1-aviso tv1-aviso--pagina" role="status">
          Tu navegador no permite guardar datos: puedes usar TutorIA, pero tu avance no se guardará
          al cerrar la página.
        </p>
      ) : null}

      <div className="tv1-banda">
        <div className="tv1-banda__in tv1-banda__in--angosto">
          <Diagnostico alEmpezar={empezar} />
        </div>
      </div>

      {respuestas && ruta ? (
        <>
          <RutaPlan
            ruta={ruta}
            familia={respuestas[0]}
            objetivo={respuestas[2]}
            hechas={estado.hechas}
            hoy={hoy}
            alAbrir={abrirCapsula}
          />
          {capsula}
          <MisRetos familia={respuestas[0]} />
        </>
      ) : null}
    </div>
  );
}
