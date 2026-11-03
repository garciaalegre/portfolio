import { create } from 'zustand';
import type { Station, StationId } from '@/data/tour';

/**
 * intro    → portada HTML encima, cámara general
 * greeting → el robot saluda y ofrece el tour
 * tour     → recorrido guiado por las estaciones en orden
 * explore  → el visitante hace clic donde quiera
 */
export type Mode = 'intro' | 'greeting' | 'tour' | 'explore';

const EXPLORE_HINT = 'Explora libremente: haz clic en cualquier objeto marcado con un rombo amarillo.';
const HELP_QUESTION = '¿En qué te ayudo?';

export const CONTROLS_LINES = [
  'Arrastra para girar la habitación y usa la rueda del ratón (o pellizca) para acercarte.',
  'Haz clic en cualquier objeto y te lo explico. Con «← Volver» o la tecla Esc regresas a la vista general.',
  'Si me necesitas, haz clic sobre mí. Y si prefieres leerlo todo seguido, tienes el «Modo CV» arriba a la derecha.',
];

const SOUND_KEY = 'room:sound';

function readSoundPref() {
  try {
    return localStorage.getItem(SOUND_KEY) === 'on';
  } catch {
    return false;
  }
}

interface RoomState {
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

  init: (stations: Station[]) => void;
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
  mode: 'intro',
  stations: [],
  stationId: null,
  lines: [],
  lineIndex: 0,
  menu: false,
  panel: null,
  hovered: null,
  talking: false,
  sound: readSoundPref(),

  init: (stations) => set({ stations }),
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
      lines: station ? station.lines : mode === 'explore' ? [EXPLORE_HINT] : [],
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
        lines: ['¡Fin del tour! Gracias por la visita.', EXPLORE_HINT],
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
    set({ lines: [HELP_QUESTION], lineIndex: 0, menu: true, panel: null });
  },
  openPanel: (panel) => set({ panel }),
  setHovered: (hovered) => set({ hovered }),
  setTalking: (talking) => set({ talking }),
  toggleSound: () => {
    const sound = !get().sound;
    try {
      localStorage.setItem(SOUND_KEY, sound ? 'on' : 'off');
    } catch {
      // Sin almacenamiento: la preferencia dura lo que la visita
    }
    set({ sound });
  },
}));
