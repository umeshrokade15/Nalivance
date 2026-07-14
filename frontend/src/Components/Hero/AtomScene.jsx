import { Float } from "@react-three/drei";
import { useThree } from "@react-three/fiber";
import FloatingSphere from "./FloatingSphere";
import OrbitRing from "./OrbitRing";

const D = Math.PI / 180;

function ResponsiveAtom() {
  const { size } = useThree();

  let scale = 0.95;

  if (size.width < 480) {
    scale = 0.42;
  } else if (size.width < 768) {
    scale = 0.55;
  } else if (size.width < 992) {
    scale = 0.68;
  } else if (size.width < 1400) {
    scale = 0.78;
  } else {
    scale = 0.9;
  }

  return (
    <group scale={scale}>
      <FloatingSphere />

      <OrbitRing
        rotation={[0, 90 * D, 90 * D]}
        orbitSpeed={0.12}
      />

      <OrbitRing
        rotation={[55 * D, 0, 55 * D]}
        orbitSpeed={0.18}
      />

      <OrbitRing
        rotation={[-55 * D, 0, -55 * D]}
        orbitSpeed={0.09}
      />
    </group>
  );
}

export default function AtomScene() {
  return (
    <Float
      speed={0.25}
      rotationIntensity={0}
      floatIntensity={0.25}
    >
      <ResponsiveAtom />
    </Float>
  );
}