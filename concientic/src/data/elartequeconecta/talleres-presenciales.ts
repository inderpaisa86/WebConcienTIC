// Agenda de talleres presenciales · El Arte que Conecta
// Fuente: formulario de inscripción (Google Forms). Agenda de diciembre 2026 y enero 2027 (entrega V3.7).
// Para publicar nuevas fechas, edita solo este archivo.

export const FORMULARIO_INSCRIPCION =
  'https://docs.google.com/forms/d/e/1FAIpQLSfKp_aeGPwpa4fF2RzFAuGejDIPZDTm5svUGnof1QmB237SJw/viewform?usp=header';

export const CIUDAD = 'Ibagué';

/** Configuración de visibilidad por región (ver README). */
export const GEO = {
  /** Códigos de región ISO 3166-2 (parte de región) que ven la agenda completa. Tolima = TOL. */
  regionesPermitidas: ['TOL'],
  /** Ciudades (sin tildes, minúsculas) que ven la agenda completa. */
  ciudadesPermitidas: ['ibague'],
  /** Qué ve el resto: 'compacto' = aviso con botón "Ver agenda de Ibagué"; 'oculto' = no se muestra la sección. */
  modoFuera: 'compacto' as 'compacto' | 'oculto',
};

export type Sesion = { fecha: string; horario: string }; // fecha ISO yyyy-mm-dd (hora Colombia)

export type TallerPresencial = {
  id: string;
  nombre: string;
  descripcion: string;
  nivel: 'principiante' | 'intermedio';
  /** Requisito para inscribirse (se muestra en un recuadro bajo la descripción). */
  requisito?: string;
  color: string;
  imagen: string;
  precio: number; // COP
  /** Precio normal, tachado junto al precio de Navidad (COP). */
  precioAnterior?: number;
  /** Etiqueta sobre el precio, p. ej. "🎁 Precio especial · regalo de Navidad". */
  etiquetaPrecio?: string;
  horas: number;
  cerrado: boolean;
  sesiones: Sesion[];
  /** Taller sin fechas todavía (p. ej. "Enero 2027"). Si existe, reemplaza el calendario de sesiones y no caduca. */
  pendiente?: string;
};

export const TALLERES: TallerPresencial[] = [
  {
    id: 'santorini-dic',
    nombre: 'Bolso Santorini',
    descripcion: 'Dos sesiones, 6 horas en total: te llevas tu bolso terminado.',
    nivel: 'principiante',
    color: '#63300e',
    imagen: '/elartequeconecta/assets/talleres/bolso-santorini.webp',
    precio: 180000,
    precioAnterior: 225000,
    etiquetaPrecio: '🎁 Precio especial · regalo de Navidad',
    horas: 6,
    cerrado: false,
    sesiones: [
      { fecha: '2026-12-05', horario: '9:00 a. m. – 12:00 m.' },
      { fecha: '2026-12-12', horario: '9:00 a. m. – 12:00 m.' },
    ],
  },
  {
    id: 'paris',
    nombre: 'Bolso París',
    descripcion: 'Una tarde de 4 horas y te llevas tu bolso completamente terminado.',
    nivel: 'principiante',
    color: '#b9653f',
    imagen: '/elartequeconecta/assets/catalogo/paris-naranja-card.webp',
    precio: 130000,
    precioAnterior: 160000,
    etiquetaPrecio: '🎁 Conserva el precio de 2026',
    horas: 4,
    cerrado: false,
    sesiones: [
      { fecha: '2027-01-22', horario: '2:00 – 6:00 p. m.' },
    ],
  },
  {
    id: 'verona',
    nombre: 'Tula Verona',
    descripcion: '3 sesiones de 4 horas cada una, 12 horas en total, para tejerla con tus propias manos.',
    nivel: 'intermedio',
    requisito: 'Debes haber realizado por lo menos el Bolso Santorini o el Bolso París.',
    color: '#77784e',
    imagen: '/elartequeconecta/assets/talleres/tula-verona.webp',
    precio: 220000,
    precioAnterior: 345000,
    etiquetaPrecio: '🎁 Conserva el precio de 2026',
    horas: 12,
    cerrado: false,
    sesiones: [
      { fecha: '2027-01-16', horario: '2:00 – 6:00 p. m.' },
      { fecha: '2027-01-23', horario: '2:00 – 6:00 p. m.' },
      { fecha: '2027-01-30', horario: '2:00 – 6:00 p. m.' },
    ],
  },
];
