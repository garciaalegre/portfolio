import { create } from 'zustand';
import type { Station, StationId } from '@/data/tour';
import { DEFAULT_LANG, type Lang } from '@/i18n';
import { UI_TEXT } from '@/i18n/ui';

/**
 * intro    → portada HTML encima, cámara general
 * greeting → el robot saluda y ofrece el tour
 * tour     → recorrido guiado por las estaciones en orden
 * explore  → el visitante hace clic donde quiera
 */
export type Mode = 'intro' | 'greeting' | 'tour' | 'explore';

const SOUND_KEY = 'room:sound';
const HINT_KEY = 'room:robot-hint';

function readPref(key: string) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function writePref(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Sin almacenamiento: la preferencia dura lo que la visita
  }
}

interface RoomState {
  lang: Lang;
  mode: Mode;
  stations: Station[];
  stationId: StationId | null;
  /** Líneas que está diciendo el robot ahora mismo */
  lines: string[];
  lineIndex: number;
  /** El robot muestra su menú de ayuda (al hacerle clic) */
  menu: boolean;
  panel: StationId | null;
  hovered: StationId | null;
  talking: boolean;
  /** Música y murmullo del robot */
  sound: boolean;
  /** Aviso "¡Haz clic en mí!" sobre el robot hasta la primera vez que se le pulsa */
  robotHint: boolean;

  init: (stations: Station[], lang: Lang) => void;
  setMode: (mode: Mode) => void;
  say: (lines: string[]) => void;
  nextLine: () => boolean;
  goTo: (id: StationId | null, mode?: Mode) => void;
  nextStation: () => void;
  prevStation: () => void;
  /** Un paso atrás: cierra la ficha o vuelve a la vista general */
  back: () => void;
  askRobot: () => void;
  openPanel: (id: StationId | null) => void;
  setHovered: (id: StationId | null) => void;
  setTalking: (talking: boolean) => void;
  toggleSound: () => void;
}

export const useRoom = create<RoomState>((set, get) => ({
  lang: DEFAULT_LANG,
  mode: 'intro',
  stations: [],
  stationId: null,
  lines: [],
  lineIndex: 0,
  menu: false,
  panel: null,
  hovered: null,
  talking: false,
  sound: readPref(SOUND_KEY) === 'on',
  robotHint: readPref(HINT_KEY) !== 'seen',

  init: (stations, lang) => set({ stations, lang }),
  setMode: (mode) => set({ mode }),
  say: (lines) => set({ lines, lineIndex: 0, menu: false }),
  nextLine: () => {
    const { lineIndex, lines } = get();
    if (lineIndex < lines.length - 1) {
      set({ lineIndex: lineIndex + 1 });
      return true;
    }
    return false;
  },
  goTo: (id, mode) => {
    const station = get().stations.find((s) => s.id === id);
    set({
      stationId: id,
      mode: mode ?? get().mode,
      lines: station ? station.lines : mode === 'explore' ? [UI_TEXT[get().lang].exploreHint] : [],
      lineIndex: 0,
      menu: false,
      panel: null,
    });
  },
  nextStation: () => {
    const { stations, stationId } = get();
    const index = stations.findIndex((s) => s.id === stationId);
    const next = stations[index + 1];
    if (next) {
      get().goTo(next.id, 'tour');
    } else {
      set({
        mode: 'explore',
        stationId: null,
        panel: null,
        menu: false,
        lines: [UI_TEXT[get().lang].tourEnd, UI_TEXT[get().lang].exploreHint],
        lineIndex: 0,
      });
    }
  },
  prevStation: () => {
    const { stations, stationId } = get();
    const prev = stations[stations.findIndex((s) => s.id === stationId) - 1];
    if (prev) get().goTo(prev.id, 'tour');
  },
  back: () => {
    const { panel, stationId, mode } = get();
    if (panel) set({ panel: null });
    else if (stationId || mode === 'tour') get().goTo(null, 'explore');
  },
  askRobot: () => {
    if (get().mode === 'intro') return;
    if (get().robotHint) writePref(HINT_KEY, 'seen');
    set({ lines: [UI_TEXT[get().lang].helpQuestion], lineIndex: 0, menu: true, panel: null, robotHint: false });
  },
  openPanel: (panel) => set({ panel }),
  setHovered: (hovered) => set({ hovered }),
  setTalking: (talking) => set({ talking }),
  toggleSound: () => {
    const sound = !get().sound;
    writePref(SOUND_KEY, sound ? 'on' : 'off');
    set({ sound });
  },
}));
