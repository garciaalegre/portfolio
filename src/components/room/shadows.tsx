import { useFrame, useThree } from '@react-three/fiber';
import { useEffect } from 'react';

/**
 * Sombras bajo demanda. La habitación es casi estática, así que el mapa de
 * sombras (otra pasada completa de la escena) solo se recalcula cuando algo
 * se mueve: el robot volando, el avatar saludando o un objeto al pasar el ratón.
 */
let pending = 3;

export function invalidateShadows() {
  pending = 2;
}

export function ShadowScheduler() {
  const gl = useThree((s) => s.gl);

  useEffect(() => {
    gl.shadowMap.autoUpdate = false;
    pending = 3;
    return () => {
      gl.shadowMap.autoUpdate = true;
    };
  }, [gl]);

  useFrame(() => {
    gl.shadowMap.needsUpdate = pending > 0;
    if (pending > 0) pending--;
  });

  return null;
}
