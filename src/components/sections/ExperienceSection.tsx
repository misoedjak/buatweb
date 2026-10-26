"use client";

import React from "react";
import { EXPERIENCES } from "@/data/experience";

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      className="relative py-28 md:py-40 z-10 border-t border-[#34383D]/70"
    >
      <div className="max-w-[1600px] mx-auto px-6 md:px-10">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-16 md:pb-24 border-b border-[#34383D]">
          <div className="lg:col-span-4 space-y-3">
            <p className="font-mono text-xs tracking-[0.22em] uppercase text-[#A6D8CD]">
              04 / EXPERIENCE
            </p>
            <div className="h-[1px] w-12 bg-[#34383D]" />
            <p className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#969B9F]">
              LEADERSHIP, ENGINEERING &amp; EDUCATION
            </p>
          </div>

          <div className="lg:col-span-8">
            <h2 className="font-display text-[clamp(2.8rem,6.5vw,5.6rem)] font-bold leading-[0.94] tracking-[-0.04em] text-[#F2F0EA] uppercase">
              <span className="block">BUILDING WITH</span>
              <span className="block text-[#AEB8C1]">PURPOSE.</span>
            </h2>
          </div>
        </div>

        {/* Editorial Timeline */}
        <div className="divide-y divide-[#34383D]">
          {EXPERIENCES.map((exp, idx) => (
            <div
              key={exp.role + exp.organization}
              className="py-12 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
            >
              {/* Left Period & Index */}
              <div className="lg:col-span-3 space-y-2">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs text-[#A6D8CD]">
                    0{idx + 1} //
                  </span>
                  <span className="font-mono text-xs tracking-[0.18em] uppercase text-[#F2F0EA]">
                    {exp.period}
                  </span>
                </div>
                <p className="font-mono text-[11px] tracking-[0.16em] uppercase text-[#969B9F]">
                  {exp.location}
                </p>
              </div>

              {/* Center Role & Organization */}
              <div className="lg:col-span-4 space-y-2">
                <h3 className="font-display text-2xl md:text-3xl font-bold text-[#F2F0EA]">
                  {exp.role}
                </h3>
                <p className="font-mono text-xs tracking-[0.18em] uppercase text-[#A6C5E4]">
                  {exp.organization}
                </p>
              </div>

              {/* Right Achievements & Verified Evidence */}
              <div className="lg:col-span-5 space-y-5">
                <ul className="space-y-3">
                  {exp.highlights.map((point) => (
                    <li
                      key={point}
                      className="text-base text-[#969B9F] leading-relaxed flex items-start gap-3"
                    >
                      <span className="font-mono text-xs text-[#A6D8CD] mt-1 shrink-0">
                        —
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-1.5 pt-2">
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 border border-[#34383D] bg-[#15181B]/80 font-mono text-[11px] text-[#AEB8C1]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
