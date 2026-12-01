import { enlaceWhatsApp } from "./config";
import type { TarjetaPieza } from "./_datos/tarjetas";

export function IconoRayo() {
  return (
    <svg className="ic-bolt" viewBox="0 0 24 24" width="12" height="12" aria-hidden="true">
      <path
        fill="currentColor"
        d="M12 1.5l2.6 6.6 7 .5-5.4 4.5 1.7 6.9L12 16.2 6.1 20l1.7-6.9L2.4 8.6l7-.5z"
      />
    </svg>
  );
}

export function IconoWhatsApp() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-3.9-4.7-4.1-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.4.6-.4.4c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.4 2.4 1.5.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.7-.1l1.9.9c.3.1.5.2.5.3.1.2.1.7-.1 1.3Z" />
    </svg>
  );
}

type Props = {
  tarjeta: TarjetaPieza;
  oculta: boolean;
  promoActiva: boolean;
  onAbrir: (clave: string) => void;
};

/** Mensaje que se envía por WhatsApp al pedir una pieza desde su tarjeta. */
function mensajePedido(tarjeta: TarjetaPieza): string {
  return `Hola, El Arte que Conecta 👋 Me interesa la pieza ${tarjeta.nombre} con el Descuento por Navidad (${tarjeta.precioAhora}). ¿Me cuentas colores disponibles y tiempo de entrega?`;
}

export function TarjetaPiezaCatalogo({ tarjeta: t, oculta, promoActiva, onAbrir }: Props) {
  return (
    <article className="pc is-promo" style={oculta ? { display: "none" } : undefined}>
      <button
        type="button"
        className="pc-img"
        onClick={() => onAbrir(t.clave)}
        aria-label={`Ver detalles de ${t.nombre}`}
      >
        <img
          src={t.imagen}
          alt={t.alt}
          style={{ objectPosition: t.posicionImagen }}
          loading="lazy"
        />
        <span className="pc-off" title="Descuento por Navidad">
          <IconoRayo />-{t.descuento}%
        </span>
        <span className="pc-view">Ver detalles</span>
      </button>
      <div className="pc-body">
        <h3>
          <button type="button" className="pc-name" onClick={() => onAbrir(t.clave)}>
            {t.nombre}
          </button>
        </h3>
        <div className="pc-foot">
          {promoActiva ? (
            <span className="pc-price promo">
              <span className="pr-row">
                {t.desde && (
                  <>
                    <small className="pr-from">Desde</small>{" "}
                  </>
                )}
                <b className="pr-now">{t.precioAhora}</b>
                <s className="pr-old" aria-label={`Precio normal ${t.precioNormal}`}>
                  {t.precioNormal}
                </s>
              </span>
            </span>
          ) : (
            <span className="pc-price">
              <b className="pr-now">{t.precioNormal}</b>
            </span>
          )}
          <a
            className="pc-wa"
            href={enlaceWhatsApp(mensajePedido(t))}
            target="_blank"
            rel="noopener"
            aria-label={`Pedir ${t.nombre} por WhatsApp`}
            title="Pedir por WhatsApp"
          >
            <IconoWhatsApp />
          </a>
        </div>
        {(t.enStock || t.etiqueta) && (
          <div className="pc-meta">
            {t.enStock && <span className="pc-ok">● Entrega inmediata</span>}
            {t.enStock && t.etiqueta && " · "}
            {t.etiqueta && <span>{t.etiqueta}</span>}
          </div>
        )}
      </div>
    </article>
  );
}
