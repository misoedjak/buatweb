"use client";

import React, { useEffect, useRef, useState } from "react";
import { useSceneStore } from "@/lib/store";

export default function CustomCursor() {
  const outerRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const [hasFinePointer, setHasFinePointer] = useState(false);

  const cursorMode = useSceneStore((s) => s.cursorMode);
  const cursorLabel = useSceneStore((s) => s.cursorLabel);
  const reducedMotion = useSceneStore((s) => s.reducedMotion);

  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine)");
    setHasFinePointer(mq.matches);

    if (!mq.matches || reducedMotion) return;

    let mouseX = -100;
    let mouseY = -100;
    let currentX = -100;
    let currentY = -100;
    let rafId = 0;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      }
    };

    const tick = () => {
      currentX += (mouseX - currentX) * 0.18;
      currentY += (mouseY - currentY) * 0.18;
      if (outerRef.current) {
        outerRef.current.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      cancelAnimationFrame(rafId);
    };
  }, [reducedMotion]);

  if (!hasFinePointer || reducedMotion) return null;

  const isExpanded = cursorMode === "project" || Boolean(cursorLabel);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[90] hidden lg:block overflow-hidden"
      aria-hidden="true"
    >
      {/* Center Precision Dot */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 -ml-1 -mt-1 w-2 h-2 rounded-full bg-[#A6D8CD] transition-opacity duration-200"
        style={{ opacity: isExpanded ? 0 : 0.85 }}
      />

      {/* Architectural Outer Ring / Label Pill */}
      <div
        ref={outerRef}
        className="fixed top-0 left-0 flex items-center justify-center transition-all duration-300 ease-out"
        style={{
          marginLeft: isExpanded ? "-56px" : "-18px",
          marginTop: isExpanded ? "-20px" : "-18px",
          width: isExpanded ? "112px" : "36px",
          height: isExpanded ? "40px" : "36px",
          borderRadius: isExpanded ? "9999px" : "50%",
          border: isExpanded
            ? "1px solid rgba(166, 216, 205, 0.65)"
            : "1px solid rgba(174, 184, 193, 0.35)",
          backgroundColor: isExpanded
            ? "rgba(11, 13, 16, 0.88)"
            : "transparent",
          backdropFilter: isExpanded ? "blur(8px)" : "none",
        }}
      >
        {isExpanded && (
          <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#F2F0EA] whitespace-nowrap px-2">
            {cursorLabel || "EXPLORE"}
          </span>
        )}
      </div>
    </div>
  );
}
