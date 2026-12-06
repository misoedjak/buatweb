"use client";

import React, { useState } from "react";
import { GraduationCap } from "lucide-react";
import { TopographicWaves } from "@/components/ui/BrandMotifs";
import Reveal from "@/components/ui/Reveal";
import { useLanguage } from "@/lib/i18n";

const EDUCATION_TIMELINE = [
  {
    school: "SMP MAHANAIM",
    period: "2011–2014",
    idSummary:
      "Membangun fondasi akademik awal dalam matematika, pemecahan masalah analitis, dan kerja tim yang terstruktur.",
    enSummary:
      "Built early academic foundations in mathematics, analytical problem-solving, and structured teamwork.",
  },
  {
    school: "SMA PENABUR 7",
    period: "2014–2017",
    idSummary:
      "Memperkuat penalaran kuantitatif, disiplin logika, serta keterampilan kepemimpinan selama masa sekolah menengah atas.",
    enSummary:
      "Strengthened quantitative reasoning, logical discipline, and leadership skills across senior high studies.",
  },
  {
    school: "BINUS UNIVERSITY",
    period: "2023–2026",
    idSummary:
      "Mendalami ilmu komputer, rekayasa perangkat lunak, dan sistem data sambil membangun berbagai aplikasi produksi nyata di Indonesia.",
    enSummary:
      "Advancing computer science, software engineering, and data systems while shipping real production software across Indonesia.",
  },
] as const;

export default function EducationSection() {
  const { lang } = useLanguage();
  const [activeIdx, setActiveIdx] = useState<number>(2);

  return (
    <section
      id="education"
      className="relative bg-white overflow-hidden pt-10 md:pt-16 pb-6 md:pb-8 scroll-mt-20"
    >
      {/* Top-Left Subtle Wave Motif (Slide 2) */}
      <TopographicWaves className="pointer-events-none absolute -top-10 -left-16 w-60 h-60 text-[#EFF1F4] select-none" />

      {/* Upper White Split Header */}
      <div className="relative z-10 max-w-[1180px] mx-auto px-5 sm:px-8 lg:px-10 pb-7 md:pb-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-center">
          <div className="lg:col-span-5">
            <h2 className="font-display text-[clamp(2.4rem,4.8vw,4.2rem)] leading-[0.92] uppercase text-[#004AAD]">
              {lang === "id" ? "PENDIDIKAN" : "EDUCATION"}
            </h2>
          </div>

          {/* Right Rounded Architectural Academic Highlight Card */}
          <div className="lg:col-span-7">
            <div className="rounded-[24px] sm:rounded-[28px] bg-[#004AAD] text-white p-5 sm:p-9 relative overflow-hidden shadow-[0_16px_40px_rgba(0,74,173,0.16)]">
              <div
                aria-hidden="true"
                className="absolute -right-8 -bottom-8 w-44 h-44 rounded-full bg-[#97C3FF]/15"
              />
              <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 sm:gap-6">
                <div className="space-y-2 sm:space-y-2.5 max-w-lg">
                  <div className="inline-flex items-center gap-2 text-[11px] sm:text-xs font-bold tracking-wider uppercase text-[#97C3FF]">
                    <GraduationCap className="w-4 h-4" />
                    <span>
                      {lang === "id"
                        ? "AKADEMIK · REKAYASA IT · EDUKASI"
                        : "ACADEMIC · IT ENGINEERING · EDUCATION"}
                    </span>
                  </div>
                  <p className="font-display text-xl sm:text-3xl uppercase tracking-wide text-white leading-tight">
                    {lang === "id"
                      ? "WEB DEVELOPMENT, OPERASIONAL IT & EDUKASI INFORMATIKA"
                      : "WEB DEVELOPMENT, IT OPERATIONS & INFORMATICS EDUCATION"}
                  </p>
                  <p className="hidden sm:block text-sm sm:text-base text-[#DCEBFF] leading-relaxed">
                    {lang === "id"
                      ? "Memadukan pendidikan Ilmu Komputer di BINUS dengan peran profesional sebagai IT Web Developer, Staf IT, dan Pengajar Informatika dalam mengelola infrastruktur serta membangun sistem digital institusi."
                      : "Combining a Computer Science background at BINUS with professional roles as an IT Web Developer, IT Staff, and Informatics Educator managing infrastructure and building institutional digital systems."}
                  </p>
                </div>
                <div className="shrink-0 rounded-2xl bg-white/10 border border-white/20 px-4 py-3 sm:px-5 sm:py-4 flex sm:block items-center justify-between gap-3 text-left sm:text-right">
                  <p className="font-display text-2xl sm:text-3xl text-white tabular-nums">
                    2023–2026
                  </p>
                  <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-[#97C3FF] sm:mt-1">
                    BINUS UNIVERSITY
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Full-Bleed Solid Cobalt Blue Timeline Band (Compact 3-column row on mobile) */}
      <Reveal>
        <div className="bg-[#004AAD] text-white">
          <div className="max-w-[1180px] mx-auto px-5 sm:px-8 lg:px-10 py-6 md:py-12">
            <div className="grid grid-cols-3 gap-3 md:gap-0">
              {EDUCATION_TIMELINE.map((item, idx) => {
                const isActive = idx === activeIdx;
                const isLast = idx === EDUCATION_TIMELINE.length - 1;
                return (
                  <div
                    key={item.school}
                    role="button"
                    tabIndex={0}
                    onClick={() => setActiveIdx(idx)}
                    onMouseEnter={() => setActiveIdx(idx)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setActiveIdx(idx);
                      }
                    }}
                    className={`group relative text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white rounded-xl ${
                      !isLast ? "md:pr-10" : ""
                    }`}
                  >
                    {/* Top: Year Pill & School Name */}
                    <div className="space-y-1.5 md:space-y-2.5 pb-3 md:pb-5">
                      <span
                        className={`inline-flex items-center px-2 md:px-3 py-0.5 md:py-1 rounded-full text-[10px] md:text-xs font-extrabold tabular-nums tracking-wide transition-all duration-200 ${
                          isActive
                            ? "bg-white text-[#004AAD] shadow-[0_6px_16px_rgba(0,25,70,0.22)]"
                            : "bg-white/12 text-[#DCEBFF] group-hover:bg-white/20"
                        }`}
                      >
                        {item.period}
                      </span>
                      <h3
                        className={`font-sans text-xs sm:text-base md:text-2xl font-extrabold tracking-tight uppercase leading-tight transition-colors duration-200 ${
                          isActive ? "text-white" : "text-white/75 group-hover:text-white"
                        }`}
                      >
                        {item.school}
                      </h3>
                    </div>

                    {/* Timeline Node & Self-Aligned Horizontal Rail */}
                    <div
                      className={`hidden md:flex items-center h-5 ${
                        !isLast ? "-mr-10" : ""
                      }`}
                    >
                      <span
                        className={`inline-flex shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                          isActive
                            ? "w-4 h-4 bg-white ring-4 ring-[#97C3FF]/45"
                            : "w-3 h-3 bg-[#97C3FF]/75 group-hover:bg-white"
                        }`}
                      />
                      <div
                        className={`h-[2px] flex-1 ml-3 transition-colors duration-300 ${
                          isActive ? "bg-white" : "bg-white/30"
                        }`}
                      />
                    </div>

                    {/* Mobile Divider */}
                    <div
                      aria-hidden="true"
                      className={`md:hidden h-[2px] w-full transition-colors ${
                        isActive ? "bg-white" : "bg-white/30"
                      }`}
                    />
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
