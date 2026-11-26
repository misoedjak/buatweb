"use client";

import React from "react";
import { EXPERIENCES } from "@/data/experience";
import {
  DotMatrix,
  LineStarRule,
  TopographicWaves,
} from "@/components/ui/BrandMotifs";

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      className="relative bg-white pt-20 md:pt-28 pb-16 overflow-hidden scroll-mt-20"
    >
      {/* Bottom-Right Subtle Wave Motif (Slide 5) */}
      <TopographicWaves className="pointer-events-none absolute bottom-10 -right-12 w-60 h-60 text-[#EFF1F4] select-none" />

      <div className="relative z-10 max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Slide 5 Header Row: WORK EXPERIENCE + Dot Matrix + LineStarRule */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-14 md:pb-16">
          <h2 className="font-display text-[clamp(3.2rem,7vw,5.8rem)] leading-[0.92] uppercase text-[#004AAD]">
            WORK EXPERIENCE
          </h2>

          <div className="hidden md:flex items-center gap-10">
            <DotMatrix rows={5} cols={4} className="text-[#004AAD]" />
            <LineStarRule className="w-36 h-10 text-[#004AAD]" />
          </div>
        </div>

        {/* Clean Editorial Columns with Crisp 2px #004AAD Rules (Exact Slide 5 Rhythm) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12">
          {EXPERIENCES.map((exp) => (
            <article key={`${exp.organization}-${exp.role}`} className="space-y-4">
              <div>
                <h3 className="font-sans text-2xl font-extrabold text-[#004AAD] leading-snug">
                  {exp.role}
                </h3>
                <p className="text-base font-bold text-[#004AAD] mt-1 tabular-nums">
                  {exp.organization} · {exp.period}
                </p>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#3A5683] mt-1">
                  {exp.location}
                </p>
              </div>

              {/* Signature Slide 5 Solid Cobalt Horizontal Rule */}
              <div className="w-full h-[2.5px] bg-[#004AAD]" />

              <ul className="space-y-2.5 pt-1">
                {exp.highlights.slice(0, 3).map((item) => (
                  <li
                    key={item}
                    className="text-sm sm:text-[15px] text-[#0D2448] leading-relaxed"
                  >
                    {item}
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-1.5 pt-2">
                {exp.technologies.slice(0, 5).map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-full bg-[#EFF5FF] text-xs font-semibold text-[#004AAD]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Signature Slide 5 Bottom Cobalt Rounded Bar */}
      <div className="mt-16 pl-5 sm:pl-12 lg:pl-20">
        <div className="h-12 sm:h-14 w-full bg-[#004AAD] rounded-tl-[24px] flex items-center px-6 sm:px-10">
          <p className="text-xs sm:text-sm font-bold tracking-wider uppercase text-[#DCEBFF]">
            BUATWEB · Buatweb.com — Production Engineering &amp; Real Client Outcomes
          </p>
        </div>
      </div>
    </section>
  );
}
