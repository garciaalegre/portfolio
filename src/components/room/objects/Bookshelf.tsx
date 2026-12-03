import { useMemo } from 'react';
import { Color } from 'three';
import type { SkillGroup } from '@/data/types';
import { Box, Cyl, RBox, Toon } from '../materials';

const W = 2.2;
const H = 3.4;
const D = 0.7;
const ROWS = 5;
const WOOD = '#8b5a3c';

interface Book {
  x: number;
  w: number;
  h: number;
  color: string;
  tilt: number;
}

/** Un estante por grupo de conocimientos y un libro por tecnología (más algún relleno). */
function layoutRow(group: SkillGroup | undefined, row: number): Book[] {
  const base = new Color(group?.color ?? '#a79bb5');
  const count = group ? group.items.length + 2 : 4;
  const books: Book[] = [];
  let x = -W / 2 + 0.14;
  for (let i = 0; i < count; i++) {
    const seed = (row * 31 + i * 17) % 13;
    const w = 0.13 + (seed % 4) * 0.025;
    const h = 0.36 + (seed % 5) * 0.04;
    const c = base.clone().offsetHSL(0, 0, (seed % 5) * 0.045 - 0.09);
    books.push({ x: x + w / 2, w, h, color: `#${c.getHexString()}`, tilt: 0 });
    x += w + 0.015;
  }
  // El último libro de cada estante, apoyado
  const last = books[books.length - 1];
  last.tilt = -0.22;
  last.x += 0.06;
  return books;
}

export function Bookshelf({ skills }: { skills: SkillGroup[] }) {
  const rows = useMemo(() => Array.from({ length: ROWS }, (_, r) => layoutRow(skills[r], r)), [skills]);
  const rowH = (H - 0.2) / ROWS;

  return (
    <group>
      <Box args={[0.1, H, D]} position={[-W / 2, H / 2, 0]} color={WOOD} />
      <Box args={[0.1, H, D]} position={[W / 2, H / 2, 0]} color={WOOD} />
      <Box args={[W, H, 0.06]} position={[0, H / 2, -D / 2 + 0.03]} color="#6e4530" outline={0} />
      <RBox args={[W + 0.16, 0.1, D + 0.06]} position={[0, H + 0.03, 0]} color={WOOD} radius={0.03} />

      {rows.map((books, r) => {
        // El primer grupo va en el estante de arriba, como en el panel
        const y = 0.1 + (ROWS - 1 - r) * rowH;
        return (
          <group key={r} position={[0, y, 0]}>
            <Box args={[W, 0.07, D]} position={[0, 0, 0]} color={WOOD} outline={0.015} />
            {books.map((b, i) => (
              <Box
                key={i}
                args={[b.w, b.h, D - 0.18]}
                position={[b.x, b.h / 2 + 0.035, 0.03]}
                rotation={[0, 0, b.tilt]}
                color={b.color}
                outline={0.012}
              />
            ))}
          </group>
        );
      })}

      {/* Detalles encima: planta colgante y trofeo */}
      <group position={[0.6, H + 0.08, 0]}>
        <Cyl args={[0.17, 0.13, 0.28]} position={[0, 0.14, 0]} color="#f4f1de" />
        {[0, 1, 2, 3, 4].map((i) => (
          <mesh
            key={i}
            position={[Math.cos(i * 1.3) * 0.12, 0.3 + (i % 2) * 0.05, Math.sin(i * 1.3) * 0.12]}
            castShadow
          >
            <sphereGeometry args={[0.13, 10, 8]} />
            <Toon color={i % 2 ? '#4f9a5a' : '#6cbf6a'} />
          </mesh>
        ))}
        <Cyl args={[0.04, 0.04, 0.7]} position={[0.16, -0.25, 0.25]} color="#4f9a5a" outline={0.01} />
      </group>
      <group position={[-0.55, H + 0.08, 0]}>
        <Box args={[0.3, 0.08, 0.2]} position={[0, 0.04, 0]} color="#5a3d2b" />
        <Cyl args={[0.03, 0.03, 0.14]} position={[0, 0.15, 0]} color="#ffd86b" />
        <Cyl args={[0.14, 0.07, 0.18]} position={[0, 0.3, 0]} color="#ffd86b" />
      </group>
    </group>
  );
}
