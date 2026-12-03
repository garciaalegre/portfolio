import { Html } from '@react-three/drei';
import { type ThreeEvent, useFrame } from '@react-three/fiber';
import { easing } from 'maath';
import { useMemo, useRef, useState } from 'react';
import { type Group, type Mesh, MeshBasicMaterial, Vector3 } from 'three';
import { OVERVIEW } from '@/data/tour';
import { Ball, Capsule, Cyl, Toon } from '../materials';
import { invalidateShadows } from '../shadows';
import { useRoom } from '../store';
import { useT } from '../ui/useT';

const BODY = '#fff3e6';
const ACCENT = '#ff8a65';
const EYE = '#6ff7ff';

const target = new Vector3();
const lastPos = new Vector3();
const vel = new Vector3();

/**
 * Bit, el robot guía. Vuela hasta la estación activa, flota, se inclina
 * al moverse, mira a la cámara, parpadea y "habla" con la boca LED.
 * Al hacerle clic ofrece ayuda (menú del diálogo).
 */
export function Robot() {
  const root = useRef<Group>(null);
  const bob = useRef<Group>(null);
  const eyes = useRef<Group>(null);
  const mouth = useRef<Mesh>(null);
  const shadow = useRef<Mesh>(null);
  const flame = useRef<Mesh>(null);
  const nextBlink = useRef(1.5);
  const [hovered, setHovered] = useState(false);
  const t = useT();
  // Aviso la primera visita, hasta que se le hace clic (no durante la portada)
  const showHint = useRoom((s) => s.robotHint && s.mode !== 'intro');

  const antennaMat = useMemo(() => new MeshBasicMaterial({ color: ACCENT, toneMapped: false }), []);
  const eyeMat = useMemo(() => new MeshBasicMaterial({ color: EYE, toneMapped: false }), []);

  useFrame((state, dt) => {
    const g = root.current;
    if (!g) return;
    const t = state.clock.elapsedTime;
    const { stationId, stations, talking } = useRoom.getState();
    const station = stations.find((s) => s.id === stationId);
    target.set(...(station ? station.robot : OVERVIEW.robot));

    lastPos.copy(g.position);
    easing.damp3(g.position, target, 0.55, dt);
    vel.subVectors(g.position, lastPos).divideScalar(Math.max(dt, 1e-3));
    if (vel.lengthSq() > 0.0025) invalidateShadows();

    // Mira hacia la cámara (solo giro horizontal) y se inclina según la velocidad
    const cam = state.camera.position;
    const yaw = Math.atan2(cam.x - g.position.x, cam.z - g.position.z);
    easing.dampAngle(g.rotation, 'y', yaw, 0.25, dt);
    if (bob.current) {
      const s = hovered ? 1.12 : 1;
      easing.damp3(bob.current.scale, [s, s, s], 0.12, dt);
      bob.current.position.y = Math.sin(t * 2.2) * 0.09;
      easing.damp(bob.current.rotation, 'x', Math.min(Math.max(vel.length() * 0.06, 0), 0.45), 0.2, dt);
      easing.damp(bob.current.rotation, 'z', Math.sin(t * 1.3) * 0.06, 0.3, dt);
    }

    if (eyes.current) {
      if (t > nextBlink.current) nextBlink.current = t + 2 + Math.random() * 3;
      const blinking = nextBlink.current - t > 1.85 && nextBlink.current - t < 2;
      eyes.current.scale.y = blinking ? 0.15 : 1;
    }
    if (mouth.current) {
      const open = talking ? 0.4 + Math.abs(Math.sin(t * 18)) * 0.9 : 0.3;
      easing.damp(mouth.current.scale, 'y', open, 0.05, dt);
    }
    antennaMat.color.setHSL(0.04, 1, 0.6 + Math.sin(t * 4) * 0.12);
    if (flame.current) flame.current.scale.setScalar(0.85 + Math.sin(t * 30) * 0.15);
    if (shadow.current) {
      shadow.current.position.set(g.position.x, 0.03, g.position.z);
      const s = 1.2 - Math.min(g.position.y, 4) * 0.12;
      shadow.current.scale.setScalar(s);
    }
  });

  const onOver = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    if (useRoom.getState().mode === 'intro') return;
    setHovered(true);
    document.body.style.cursor = 'pointer';
  };
  const onOut = () => {
    setHovered(false);
    document.body.style.cursor = '';
  };
  const onClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    useRoom.getState().askRobot();
  };

  return (
    <>
      <mesh ref={shadow} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.45, 24]} />
        <meshBasicMaterial color="#2a1730" transparent opacity={0.22} depthWrite={false} />
      </mesh>

      <group ref={root} position={OVERVIEW.robot} scale={0.85}>
        {(hovered || showHint) && (
          <Html position={[0, 1, 0]} center zIndexRange={[20, 10]} style={{ pointerEvents: 'none' }}>
            <div className={hovered ? 'hotspot-label' : 'hotspot-label robot-hint'}>
              {hovered ? t.robotHover : t.robotHint}
            </div>
          </Html>
        )}
        <group ref={bob} onPointerOver={onOver} onPointerOut={onOut} onClick={onClick}>
          {/* Zona de clic más grande que el robot: es pequeño visto desde lejos */}
          <mesh>
            <sphereGeometry args={[0.75, 12, 8]} />
            <meshBasicMaterial transparent opacity={0} depthWrite={false} />
          </mesh>
          {/* Cuerpo */}
          <Ball r={0.42} scale={[1, 0.92, 1]} color={BODY} segments={32} />
          <Cyl args={[0.43, 0.43, 0.06, 32]} position={[0, -0.08, 0]} color={ACCENT} outline={0.012} />

          {/* Pantalla de la cara */}
          <mesh position={[0, 0.06, 0.2]} scale={[1, 0.72, 0.55]}>
            <sphereGeometry args={[0.32, 32, 24]} />
            <Toon color="#1c1530" />
          </mesh>
          <group ref={eyes} position={[0, 0.1, 0.375]}>
            {[-0.11, 0.11].map((x) => (
              <mesh key={x} position={[x, 0, 0]} material={eyeMat}>
                <capsuleGeometry args={[0.035, 0.06, 4, 8]} />
              </mesh>
            ))}
          </group>
          <mesh ref={mouth} position={[0, -0.03, 0.37]} material={eyeMat}>
            <boxGeometry args={[0.09, 0.04, 0.02]} />
          </mesh>

          {/* Orejas-altavoz */}
          {[-0.43, 0.43].map((x) => (
            <Cyl
              key={x}
              args={[0.11, 0.11, 0.08]}
              position={[x, 0.05, 0]}
              rotation={[0, 0, Math.PI / 2]}
              color={ACCENT}
            />
          ))}

          {/* Antena */}
          <Cyl args={[0.015, 0.015, 0.22]} position={[0, 0.48, 0]} color="#6b6378" outline={0.008} />
          <mesh position={[0, 0.62, 0]} material={antennaMat}>
            <sphereGeometry args={[0.06, 16, 12]} />
          </mesh>

          {/* Bracitos */}
          {[-1, 1].map((side) => (
            <Capsule
              key={side}
              r={0.06}
              length={0.16}
              position={[side * 0.47, -0.18, 0.05]}
              rotation={[0.3, 0, side * 0.5]}
              color={BODY}
            />
          ))}

          {/* Propulsor */}
          <Cyl args={[0.14, 0.09, 0.12]} position={[0, -0.42, 0]} color="#6b6378" />
          <mesh ref={flame} position={[0, -0.58, 0]} rotation={[Math.PI, 0, 0]}>
            <coneGeometry args={[0.08, 0.22, 12]} />
            <meshBasicMaterial color="#ffc46b" toneMapped={false} transparent opacity={0.85} />
          </mesh>
        </group>
      </group>
    </>
  );
}
