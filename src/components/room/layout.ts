/**
 * Medidas compartidas de la habitación (unidades ≈ 0,45 m).
 * Suelo: x ∈ [-5, 5], z ∈ [-5, 5]. Pared del fondo en z = -5, pared izquierda en x = -5.
 */
export const ROOM = {
  half: 5,
  height: 4.6,
  wall: 0.3,
  window: { z0: -2.5, z1: 0.1, y0: 1.6, y1: 3.6 },
  door: { z0: 3.1, z1: 4.6, height: 3.0 },
} as const;

/** Posición del sol (entra por la ventana, rasante como al atardecer). */
export const SUN_POSITION: [number, number, number] = [-12, 8, -2];
