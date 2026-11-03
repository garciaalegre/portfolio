import { Outlines, RoundedBox } from '@react-three/drei';
import type { ThreeElements } from '@react-three/fiber';
import type { ReactNode } from 'react';
import { DataTexture, NearestFilter, RedFormat } from 'three';

/** Rampa de 4 tonos: es lo que da el aspecto de dibujo animado (cel shading). */
const gradientMap = (() => {
  const tex = new DataTexture(new Uint8Array([90, 150, 210, 255]), 4, 1, RedFormat);
  tex.minFilter = NearestFilter;
  tex.magFilter = NearestFilter;
  tex.generateMipmaps = false;
  tex.needsUpdate = true;
  return tex;
})();

export const INK = '#2a1730';

type MaterialProps = ThreeElements['meshToonMaterial'];

export function Toon(props: MaterialProps) {
  return <meshToonMaterial gradientMap={gradientMap} {...props} />;
}

type MeshProps = ThreeElements['mesh'];

interface ShapeProps extends Omit<MeshProps, 'args' | 'ref'> {
  color: string;
  /** Grosor del contorno de tinta; 0 = sin contorno */
  outline?: number;
  emissive?: string;
  emissiveIntensity?: number;
  children?: ReactNode;
}

const ink = (thickness: number) => (thickness > 0 ? <Outlines thickness={thickness} color={INK} /> : null);

/** Caja con material cartoon y contorno opcional. */
export function Box({
  args,
  color,
  outline = 0.02,
  emissive,
  emissiveIntensity,
  children,
  ...rest
}: ShapeProps & { args: [number, number, number] }) {
  return (
    <mesh castShadow receiveShadow {...rest}>
      <boxGeometry args={args} />
      <Toon color={color} emissive={emissive} emissiveIntensity={emissiveIntensity} />
      {ink(outline)}
      {children}
    </mesh>
  );
}

/** Caja con esquinas redondeadas: queda más "juguete" que una caja dura. */
export function RBox({
  args,
  radius = 0.06,
  color,
  outline = 0.02,
  emissive,
  emissiveIntensity,
  ...rest
}: ShapeProps & { args: [number, number, number]; radius?: number }) {
  return (
    <RoundedBox args={args} radius={radius} smoothness={3} castShadow receiveShadow {...rest}>
      <Toon color={color} emissive={emissive} emissiveIntensity={emissiveIntensity} />
      {ink(outline)}
    </RoundedBox>
  );
}

export function Cyl({
  args,
  color,
  outline = 0.02,
  emissive,
  emissiveIntensity,
  ...rest
}: ShapeProps & { args: [number, number, number, number?] }) {
  return (
    <mesh castShadow receiveShadow {...rest}>
      <cylinderGeometry args={[args[0], args[1], args[2], args[3] ?? 24]} />
      <Toon color={color} emissive={emissive} emissiveIntensity={emissiveIntensity} />
      {ink(outline)}
    </mesh>
  );
}

export function Ball({
  r,
  color,
  outline = 0.02,
  emissive,
  emissiveIntensity,
  segments = 24,
  ...rest
}: ShapeProps & { r: number; segments?: number }) {
  return (
    <mesh castShadow receiveShadow {...rest}>
      <sphereGeometry args={[r, segments, Math.round(segments * 0.75)]} />
      <Toon color={color} emissive={emissive} emissiveIntensity={emissiveIntensity} />
      {ink(outline)}
    </mesh>
  );
}

export function Capsule({
  r,
  length,
  color,
  outline = 0.02,
  ...rest
}: ShapeProps & { r: number; length: number }) {
  return (
    <mesh castShadow receiveShadow {...rest}>
      <capsuleGeometry args={[r, length, 8, 16]} />
      <Toon color={color} />
      {ink(outline)}
    </mesh>
  );
}
