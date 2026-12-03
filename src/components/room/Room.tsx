import { useMemo } from 'react';
import { RepeatWrapping } from 'three';
import { Box, Cyl, Toon } from './materials';
import { floorTexture } from './textures';
import { ROOM } from './layout';

const WALL_BACK = '#f3c4ad';
const WALL_LEFT = '#e9b39d';
const WAINSCOT = '#9b5b7d';
const TRIM = '#fff1e2';

/** Tramo de la pared izquierda entre dos valores de z y de y (para dejar huecos). */
function LeftWallSegment({ z0, z1, y0, y1 }: { z0: number; z1: number; y0: number; y1: number }) {
  const x = -ROOM.half - ROOM.wall / 2;
  return (
    <Box
      args={[ROOM.wall, y1 - y0, z1 - z0]}
      position={[x, (y0 + y1) / 2, (z0 + z1) / 2]}
      color={WALL_LEFT}
      outline={0}
    />
  );
}

export function Room() {
  const floorMap = useMemo(() => {
    const tex = floorTexture().clone();
    tex.wrapS = tex.wrapT = RepeatWrapping;
    tex.repeat.set(2, 2);
    tex.needsUpdate = true;
    return tex;
  }, []);

  const { half, height, wall, window: win, door } = ROOM;
  const zStart = -half - wall;
  const span = half * 2 + wall;

  return (
    <group>
      {/* Suelo: losa visible tipo diorama */}
      <mesh receiveShadow position={[0, -0.01, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[half * 2, half * 2]} />
        <Toon map={floorMap} />
      </mesh>
      <Box
        args={[span + 0.2, 0.5, span + 0.2]}
        position={[-wall / 2, -0.27, -wall / 2]}
        color="#6e3d55"
        outline={0.03}
      />

      {/* Pared del fondo */}
      <Box
        args={[span, height, wall]}
        position={[-wall / 2, height / 2, -half - wall / 2]}
        color={WALL_BACK}
        outline={0}
      />
      <Box args={[half * 2, 1.2, 0.06]} position={[0, 0.6, -half + 0.03]} color={WAINSCOT} outline={0} />
      <Box args={[half * 2, 0.08, 0.1]} position={[0, 1.22, -half + 0.05]} color={TRIM} outline={0} />

      {/* Pared izquierda con huecos para ventana y puerta */}
      <LeftWallSegment z0={zStart} z1={win.z0} y0={0} y1={height} />
      <LeftWallSegment z0={win.z0} z1={win.z1} y0={0} y1={win.y0} />
      <LeftWallSegment z0={win.z0} z1={win.z1} y0={win.y1} y1={height} />
      <LeftWallSegment z0={win.z1} z1={door.z0} y0={0} y1={height} />
      <LeftWallSegment z0={door.z0} z1={door.z1} y0={door.height} y1={height} />
      <LeftWallSegment z0={door.z1} z1={half} y0={0} y1={height} />

      {/* Zócalo de la pared izquierda (sin tapar ventana ni puerta) */}
      {[
        [-half, win.z0],
        [win.z0, win.z1],
        [win.z1, door.z0],
        [door.z1, half],
      ].map(([z0, z1]) => (
        <group key={z0}>
          <Box args={[0.06, 1.2, z1 - z0]} position={[-half + 0.03, 0.6, (z0 + z1) / 2]} color={WAINSCOT} outline={0} />
          <Box args={[0.1, 0.08, z1 - z0]} position={[-half + 0.05, 1.22, (z0 + z1) / 2]} color={TRIM} outline={0} />
        </group>
      ))}

      {/* Remates superiores de las paredes */}
      <Box
        args={[span, 0.12, wall + 0.06]}
        position={[-wall / 2, height + 0.06, -half - wall / 2]}
        color={TRIM}
        outline={0.02}
      />
      <Box
        args={[wall + 0.06, 0.12, span]}
        position={[-half - wall / 2, height + 0.06, -wall / 2]}
        color={TRIM}
        outline={0.02}
      />

      {/*
        Techo invisible: no se pinta pero proyecta sombra, así la luz del
        sol solo entra por la ventana y dibuja su recuadro en el suelo.
      */}
      <mesh castShadow position={[-1, height + 0.3, -1]}>
        <boxGeometry args={[14, 0.2, 14]} />
        <meshBasicMaterial colorWrite={false} depthWrite={false} />
      </mesh>

      {/* Alfombra */}
      <Cyl args={[2.3, 2.3, 0.04, 48]} position={[0.9, 0.02, 0.4]} color="#7b4f8a" outline={0.02} />
      <Cyl args={[1.8, 1.8, 0.045, 48]} position={[0.9, 0.025, 0.4]} color="#a56aa3" outline={0} />
      <Cyl args={[1.1, 1.1, 0.05, 48]} position={[0.9, 0.03, 0.4]} color="#f2a68a" outline={0} />
    </group>
  );
}
