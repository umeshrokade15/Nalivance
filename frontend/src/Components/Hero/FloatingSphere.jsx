
const RADIUS = 1.3;

export default function FloatingSphere() {
  return (
    <group>
      {/* Outer Glass Sphere */}
      <mesh>
        <sphereGeometry args={[RADIUS, 128, 128]} />
        <meshPhysicalMaterial
          color="#ffffff"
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
        
        {/* <MeshTransmissionMaterial
          color="#f8f5ef"
          transmission={1}
          thickness={1.5}
          roughness={0}
          ior={1.5}
          anisotropicBlur={0.02}
          chromaticAberration={0.02}
          distortion={0.02}
          distortionScale={0.08}
          backside
          temporalDistortion={0}
          samples={8}
          resolution={360}
        />
      */}
      </mesh> 
      {/* <mesh>
        <sphereGeometry args={[RADIUS * 0.72, 64, 64]} />
        <meshPhysicalMaterial
          color="#FFD76B"
          metalness={0.2}
          roughness={0.1}
          transparent
          opacity={0.9}
        />
      </mesh> */}
    </group>
  );
}
