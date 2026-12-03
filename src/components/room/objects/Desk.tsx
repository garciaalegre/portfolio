import { Box, Cyl, RBox, Toon } from '../materials';
import { screenTexture } from '../textures';

const WOOD = '#b9774f';
const WOOD_DARK = '#8b5a3c';

function Chair() {
  return (
    <group position={[-1.5, 0, -3.15]} rotation={[0, 0.55, 0]}>
      {[0, 1, 2, 3, 4].map((i) => {
        const a = (i / 5) * Math.PI * 2;
        return (
          <group key={i} rotation={[0, a, 0]}>
            <Box args={[0.08, 0.06, 0.45]} position={[0, 0.1, 0.22]} color="#3a3245" outline={0.012} />
            <mesh position={[0, 0.05, 0.42]} castShadow>
              <sphereGeometry args={[0.05, 10, 8]} />
              <Toon color="#1f1a29" />
            </mesh>
          </group>
        );
      })}
      <Cyl args={[0.05, 0.05, 0.5]} position={[0, 0.38, 0]} color="#6b6378" />
      <RBox args={[0.85, 0.14, 0.82]} position={[0, 0.66, 0]} color="#ff8a65" radius={0.06} />
      <RBox args={[0.82, 0.88, 0.12]} position={[0, 1.2, 0.4]} rotation={[-0.12, 0, 0]} color="#ff8a65" radius={0.06} />
      <Box args={[0.08, 0.5, 0.08]} position={[0, 0.85, 0.4]} color="#3a3245" outline={0.012} />
    </group>
  );
}

function Lamp() {
  return (
    <group position={[-2.6, 1.05, -4.5]}>
      <Cyl args={[0.16, 0.18, 0.05]} position={[0, 0.03, 0]} color="#2f4858" />
      <Box
        args={[0.04, 0.6, 0.04]}
        position={[0.07, 0.3, 0.05]}
        rotation={[0.2, 0, -0.25]}
        color="#2f4858"
        outline={0.01}
      />
      <Box
        args={[0.04, 0.45, 0.04]}
        position={[0.22, 0.65, 0.2]}
        rotation={[1.1, 0, -0.2]}
        color="#2f4858"
        outline={0.01}
      />
      <group position={[0.28, 0.72, 0.42]} rotation={[0.9, 0, 0]}>
        <Cyl args={[0.06, 0.2, 0.22]} color="#ffd86b" />
        <mesh position={[0, -0.1, 0]}>
          <sphereGeometry args={[0.06, 12, 8]} />
          <meshBasicMaterial color="#fff4c2" toneMapped={false} />
        </mesh>
      </group>
      <pointLight position={[0.3, 0.55, 0.55]} color="#ffc070" intensity={2.2} distance={4} decay={2} />
    </group>
  );
}

export function Desk() {
  return (
    <group>
      {/* Tablero, patas y cajonera */}
      <RBox args={[3.0, 0.1, 1.3]} position={[-1.4, 1.0, -4.3]} color={WOOD} radius={0.03} />
      {[
        [-2.8, -4.85],
        [-2.8, -3.75],
      ].map(([x, z]) => (
        <Box key={z} args={[0.1, 0.95, 0.1]} position={[x, 0.48, z]} color={WOOD_DARK} />
      ))}
      <RBox args={[0.8, 0.95, 1.2]} position={[-0.35, 0.48, -4.3]} color={WOOD_DARK} radius={0.03} />
      <Box args={[0.6, 0.04, 0.04]} position={[-0.35, 0.72, -3.68]} color="#ffd86b" outline={0.01} />
      <Box args={[0.6, 0.04, 0.04]} position={[-0.35, 0.32, -3.68]} color="#ffd86b" outline={0.01} />

      {/* Monitor con código */}
      <Box args={[0.5, 0.04, 0.3]} position={[-1.55, 1.07, -4.55]} color="#3a3245" />
      <Box args={[0.08, 0.4, 0.08]} position={[-1.55, 1.27, -4.6]} color="#3a3245" />
      <RBox args={[1.55, 0.95, 0.08]} position={[-1.55, 1.82, -4.55]} color="#2a2236" radius={0.04} />
      <mesh position={[-1.55, 1.83, -4.505]}>
        <planeGeometry args={[1.42, 0.82]} />
        <meshBasicMaterial map={screenTexture()} toneMapped={false} />
      </mesh>

      {/* Teclado, ratón, taza */}
      <RBox args={[0.95, 0.05, 0.32]} position={[-1.55, 1.08, -3.95]} color="#f4f1de" radius={0.02} />
      <RBox args={[0.13, 0.05, 0.2]} position={[-0.85, 1.08, -3.95]} color="#f4f1de" radius={0.02} />
      <group position={[-2.5, 1.05, -3.9]}>
        <Cyl args={[0.1, 0.09, 0.22]} position={[0, 0.11, 0]} color="#e46a7c" />
        <mesh position={[0.11, 0.12, 0]} rotation={[0, 0, 0]}>
          <torusGeometry args={[0.055, 0.018, 8, 16]} />
          <Toon color="#e46a7c" />
        </mesh>
      </group>
      <Lamp />
      <Chair />
    </group>
  );
}
