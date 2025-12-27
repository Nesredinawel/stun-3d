import { useThree } from "@react-three/fiber";
import { useEffect, useState } from "react";
import * as THREE from "three";

export function useCursorPosition() {
  const { camera } = useThree();
  const [pos, setPos] = useState(new THREE.Vector3());

  useEffect(() => {
    function onMove(e: MouseEvent) {
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = -(e.clientY / window.innerHeight) * 2 + 1;

      const v = new THREE.Vector3(x, y, 0);
      v.unproject(camera);

      setPos(new THREE.Vector3(v.x, 0, v.z));
    }

    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [camera]);

  return pos;
}
