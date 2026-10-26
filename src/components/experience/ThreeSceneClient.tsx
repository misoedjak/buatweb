"use client";

import React, { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import IntelligenceNetwork from "./IntelligenceNetwork";

export default function ThreeSceneClient({ isMobile }: { isMobile: boolean }) {
  return (
    <Canvas
      dpr={isMobile ? [1, 1.25] : [1, 1.75]}
      camera={{ position: [0, 0, 7.8], fov: 44, near: 0.1, far: 45 }}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      }}
    >
      <fog attach="fog" args={["#0B0D10", 5.5, 15.5]} />
      <Suspense fallback={null}>
        <IntelligenceNetwork isMobile={isMobile} />
      </Suspense>
    </Canvas>
  );
}
