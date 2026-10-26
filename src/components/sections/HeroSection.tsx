"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ArrowDownRight, ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { useSceneStore } from "@/lib/store";
import { PROJECTS } from "@/data/projects";

export default function HeroSection() {
  const containerRef = useRef<HTMLElement>(null);
  const [selectedIdx, setSelectedIdx] = useState(0);

  const setCursor = useSceneStore((s) => s.setCursor);
  const setActiveCluster = useSceneStore((s) => s.setActiveCluster);

  const previewProject = PROJECTS[selectedIdx] || PROJECTS[0];

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion || !containerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".hero-reveal",
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.95,
          stagger: 0.1,
          ease: "expo.out",
          delay: 0.1,
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const handleSelectProject = (idx: number) => {
    setSelectedIdx(idx);
    setActiveCluster(PROJECTS[idx].clusterId);
  };

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative min-h-screen flex flex-col justify-between pt-28 md:pt-36 pb-12 md:pb-16 z-10"
    >
      <div className="max-w-[1600px] w-full mx-auto px-6 md:px-10 my-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
          {/* Left Asymmetric Editorial Column */}
          <div className="lg:col-span-7 space-y-7">
            {/* Identity & Availability Label */}
            <div className="hero-reveal space-y-2 border-l-2 border-[#A6D8CD] pl-4">
              <div className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.18em] uppercase text-[#A6D8CD]">
                <span className="w-2 h-2 rounded-full bg-[#A6D8CD]" />
                <span>AVAILABLE FOR CUSTOM SOFTWARE, AI &amp; WEB PROJECTS</span>
              </div>
              <p className="font-mono text-xs tracking-[0.2em] uppercase text-[#F2F0EA]">
                MISAEL IMANUEL SOEDJAK — FULL-STACK DEVELOPER · AI ENGINEER · FOUNDER
              </p>
            </div>

            {/* Oversized Display Headline */}
            <h1 className="hero-reveal font-display text-[clamp(3rem,7.8vw,7rem)] font-bold leading-[0.92] tracking-[-0.04em] text-[#F2F0EA] uppercase">
              <span className="block">ENGINEERING</span>
              <span className="block text-[#AEB8C1]">WHAT&apos;S NEXT.</span>
            </h1>

            {/* Clear Consumer & Client Value Proposition */}
            <div className="hero-reveal space-y-4 max-w-[62ch]">
              <p className="text-lg md:text-xl text-[#F2F0EA]/95 leading-relaxed font-normal">
                I design and build production web applications, e-commerce
                stores, online learning platforms, and custom AI assistants that
                turn complex business operations into fast, effortless software.
              </p>
              <p className="text-sm md:text-base text-[#969B9F] leading-relaxed">
                From school-wide grading and payment systems used by{" "}
                <strong className="text-[#F2F0EA] font-medium">
                  100% of teaching staff
                </strong>{" "}
                to commercial EdTech platforms and interactive 3D brand
                experiences—every project is engineered for real users and
                measurable business impact.
              </p>
            </div>

            {/* Headline Track-Record Proof Bar */}
            <div className="hero-reveal grid grid-cols-3 gap-4 pt-2 max-w-xl border-t border-b border-[#34383D]/80 py-4">
              <div>
                <p className="font-display text-2xl md:text-3xl font-bold text-[#F2F0EA]">
                  6+ Systems
                </p>
                <p className="font-mono text-[10px] tracking-[0.15em] uppercase text-[#969B9F] mt-0.5">
                  Shipped &amp; Documented
                </p>
              </div>
              <div className="border-l border-[#34383D] pl-4">
                <p className="font-display text-2xl md:text-3xl font-bold text-[#A6D8CD]">
                  100%
                </p>
                <p className="font-mono text-[10px] tracking-[0.15em] uppercase text-[#969B9F] mt-0.5">
                  Staff Adoption (CAB)
                </p>
              </div>
              <div className="border-l border-[#34383D] pl-4">
                <p className="font-display text-2xl md:text-3xl font-bold text-[#A6C5E4]">
                  +120%
                </p>
                <p className="font-mono text-[10px] tracking-[0.15em] uppercase text-[#969B9F] mt-0.5">
                  Inquiry Growth (Nova)
                </p>
              </div>
            </div>

            {/* Primary Actions */}
            <div className="hero-reveal flex flex-wrap items-center gap-4 pt-1">
              <a
                href="#work"
                onMouseEnter={() => setCursor("link")}
                onMouseLeave={() => setCursor("default")}
                className="group inline-flex items-center gap-3 min-h-[48px] px-7 py-3.5 bg-[#F2F0EA] text-[#0B0D10] font-mono text-xs font-medium tracking-[0.18em] uppercase hover:bg-[#A6D8CD] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A6D8CD]"
              >
                <span>Explore Featured Work</span>
                <ArrowDownRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>

              <a
                href="#capabilities"
                onMouseEnter={() => setCursor("link")}
                onMouseLeave={() => setCursor("default")}
                className="group inline-flex items-center gap-3 min-h-[48px] px-6 py-3.5 border border-[#34383D] bg-[#15181B]/80 backdrop-blur-sm text-[#F2F0EA] font-mono text-xs tracking-[0.18em] uppercase hover:border-[#A6D8CD] hover:text-[#A6D8CD] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A6D8CD]"
              >
                <span>Services &amp; Capabilities</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          </div>

          {/* Right Column: Interactive Featured Project & Impact Previewer */}
          <div className="hero-reveal lg:col-span-5 border border-[#34383D] bg-[#0B0D10]/85 backdrop-blur-md p-6 space-y-5">
            <div className="flex items-center justify-between border-b border-[#34383D] pb-3.5">
              <div>
                <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#A6D8CD] block">
                  INTERACTIVE WORK EXPLORER
                </span>
                <p className="text-xs text-[#969B9F] mt-0.5">
                  Select a project below to preview its real-world impact &amp; focus the 3D network:
                </p>
              </div>
              <span className="font-mono text-[10px] px-2.5 py-1 border border-[#34383D] text-[#F2F0EA] shrink-0">
                0{selectedIdx + 1} / 06
              </span>
            </div>

            {/* 6 Project Selector Buttons (>= 44px touch targets, persistent selection) */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {PROJECTS.map((proj, idx) => {
                const isSelected = selectedIdx === idx;
                const shortLabels: Record<string, string> = {
                  "lighthouse-suite": "Lighthouse AI",
                  "nova-academy": "Nova Academy",
                  "maganta-creo": "Maganta × Creo",
                  "cab-bookstore": "CAB Bookstore",
                  "cab-eraport": "CAB E-Raport",
                  "cab-payroll-portal": "CAB Payroll & Web",
                };
                return (
                  <button
                    key={proj.slug}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => handleSelectProject(idx)}
                    onMouseEnter={() => handleSelectProject(idx)}
                    className={`min-h-[44px] text-left px-3 py-2 border font-mono text-[11px] tracking-[0.1em] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A6D8CD] ${
                      isSelected
                        ? "border-[#A6D8CD] bg-[#A6D8CD]/15 text-[#F2F0EA] font-medium"
                        : "border-[#34383D]/80 bg-[#15181B]/70 text-[#969B9F] hover:text-[#F2F0EA] hover:border-[#AEB8C1]"
                    }`}
                  >
                    <span className="text-[#A6D8CD] block text-[9px] tracking-[0.18em]">
                      PROJECT {proj.number}
                    </span>
                    <span className="truncate block">
                      {shortLabels[proj.slug] || proj.title}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Live Selected Project Consumer Preview Card */}
            <div className="border border-[#34383D] bg-[#15181B]/90 p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#A6D8CD]">
                  {previewProject.category}
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] px-2.5 py-0.5 bg-[#A6D8CD]/10 border border-[#A6D8CD]/40 text-[#A6D8CD]">
                  <CheckCircle2 className="w-3 h-3" />
                  {previewProject.projectStatus}
                </span>
              </div>

              <div>
                <h2 className="font-display text-xl font-bold text-[#F2F0EA]">
                  {previewProject.title}
                </h2>
                <p className="font-mono text-[11px] text-[#AEB8C1] mt-0.5">
                  Built for: {previewProject.audience}
                </p>
              </div>

              <p className="text-xs md:text-sm text-[#969B9F] leading-relaxed">
                {previewProject.description}
              </p>

              {/* Verified Outcomes Preview Row */}
              <div className="grid grid-cols-3 gap-2 pt-3 border-t border-[#34383D]/70">
                {previewProject.caseStudy.verifiedOutcomes.map((out) => (
                  <div key={out.label} className="bg-[#0B0D10] p-2.5 border border-[#34383D]/60">
                    <p className="font-display text-sm md:text-base font-bold text-[#F2F0EA]">
                      {out.metric}
                    </p>
                    <p className="font-mono text-[9px] tracking-[0.12em] uppercase text-[#969B9F] truncate">
                      {out.label}
                    </p>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between pt-2">
                <Link
                  href={`/work/${previewProject.slug}`}
                  className="inline-flex items-center gap-2 min-h-[44px] font-mono text-xs text-[#A6D8CD] hover:underline underline-offset-4"
                >
                  <span>Read Full Case Study</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
                <a
                  href={`#project-${previewProject.slug}`}
                  className="inline-flex items-center gap-1.5 min-h-[44px] font-mono text-[11px] text-[#969B9F] hover:text-[#F2F0EA]"
                >
                  <span>Preview Below ↓</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Scroll & Coordinate Bar */}
      <div className="max-w-[1600px] w-full mx-auto px-6 md:px-10 pt-10">
        <div className="border-t border-[#34383D] pt-5 flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] tracking-[0.2em] uppercase text-[#969B9F]">
          <span>ENGINEERING INTELLIGENCE. BUILDING WHAT COMES NEXT.</span>
          <a
            href="#work"
            className="inline-flex items-center gap-2 min-h-[44px] text-[#F2F0EA] hover:text-[#A6D8CD] transition-colors"
          >
            <span>SCROLL TO SELECTED PROJECTS</span>
            <ArrowDownRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
