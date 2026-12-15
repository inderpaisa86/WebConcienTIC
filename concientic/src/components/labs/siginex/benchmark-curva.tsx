import { sxBenchmark } from "@/content/siginex";

// Geometría del SVG de la referencia v14 (viewBox 520×230).
const BASE_Y = 180;
const PERCENTILES_X = [160, 260, 360] as const;
const MARCADOR_X = 338;
const CURVA = "M20 180 C 110 178, 170 40, 260 34 C 350 40, 410 178, 500 180";
const ID_RELLENO = "sx-bench-relleno";

/** Curva ilustrativa de distribución del sector con P25, mediana, P75 y "Tu organización". */
export function BenchmarkCurva() {
  const { curva } = sxBenchmark;
  return (
    <div className="sx-chart">
      <h3>
        {curva.titulo} <small>{curva.etiqueta}</small>
      </h3>
      <svg viewBox="0 0 520 230" role="img" aria-label={curva.ariaLabel}>
        <defs>
          <linearGradient id={ID_RELLENO} x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#0077FF" stopOpacity=".35" />
            <stop offset="1" stopColor="#0077FF" stopOpacity="0" />
          </linearGradient>
        </defs>
        <rect x="160" y="20" width="200" height="160" fill="#EAF2FF" rx="8" />
        <path d={`${CURVA} Z`} fill={`url(#${ID_RELLENO})`} />
        <path d={CURVA} fill="none" stroke="#0077FF" strokeWidth="3" />
        <line x1="20" y1={BASE_Y} x2="500" y2={BASE_Y} stroke="#CBD5E1" />
        <g className="sx-chart__ejes" fontSize="12" fill="#64748B" textAnchor="middle">
          {PERCENTILES_X.map((x, indice) => (
            <g key={x}>
              <line x1={x} y1="30" x2={x} y2={BASE_Y} stroke="#94A3B8" strokeDasharray="4 4" />
              <text x={x} y="200">
                {curva.percentiles[indice]}
              </text>
            </g>
          ))}
        </g>
        <line
          x1={MARCADOR_X}
          y1="14"
          x2={MARCADOR_X}
          y2={BASE_Y}
          stroke="#FF7A00"
          strokeWidth="3"
        />
        <circle cx={MARCADOR_X} cy="72" r="8" fill="#FF7A00" stroke="#fff" strokeWidth="3" />
        <rect x="350" y="8" width="150" height="40" rx="12" fill="#0D1B2A" />
        <text
          className="sx-chart__ejes"
          x="425"
          y="25"
          fill="#fff"
          fontSize="12"
          fontWeight="700"
          textAnchor="middle"
        >
          {curva.marcador}
        </text>
        <text
          className="sx-chart__ejes"
          x="425"
          y="41"
          fill="#7FD8FF"
          fontSize="11"
          textAnchor="middle"
        >
          {curva.marcadorValor}
        </text>
      </svg>
      <p className="sx-chart__note">{curva.nota}</p>
    </div>
  );
}
