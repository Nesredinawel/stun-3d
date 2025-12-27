import { create } from "zustand";

type AppState = {
  isLoaded: boolean;
  setLoaded: () => void;
};

export const useAppStore = create<AppState>((set) => ({
  isLoaded: false,
  setLoaded: () => set({ isLoaded: true }),
}));
