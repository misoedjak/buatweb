"use client";

import React from "react";
import { GraduationCap } from "lucide-react";
import { DotMatrix, TopographicWaves } from "@/components/ui/BrandMotifs";

const EDUCATION_TIMELINE = [
  {
    school: "SMP MAHANAIM",
    period: "2011–2014",
    summary:
      "Built early academic foundations in mathematics, analytical problem-solving, and structured teamwork.",
  },
  {
    school: "SMA PENABUR 7",
    period: "2014–2017",
    summary:
      "Strengthened quantitative reasoning, logical discipline, and leadership skills across senior high studies.",
  },
  {
    school: "BINUS UNIVERSITY",
    period: "2023–2026",
    summary:
      "Advancing computer science, software engineering, and data systems while shipping real production software across Indonesia.",
  },
] as const;

export default function EducationSection() {
  return (
    <section
      id="education"
      className="relative bg-white overflow-hidden pt-20 md:pt-24 pb-12 scroll-mt-20"
    >
      {/* Top-Left Subtle Wave Motif (Slide 2) */}
      <TopographicWaves className="pointer-events-none absolute -top-10 -left-16 w-60 h-60 text-[#EFF1F4] select-none" />

      {/* Upper White Split Header */}
      <div className="relative z-10 max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 pb-12 md:pb-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5">
            <h2 className="font-display text-[clamp(3.2rem,7vw,6rem)] leading-[0.92] uppercase text-[#004AAD]">
              EDUCATION
            </h2>
          </div>

          {/* Right Rounded Architectural Academic Highlight Card (Echoing Slide 2 Top-Right Rounded Photo Frame) */}
          <div className="lg:col-span-7">
            <div className="rounded-[28px] bg-[#004AAD] text-white p-7 sm:p-9 relative overflow-hidden shadow-[0_16px_40px_rgba(0,74,173,0.16)]">
              <div
                aria-hidden="true"
                className="absolute -right-8 -bottom-8 w-44 h-44 rounded-full bg-[#97C3FF]/15"
              />
              <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                <div className="space-y-2.5 max-w-lg">
                  <div className="inline-flex items-center gap-2 text-xs font-bold tracking-wider uppercase text-[#97C3FF]">
                    <GraduationCap className="w-4 h-4" />
                    <span>ACADEMIC &amp; TEACHING FOUNDATION</span>
                  </div>
                  <p className="font-display text-2xl sm:text-3xl uppercase tracking-wide text-white">
                    FORMAL CS RIGOR MEETS CLASSROOM MENTORSHIP
                  </p>
                  <p className="text-sm sm:text-base text-[#DCEBFF] leading-relaxed">
                    Combining university-level computer science at BINUS with
                    real-world experience teaching K–12 Informatics and shipping
                    school-wide software systems.
                  </p>
                </div>
                <div className="shrink-0 rounded-2xl bg-white/10 border border-white/20 px-5 py-4 text-left sm:text-right">
                  <p className="font-display text-3xl text-white tabular-nums">
                    2023–2026
                  </p>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#97C3FF] mt-1">
                    BINUS UNIVERSITY
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Full-Bleed Solid Cobalt Blue Timeline Band (Exact Slide 2 Layout) */}
      <div className="bg-[#004AAD] text-white">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 py-12 md:py-16">
          {/* Top Row: School Names & Years */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10 pb-7">
            {EDUCATION_TIMELINE.map((item) => (
              <div key={item.school} className="space-y-1.5">
                <h3 className="font-sans text-xl md:text-2xl font-extrabold tracking-tight uppercase text-white">
                  {item.school}
                </h3>
                <p className="text-base font-bold text-[#97C3FF] tabular-nums">
                  {item.period}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Full-Width Crisp Horizontal White Divider Rule (Signature Slide 2 Detail) */}
        <div className="w-full h-[2px] bg-white/90" />

        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 py-10 md:py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
            {EDUCATION_TIMELINE.map((item) => (
              <p
                key={item.school}
                className="text-base text-[#EAF2FF] leading-relaxed"
              >
                {item.summary}
              </p>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom-Left Dot Matrix Accent (Slide 2) */}
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 pt-5">
        <DotMatrix rows={3} cols={4} className="text-[#004AAD]" />
      </div>
    </section>
  );
}
