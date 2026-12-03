import { Outlines } from '@react-three/drei';
import { useMemo } from 'react';
import { BufferGeometry, DoubleSide, Float32BufferAttribute, Quaternion, Vector3 } from 'three';
import { INK, Toon } from '../materials';

/**
 * Pelo corto con volumen y puntas hacia arriba (tipo "spiky"), pensado para
 * la cabeza del avatar: esfera de radio `headR` escalada con `headScale`.
 *
 * - Una base pegada al cráneo cuyo borde no es un corte recto (eso parecía un
 *   gorro): sube en la frente, baja por las sienes y deja las orejas libres.
 * - Un volumen encima y un puñado de mechones en punta peinados hacia arriba
 *   y un poco hacia un lado.
 */

const UP = new Vector3(0, 1, 0);

/** Dirección en la esfera: `a` = acimut (0 = de frente), `t` = ángulo desde arriba. */
const dir = (a: number, t: number) => new Vector3(Math.sin(a) * Math.sin(t), Math.cos(t), Math.cos(a) * Math.sin(t));

/**
 * Hasta dónde baja el pelo según el acimut (|a|, de frente a la nuca).
 * Frente alta, sienes hasta la altura de los ojos, orejas despejadas y nuca corta.
 */
const HAIRLINE: [number, number][] = [
  [0, 0.98],
  [0.45, 1.02],
  [0.78, 1.5],
  [1.05, 1.46],
  [1.35, 1.2],
  [1.85, 1.2],
  [2.35, 1.5],
  [Math.PI, 1.62],
];

function hairline(a: number) {
  const x = Math.abs(a);
  for (let i = 1; i < HAIRLINE.length; i++) {
    const [a0, t0] = HAIRLINE[i - 1];
    const [a1, t1] = HAIRLINE[i];
    if (x <= a1) {
      const k = (1 - Math.cos(((x - a0) / (a1 - a0)) * Math.PI)) / 2; // suavizado
      return t0 + (t1 - t0) * k;
    }
  }
  return HAIRLINE[HAIRLINE.length - 1][1];
}

/** Casquete con el borde irregular de `hairline`. */
function capGeometry(radius: number) {
  const rows = 24;
  const cols = 96;
  const pos: number[] = [];
  const nor: number[] = [];
  const idx: number[] = [];
  for (let i = 0; i <= rows; i++) {
    for (let j = 0; j <= cols; j++) {
      const a = -Math.PI + (j / cols) * Math.PI * 2;
      const d = dir(a, (i / rows) * hairline(a));
      pos.push(d.x * radius, d.y * radius, d.z * radius);
      nor.push(d.x, d.y, d.z);
    }
  }
  const at = (i: number, j: number) => i * (cols + 1) + j;
  for (let i = 0; i < rows; i++) {
    for (let j = 0; j < cols; j++) {
      idx.push(at(i, j), at(i + 1, j), at(i, j + 1), at(i + 1, j), at(i + 1, j + 1), at(i, j + 1));
    }
  }
  const g = new BufferGeometry();
  g.setAttribute('position', new Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new Float32BufferAttribute(nor, 3));
  g.setIndex(idx);
  return g;
}

/** Mechones: [acimut, ángulo desde arriba, largo, grosor]. */
const SPIKES: [number, number, number, number][] = [
  // Flequillo, de punta hacia arriba
  [-0.42, 0.78, 0.2, 0.085],
  [-0.12, 0.74, 0.24, 0.09],
  [0.2, 0.74, 0.26, 0.09],
  [0.5, 0.8, 0.22, 0.085],
  // Coronilla
  [-0.9, 0.5, 0.24, 0.1],
  [-0.2, 0.35, 0.3, 0.1],
  [0.6, 0.38, 0.3, 0.1],
  [1.4, 0.55, 0.24, 0.1],
  [-1.7, 0.6, 0.2, 0.1],
  [2.3, 0.62, 0.2, 0.1],
  [-2.5, 0.62, 0.18, 0.1],
  [Math.PI, 0.45, 0.2, 0.1],
  // Laterales, más cortos
  [1.15, 0.95, 0.15, 0.08],
  [-1.15, 0.95, 0.14, 0.08],
];

/** Peinado hacia arriba y un poco hacia la derecha (vista de frente). */
const SWEEP = new Vector3(0.42, 0, -0.12);

export function Hair({ color, headR, headScale }: { color: string; headR: number; headScale: [number, number, number] }) {
  const cap = useMemo(() => capGeometry(headR + 0.012), [headR]);

  const spikes = useMemo(() => {
    const scale = new Vector3(...headScale);
    return SPIKES.map(([a, t, baseLen, r]) => {
      const len = baseLen * 1.25;
      const n = dir(a, t);
      const base = n.clone().multiplyScalar(headR).multiply(scale);
      const d = n.clone().multiplyScalar(0.5).add(UP.clone().multiplyScalar(0.8)).add(SWEEP).normalize();
      const embed = 0.07; // la base queda metida en el volumen
      const position = base.add(d.clone().multiplyScalar(len / 2 - embed));
      const quaternion = new Quaternion().setFromUnitVectors(UP, d);
      return { position, quaternion, len, r };
    });
  }, [headR, headScale]);

  return (
    <group>
      <mesh geometry={cap} scale={headScale} castShadow>
        <Toon color={color} side={DoubleSide} />
      </mesh>

      {/* Volumen de arriba */}
      <mesh position={[0.02, 0.27, -0.03]} scale={[1.08, 0.58, 1.06]} castShadow>
        <sphereGeometry args={[0.34, 32, 20]} />
        <Toon color={color} />
        <Outlines thickness={0.012} color={INK} />
      </mesh>

      {spikes.map((s, i) => (
        <mesh key={i} position={s.position} quaternion={s.quaternion} scale={[1, 1, 0.7]} castShadow>
          <coneGeometry args={[s.r, s.len, 10]} />
          <Toon color={color} />
          <Outlines thickness={0.01} color={INK} />
        </mesh>
      ))}
    </group>
  );
}
