type FilaTiempo = {
  tarea: string;
  /** Rango "antes → con IA", texto literal. */
  rango: string;
  /** Ancho de la barra "con IA" en %, frente a la barra "antes" al 100 %. */
  despues: number;
};

type ComparativaTiemposProps = {
  label: string;
  antes: string;
  despues: string;
  filas: readonly FilaTiempo[];
  /** Nota obligatoria mientras los tiempos estén en validación (spec §18, §25). */
  nota: string;
  className?: string;
};

/** Barras antes/después de los tiempos de referencia. Las barras son decorativas: los rangos van en texto. */
export function ComparativaTiempos({
  label,
  antes,
  despues,
  filas,
  nota,
  className,
}: ComparativaTiemposProps) {
  return (
    <div className={`tiempos${className ? ` ${className}` : ""}`} role="group" aria-label={label}>
      <div className="tiempos__legend">
        <span>
          <i className="tiempos__swatch tiempos__swatch--antes" aria-hidden="true" />
          {antes}
        </span>
        <span>
          <i className="tiempos__swatch tiempos__swatch--despues" aria-hidden="true" />
          {despues}
        </span>
      </div>
      {filas.map((fila) => (
        <div className="tiempos__row" key={fila.tarea}>
          <h4>
            {fila.tarea} <small>{fila.rango}</small>
          </h4>
          <div className="tiempos__track tiempos__track--antes" aria-hidden="true">
            <i style={{ width: "100%" }} />
          </div>
          <div className="tiempos__track tiempos__track--despues" aria-hidden="true">
            <i style={{ width: `${fila.despues}%` }} />
          </div>
        </div>
      ))}
      <p className="tiempos__note">{nota}</p>
    </div>
  );
}
