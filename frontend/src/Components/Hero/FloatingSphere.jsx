import { MeshTransmissionMaterial } from "@react-three/drei";

const RADIUS = 1.3;

export default function FloatingSphere() {
  return (
    <group>
      {/* Outer Glass Sphere */}
      <mesh>
        <sphereGeometry args={[RADIUS, 128, 128]} />
        <MeshTransmissionMaterial
          color="#f8f5ef"
          transmission={1}
          thickness={1.5}
          roughness={0}
          ior={1.5}
          chromaticAberration={0.02}
          anisotropicBlur={0.02}
          distortion={0.02}
          distortionScale={0.08}
          temporalDistortion={0}
          backside
          samples={8}
          resolution={512}
        />
      </mesh>

      {/* Inner Sphere */}
      <mesh>
        <sphereGeometry args={[RADIUS * 0.72, 64, 64]} />
        <meshPhysicalMaterial
          color="#FFD76B"
          metalness={0.2}
          roughness={0.1}
          transparent
          opacity={0.9}
        />
      </mesh>
    </group>
  );
}

// import { useMemo } from "react";
// import * as THREE from "three";
// import { MeshTransmissionMaterial } from "@react-three/drei";

// const RADIUS = 1.3;
// const NODE_COUNT = 50;
// const MAX_DISTANCE = 0.62;

// export default function FloatingSphere() {
//   const { nodesGeometry, linesGeometry } = useMemo(() => {
//     const points = [];

//     while (points.length < NODE_COUNT) {
//       const p = new THREE.Vector3(
//         THREE.MathUtils.randFloatSpread(2),
//         THREE.MathUtils.randFloatSpread(2),
//         THREE.MathUtils.randFloatSpread(2)
//       );

//       if (p.length() < 0.9) {
//         p.multiplyScalar(RADIUS);
//         points.push(p);
//       }
//     }

//     const nodesGeometry = new THREE.BufferGeometry().setFromPoints(points);

//     const lineVertices = [];

//     for (let i = 0; i < points.length; i++) {
//       for (let j = i + 1; j < points.length; j++) {
//         if (points[i].distanceTo(points[j]) < MAX_DISTANCE) {
//           lineVertices.push(
//             points[i].x,
//             points[i].y,
//             points[i].z,
//             points[j].x,
//             points[j].y,
//             points[j].z
//           );
//         }
//       }
//     }

//     const linesGeometry = new THREE.BufferGeometry();
//     linesGeometry.setAttribute(
//       "position",
//       new THREE.Float32BufferAttribute(lineVertices, 3)
//     );

//     return { nodesGeometry, linesGeometry };
//   }, []);

//   return (
//     <group>
//       {/* Glass shell */}
//       <mesh>
//         <sphereGeometry args={[RADIUS, 128, 128]} />
//         <MeshTransmissionMaterial
//           color="#f8f5ef"
//           transmission={1}
//           thickness={1.8}
//           roughness={0}
//           ior={1.5}
//           chromaticAberration={0.02}
//           anisotropicBlur={0.02}
//           distortion={0.04}
//           distortionScale={0.12}
//           temporalDistortion={0}
//           backside
//           samples={8}
//           resolution={512}
//         />
      
//       </mesh>

//       {/* Warm shell */}
//       <mesh>
//         <sphereGeometry args={[RADIUS * 0.96, 64, 64]} />
//         <meshBasicMaterial
//           color="#FFF3D0"
//           transparent
//           opacity={0.06}
//         />
//       </mesh>

//       {/* Glow sphere */}
//       <mesh>
//         <sphereGeometry args={[RADIUS * 0.78, 64, 64]} />
//         <meshBasicMaterial
//           color="#FFD76B"
//           transparent
//           opacity={0.15}
//           blending={THREE.AdditiveBlending}
//           depthWrite={false}
//         />
//       </mesh>

//       {/* Network lines */}
//       <lineSegments geometry={linesGeometry}>
//         <lineBasicMaterial
//           color="#D7A53A"
//           transparent
//           opacity={0.42}
//         />
//       </lineSegments>

//       {/* Outer nodes */}
//       <points geometry={nodesGeometry}>
//         <pointsMaterial
//           color="#FFD65E"
//           size={0.085}
//           sizeAttenuation
//           transparent
//           opacity={1}
//           depthWrite={false}
//         />
//       </points>

//       {/* Inner nodes */}
//       <points geometry={nodesGeometry}>
//         <pointsMaterial
//           color="#FFF8D8"
//           size={0.04}
//           sizeAttenuation
//           transparent
//           opacity={0.9}
//           depthWrite={false}
//         />
//       </points>

//       {/* Core */}
//       <mesh>
//         <sphereGeometry args={[0.08, 32, 32]} />
//         <meshBasicMaterial
//           color="#FFD76B"
//           transparent
//           opacity={0.08}
//           blending={THREE.AdditiveBlending}
//         />
//       </mesh>
//     </group>
//   );
// }