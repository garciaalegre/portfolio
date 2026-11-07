/**
 * Idiomas del sitio. Español en la raíz (/, /cv) e inglés bajo /en.
 *
 * Los datos se escriben una sola vez: los textos que cambian de idioma se
 * ponen como `{ es: '…', en: '…' }` y el resto (fechas, niveles, colores,
 * nombres como "Docker") como valor normal. `localize()` elige el idioma.
 */
export const LANGS = ['es', 'en'] as const;
export type Lang = (typeof LANGS)[number];
export const DEFAULT_LANG: Lang = 'es';

export interface Tr {
  es: string;
  en: string;
}

/** Igual que T, pero cada texto libre puede ser un `Tr`. Las uniones literales (p. ej. el estado) no. */
export type Localized<T> = T extends string
  ? string extends T
    ? string | Tr
    : T
  : T extends (infer U)[]
    ? Localized<U>[]
    : T extends object
      ? { [K in keyof T]: Localized<T[K]> }
      : T;

function isTr(value: unknown): value is Tr {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return false;
  const keys = Object.keys(value);
  return keys.length === 2 && 'es' in value && 'en' in value;
}

export function localize<T>(value: Localized<T>, lang: Lang): T {
  const walk = (v: unknown): unknown => {
    if (isTr(v)) return v[lang];
    if (Array.isArray(v)) return v.map(walk);
    if (v && typeof v === 'object') return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, walk(x)]));
    return v;
  };
  return walk(value) as T;
}

/** Rutas de cada página en cada idioma. */
export const ROUTES = {
  home: { es: '/', en: '/en/' },
  cv: { es: '/cv/', en: '/en/cv/' },
} as const satisfies Record<string, Record<Lang, string>>;

export type Route = keyof typeof ROUTES;

export const otherLang = (lang: Lang): Lang => (lang === 'es' ? 'en' : 'es');

export const LOCALE: Record<Lang, string> = { es: 'es_ES', en: 'en_GB' };
