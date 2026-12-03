import { Sparkles } from '@react-three/drei';
import { useMemo } from 'react';
import { AdditiveBlending, BufferGeometry, Float32BufferAttribute, Vector3 } from 'three';
import { ROOM, SUN_POSITION } from './layout';

/**
 * Haz de luz "volumétrico" falso: el rectángulo de la ventana extruido en la
 * dirección del sol, con un degradado que se desvanece. Barato y muy cartoon.
 */
function SunBeam() {
  const geometry = useMemo(() => {
    const { z0, z1, y0, y1 } = ROOM.window;
    const x = -ROOM.half;
    const dir = new Vector3(...SUN_POSITION).negate().normalize();
    const length = 6.5;
    const end = dir.clone().multiplyScalar(length);
    const corners = [
      [x, y0, z0],
      [x, y0, z1],
      [x, y1, z1],
      [x, y1, z0],
    ];
    const positions: number[] = [];
    const fade: number[] = [];
    for (let i = 0; i < 4; i++) {
      const a = corners[i];
      const b = corners[(i + 1) % 4];
      const quad = [
        [a, 0],
        [b, 0],
        [[b[0] + end.x, b[1] + end.y, b[2] + end.z], 1],
        [a, 0],
        [[b[0] + end.x, b[1] + end.y, b[2] + end.z], 1],
        [[a[0] + end.x, a[1] + end.y, a[2] + end.z], 1],
      ] as const;
      for (const [p, f] of quad) {
        positions.push(p[0], p[1], p[2]);
        fade.push(f);
      }
    }
    const geo = new BufferGeometry();
    geo.setAttribute('position', new Float32BufferAttribute(positions, 3));
    geo.setAttribute('fade', new Float32BufferAttribute(fade, 1));
    return geo;
  }, []);

  return (
    <mesh geometry={geometry} renderOrder={2}>
      <shaderMaterial
        transparent
        depthWrite={false}
        blending={AdditiveBlending}
        side={2}
        vertexShader={`
          attribute float fade;
          varying float vFade;
          void main() {
            vFade = fade;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }`}
        fragmentShader={`
          varying float vFade;
          void main() {
            gl_FragColor = vec4(1.0, 0.62, 0.32, (1.0 - vFade) * 0.16);
          }`}
      />
    </mesh>
  );
}

export function Lighting({ shadowMapSize = 2048 }: { shadowMapSize?: number }) {
  return (
    <>
      {/* Cielo de atardecer rebotando: cálido arriba, morado abajo */}
      <hemisphereLight args={['#ffb48f', '#4a2a6b', 1.25]} />
      <ambientLight color="#ffd9c4" intensity={0.35} />

      {/* El sol, entrando por la ventana */}
      <directionalLight
        position={SUN_POSITION}
        color="#ff9a52"
        intensity={3.4}
        castShadow
        shadow-mapSize={[shadowMapSize, shadowMapSize]}
        shadow-camera-left={-10}
        shadow-camera-right={10}
        shadow-camera-top={10}
        shadow-camera-bottom={-10}
        shadow-camera-near={1}
        shadow-camera-far={40}
        shadow-bias={-0.0004}
        shadow-normalBias={0.04}
      />

      {/* Relleno lila desde el lado de la cámara para que nada quede negro */}
      <directionalLight position={[10, 7, 12]} color="#c7b0ff" intensity={0.7} />

      <SunBeam />
      <Sparkles
        count={45}
        scale={[4, 2.2, 2.6]}
        position={[-2.6, 2.1, -0.7]}
        size={2.2}
        speed={0.25}
        color="#ffd2a0"
        opacity={0.7}
      />
    </>
  );
}
