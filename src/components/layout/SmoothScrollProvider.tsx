"use client";

import React, { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useSceneStore } from "@/lib/store";
import { SectionId } from "@/types/portfolio";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const SECTION_IDS: SectionId[] = [
  "hero",
  "introduction",
  "work",
  "capabilities",
  "experience",
  "toolkit",
  "lab",
  "contact",
];

export default function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let lenis: Lenis | null = null;

    let rafId = 0;

    if (!prefersReducedMotion) {
      lenis = new Lenis({
        duration: 1.15,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        autoRaf: false,
      });

      // Remove lenis HTML classes if we only want smooth wheel without mutating SSR <html> attributes
      document.documentElement.classList.remove("lenis", "lenis-smooth");

      lenis.on("scroll", ScrollTrigger.update);

      const onTick = (time: number) => {
        lenis?.raf(time * 1000);
      };
      gsap.ticker.add(onTick);
      gsap.ticker.lagSmoothing(0);

      rafId = 1;
      const cleanupLenis = () => {
        gsap.ticker.remove(onTick);
        lenis?.destroy();
        document.documentElement.classList.remove(
          "lenis",
          "lenis-smooth",
          "lenis-scrolling",
          "lenis-stopped"
        );
      };
      // attach to instance for cleanup
      (lenis as unknown as { _cleanup?: () => void })._cleanup = cleanupLenis;
    }

    const onScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? window.scrollY / docHeight : 0;
      useSceneStore.getState().setScrollProgress(Math.min(1, Math.max(0, progress)));

      // Determine active section by viewport center
      const viewportMiddle = window.innerHeight * 0.42;
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= viewportMiddle && rect.bottom >= viewportMiddle) {
            if (useSceneStore.getState().activeSection !== id) {
              useSceneStore.getState().setActiveSection(id);
            }
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => {
      window.removeEventListener("scroll", onScroll);
      if (lenis) {
        const customCleanup = (lenis as unknown as { _cleanup?: () => void })._cleanup;
        if (customCleanup) customCleanup();
        else lenis.destroy();
      }
      void rafId;
    };
  }, []);

  return <>{children}</>;
}
