import { UI_TEXT } from '@/i18n/ui';
import { useRoom } from '../store';

/** Textos de la interfaz en el idioma de la página. */
export const useT = () => UI_TEXT[useRoom((s) => s.lang)];
