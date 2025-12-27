import * as THREE from "three";
import { create } from "zustand";

export const useCursorStore = create<{
  position: THREE.Vector3;
  set: (v: THREE.Vector3) => void;
}>((set) => ({
  position: new THREE.Vector3(),
  set: (v) => set({ position: v.clone() }),
}));
