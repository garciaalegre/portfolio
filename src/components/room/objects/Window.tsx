import { Box, Cyl } from '../materials';
import { ROOM } from '../layout';
import { skyTexture } from '../textures';

const FRAME = '#fff3e6';
const CURTAIN = '#e46a7c';

function Curtain({ z }: { z: number }) {
  const { y1 } = ROOM.window;
  return (
    <group position={[-ROOM.half + 0.18, y1 + 0.25, z]}>
      {[-0.18, -0.06, 0.06, 0.18].map((dz, i) => (
        <Cyl
          key={dz}
          args={[0.075, 0.09, 2.75]}
          position={[i % 2 ? 0.03 : 0, -1.35, dz]}
          color={i % 2 ? '#d45a6d' : CURTAIN}
          outline={0.015}
        />
      ))}
    </group>
  );
}

export function Window() {
  const { z0, z1, y0, y1 } = ROOM.window;
  const zc = (z0 + z1) / 2;
  const yc = (y0 + y1) / 2;
  const w = z1 - z0;
  const h = y1 - y0;
  const x = -ROOM.half;

  return (
    <group>
      {/* Cielo de atardecer visto a través del hueco */}
      <mesh position={[x - 0.45, yc, zc]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[w + 1.2, h + 0.9]} />
        <meshBasicMaterial map={skyTexture()} toneMapped={false} />
      </mesh>

      {/* Marco */}
      <Box args={[0.4, 0.1, w + 0.2]} position={[x + 0.05, y1 + 0.05, zc]} color={FRAME} />
      <Box args={[0.55, 0.12, w + 0.4]} position={[x + 0.12, y0 - 0.06, zc]} color={FRAME} />
      <Box args={[0.4, h, 0.1]} position={[x + 0.05, yc, z0 - 0.05]} color={FRAME} />
      <Box args={[0.4, h, 0.1]} position={[x + 0.05, yc, z1 + 0.05]} color={FRAME} />
      {/* Cruceta */}
      <Box args={[0.08, h, 0.06]} position={[x - 0.05, yc, zc]} color={FRAME} outline={0.012} />
      <Box args={[0.08, 0.06, w]} position={[x - 0.05, yc + 0.2, zc]} color={FRAME} outline={0.012} />

      {/* Barra y cortinas recogidas a los lados */}
      <Cyl
        args={[0.04, 0.04, w + 1.6]}
        position={[x + 0.25, y1 + 0.3, zc]}
        rotation={[Math.PI / 2, 0, 0]}
        color="#8b5a3c"
      />
      <Curtain z={z0 - 0.35} />
      <Curtain z={z1 + 0.35} />

      {/* Cactus en el alféizar */}
      <group position={[x + 0.22, y0, zc + 0.75]}>
        <Cyl args={[0.11, 0.08, 0.18]} position={[0, 0.09, 0]} color="#c8664f" />
        <Cyl args={[0.07, 0.07, 0.3]} position={[0, 0.32, 0]} color="#4f9a5a" />
        <Cyl args={[0.04, 0.04, 0.14]} position={[0, 0.34, 0.08]} rotation={[0.9, 0, 0]} color="#4f9a5a" />
      </group>
    </group>
  );
}
