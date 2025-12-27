"use client";

import { useGLTF } from "@react-three/drei";

export default function Model(props: any) {
  const { scene } = useGLTF("/models/modelcircle.glb");

  return (
    <primitive
      object={scene}
      scale={1}
      position={[0, 0, 0]}
      {...props}
    />
  );
}
