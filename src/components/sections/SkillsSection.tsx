"use client";

import React, { useState } from "react";
import { TOOLKIT_GROUPS } from "@/data/experience";
import {
  DotMatrix,
  SparkleCluster,
  TopographicWaves,
} from "@/components/ui/BrandMotifs";

const CORE_SKILL_BARS = [
  { label: "FULL-STACK WEB", percent: 95 },
  { label: "AI & AUTOMATION", percent: 90 },
  { label: "EDTECH & CBT SYSTEMS", percent: 92 },
  { label: "PAYMENTS & CLOUD APIS", percent: 88 },
] as const;

export default function SkillsSection() {
  const [activeGroupIdx, setActiveGroupIdx] = useState(0);
  const activeGroup = TOOLKIT_GROUPS[activeGroupIdx] || TOOLKIT_GROUPS[0];

  return (
    <section
      id="skills"
      className="relative bg-white py-20 md:py-28 overflow-hidden scroll-mt-20"
    >
      {/* Bottom-Left Subtle Wave Watermark (Slide 4) */}
      <TopographicWaves className="pointer-events-none absolute -bottom-16 -left-16 w-64 h-64 text-[#EFF1F4] select-none" />

      <div className="relative z-10 max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Column: MY SKILLS + Narrative + Dot Matrix */}
          <div className="lg:col-span-5 space-y-6">
            <div className="relative inline-flex items-start gap-4">
              <h2 className="font-display text-[clamp(3.2rem,7vw,5.8rem)] leading-[0.92] uppercase text-[#004AAD]">
                MY SKILLS
              </h2>
              <SparkleCluster className="w-12 h-12 text-[#004AAD] -mt-3 shrink-0" />
            </div>

            <p className="text-base md:text-lg text-[#0D2448] leading-relaxed max-w-[48ch]">
              Through <strong className="text-[#004AAD]">BUATWEB (Buatweb.com)</strong>,
              I engineer complete end-to-end web products — from responsive
              Next.js frontends and high-speed Python/PHP backends to automated
              payment gateways and guarded AI assistants.
            </p>

            <p className="text-base text-[#3A5683] leading-relaxed max-w-[48ch]">
              Every stack choice prioritizes real-world speed, zero-downtime
              data integrity, and effortless usability for non-technical clients
              and end users.
            </p>

            <div className="pt-4">
              <DotMatrix rows={4} cols={3} className="text-[#004AAD]" />
            </div>
          </div>

          {/* Right Column: Slide 4 Pill Progress Bars + Interactive Tech Stack Filter */}
          <div className="lg:col-span-7 space-y-10">
            {/* Exact Slide 4 Style Pill Bars (#004AAD Fill on #97C3FF Track) */}
            <div className="space-y-6">
              {CORE_SKILL_BARS.map((skill) => (
                <div key={skill.label} className="space-y-2">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-display text-2xl sm:text-3xl uppercase text-[#004AAD]">
                      {skill.label}
                    </h3>
                    <span className="font-display text-2xl sm:text-3xl text-[#004AAD] tabular-nums">
                      {skill.percent}%
                    </span>
                  </div>
                  <div
                    role="progressbar"
                    aria-valuenow={skill.percent}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-label={`${skill.label} proficiency ${skill.percent}%`}
                    className="w-full h-5 sm:h-6 rounded-full bg-[#97C3FF] overflow-hidden"
                  >
                    <div
                      className="h-full rounded-full bg-[#004AAD] transition-all duration-700"
                      style={{ width: `${skill.percent}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Interactive Technical Toolkit Matrix */}
            <div className="rounded-[28px] border-2 border-[#004AAD]/15 bg-[#F7FAFF] p-6 sm:p-7 space-y-5">
              <div className="flex flex-wrap gap-2">
                {TOOLKIT_GROUPS.map((group, idx) => {
                  const active = idx === activeGroupIdx;
                  return (
                    <button
                      key={group.category}
                      type="button"
                      onClick={() => setActiveGroupIdx(idx)}
                      aria-pressed={active}
                      className={`min-h-[40px] px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                        active
                          ? "bg-[#004AAD] text-white"
                          : "bg-white text-[#004AAD] border border-[#004AAD]/20 hover:border-[#004AAD]"
                      }`}
                    >
                      {group.category}
                    </button>
                  );
                })}
              </div>

              <div className="space-y-3 pt-1">
                <p className="text-sm text-[#3A5683] leading-relaxed">
                  {activeGroup.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {activeGroup.items.map((tool) => (
                    <span
                      key={tool}
                      className="px-3.5 py-1.5 rounded-full bg-white border border-[#004AAD]/20 text-sm font-semibold text-[#0D2448]"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
