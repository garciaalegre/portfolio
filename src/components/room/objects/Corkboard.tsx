import type { Experience } from '@/data/types';
import { Ball, Box, RBox, Toon } from '../materials';
import { noteTexture } from '../textures';
import { useT } from '../ui/useT';

const NOTE_COLORS = ['#ffe58a', '#a8e6cf', '#ffb3c1', '#b5d8ff'];
const SLOTS: [number, number, number][] = [
  [-0.6, 0.25, 0.08],
  [0.05, 0.3, -0.06],
  [0.65, 0.2, 0.05],
  [-0.3, -0.35, -0.04],
  [0.35, -0.32, 0.07],
];

export function Corkboard({ experience }: { experience: Experience[] }) {
  const t = useT();
  const notes = experience.slice(0, SLOTS.length - 1).map((e) => ({ heading: e.company, body: e.role }));
  // Siempre queda una nota libre: una invitación a la empresa que está mirando
  notes.push({ heading: t.inviteHeading, body: t.inviteBody });

  return (
    <group>
      <RBox args={[2.1, 1.5, 0.08]} color="#7a4b33" radius={0.03} />
      <Box args={[1.9, 1.3, 0.04]} position={[0, 0, 0.03]} color="#d2a06a" outline={0} />
      {notes.map((n, i) => {
        const [x, y, rot] = SLOTS[i];
        const isInvite = i === notes.length - 1;
        return (
          <group key={n.heading + i} position={[x, y, 0.06]} rotation={[0, 0, rot]}>
            <mesh castShadow>
              <planeGeometry args={[0.52, 0.52]} />
              <Toon map={noteTexture(n.heading, n.body, isInvite ? '#ffffff' : NOTE_COLORS[i % NOTE_COLORS.length])} />
            </mesh>
            <Ball r={0.04} position={[0, 0.22, 0.03]} color={isInvite ? '#5b8de2' : '#e2231a'} outline={0.01} />
          </group>
        );
      })}
    </group>
  );
}
