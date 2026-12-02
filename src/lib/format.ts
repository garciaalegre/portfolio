import type { ProjectStatus } from '@/data/types';
import type { Lang } from '@/i18n';
import { UI_TEXT } from '@/i18n/ui';

/** "2024-06" → "jun 2024" / "Jun 2024" */
export function formatMonth(value: string, lang: Lang): string {
  const [year, month] = value.split('-').map(Number);
  if (!month) return String(year);
  return `${UI_TEXT[lang].months[month - 1]} ${year}`;
}

/** Rango legible: "jun 2024 – sept 2024", "sept 2022 – actualidad" o "… – jul 2027 (previsto)" */
export function formatRange(start: string, end: string | null, lang: Lang, expected = false): string {
  const t = UI_TEXT[lang];
  const to = end ? formatMonth(end, lang) + (expected ? ` (${t.expected})` : '') : t.present;
  return `${formatMonth(start, lang)} – ${to}`;
}

export const statusLabel = (status: ProjectStatus, lang: Lang) => UI_TEXT[lang].status[status];
