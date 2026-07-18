import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

const GOLD = {
  color: "#D4A437",
  metalness: 1,
  roughness: 0.08,
  envMapIntensity: 4,
};

function OrbitingSphere({ radius, orbSize }) {
  const ref = useRef();

  useFrame(({ clock }) => {
    const t = clock.elapsedTime * 0.6;

    if (ref.current) {
      ref.current.position.set(
        Math.cos(t) * radius,
        Math.sin(t) * radius,
        0
      );
    }
  });

  return (
    <mesh ref={ref}>
      <sphereGeometry args={[orbSize, 16, 16]} />
      <meshStandardMaterial {...GOLD} />
    </mesh>
  );
}

export default function OrbitRing({
  rotation,
  orbitSpeed = 0.15,
  radius = 2.5,
  tubeRadius = radius * 0.0148,
  orbSize = radius * 0.048,
}) {
  const geo = useMemo(
    () => new THREE.TorusGeometry(radius, tubeRadius, 12, 64),
    [radius, tubeRadius]
  );

  const WORLD_Y = useMemo(
    () => new THREE.Vector3(0, 1, 0),
    []
  );

  const orbitRef = useRef();

  useFrame((_, delta) => {
    if (orbitRef.current) {
      orbitRef.current.rotateOnWorldAxis(
        WORLD_Y,
        delta * orbitSpeed
      );
    }
  });

  return (
    <group ref={orbitRef} rotation={rotation}>
      <mesh geometry={geo}>
        <meshStandardMaterial {...GOLD} />
      </mesh>

      <OrbitingSphere radius={radius} orbSize={orbSize} />
    </group>
  );
}