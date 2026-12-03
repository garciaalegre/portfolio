import { Outlines } from '@react-three/drei';
import { DoubleSide } from 'three';
import { INK, Toon } from '../materials';
import { beanieLogoTexture, beanieRibTexture } from '../textures';

/**
 * Gorro de lana: una cúpula algo más grande que la cabeza y una vuelta (el
 * dobladillo) alrededor, con un parche con logo en un lateral. Va un poco
 * echado hacia atrás para que asome el flequillo.
 */
const CUFF_Y = 0.19; // altura del dobladillo
const CUFF_H = 0.13;
const CUFF_R = 0.44;
const LOGO_AT = 0.85; // acimut del parche (0 = de frente, + = su lado izquierdo)

export function Beanie({
  color,
  headR,
  headScale,
}: {
  color: string;
  headR: number;
  headScale: [number, number, number];
}) {
  const logoR = CUFF_R + 0.007;
  return (
    <group rotation={[-0.18, 0, 0]}>
      {/* Cúpula */}
      <mesh scale={headScale} castShadow>
        <sphereGeometry args={[headR + 0.055, 48, 24, 0, Math.PI * 2, 0, 1.15]} />
        <Toon color={color} side={DoubleSide} />
      </mesh>
      {/* Dobladillo */}
      <mesh position={[0, CUFF_Y, 0]} scale={[1, 1, headScale[2]]} castShadow>
        <cylinderGeometry args={[CUFF_R - 0.01, CUFF_R, CUFF_H, 48, 1, true]} />
        <Toon map={beanieRibTexture(color)} side={DoubleSide} />
        <Outlines thickness={0.012} color={INK} />
      </mesh>
      {/* Parche con logo */}
      <mesh
        position={[Math.sin(LOGO_AT) * logoR, CUFF_Y, Math.cos(LOGO_AT) * logoR * headScale[2]]}
        rotation={[0, LOGO_AT, 0]}
      >
        <circleGeometry args={[0.062, 24]} />
        <meshBasicMaterial map={beanieLogoTexture()} transparent />
      </mesh>
    </group>
  );
}
