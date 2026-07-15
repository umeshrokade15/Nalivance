
const RADIUS = 1.3;

export default function FloatingSphere() {
  return (
    <group>
      {/* Outer Glass Sphere */}
      <mesh>
        <sphereGeometry args={[RADIUS, 48, 48]} />
        <meshPhysicalMaterial
          color="#000000"
          transmission={0.95}
          thickness={0.8}
          roughness={0.03}
          metalness={0}
          ior={1.45}
          clearcoat={1}
          clearcoatRoughness={0}
          transparent
          opacity={0.9}
        />
      </mesh>

      {/* Inner gold core */}
      <mesh>
        <sphereGeometry args={[RADIUS * 0.5, 32, 32]} />
        <meshPhysicalMaterial
          color="#FFD76B"
          metalness={0.2}
          roughness={0.1}
        />
      </mesh>
    </group>
  );
}
