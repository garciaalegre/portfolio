import type { Profile } from '@/data/types';
import { CameraRig } from './CameraRig';
import { Avatar } from './characters/Avatar';
import { Robot } from './characters/Robot';
import { Hotspot } from './Hotspot';
import { Lighting } from './Lighting';
import { Bookshelf } from './objects/Bookshelf';
import { Corkboard } from './objects/Corkboard';
import { Decor } from './objects/Decor';
import { Desk } from './objects/Desk';
import { DOOR_ORIGIN, Door } from './objects/Door';
import { Homelab } from './objects/Homelab';
import { Diplomas, Poster } from './objects/WallFrames';
import { Window } from './objects/Window';
import { Room } from './Room';
import { ShadowScheduler } from './shadows';

interface Props {
  data: Profile;
  reducedMotion: boolean;
  shadowMapSize: number;
}

/**
 * Disposición de la habitación. Las coordenadas de cada Hotspot deben
 * coincidir con `target` en `data/tour.ts`.
 */
export function Scene({ data, reducedMotion, shadowMapSize }: Props) {
  return (
    <>
      <Lighting shadowMapSize={shadowMapSize} />
      <Room />
      <Window />
      <Poster />
      <Decor />
      <Desk />

      <Hotspot id="about" position={[-0.1, 0, -2.3]} rotation={[0, 0.73, 0]} labelAt={[0, 2.35, 0]}>
        <Avatar look={data.avatar} />
      </Hotspot>

      <Hotspot id="projects" position={[-4.45, 0, 1.2]} labelAt={[0, 2.4, 0]}>
        <Homelab />
      </Hotspot>

      <Hotspot id="skills" position={[3.4, 0, -4.6]} labelAt={[0, 3.85, 0]}>
        <Bookshelf skills={data.skills} />
      </Hotspot>

      <Hotspot id="education" position={[-2.9, 3.1, -4.93]} labelAt={[0.5, 0.95, 0.1]}>
        <Diplomas education={data.education} certifications={data.certifications} />
      </Hotspot>

      <Hotspot id="experience" position={[0.9, 3.0, -4.93]} labelAt={[0, 1.0, 0.1]}>
        <Corkboard experience={data.experience} />
      </Hotspot>

      <Hotspot id="contact" position={DOOR_ORIGIN} labelAt={[0.5, 4.25, 0]}>
        <Door />
      </Hotspot>

      <Robot />
      <ShadowScheduler />
      <CameraRig reducedMotion={reducedMotion} />
    </>
  );
}
