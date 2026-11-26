"use client";

import React from "react";
import { Trophy, BadgeCheck, Award, Zap } from "lucide-react";
import {
  DotMatrix,
  SparkleCluster,
  SpiralMark,
  TopographicWaves,
} from "@/components/ui/BrandMotifs";

const ACHIEVEMENTS = [
  {
    icon: Trophy,
    title: "2026 · +120% Student Inquiry Growth (Nova Academy)",
    description:
      "Founded and engineered a full Discrete Mathematics EdTech startup with mastery-gated CBT exams, automated DOKU/Midtrans QRIS checkout, and instant Discord mentoring onboarding.",
  },
  {
    icon: BadgeCheck,
    title: "2023–2026 · 100% Teacher Adoption & 99.9% Uptime (CAB)",
    description:
      "Shipped 4 live institutional web systems for Sekolah Citra Anak Bangsa—serving 100% of elementary & middle school teachers and 500+ parent families annually.",
  },
  {
    icon: Award,
    title: "PPG Certification Mentorship · 7 Educators Certified",
    description:
      "Mentored 7 fellow educators through Indonesia's national PPG professional certification program while managing institutional Dapodik operations.",
  },
  {
    icon: Zap,
    title: "FinTech Automation · Days of Payroll Cut to Minutes",
    description:
      "Built a Python/Pandas BCA Multi-Payroll batch compiler that eliminates manual spreadsheet cross-checking and guarantees 100% bank-format validation.",
  },
] as const;

const IMPACT_STATS = [
  { value: "6+", label: "Shipped Production Systems" },
  { value: "100%", label: "School Staff Adoption" },
  { value: "+120%", label: "EdTech Inquiry Growth" },
  { value: "500+", label: "Parent Families Served" },
] as const;

export default function AchievementSection() {
  return (
    <section
      id="achievements"
      className="relative bg-white py-20 md:py-28 overflow-hidden scroll-mt-20"
    >
      {/* Bottom-Left Wave & Bottom-Right Spiral Wireframe (Exact Slide 7 Accents) */}
      <TopographicWaves className="pointer-events-none absolute -bottom-16 -left-16 w-60 h-60 text-[#EFF1F4] select-none" />
      <SpiralMark className="pointer-events-none hidden md:block absolute bottom-6 right-8 w-24 h-20 text-[#004AAD]/80 select-none" />

      <div className="relative z-10 max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Column: Tall Rounded Cobalt Showcase Frame (Echoing Slide 7 Left Tall Rounded Visual) */}
          <div className="lg:col-span-5">
            <div className="rounded-[34px] bg-[#004AAD] text-white p-8 sm:p-10 shadow-[0_20px_50px_rgba(0,74,173,0.2)] space-y-8 relative overflow-hidden">
              <div
                aria-hidden="true"
                className="absolute -top-12 -right-12 w-44 h-44 rounded-full bg-[#97C3FF]/15"
              />
              <div className="relative z-10 space-y-2">
                <p className="text-xs font-bold tracking-widest uppercase text-[#97C3FF]">
                  VERIFIED REAL-WORLD IMPACT
                </p>
                <p className="font-display text-4xl sm:text-5xl uppercase leading-[0.95] text-white">
                  SHIPPED &amp; PROVEN IN PRODUCTION
                </p>
              </div>

              <div className="relative z-10 grid grid-cols-2 gap-4">
                {IMPACT_STATS.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl bg-white/10 border border-white/15 p-5 space-y-1"
                  >
                    <p className="font-display text-4xl sm:text-5xl text-white tabular-nums">
                      {stat.value}
                    </p>
                    <p className="text-xs sm:text-sm font-semibold text-[#DCEBFF] leading-snug">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: ACHIEVEMENT + Sparkles + Dot Matrix + Icon-Badged Milestones */}
          <div className="lg:col-span-7 space-y-9 relative">
            <div className="flex items-start justify-between gap-4">
              <div className="inline-flex items-start gap-4">
                <h2 className="font-display text-[clamp(3.2rem,7vw,5.8rem)] leading-[0.92] uppercase text-[#004AAD]">
                  ACHIEVEMENT
                </h2>
                <SparkleCluster className="w-12 h-12 text-[#004AAD] -mt-2 shrink-0" />
              </div>

              <DotMatrix
                rows={5}
                cols={4}
                className="hidden sm:block text-[#004AAD] shrink-0"
              />
            </div>

            <div className="space-y-7">
              {ACHIEVEMENTS.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="flex items-start gap-5">
                    <div className="w-12 h-12 rounded-2xl bg-[#004AAD] text-white flex items-center justify-center shrink-0 mt-0.5 shadow-[0_8px_18px_rgba(0,74,173,0.2)]">
                      <Icon className="w-6 h-6" />
                    </div>
                    <div className="space-y-1.5">
                      <h3 className="font-sans text-xl sm:text-2xl font-extrabold text-[#004AAD] leading-snug">
                        {item.title}
                      </h3>
                      <p className="text-sm sm:text-base text-[#0D2448] leading-relaxed max-w-[54ch]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
