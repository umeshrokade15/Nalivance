import { Float } from "@react-three/drei";
import FloatingSphere from "./FloatingSphere";
import OrbitRing from "./OrbitRing";

const D = Math.PI / 180;

export default function AtomScene() {
  return (
    <Float
  speed={0.5}
  rotationIntensity={0}
  floatIntensity={0.25}
>
      <group scale={0.8}>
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
    </Float>
  );
}