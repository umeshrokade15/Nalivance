import { Float } from "@react-three/drei";
import { useThree } from "@react-three/fiber";
import FloatingSphere from "./FloatingSphere";
import OrbitRing from "./OrbitRing";

const D = Math.PI / 180;

// Outer rings orbit outside the outer glass sphere (radius 1.3) at 2.5.
// The inner rings need to fit *inside* that same 1.3-radius shell, around
// the inner gold sphere (radius 1.3 * 0.5 = 0.65) — so this has to be
// smaller than 1.3, not scaled from the outer ring's own (larger) ratio.
// 1.05 leaves ~0.25 clearance from the shell wall and ~0.4 clearance
// around the gold core for the rings to orbit visibly.
const OUTER_RING_RADIUS = 2.5;
const INNER_RING_RADIUS = 1.05;

// Same three orientations + speeds for both sets, so the inner rings
// rotate exactly in sync with their outer counterparts.
const RING_CONFIG = [
  { rotation: [0, 90 * D, 90 * D], orbitSpeed: 0.12 },
  { rotation: [55 * D, 0, 55 * D], orbitSpeed: 0.18 },
  { rotation: [-55 * D, 0, -55 * D], orbitSpeed: 0.09 },
];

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

      {RING_CONFIG.map((cfg, i) => (
        <OrbitRing
          key={`outer-${i}`}
          rotation={cfg.rotation}
          orbitSpeed={cfg.orbitSpeed}
          radius={OUTER_RING_RADIUS}
        />
      ))}

      {RING_CONFIG.map((cfg, i) => (
        <OrbitRing
          key={`inner-${i}`}
          rotation={cfg.rotation}
          orbitSpeed={cfg.orbitSpeed}
          radius={INNER_RING_RADIUS}
        />
      ))}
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