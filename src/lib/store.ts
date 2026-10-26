import { create } from "zustand";
import { ClusterId, SectionId } from "@/types/portfolio";

interface SceneState {
  activeSection: SectionId;
  activeCluster: ClusterId | null;
  highlightedClusters: ClusterId[];
  cursorMode: "default" | "project" | "link" | "Interactive";
  cursorLabel: string;
  scrollProgress: number;
  reducedMotion: boolean;
  webglSupported: boolean;
  setActiveSection: (section: SectionId) => void;
  setActiveCluster: (cluster: ClusterId | null) => void;
  setHighlightedClusters: (clusters: ClusterId[]) => void;
  setCursor: (mode: "default" | "project" | "link" | "Interactive", label?: string) => void;
  setScrollProgress: (progress: number) => void;
  setReducedMotion: (reduced: boolean) => void;
  setWebglSupported: (supported: boolean) => void;
}

export const useSceneStore = create<SceneState>((set) => ({
  activeSection: "hero",
  activeCluster: null,
  highlightedClusters: [],
  cursorMode: "default",
  cursorLabel: "",
  scrollProgress: 0,
  reducedMotion: false,
  webglSupported: true,
  setActiveSection: (activeSection) => set({ activeSection }),
  setActiveCluster: (activeCluster) => set({ activeCluster }),
  setHighlightedClusters: (highlightedClusters) => set({ highlightedClusters }),
  setCursor: (cursorMode, cursorLabel = "") => set({ cursorMode, cursorLabel }),
  setScrollProgress: (scrollProgress) => set({ scrollProgress }),
  setReducedMotion: (reducedMotion) => set({ reducedMotion }),
  setWebglSupported: (webglSupported) => set({ webglSupported }),
}));
