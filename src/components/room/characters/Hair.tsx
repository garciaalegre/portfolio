import { useMemo } from "react";
import {
  BufferGeometry,
  DoubleSide,
  Float32BufferAttribute,
  Vector3,
} from "three";
import { Toon } from "../materials";

/**
 * Pelo sencillo tipo "casco" con flequillo ondulado: un casquete pegado a la
 * cabeza (radio `headR`, escala `headScale`) cuyo borde delantero forma ondas
 * redondeadas (tres), como en un icono cartoon. Por los lados deja las orejas libres
 * y por detrás baja hasta la nuca.
 */

/** Dirección en la esfera: `a` = acimut (0 = de frente), `t` = ángulo desde arriba. */
const dir = (a: number, t: number) =>
  new Vector3(
    Math.sin(a) * Math.sin(t),
    Math.cos(t),
    Math.cos(a) * Math.sin(t),
  );

/**
 * Flequillo de tres ondas: lóbulos redondeados en el centro y en ±FRINGE_LOBE,
 * con picos hacia arriba entre ellos. Los lóbulos de los extremos no suben
 * otra vez: se funden con las sienes para que el lateral quede relleno.
 */
const FRINGE_TOP = 0.92; // altura de los picos (justo por encima de las cejas)
const FRINGE_WAVE = 0.2; // cuánto bajan los lóbulos
const FRINGE_LOBE = 0.8; // acimut del lóbulo lateral (el central está en 0)
const TEMPLE = 1.25; // sienes, delante de las orejas
const TEMPLE_AT = 1.4;
const SIDE = 1.2; // sobre las orejas (quedan libres)
const SIDE_AT = 1.8;
const BACK = 1.5; // nuca

const smooth = (k: number) =>
  (1 - Math.cos(Math.min(Math.max(k, 0), 1) * Math.PI)) / 2;
const blend = (x: number, x0: number, x1: number, t0: number, t1: number) =>
  t0 + (t1 - t0) * smooth((x - x0) / (x1 - x0));

/** Ángulo (desde arriba) hasta el que baja el pelo según el acimut. */
function hairline(a: number) {
  const x = Math.abs(a);
  if (x <= FRINGE_LOBE)
    return (
      FRINGE_TOP + FRINGE_WAVE * Math.abs(Math.cos((Math.PI * x) / FRINGE_LOBE))
    );
  if (x <= TEMPLE_AT)
    return blend(x, FRINGE_LOBE, TEMPLE_AT, FRINGE_TOP + FRINGE_WAVE, TEMPLE);
  if (x <= SIDE_AT) return blend(x, TEMPLE_AT, SIDE_AT, TEMPLE, SIDE);
  return blend(x, SIDE_AT, Math.PI, SIDE, BACK);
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
      idx.push(
        at(i, j),
        at(i + 1, j),
        at(i, j + 1),
        at(i + 1, j),
        at(i + 1, j + 1),
        at(i, j + 1),
      );
    }
  }
  const g = new BufferGeometry();
  g.setAttribute("position", new Float32BufferAttribute(pos, 3));
  g.setAttribute("normal", new Float32BufferAttribute(nor, 3));
  g.setIndex(idx);
  return g;
}

export function Hair({
  color,
  headR,
  headScale,
}: {
  color: string;
  headR: number;
  headScale: [number, number, number];
}) {
  const cap = useMemo(() => capGeometry(headR + 0.018), [headR]);
  return (
    <mesh geometry={cap} scale={headScale} castShadow>
      {/* Doble cara: por el borde se ve pelo por dentro, nunca un hueco */}
      <Toon color={color} side={DoubleSide} />
    </mesh>
  );
}
