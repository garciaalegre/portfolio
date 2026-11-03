const MONTHS = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sept', 'oct', 'nov', 'dic'];

/** "2024-06" → "jun 2024" */
export function formatMonth(value: string): string {
  const [year, month] = value.split('-').map(Number);
  if (!month) return String(year);
  return `${MONTHS[month - 1]} ${year}`;
}

/** Rango legible: "jun 2024 – sept 2024" o "sept 2022 – actualidad" */
export function formatRange(start: string, end: string | null): string {
  return `${formatMonth(start)} – ${end ? formatMonth(end) : 'actualidad'}`;
}

export const STATUS_LABEL = {
  publicado: 'Publicado',
  'en-progreso': 'En progreso',
  planeado: 'Planeado',
} as const;
