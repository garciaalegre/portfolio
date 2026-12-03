import { Ball, Box, RBox, Toon } from '../materials';
import { ROOM } from '../layout';
import { doorSignTexture } from '../textures';
import { useT } from '../ui/useT';

const TRIM = '#fff1e2';

/** Coordenadas locales: origen en el centro del hueco, a ras de suelo y de pared. */
export function Door() {
  const { z0, z1, height } = ROOM.door;
  const w = z1 - z0;
  const t = useT();

  return (
    <group>
      {/* Luz cálida del pasillo, al otro lado */}
      <mesh position={[-0.32, height / 2, 0]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[w, height]} />
        <meshBasicMaterial color="#ffd9a0" toneMapped={false} />
      </mesh>

      {/* Marco */}
      <Box args={[0.42, 0.14, w + 0.28]} position={[0.05, height + 0.07, 0]} color={TRIM} />
      <Box args={[0.42, height, 0.14]} position={[0.05, height / 2, -w / 2 - 0.07]} color={TRIM} />
      <Box args={[0.42, height, 0.14]} position={[0.05, height / 2, w / 2 + 0.07]} color={TRIM} />

      {/* Hoja entreabierta: bisagra en el lado +z, abre hacia dentro */}
      <group position={[0.1, 0, w / 2]} rotation={[0, -0.75, 0]}>
        <RBox args={[0.1, height - 0.05, w - 0.04]} position={[0, height / 2, -w / 2]} color="#e46a7c" radius={0.03} />
        <RBox
          args={[0.03, 1.0, w - 0.4]}
          position={[0.06, height * 0.68, -w / 2]}
          color="#d45a6d"
          radius={0.02}
          outline={0.01}
        />
        <RBox
          args={[0.03, 0.8, w - 0.4]}
          position={[0.06, height * 0.25, -w / 2]}
          color="#d45a6d"
          radius={0.02}
          outline={0.01}
        />
        <Ball r={0.06} position={[0.1, height * 0.47, -w + 0.18]} color="#ffd86b" />
      </group>

      {/* Cartel sobre la puerta, de frente a la habitación */}
      <mesh position={[0.28, height + 0.62, 0]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[1.6, 0.5]} />
        <Toon map={doorSignTexture(t.doorSign)} transparent />
      </mesh>

      {/* Felpudo */}
      <RBox args={[0.9, 0.04, 1.3]} position={[0.75, 0.02, 0]} color="#c0574f" radius={0.02} outline={0.01} />
    </group>
  );
}

/** Centro del hueco de la puerta en coordenadas de la habitación. */
export const DOOR_ORIGIN: [number, number, number] = [-ROOM.half, 0, (ROOM.door.z0 + ROOM.door.z1) / 2];
