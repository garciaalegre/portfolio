import { useMemo } from 'react';
import { BufferGeometry, DoubleSide, Float32BufferAttribute, Vector3 } from 'three';
import { Toon } from '../materials';

/**
 * Pelo sencillo tipo "casco" con flequillo ondulado: un casquete pegado a la
 * cabeza (radio `headR`, escala `headScale`) cuyo borde delantero forma ondas
 * redondeadas, como en un icono cartoon. Por los lados deja las orejas libres
 * y por detrás baja hasta la nuca.
 */

/** Dirección en la esfera: `a` = acimut (0 = de frente), `t` = ángulo desde arriba. */
const dir = (a: number, t: number) => new Vector3(Math.sin(a) * Math.sin(t), Math.cos(t), Math.cos(a) * Math.sin(t));

/** Flequillo: altura base, profundidad de las ondas y cuántas caben. */
const FRINGE_TOP = 0.86;
const FRINGE_WAVE = 0.24;
const FRINGE_FREQ = 2.6;
/** Hasta dónde llega el flequillo (acimut): termina en un pico para enlazar sin saltos con los lados. */
const FRINGE_END = Math.PI / FRINGE_FREQ;
const SIDE = 1.35; // por encima de las orejas
const BACK = 1.62; // nuca

const smooth = (k: number) => (1 - Math.cos(Math.min(Math.max(k, 0), 1) * Math.PI)) / 2;

/** Ángulo (desde arriba) hasta el que baja el pelo según el acimut. */
function hairline(a: number) {
  const x = Math.abs(a);
  // Ondas: |sin| deja dos lóbulos redondeados hacia abajo y un pico hacia arriba en el centro
  if (x <= FRINGE_END) return FRINGE_TOP + FRINGE_WAVE * Math.abs(Math.sin(FRINGE_FREQ * x));
  const side = 1.6;
  if (x <= side) return FRINGE_TOP + (SIDE - FRINGE_TOP) * smooth((x - FRINGE_END) / (side - FRINGE_END));
  return SIDE + (BACK - SIDE) * smooth((x - side) / (Math.PI - side));
}

function capGeometry(radius: number) {
  const rows = 24;
  const cols = 128;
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

export function Hair({ color, headR, headScale }: { color: string; headR: number; headScale: [number, number, number] }) {
  const cap = useMemo(() => capGeometry(headR + 0.018), [headR]);
  return (
    <mesh geometry={cap} scale={headScale} castShadow>
      {/* Doble cara: por el borde se ve pelo por dentro, nunca un hueco */}
      <Toon color={color} side={DoubleSide} />
    </mesh>
  );
}
