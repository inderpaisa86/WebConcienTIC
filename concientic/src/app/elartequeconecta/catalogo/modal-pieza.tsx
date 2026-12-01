import { conNumeroWhatsApp } from "./config";
import { PIEZAS_CATALOGO } from "./_datos/piezas";

export type PiezaAbierta = { clave: string; opcion: number };

type Props = {
  abierta: PiezaAbierta | null;
  promoActiva: boolean;
  onCerrar: () => void;
  onElegirOpcion: (indice: number) => void;
};

/**
 * Cuando la promoción termina, el precio HTML de la pieza u opción se reemplaza por
 * el precio normal, igual que en la referencia V3.7.
 */
function precioVigente(html: string, promoActiva: boolean): string {
  if (promoActiva) return html;
  const normal = html.match(/data-normal="([^"]+)"/);
  return html.includes("promo") && normal
    ? `<span class="pc-price"><b class="pr-now">${normal[1]}</b></span>`
    : html;
}

export function ModalPieza({ abierta, promoActiva, onCerrar, onElegirOpcion }: Props) {
  const pieza = abierta ? PIEZAS_CATALOGO[abierta.clave] : undefined;
  const opciones = pieza?.opciones ?? [];
  const indice = abierta?.opcion ?? 0;
  const opcion = opciones[indice];

  const imagen = opcion?.imagen ?? pieza?.imagen;
  const whatsapp = conNumeroWhatsApp(opcion?.whatsapp ?? pieza?.whatsapp ?? "");
  const precio = precioVigente(opcion?.precio ?? pieza?.precio ?? "", promoActiva);
  const disponibilidad = pieza?.disponibilidad ?? "";
  const entregaInmediata = disponibilidad.includes("inmediata");

  return (
    <div
      className={abierta ? "modal on" : "modal"}
      id="modal"
      onClick={(e) => {
        if (e.target === e.currentTarget) onCerrar();
      }}
    >
      <div className="mbox">
        <button type="button" className="mclose" aria-label="Cerrar" onClick={onCerrar}>
          ×
        </button>
        {pieza && imagen && <img id="mimg" src={imagen} alt={pieza.nombre} />}
        <div className="minfo">
          <span className="pc-cat" id="mcat">
            {pieza?.categoria}
          </span>
          <h3 id="mname">{pieza?.nombre}</h3>
          <p id="mdesc">{pieza?.descripcion}</p>
          <ul id="mlist">
            {pieza?.detalles.map((detalle) => (
              <li key={detalle}>{detalle}</li>
            ))}
          </ul>
          <p className={entregaInmediata ? "ment ok" : "ment"} id="ment">
            {disponibilidad}
          </p>
          <div className="mopts" id="mopts">
            {opciones.map((o, idx) => (
              <button
                key={o.nombre}
                type="button"
                className={idx === indice ? "mopt on" : "mopt"}
                onClick={() => onElegirOpcion(idx)}
              >
                <img alt="" src={o.imagen} />
                <span>{o.nombre}</span>
              </button>
            ))}
          </div>
          <div
            id="mprice"
            style={{ margin: "6px 0 14px" }}
            dangerouslySetInnerHTML={{ __html: precio }}
          />
          <a
            className="btn"
            id="mwa"
            href={whatsapp}
            target="_blank"
            rel="noopener"
            style={{ margin: 0 }}
          >
            Pedir por WhatsApp
          </a>
          <p className="note" style={{ marginTop: 14 }}>
            colores a tu gusto ♥
          </p>
        </div>
      </div>
    </div>
  );
}
