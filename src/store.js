import { create } from 'zustand'

export const useStore = create((set) => ({
  scrollProgress: 0,
  setScrollProgress: (progress) => set({ scrollProgress: progress }),
  activeProject: null,
  setActiveProject: (index) => set({ activeProject: index }),
  pointerPosition: { x: 0, y: 0 },
  setPointerPosition: (pos) => set({ pointerPosition: pos }),
}))
