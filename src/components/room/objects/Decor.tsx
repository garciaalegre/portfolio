import { Ball, Cyl, RBox, Toon } from '../materials';

function FloorPlant() {
  return (
    <group position={[-4.3, 0, -4.3]}>
      <Cyl args={[0.32, 0.24, 0.6]} position={[0, 0.3, 0]} color="#f4f1de" />
      {Array.from({ length: 7 }, (_, i) => {
        const a = (i / 7) * Math.PI * 2;
        return (
          <mesh
            key={i}
            position={[Math.cos(a) * 0.18, 1.0 + (i % 3) * 0.12, Math.sin(a) * 0.18]}
            rotation={[Math.sin(a) * 0.5, 0, -Math.cos(a) * 0.5]}
            scale={[0.55, 1.4, 0.25]}
            castShadow
          >
            <sphereGeometry args={[0.3, 12, 10]} />
            <Toon color={i % 2 ? '#4f9a5a' : '#6cbf6a'} />
          </mesh>
        );
      })}
      <Cyl args={[0.03, 0.03, 0.7]} position={[0, 0.8, 0]} color="#5a3d2b" outline={0} />
    </group>
  );
}

function Beanbag() {
  return (
    <group position={[3.2, 0, 1.6]} rotation={[0, -0.6, 0]}>
      <Ball r={0.75} position={[0, 0.42, 0]} scale={[1, 0.6, 1]} color="#f2c14e" outline={0.02} />
      <Ball r={0.55} position={[0, 0.75, -0.35]} scale={[1.1, 0.8, 0.6]} color="#f2c14e" outline={0.02} />
      {/* Mando de consola sobre el puf */}
      <RBox
        args={[0.32, 0.06, 0.18]}
        position={[0.1, 0.9, 0.15]}
        rotation={[0.2, 0.4, 0]}
        color="#3a3245"
        radius={0.03}
        outline={0.01}
      />
    </group>
  );
}

export function Decor() {
  return (
    <>
      <FloorPlant />
      <Beanbag />
      {/* Libros apilados en el suelo */}
      <group position={[2.1, 0.03, 2.6]} rotation={[0, 0.4, 0]}>
        <RBox args={[0.6, 0.1, 0.45]} position={[0, 0.05, 0]} color="#5b8de2" radius={0.015} outline={0.012} />
        <RBox
          args={[0.55, 0.1, 0.42]}
          position={[0.03, 0.15, 0]}
          rotation={[0, 0.2, 0]}
          color="#e2725b"
          radius={0.015}
          outline={0.012}
        />
        <RBox
          args={[0.5, 0.08, 0.38]}
          position={[-0.02, 0.24, 0]}
          rotation={[0, -0.15, 0]}
          color="#7bc47f"
          radius={0.015}
          outline={0.012}
        />
      </group>
    </>
  );
}
