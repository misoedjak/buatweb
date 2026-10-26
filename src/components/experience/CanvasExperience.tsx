"use client";

import React, { Suspense, useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { useSceneStore } from "@/lib/store";

const ThreeSceneClient = dynamic(() => import("./ThreeSceneClient"), {
  ssr: false,
});

function ArchitecturalFallback() {
  return (
    <div
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-[#0B0D10]"
      aria-hidden="true"
    >
      <svg
        className="w-full h-full opacity-25"
        viewBox="0 0 1440 900"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g stroke="#34383D" strokeWidth="0.75">
          <line x1="720" y1="0" x2="720" y2="900" />
          <line x1="0" y1="450" x2="1440" y2="450" />
          <circle cx="720" cy="450" r="260" strokeDasharray="4 6" />
          <circle cx="720" cy="450" r="420" strokeDasharray="2 8" />
          <polygon points="720,190 945,320 945,580 720,710 495,580 495,320" />
        </g>
        <g stroke="#AEB8C1" strokeWidth="1" opacity="0.5">
          <line x1="495" y1="320" x2="945" y2="580" />
          <line x1="945" y1="320" x2="495" y2="580" />
          <line x1="720" y1="190" x2="720" y2="710" />
        </g>
        <g fill="#A6D8CD">
          <circle cx="495" cy="320" r="4" />
          <circle cx="945" cy="320" r="4" />
          <circle cx="945" cy="580" r="4" />
          <circle cx="495" cy="580" r="4" />
          <circle cx="720" cy="190" r="5" />
          <circle cx="720" cy="710" r="5" />
        </g>
      </svg>
    </div>
  );
}

export default function CanvasExperience() {
  const [mounted, setMounted] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  const webglSupported = useSceneStore((s) => s.webglSupported);
  const activeSection = useSceneStore((s) => s.activeSection);
  const activeCluster = useSceneStore((s) => s.activeCluster);
  const setReducedMotion = useSceneStore((s) => s.setReducedMotion);
  const setWebglSupported = useSceneStore((s) => s.setWebglSupported);

  useEffect(() => {
    setMounted(true);

    // Check reduced motion preference
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mediaQuery.matches);
    const onMotionChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mediaQuery.addEventListener("change", onMotionChange);

    // Check mobile viewport
    const onResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    onResize();
    window.addEventListener("resize", onResize);

    // Check WebGL availability safely
    try {
      const canvas = document.createElement("canvas");
      const gl =
        canvas.getContext("webgl2") ||
        canvas.getContext("webgl") ||
        canvas.getContext("experimental-webgl");
      if (!gl) {
        setWebglSupported(false);
      }
    } catch {
      setWebglSupported(false);
    }

    return () => {
      mediaQuery.removeEventListener("change", onMotionChange);
      window.removeEventListener("resize", onResize);
    };
  }, [setReducedMotion, setWebglSupported]);

  return (
    <div
      suppressHydrationWarning
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-[#0B0D10]"
      aria-hidden="true"
    >
      {/* Subtle architectural vignette so text contrast is always >= 7:1 */}
      <div
        className="absolute inset-0 z-10 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 62% 50%, rgba(11,13,16,0.18) 0%, rgba(11,13,16,0.72) 70%, rgba(11,13,16,0.92) 100%)",
        }}
      />

      {/* Subtle Swiss Architectural Grid Hairlines */}
      <div className="absolute inset-0 z-10 pointer-events-none hidden lg:grid grid-cols-12 max-w-[1600px] mx-auto px-8 opacity-[0.07]">
        {Array.from({ length: 12 }).map((_, i) => (
          <div key={i} className="border-r border-[#AEB8C1] first:border-l h-full" />
        ))}
      </div>

      {/* Live 3D Section Indicator */}
      <div className="fixed bottom-6 left-8 z-20 hidden xl:flex items-center gap-4 font-mono text-[10px] tracking-[0.2em] uppercase text-[#969B9F] select-none">
        <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#A6D8CD]" />
        <span>3D NETWORK // {activeSection.toUpperCase()}</span>
        {activeCluster && (
          <span className="text-[#A6D8CD] border-l border-[#34383D] pl-4">
            PROJECT FOCUS: {activeCluster.replace("cluster-", "").toUpperCase()}
          </span>
        )}
      </div>

      {mounted && webglSupported ? (
        <ThreeSceneClient isMobile={isMobile} />
      ) : (
        <ArchitecturalFallback />
      )}
    </div>
  );
}
