import { Outlines } from '@react-three/drei';
import { type ThreeElements, useFrame } from '@react-three/fiber';
import { easing } from 'maath';
import { useRef } from 'react';
import { DataTexture, type Group, NearestFilter, RedFormat } from 'three';
import type { AvatarLook } from '@/data/types';
import { Ball, Capsule, INK, RBox, Toon } from '../materials';
import { invalidateShadows } from '../shadows';
import { useRoom } from '../store';

/**
 * Rampa de solo dos tonos muy cercanos para la piel: con la de 4 tonos del resto
 * de la escena la cara se partía en franjas de colores distintos.
 */
const skinRamp = (() => {
  const tex = new DataTexture(new Uint8Array([222, 255]), 2, 1, RedFormat);
  tex.minFilter = NearestFilter;
  tex.magFilter = NearestFilter;
  tex.generateMipmaps = false;
  tex.needsUpdate = true;
  return tex;
})();

/** Forma de la cabeza (una esfera algo achatada); el pelo usa la misma para ir pegado. */
const HEAD_R = 0.42;
const HEAD_SCALE: [number, number, number] = [1, 0.94, 0.95];

/** Esfera de piel: mismo tono en cara, orejas y manos, y sin recibir sombras (evita franjas). */
function Skin({ r, color, outline = 0.012, ...rest }: { r: number; color: string; outline?: number } & Omit<ThreeElements['mesh'], 'ref'>) {
  return (
    <mesh castShadow {...rest}>
      <sphereGeometry args={[r, 32, 24]} />
      <meshToonMaterial color={color} gradientMap={skinRamp} />
      {outline > 0 && <Outlines thickness={outline} color={INK} />}
    </mesh>
  );
}

/**
 * Tu versión cartoon (estilo chibi: cabeza grande, cuerpo pequeño).
 * Los colores salen de `profile.avatar`. Si algún día haces un modelo en
 * Blender, sustituye este componente por un <primitive> con tu .glb.
 */
