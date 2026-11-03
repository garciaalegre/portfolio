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

interface RoomState {
  mode: Mode;
  stations: Station[];
  stationId: StationId | null;
  /** Líneas que está diciendo el robot ahora mismo */
  lines: string[];
  lineIndex: number;
  panel: StationId | null;
  hovered: StationId | null;
  talking: boolean;
  voice: boolean;

  init: (stations: Station[]) => void;
  setMode: (mode: Mode) => void;
  say: (lines: string[]) => void;
  nextLine: () => boolean;
  goTo: (id: StationId | null, mode?: Mode) => void;
  nextStation: () => void;
  openPanel: (id: StationId | null) => void;
  setHovered: (id: StationId | null) => void;
  setTalking: (talking: boolean) => void;
  toggleVoice: () => void;
}

export const useRoom = create<RoomState>((set, get) => ({
  mode: 'intro',
  stations: [],
  stationId: null,
  lines: [],
  lineIndex: 0,
  panel: null,
  hovered: null,
  talking: false,
  voice: false,

  init: (stations) => set({ stations }),
  setMode: (mode) => set({ mode }),
  say: (lines) => set({ lines, lineIndex: 0 }),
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
        lines: ['¡Fin del tour! Gracias por la visita.', EXPLORE_HINT],
        lineIndex: 0,
      });
    }
  },
  openPanel: (panel) => set({ panel }),
  setHovered: (hovered) => set({ hovered }),
  setTalking: (talking) => set({ talking }),
  toggleVoice: () => set((s) => ({ voice: !s.voice })),
}));
