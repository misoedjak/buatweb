"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function IntroSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".intro-reveal",
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.14,
          ease: "expo.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 78%",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="introduction"
      ref={sectionRef}
      className="relative py-28 md:py-40 z-10 border-t border-[#34383D]/70"
    >
      <div className="max-w-[1600px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Section Coordinate Label */}
          <div className="lg:col-span-3 space-y-3 intro-reveal">
            <p className="font-mono text-xs tracking-[0.22em] uppercase text-[#A6D8CD]">
              01 / INTRODUCTION
            </p>
            <div className="h-[1px] w-12 bg-[#34383D]" />
            <p className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#969B9F]">
              PHILOSOPHY &amp; DISCIPLINE
            </p>
          </div>

          {/* Right Editorial Statement */}
          <div className="lg:col-span-9 space-y-12">
            <h2 className="intro-reveal font-display text-[clamp(2rem,4.6vw,4.25rem)] font-bold leading-[1.06] tracking-[-0.03em] text-[#F2F0EA] text-balance">
              &ldquo;I don&apos;t just write code. I turn complex ideas into
              intelligent, purposeful digital systems.&rdquo;
            </h2>

            <div className="intro-reveal grid grid-cols-1 md:grid-cols-12 gap-8 pt-6 border-t border-[#34383D]/80">
              <div className="md:col-span-8">
                <p className="text-lg md:text-xl text-[#969B9F] leading-relaxed">
                  I&apos;m Misael, a developer and entrepreneur working across
                  full-stack engineering, artificial intelligence, educational
                  technology, and creative experiences. My work spans scalable
                  learning platforms, cross-platform applications, AI knowledge
                  systems, and digital tools that solve real-world problems.
                </p>
              </div>

              <div className="md:col-span-4 flex flex-col justify-between border-l border-[#34383D] pl-6 space-y-4">
                <div>
                  <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#969B9F]">
                    OPERATIONAL FOCUS
                  </p>
                  <p className="font-display text-sm font-semibold text-[#F2F0EA] mt-1">
                    Full-Stack · AI Agents · EdTech · Native Runtimes
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#969B9F]">
                    CORE PRINCIPLE
                  </p>
                  <p className="font-mono text-xs text-[#A6D8CD] mt-1">
                    IDEAS → SYSTEMS → VERIFIED OUTCOMES
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
