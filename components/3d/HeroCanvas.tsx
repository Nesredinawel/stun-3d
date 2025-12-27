"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Environment } from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";
import Model from "./Model";

/* Wrapper to control model rotation */
function RotatingModel() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.6; // smooth auto-rotation
    }
  });

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      <Model />
    </group>
  );
}

export default function HeroCanvas() {
  return (
    <div className="fixed inset-0 w-screen h-screen">
      <Canvas
        camera={{ position: [0, 1.5, 4], fov: 50 }}
        dpr={[1, 2]}
      >
        {/* Lights */}
        <ambientLight intensity={0.6} />
        <directionalLight position={[5, 5, 5]} intensity={1} />

        {/* Centered rotating model */}
        <RotatingModel />

        {/* Environment */}
        <Environment preset="city" />
      </Canvas>
    </div>
  );
}
