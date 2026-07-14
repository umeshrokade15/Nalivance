import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

const R = 2.5;

const GOLD = {
  color: "#D4A437",
  metalness: 1,
  roughness: 0.08,
  envMapIntensity: 4,
};

function OrbitingSphere() {
  const ref = useRef();

  useFrame(({ clock }) => {
    const t = clock.elapsedTime * 0.6;

    if (ref.current) {
      ref.current.position.set(
        Math.cos(t) * R,
        Math.sin(t) * R,
        0
      );
    }
  });

  return (
    <mesh ref={ref}>
      <sphereGeometry args={[0.12, 32, 32]} />
      <meshStandardMaterial {...GOLD} />
    </mesh>
  );
}

export default function OrbitRing({
  rotation,
  orbitSpeed = 0.15,
}) {
  const geo = useMemo(
    () => new THREE.TorusGeometry(R, 0.037, 18, 128),
    []
  );

  // Create this only once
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

      <OrbitingSphere />
    </group>
  );
}