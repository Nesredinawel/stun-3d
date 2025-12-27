"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls, Environment } from "@react-three/drei";
import Model from "./Model";

export default function Scene() {
  return (
    <Canvas
      camera={{ position: [0, 1.5, 4], fov: 50 }}
      style={{ width: "100%", height: "100%" }}
    >
      {/* Lighting */}
      <ambientLight intensity={0.6} />
      <directionalLight position={[5, 5, 5]} intensity={1} />

      {/* Model */}
      <Model />

      {/* Controls */}
      <OrbitControls enableZoom={true} />

      {/* Environment */}
      <Environment preset="city" />
    </Canvas>
  );
}