export function Avatar({ look }: { look: AvatarLook }) {
  const body = useRef<Group>(null);
  const head = useRef<Group>(null);
  const waveArm = useRef<Group>(null);
  const otherArm = useRef<Group>(null);
  const eyes = useRef<Group>(null);
  const nextBlink = useRef(2);

  useFrame((state, dt) => {
    const t = state.clock.elapsedTime;
    const { stationId, hovered, mode } = useRoom.getState();
    const waving = stationId === 'about' || hovered === 'about' || mode === 'greeting';

    if (body.current) body.current.scale.y = 1 + Math.sin(t * 2) * 0.012;
    if (head.current) {
      head.current.rotation.z = Math.sin(t * 0.9) * 0.05;
      head.current.rotation.x = waving ? -0.08 : Math.sin(t * 0.6) * 0.03;
    }
    if (waveArm.current) {
      // El brazo izquierdo (-x) se abre hacia fuera con rotaciones negativas
      const target = waving ? -2.55 - Math.sin(t * 9) * 0.35 : -0.12;
      easing.damp(waveArm.current.rotation, 'z', target, 0.15, dt);
      if (waving || Math.abs(waveArm.current.rotation.z - target) > 0.01) invalidateShadows();
    }
    if (otherArm.current) otherArm.current.rotation.z = 0.12 + Math.sin(t * 2) * 0.03;

    // Parpadeo cada pocos segundos
    if (eyes.current) {
      if (t > nextBlink.current) nextBlink.current = t + 2.5 + Math.random() * 2.5;
      const blinking = nextBlink.current - t > 2.35 && nextBlink.current - t < 2.5;
      eyes.current.scale.y = blinking ? 0.1 : 1;
    }
  });

  return (
    <group>
      {/* Sombra de contacto falsa */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
        <circleGeometry args={[0.45, 24]} />
        <meshBasicMaterial color="#2a1730" transparent opacity={0.25} depthWrite={false} />
      </mesh>

      {/* Zapatillas y piernas */}
      {[-0.15, 0.15].map((x) => (
        <group key={x}>
          <RBox args={[0.22, 0.13, 0.34]} position={[x, 0.065, 0.04]} color={look.shoes} radius={0.05} />
          <Capsule r={0.11} length={0.35} position={[x, 0.38, 0]} color={look.pants} />
        </group>
      ))}

      <group ref={body} position={[0, 0.6, 0]}>
        {/* Sudadera */}
        <Capsule r={0.3} length={0.32} position={[0, 0.32, 0]} scale={[1, 1, 0.82]} color={look.hoodie} />
        <Ball r={0.23} position={[0, 0.58, -0.18]} scale={[1.2, 0.6, 0.8]} color={look.hoodie} outline={0.015} />
        <RBox args={[0.34, 0.14, 0.04]} position={[0, 0.18, 0.25]} color={look.hoodie} radius={0.03} outline={0.012} />
        {[-0.07, 0.07].map((x) => (
          <mesh key={x} position={[x, 0.46, 0.25]}>
            <cylinderGeometry args={[0.012, 0.012, 0.16, 6]} />
            <meshBasicMaterial color="#f4f1de" />
          </mesh>
        ))}

        {/* Brazos: pivotan en el hombro */}
        <group ref={waveArm} position={[-0.33, 0.56, 0]}>
          <Capsule r={0.085} length={0.3} position={[0, -0.22, 0]} color={look.hoodie} />
          <Skin r={0.09} position={[0, -0.44, 0]} color={look.skin} />
        </group>
        <group ref={otherArm} position={[0.33, 0.56, 0]}>
          <Capsule r={0.085} length={0.3} position={[0, -0.22, 0]} color={look.hoodie} />
          <Skin r={0.09} position={[0, -0.44, 0]} color={look.skin} />
        </group>

        {/* Cabeza */}
        <group ref={head} position={[0, 1.05, 0]}>
          <Skin r={HEAD_R} scale={HEAD_SCALE} color={look.skin} outline={0.015} />
          <Skin r={0.08} position={[-0.41, -0.02, 0]} color={look.skin} />
          <Skin r={0.08} position={[0.41, -0.02, 0]} color={look.skin} />

          {/*
            Pelo corto pegado al cráneo: un casquete con la misma forma que la cabeza,
            apenas 2-3 cm más grande, inclinado hacia atrás para que deje la frente
            libre delante y baje hasta la nuca detrás. Encima, una capa más fina
            inclinada hacia delante da algo de volumen al flequillo.
          */}
          <mesh scale={HEAD_SCALE} rotation={[-0.6, 0, 0]}>
            <sphereGeometry args={[HEAD_R + 0.028, 40, 28, 0, Math.PI * 2, 0, 1.32]} />
            <Toon color={look.hair} />
          </mesh>
          {/* Patillas cortas delante de las orejas */}
          {[-1, 1].map((side) => (
            <mesh key={side} position={[side * 0.4, 0.05, 0.1]} rotation={[0, side * 0.35, 0]} scale={[0.35, 1.2, 0.75]}>
              <sphereGeometry args={[0.06, 12, 10]} />
              <Toon color={look.hair} />
            </mesh>
          ))}
          <mesh scale={HEAD_SCALE} rotation={[0.32, 0, 0]}>
            <sphereGeometry args={[HEAD_R + 0.045, 40, 20, 0, Math.PI * 2, 0, 0.78]} />
            <Toon color={look.hair} />
          </mesh>

          {/* Cejas pobladas */}
          {[-0.14, 0.14].map((x) => (
            <mesh key={x} position={[x, 0.155, 0.385]} rotation={[-0.25, 0, x > 0 ? -0.12 : 0.12]}>
              <boxGeometry args={[0.13, 0.032, 0.03]} />
              <meshBasicMaterial color={look.hair} />
            </mesh>
          ))}

          {/* Cara */}
          <group ref={eyes} position={[0, 0.02, 0]}>
            {[-0.14, 0.14].map((x) => (
              <group key={x} position={[x, 0, 0.37]}>
                <mesh scale={[1, 1.35, 0.6]}>
                  <sphereGeometry args={[0.055, 16, 12]} />
                  <meshBasicMaterial color={INK} />
                </mesh>
                <mesh position={[0.018, 0.025, 0.03]}>
                  <sphereGeometry args={[0.018, 8, 6]} />
                  <meshBasicMaterial color="#ffffff" />
                </mesh>
              </group>
            ))}
          </group>
          {[-0.25, 0.25].map((x) => (
            <mesh key={x} position={[x, -0.11, 0.32]} rotation={[0, x * 1.6, 0]}>
              <circleGeometry args={[0.06, 16]} />
              <meshBasicMaterial color="#ff8fa3" transparent opacity={0.6} />
            </mesh>
          ))}
          <mesh position={[0, -0.13, 0.39]} rotation={[0, 0, Math.PI]}>
            <torusGeometry args={[0.055, 0.014, 8, 16, Math.PI]} />
            <meshBasicMaterial color={INK} />
          </mesh>

          {look.glasses && (
            <group position={[0, 0.02, 0.41]}>
              {[-0.14, 0.14].map((x) => (
                <mesh key={x} position={[x, 0, 0]}>
                  <torusGeometry args={[0.1, 0.014, 8, 24]} />
                  <meshBasicMaterial color={INK} />
                </mesh>
              ))}
              {/* Puente y patillas */}
              <mesh position={[0, 0.01, 0]}>
                <boxGeometry args={[0.08, 0.02, 0.02]} />
                <meshBasicMaterial color={INK} />
              </mesh>
              {[-1, 1].map((side) => (
                <mesh key={side} position={[side * 0.335, 0.01, -0.18]} rotation={[0, side * 1.15, 0]}>
                  <boxGeometry args={[0.4, 0.018, 0.018]} />
                  <meshBasicMaterial color={INK} />
                </mesh>
              ))}
            </group>
          )}
        </group>
      </group>
    </group>
  );
}
