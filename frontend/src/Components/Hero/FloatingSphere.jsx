import { Billboard, useTexture } from "@react-three/drei";

const RADIUS = 1.3;
const CORE_RADIUS = RADIUS * 0.5;
const LOGO_ASPECT = 375 / 284; // update if you replace the logo file later

export default function FloatingSphere() {
  const logoTexture = useTexture("/logo.png");
  const logoHeight = CORE_RADIUS * 1.1;
  const logoWidth = logoHeight * LOGO_ASPECT;

  return (
    <group>
      {/* Outer Glass Sphere */}
      <mesh renderOrder={0}>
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
          depthWrite={false}
        />
      </mesh>

      {/* Inner core — translucent gold tint */}
      <mesh renderOrder={1}>
        <sphereGeometry args={[CORE_RADIUS, 32, 32]} />
        <meshPhysicalMaterial
          color="#FFD76B"
          metalness={0}
          roughness={0.15}
          clearcoat={0.6}
          clearcoatRoughness={0.1}
          transparent
          opacity={0.35}
          depthWrite={false}
        />
      </mesh>

      {/* Logo, suspended in the core, always facing the camera */}
      <Billboard>
        <mesh renderOrder={2}>
          <planeGeometry args={[logoWidth, logoHeight]} />
          <meshBasicMaterial
            map={logoTexture}
            transparent
            toneMapped={false}
            depthWrite={false}
          />
        </mesh>
      </Billboard>
    </group>
  );
}