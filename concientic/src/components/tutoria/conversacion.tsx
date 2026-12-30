"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { familias, guardianes } from "@/lib/tutoria/datos";
import { claveAudio, resolverTexto, textoParcial } from "@/lib/tutoria/ruta";
import type { Capsula, FamiliaId } from "@/lib/tutoria/tipos";
import {
  AVISO_SIN_AZURE,
  buscarVozNavegador,
  detenerVozNavegador,
  hablarConVozNavegador,
  urlAudio,
  type ManifiestoAudio,
} from "@/lib/tutoria/voz";
import { AvatarGuardian } from "./guardianes";
import { usePrefiereMenosMovimiento } from "./use-tutoria";
import "./tutoria-app.css";

const MS_POR_PALABRA = 110;
const MS_ESCRIBIENDO = 350;
const MS_ENTRE_LINEAS_SIN_AUDIO = 900;
const MS_ENTRE_LINEAS_CON_AUDIO = 350;
const MS_ENTRE_ESCENAS = 700;
/** Alto aproximado de la barra de acciones fija abajo, en px. */
const MARGEN_BARRA_ACCIONES = 90;

type Progreso = { n: number; proporcion: number };
type Modo = "silencio" | "voz";

const esperar = (ms: number) => new Promise<void>((resolver) => setTimeout(resolver, ms));

type Props = {
  capsula: Capsula;
  escena: number;
  familia: FamiliaId;
  manifiesto: ManifiestoAudio;
  vocesAzureDelNavegador: boolean;
  /** La persona ya pulsó «Escuchar»: la voz continúa en las escenas siguientes. */
  conVoz: boolean;
  alCambiarVoz: (activa: boolean) => void;
  alAnterior: () => void;
  alSiguiente: () => void;
  alIrAlReto: () => void;
};

/**
 * Una escena de la cápsula: conversación entre el Guardián experto y Detective DQ.
 * El texto aparece al ritmo del audio de Azure; sin audio, palabra por palabra.
 * Usar con `key` por cápsula y escena para reiniciar la animación.
 */
