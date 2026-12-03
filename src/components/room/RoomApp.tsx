import { PerformanceMonitor } from '@react-three/drei';
import { Canvas } from '@react-three/fiber';
import { useEffect, useMemo, useState } from 'react';
import { buildStations, greetingLines } from '@/data/tour';
import type { Profile } from '@/data/types';
import type { Lang } from '@/i18n';
import { roomAudio } from './audio';
import { Scene } from './Scene';
import { useRoom } from './store';
import { DialogBox } from './ui/DialogBox';
import { useReducedMotion } from './ui/hooks';
import { InfoPanel } from './ui/InfoPanel';
import { TopBar } from './ui/TopBar';
import './room.css';

declare global {
  interface Window {
    __roomReady?: boolean;
    __roomEnter?: boolean;
    __roomProgress?: number;
    __roomDeferred?: boolean;
  }
}

/** Avance de la carga (0–1) para la barra de la portada. */
function reportProgress(value: number) {
  if ((window.__roomProgress ?? 0) >= value) return;
  window.__roomProgress = value;
  window.dispatchEvent(new CustomEvent('room:progress', { detail: value }));
}

function hasWebGL() {
  try {
    const canvas = document.createElement('canvas');
    return Boolean(canvas.getContext('webgl2') || canvas.getContext('webgl'));
  } catch {
    return false;
  }
}

/**
 * La habitación 3D (la carga RoomExperience). Se comunica con el HTML estático
 * de la portada (Home.astro) mediante eventos del DOM:
 *   room:progress    → avance de la carga (0–1) para la barra de la portada
 *   room:ready       → la escena ya se ha dibujado; el botón "Entrar" se activa
 *   room:unsupported → no hay WebGL; la portada recomienda el modo CV
 *   room:enter       → el visitante ha pulsado "Entrar"
 */
export default function RoomApp({ data, lang }: { data: Profile; lang: Lang }) {
  const reducedMotion = useReducedMotion();
  const [supported] = useState(hasWebGL);
  const [fontsReady, setFontsReady] = useState(false);
  const [dpr, setDpr] = useState(1.5);
  const isMobile = useMemo(() => window.matchMedia('(max-width: 768px)').matches, []);
  const mode = useRoom((s) => s.mode);
  const sound = useRoom((s) => s.sound);

  useEffect(() => {
    useRoom.getState().init(buildStations(data, lang), lang);
    // El código de la escena ya se ha descargado y ejecutado
    reportProgress(0.5);
  }, [data, lang]);

  useEffect(() => {
    if (!supported) {
      window.dispatchEvent(new Event('room:unsupported'));
      return;
    }
    // Las texturas con texto se dibujan con la fuente del sitio: hay que esperarla
    Promise.race([document.fonts.load('600 20px "Fredoka Variable"'), new Promise((r) => setTimeout(r, 1500))]).finally(
      () => {
        reportProgress(0.7);
        setFontsReady(true);
      },
    );
  }, [supported]);

  useEffect(() => {
    const enter = () => {
      const s = useRoom.getState();
      if (s.mode !== 'intro') return;
      s.setMode('greeting');
      s.say(greetingLines(data, lang));
    };
    if (window.__roomEnter) enter();
    window.addEventListener('room:enter', enter);
    return () => window.removeEventListener('room:enter', enter);
  }, [data, lang]);

  // La música arranca al entrar (gesto del usuario) si el visitante la dejó activada
  useEffect(() => {
    roomAudio.setEnabled(sound && mode !== 'intro');
  }, [sound, mode]);

  // Esc: un paso atrás (cerrar ficha → vista general)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') useRoom.getState().back();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  if (!supported || !fontsReady) return null;

  return (
    <div className="room">
      <Canvas
        className="room-canvas"
        shadows="percentage"
        flat
        dpr={[1, dpr]}
        camera={{ fov: 30, near: 0.5, far: 150, position: [22, 19, 22] }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        onCreated={() => {
          reportProgress(0.9);
          // Dos frames para asegurarnos de que ya hay algo pintado
          requestAnimationFrame(() =>
            requestAnimationFrame(() => {
              reportProgress(1);
              window.__roomReady = true;
              window.dispatchEvent(new Event('room:ready'));
            }),
          );
        }}
        onPointerMissed={() => useRoom.getState().setHovered(null)}
      >
        <PerformanceMonitor onDecline={() => setDpr(1)} onIncline={() => setDpr(2)} />
        <Scene data={data} reducedMotion={reducedMotion} shadowMapSize={isMobile ? 1024 : 2048} />
      </Canvas>

      <TopBar data={data} />
      <DialogBox reducedMotion={reducedMotion} />
      <InfoPanel data={data} />
    </div>
  );
}
