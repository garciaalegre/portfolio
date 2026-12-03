import type { Certification, Education } from '@/data/types';
import { RBox, Toon } from '../materials';
import { diplomaTexture, orlaTexture, posterTexture } from '../textures';
import type { Texture } from 'three';
import { useT } from '../ui/useT';

const FRAME = '#7a4b33';

function Frame({
  size,
  texture,
  position,
  rotation,
  color = FRAME,
}: {
  size: [number, number];
  texture: Texture;
  position: [number, number, number];
  rotation?: [number, number, number];
  color?: string;
}) {
  const [w, h] = size;
  return (
    <group position={position} rotation={rotation}>
      <RBox args={[w + 0.14, h + 0.14, 0.07]} color={color} radius={0.025} />
      <mesh position={[0, 0, 0.037]}>
        <planeGeometry args={[w, h]} />
        <Toon map={texture} />
      </mesh>
    </group>
  );
}

/** Orla (primer título) + diplomas del resto de la formación y certificados, en la pared del fondo. */
export function Diplomas({ education, certifications }: { education: Education[]; certifications: Certification[] }) {
  const t = useT();
  const [main, ...rest] = education;
  const frames = [
    ...rest.map((ed) => ({ title: ed.title, label: t.degreeLabel })),
    ...certifications.map((c) => ({ title: c.name, label: t.certificateLabel })),
  ].slice(0, 2);
  const yearFrom = main?.start.slice(0, 4) ?? '';
  const yearTo = main?.end?.slice(0, 4) ?? '…';
  return (
    <group>
      {main && (
        <Frame
          size={[1.6, 1.2]}
          texture={orlaTexture(main.title, `${main.center} · ${yearFrom}–${yearTo}`)}
          position={[0, 0, 0]}
        />
      )}
      {frames.map((f, i) => (
        <Frame
          key={f.title}
          size={[0.7, 0.52]}
          texture={diplomaTexture(f.title, f.label)}
          position={[1.35, 0.32 - i * 0.72, 0]}
          color="#c9a25e"
        />
      ))}
    </group>
  );
}

/** Póster decorativo en la pared izquierda. */
export function Poster() {
  return (
    <Frame
      size={[0.95, 1.3]}
      texture={posterTexture()}
      position={[-4.94, 2.75, -3.8]}
      rotation={[0, Math.PI / 2, 0]}
      color="#2a1730"
    />
  );
}