export function Conversacion({
  capsula,
  escena,
  familia,
  manifiesto,
  vocesAzureDelNavegador,
  conVoz,
  alCambiarVoz,
  alAnterior,
  alSiguiente,
  alIrAlReto,
}: Props) {
  const menosMovimiento = usePrefiereMenosMovimiento();
  const datosEscena = capsula.escenas[escena];
  const lineas = datosEscena.lineas;
  const esUltima = escena === capsula.escenas.length - 1;
  const ejemplo = capsula.ejemplos_por_familia[familia];

  const [progreso, setProgreso] = useState<Progreso>(
    menosMovimiento ? { n: lineas.length, proporcion: 1 } : { n: 0, proporcion: 0 },
  );
  const [hablando, setHablando] = useState(false);
  const ficha = useRef({ token: 0, audio: null as HTMLAudioElement | null });
  const dialogo = useRef<HTMLDivElement>(null);

  const textoDe = useCallback(
    (indice: number) => resolverTexto(lineas[indice].texto, ejemplo, familias[familia]),
    [lineas, ejemplo, familia],
  );
  const guardianDe = useCallback(
    (indice: number) => (lineas[indice].habla === "experto" ? capsula.experto : capsula.curioso),
    [lineas, capsula.experto, capsula.curioso],
  );

  const parar = useCallback(() => {
    const actual = ficha.current;
    actual.token += 1;
    actual.audio?.pause();
    actual.audio = null;
    detenerVozNavegador();
  }, []);

  const hayAudioEnEscena = Object.keys(manifiesto).some((clave) =>
    clave.startsWith(`${capsula.id}-${escena}-`),
  );
  const puedeNarrar = hayAudioEnEscena || vocesAzureDelNavegador;

  const escribirLinea = useCallback(
    async (indice: number, vigente: () => boolean) => {
      const texto = textoDe(indice);
      const palabras = texto.split(" ");
      let acumulado = 0;
      for (const palabra of palabras) {
        if (!vigente()) return;
        acumulado += palabra.length + 1;
        setProgreso({ n: indice + 1, proporcion: Math.min(1, (acumulado + 0.01) / texto.length) });
        await esperar(MS_POR_PALABRA);
      }
    },
    [textoDe],
  );

  /** Reproduce el MP3 de Azure sincronizando el texto. Devuelve false si no cargó. */
  const reproducirAudio = useCallback(
    (archivo: string, indice: number, vigente: () => boolean) =>
      new Promise<boolean>((resolver) => {
        const audio = new Audio(urlAudio(archivo));
        ficha.current.audio = audio;
        audio.addEventListener("timeupdate", () => {
          if (vigente() && audio.duration > 0) {
            setProgreso({ n: indice + 1, proporcion: audio.currentTime / audio.duration });
          }
        });
        audio.addEventListener("ended", () => resolver(true));
        audio.addEventListener("error", () => resolver(false));
        audio.play().catch(() => resolver(false));
      }),
    [],
  );

  const ejecutar = useCallback(
    async (modo: Modo, desde: number) => {
      const actual = ficha.current;
      actual.token += 1;
      const mio = actual.token;
      const vigente = () => actual.token === mio;

      await esperar(0);
      if (!vigente()) return;
      setHablando(modo === "voz");

      for (let i = desde; i < lineas.length; i++) {
        if (!vigente()) return;
        setProgreso({ n: i + 1, proporcion: 0 });
        await esperar(MS_ESCRIBIENDO);
        if (!vigente()) return;

        let narrada = false;
        if (modo === "voz") {
          const clave = claveAudio(capsula.id, escena, i, lineas[i].texto, familia);
          const archivo = manifiesto[clave];
          if (archivo) {
            narrada = await reproducirAudio(archivo, i, vigente);
          } else {
            const voz = buscarVozNavegador(guardianes[guardianDe(i)]);
            if (voz) {
              await Promise.all([
                hablarConVozNavegador(textoDe(i), voz),
                escribirLinea(i, vigente),
              ]);
              narrada = true;
            }
          }
        }
        if (!vigente()) return;
        if (!narrada) await escribirLinea(i, vigente);
        if (!vigente()) return;

        setProgreso({ n: i + 1, proporcion: 1 });
        await esperar(modo === "voz" ? MS_ENTRE_LINEAS_CON_AUDIO : MS_ENTRE_LINEAS_SIN_AUDIO);
      }

      if (!vigente()) return;
      setHablando(false);
      if (modo === "voz") {
        await esperar(MS_ENTRE_ESCENAS);
        if (!vigente()) return;
        if (esUltima) alCambiarVoz(false);
        else alSiguiente();
      }
    },
    [
      alCambiarVoz,
      alSiguiente,
      capsula.id,
      escena,
      escribirLinea,
      esUltima,
      familia,
      guardianDe,
      lineas,
      manifiesto,
      reproducirAudio,
      textoDe,
    ],
  );

  // Al entrar a la escena: continúa la voz si ya estaba activa; si no, aparece el texto solo.
  useEffect(() => {
    if (menosMovimiento && !conVoz) return;
    void ejecutar(conVoz && puedeNarrar ? "voz" : "silencio", 0);
    const actual = ficha.current;
    return () => {
      actual.token += 1;
      actual.audio?.pause();
      actual.audio = null;
      detenerVozNavegador();
    };
    // Solo al montar: el padre identifica cada escena con `key`.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const alternarVoz = () => {
    if (hablando) {
      parar();
      setHablando(false);
      alCambiarVoz(false);
      return;
    }
    alCambiarVoz(true);
    void ejecutar("voz", 0);
  };

  const verTodo = () => {
    parar();
    setHablando(false);
    setProgreso({ n: lineas.length, proporcion: 1 });
  };

  // Cuando aparece una línea nueva, la vista la sigue para que no quede tras la barra de acciones.
  useEffect(() => {
    const ultima = dialogo.current?.lastElementChild;
    if (!ultima) return;
    if (ultima.getBoundingClientRect().bottom > window.innerHeight - MARGEN_BARRA_ACCIONES) {
      ultima.scrollIntoView({ block: "end", behavior: menosMovimiento ? "auto" : "smooth" });
    }
  }, [progreso.n, menosMovimiento]);

  const todoVisible = progreso.n >= lineas.length && progreso.proporcion >= 1;
  const escribiendo = !todoVisible && progreso.proporcion === 0;

  return (
    <>
      <div className="tv1-pantalla">
        <span className="tv1-pantalla__rotulo">Conversación · subtítulos</span>
        <p className="tv1-chico">
          Escena {escena + 1} de {capsula.escenas.length} · {guardianes[capsula.experto].nombre}{" "}
          explica, {guardianes[capsula.curioso].nombre} pregunta
        </p>
        <h3 className="tv1-escena-titulo">{datosEscena.titulo}</h3>
        <div ref={dialogo} className="tv1-dialogo" aria-live="polite">
          {lineas.slice(0, progreso.n).map((linea, i) => {
            const id = guardianDe(i);
            const texto = textoDe(i);
            const esActual = i === progreso.n - 1;
            const visible = esActual ? textoParcial(texto, progreso.proporcion) : texto;
            return (
              <div
                key={`${escena}-${i}`}
                className={`tv1-linea tv1-linea--${linea.habla} ${esActual && !todoVisible ? "tv1-linea--activa" : ""}`}
              >
                <AvatarGuardian id={id} />
                <div
                  className="tv1-linea__globo"
                  style={{ "--gc": guardianes[id].color } as CSSProperties}
                >
                  <b>{guardianes[id].nombre}</b>
                  {esActual && visible === "" ? (
                    <span className="tv1-escribiendo" aria-label="Escribiendo">
                      <i />
                      <i />
                      <i />
                    </span>
                  ) : (
                    <span>{visible}</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="tv1-puntos" aria-hidden="true">
        {capsula.escenas.map((e, i) => (
          <i key={e.titulo} className={i <= escena ? "tv1-punto--on" : ""} />
        ))}
      </div>

      {!puedeNarrar ? (
        <p className="tv1-aviso tv1-aviso--movil" role="status">
          {AVISO_SIN_AZURE}
        </p>
      ) : null}

      <div className="tv1-acciones tv1-acciones--barra">
        <button
          type="button"
          className="tv1-btn tv1-btn--sec"
          disabled={escena === 0}
          onClick={alAnterior}
        >
          Anterior
        </button>
        {puedeNarrar ? (
          <button type="button" className="tv1-btn tv1-btn--sec" onClick={alternarVoz}>
            {hablando ? "Detener voz" : "Escuchar"}
          </button>
        ) : null}
        {!todoVisible ? (
          <button type="button" className="tv1-btn tv1-btn--sec" onClick={verTodo}>
            Ver todo
          </button>
        ) : null}
        {esUltima ? (
          <button type="button" className="tv1-btn" onClick={alIrAlReto}>
            Ir al reto
          </button>
        ) : (
          <button type="button" className="tv1-btn" onClick={alSiguiente}>
            Siguiente
          </button>
        )}
      </div>
      {escribiendo ? (
        <span className="tv1-solo-lector" role="status">
          Escribiendo…
        </span>
      ) : null}
    </>
  );
}
