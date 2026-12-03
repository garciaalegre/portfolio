import { useFrame } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import { MeshBasicMaterial } from 'three';
import { Box, Cyl, RBox, Toon } from '../materials';

const RACK = '#2b2838';
const UNIT = '#1e1c26';
const FRONT_X = 0.5; // cara frontal del rack (mira hacia la habitación, +x)
const ROUTER_LEDS: [number, number, number][] = [
  [0.36, 1.7, -0.1],
  [0.36, 1.7, 0],
  [0.36, 1.7, 0.1],
];
const GREEN = ['#3dff8b'];
const SWITCH_COLORS = ['#3dff8b', '#ffb13d'];
const ROUTER_COLORS = ['#3dff8b', '#5bc0ff'];

/** LEDs que parpadean de forma pseudoaleatoria, como tráfico de red. */
function Leds({ positions, colors }: { positions: [number, number, number][]; colors: string[] }) {
  const materials = useMemo(
    () =>
      positions.map(
        (_, i) => new MeshBasicMaterial({ color: colors[i % colors.length], toneMapped: false, transparent: true }),
      ),
    [positions, colors],
  );
  const seeds = useRef(positions.map(() => Math.random() * 10));

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    materials.forEach((m, i) => {
      const s = seeds.current[i];
      const on = Math.sin(t * (3 + s) + s * 7) + Math.sin(t * (7.3 + s)) > -0.3;
      m.opacity = on ? 1 : 0.15;
    });
  });

  return (
    <>
      {positions.map((p, i) => (
        <mesh key={i} position={p} material={materials[i]}>
          <boxGeometry args={[0.02, 0.03, 0.04]} />
        </mesh>
      ))}
    </>
  );
}

/** Lenovo ThinkCentre Tiny: caja negra con el punto rojo característico. */
function ThinkCentre({ y }: { y: number }) {
  return (
    <group position={[0, y, 0]}>
      <RBox args={[0.82, 0.15, 0.72]} color={UNIT} radius={0.02} outline={0.012} />
      <mesh position={[FRONT_X - 0.09 + 0.001, 0, 0.22]} rotation={[0, Math.PI / 2, 0]}>
        <circleGeometry args={[0.025, 12]} />
        <meshBasicMaterial color="#e2231a" toneMapped={false} />
      </mesh>
      <Box args={[0.01, 0.02, 0.2]} position={[FRONT_X - 0.09, 0, -0.1]} color="#55525f" outline={0} />
    </group>
  );
}

export function Homelab() {
  const switchLeds = useMemo(
    () => Array.from({ length: 8 }, (_, i): [number, number, number] => [FRONT_X - 0.07, 1.06, -0.28 + i * 0.08]),
    [],
  );
  const nodeLeds = useMemo(
    () => [0.33, 0.52, 0.71].map((y): [number, number, number] => [FRONT_X - 0.08, y, -0.25]),
    [],
  );

  return (
    <group>
      {/* Bastidor */}
      {[
        [-0.42, -0.42],
        [-0.42, 0.42],
        [0.42, -0.42],
        [0.42, 0.42],
      ].map(([x, z]) => (
        <Box key={`${x}${z}`} args={[0.07, 1.5, 0.07]} position={[x, 0.85, z]} color={RACK} outline={0.012} />
      ))}
      <RBox args={[0.95, 0.08, 0.95]} position={[0, 0.12, 0]} color={RACK} radius={0.02} />
      <RBox args={[0.95, 0.08, 0.95]} position={[0, 1.6, 0]} color={RACK} radius={0.02} />
      {[
        [-0.3, -0.3],
        [-0.3, 0.3],
        [0.3, -0.3],
        [0.3, 0.3],
      ].map(([x, z]) => (
        <Cyl
          key={`w${x}${z}`}
          args={[0.05, 0.05, 0.06]}
          position={[x, 0.04, z]}
          rotation={[Math.PI / 2, 0, 0]}
          color="#111"
          outline={0}
        />
      ))}

      {/* SAI */}
      <RBox args={[0.82, 0.12, 0.72]} position={[0, 0.22, 0]} color="#3d3a4a" radius={0.02} outline={0.012} />
      {/* Tres nodos del clúster */}
      <ThinkCentre y={0.33} />
      <ThinkCentre y={0.52} />
      <ThinkCentre y={0.71} />
      <Leds positions={nodeLeds} colors={GREEN} />

      {/* NAS con discos */}
      <RBox args={[0.82, 0.22, 0.72]} position={[0, 0.9, 0]} color="#d8d4e3" radius={0.02} outline={0.012} />
      {[-0.2, -0.05, 0.1, 0.25].map((z) => (
        <Box key={z} args={[0.01, 0.16, 0.12]} position={[FRONT_X - 0.09, 0.9, z]} color="#9a96a8" outline={0} />
      ))}

      {/* Switch con puertos y cables */}
      <RBox args={[0.82, 0.08, 0.72]} position={[0, 1.06, 0]} color={UNIT} radius={0.015} outline={0.012} />
      <Leds positions={switchLeds} colors={SWITCH_COLORS} />
      {['#5b8de2', '#ffd86b', '#e46a7c', '#7bc47f'].map((c, i) => (
        <mesh key={c} position={[FRONT_X - 0.02, 0.98, -0.26 + i * 0.16]} rotation={[0, 0, Math.PI / 2]}>
          <torusGeometry args={[0.07, 0.012, 6, 16, Math.PI]} />
          <Toon color={c} />
        </mesh>
      ))}

      {/* Router encima con antenas */}
      <RBox args={[0.7, 0.1, 0.5]} position={[0, 1.7, 0]} color="#f4f1de" radius={0.03} />
      {[-0.18, 0.18].map((z) => (
        <Cyl
          key={z}
          args={[0.018, 0.018, 0.42]}
          position={[-0.25, 1.95, z]}
          rotation={[z * 0.8, 0, 0]}
          color={RACK}
          outline={0.01}
        />
      ))}
      <Leds positions={ROUTER_LEDS} colors={ROUTER_COLORS} />
    </group>
  );
}
