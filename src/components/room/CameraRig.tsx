import { CameraControls } from '@react-three/drei';
import { useThree } from '@react-three/fiber';
import CameraControlsImpl from 'camera-controls';
import { useEffect, useRef } from 'react';
import { Vector3 } from 'three';
import { OVERVIEW } from '@/data/tour';
import { useRoom } from './store';

const { ACTION } = CameraControlsImpl;
const dir = new Vector3();

/**
 * Lleva la cámara a la estación activa con una transición suave.
 * Compensa pantallas estrechas (alejando la cámara) y desplaza el encuadre
 * para que el objeto no quede tapado por el panel lateral o el diálogo.
 */
export function CameraRig({ reducedMotion }: { reducedMotion: boolean }) {
  const ref = useRef<CameraControls>(null);
  const width = useThree((s) => s.size.width);
  const height = useThree((s) => s.size.height);
  const mode = useRoom((s) => s.mode);
  const stationId = useRoom((s) => s.stationId);
  const stations = useRoom((s) => s.stations);
  const panelOpen = useRoom((s) => s.panel !== null);

  useEffect(() => {
    const c = ref.current;
    if (!c) return;
    c.mouseButtons.right = ACTION.NONE;
    c.mouseButtons.middle = ACTION.NONE;
    c.touches.two = ACTION.TOUCH_DOLLY;
    c.touches.three = ACTION.NONE;
  }, []);

  useEffect(() => {
    const c = ref.current;
    if (!c) return;
    const view = stations.find((s) => s.id === stationId) ?? OVERVIEW;
    const aspect = width / height;
    const narrow = aspect < 1;
    const fit = aspect < 1.3 ? Math.min(1.3 / aspect, stationId ? 2.2 : 2.7) : 1;
    const distance = view.distance * fit * (mode === 'intro' ? 1.1 : 1);
    dir
      .set(...view.view)
      .normalize()
      .multiplyScalar(distance);
    const [tx, ty, tz] = view.target;

    c.setLookAt(tx + dir.x, ty + dir.y, tz + dir.z, tx, ty, tz, !reducedMotion);

    // Desplazamiento del encuadre en espacio de pantalla
    const offsetX = panelOpen && !narrow ? distance * 0.11 : 0;
    // En pantallas estrechas la ficha es una hoja inferior: el objeto sube a la franja libre
    const offsetY = narrow && stationId ? distance * (panelOpen ? 0.12 : 0.05) : 0;
    c.setFocalOffset(offsetX, offsetY, 0, !reducedMotion);
  }, [stationId, mode, width, height, stations, panelOpen, reducedMotion]);

  return (
    <CameraControls
      ref={ref}
      makeDefault
      enabled={mode !== 'intro'}
      smoothTime={reducedMotion ? 0.05 : 0.7}
      minPolarAngle={0.3}
      maxPolarAngle={1.42}
      minAzimuthAngle={-0.1}
      maxAzimuthAngle={Math.PI / 2 + 0.1}
      minDistance={3}
      maxDistance={50}
      dollySpeed={0.6}
    />
  );
}
