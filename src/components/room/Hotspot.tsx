import { Html } from '@react-three/drei';
import { type ThreeEvent, useFrame } from '@react-three/fiber';
import { easing } from 'maath';
import { type ReactNode, useRef } from 'react';
import type { Group, Mesh } from 'three';
import type { StationId, Vec3 } from '@/data/tour';
import { invalidateShadows } from './shadows';
import { useRoom } from './store';

interface Props {
  id: StationId;
  /** Dónde aparece la etiqueta y el marcador, relativo al grupo */
  labelAt: Vec3;
  position?: Vec3;
  rotation?: Vec3;
  children: ReactNode;
}

/** Selecciona una estación desde la escena (clic en un objeto). */
export function selectStation(id: StationId) {
  const { mode, goTo, openPanel } = useRoom.getState();
  if (mode === 'intro') return;
  if (mode === 'tour') {
    goTo(id, 'tour');
    return;
  }
  goTo(id, 'explore');
  // En escritorio la ficha se abre al lado; en móvil taparía la escena, así que
  // primero habla el robot y la ficha se abre con "Ver ficha".
  if (window.matchMedia('(min-width: 861px)').matches) openPanel(id);
}

/**
 * Envuelve un objeto de la habitación y lo hace interactivo:
 * hover (crece un poco + etiqueta), clic (el robot va y lo explica)
 * y un marcador flotante que invita a hacer clic en modo exploración.
 */
export function Hotspot({ id, labelAt, position, rotation, children }: Props) {
  const group = useRef<Group>(null);
  const marker = useRef<Mesh>(null);
  const hovered = useRoom((s) => s.hovered === id);
  const active = useRoom((s) => s.stationId === id);
  const showMarker = useRoom((s) => s.mode === 'explore' && s.stationId !== id);
  const label = useRoom((s) => s.stations.find((st) => st.id === id)?.label);

  useFrame((state, dt) => {
    if (group.current) {
      const s = hovered && !active ? 1.035 : 1;
      if (Math.abs(group.current.scale.x - s) > 0.0005) {
        easing.damp3(group.current.scale, [s, s, s], 0.12, dt);
        invalidateShadows();
      } else if (group.current.scale.x !== s) {
        group.current.scale.setScalar(s);
      }
    }
    if (marker.current) {
      const t = state.clock.elapsedTime;
      marker.current.position.y = labelAt[1] + 0.35 + Math.sin(t * 2.4 + labelAt[0]) * 0.08;
      marker.current.rotation.y = t * 1.5;
    }
  });

  const onOver = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    if (useRoom.getState().mode === 'intro') return;
    useRoom.getState().setHovered(id);
    document.body.style.cursor = 'pointer';
  };
  const onOut = () => {
    if (useRoom.getState().hovered === id) useRoom.getState().setHovered(null);
    document.body.style.cursor = '';
  };
  const onClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    selectStation(id);
  };

  return (
    <group position={position} rotation={rotation}>
      <group ref={group} onPointerOver={onOver} onPointerOut={onOut} onClick={onClick}>
        {children}
      </group>
      {showMarker && (
        <mesh ref={marker} position={[labelAt[0], labelAt[1] + 0.35, labelAt[2]]} raycast={() => null}>
          <octahedronGeometry args={[0.13, 0]} />
          <meshBasicMaterial color="#ffd86b" toneMapped={false} />
        </mesh>
      )}
      {hovered && !active && (
        <Html position={labelAt} center zIndexRange={[20, 10]} style={{ pointerEvents: 'none' }}>
          <div className="hotspot-label">{label}</div>
        </Html>
      )}
    </group>
  );
}
