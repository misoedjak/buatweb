"use client";

import React, { useState } from "react";
import { Code2, Workflow, GraduationCap, CreditCard } from "lucide-react";
import { TOOLKIT_GROUPS } from "@/data/experience";
import { TopographicWaves } from "@/components/ui/BrandMotifs";
import Reveal from "@/components/ui/Reveal";
import { useLanguage } from "@/lib/i18n";

const CORE_CAPABILITIES = [
  {
    icon: Code2,
    idTitle: "Web Full-Stack",
    enTitle: "Full-Stack Web",
    idScope: "Antarmuka responsif, API backend, dan aplikasi web custom sesuai request.",
    enScope: "Responsive frontends, backend APIs, and custom web apps built to request.",
    groupIdx: 0,
  },
  {
    icon: Workflow,
    idTitle: "Otomasi & Portal Internal",
    enTitle: "Automation & Internal Portals",
    idScope: "Pengolahan data batch, kontrol akses peran, dan sistem operasional tim.",
    enScope: "Batch data pipelines, role-based access control, and team operations portals.",
    groupIdx: 4,
  },
  {
    icon: GraduationCap,
    idTitle: "Sistem EdTech & CBT",
    enTitle: "EdTech & CBT Systems",
    idScope: "Platform belajar online, ujian berbasis komputer, dan portal rapor akademik.",
    enScope: "Online learning platforms, computer-based testing, and academic grading portals.",
    groupIdx: 1,
  },
  {
    icon: CreditCard,
    idTitle: "Pembayaran & Integrasi API",
    enTitle: "Payments & API Integrations",
    idScope: "Checkout QRIS/Virtual Account (Midtrans & DOKU), webhook, dan sinkronisasi data.",
    enScope: "QRIS/Virtual Account checkouts (Midtrans & DOKU), webhooks, and real-time sync.",
    groupIdx: 5,
  },
] as const;

const TOOLKIT_ID_META: Record<string, { category: string; description: string }> = {
  "01": {
    category: "Frontend & Web",
    description: "Antarmuka web yang cepat, responsif, mudah diakses, dan nyaman dipakai di desktop maupun mobile.",
  },
  "02": {
    category: "Backend & API",
    description: "Logika server yang aman, integrasi webhook pembayaran otomatis, dan arsitektur API yang terukur.",
  },
  "03": {
    category: "Mobile & PWA",
    description: "Aplikasi mobile dan web terpadu dengan penyimpanan lokal cepat yang tetap siap pakai meski offline.",
  },
  "04": {
    category: "Database & Data",
    description: "Basis data relasional terstruktur, penyimpanan lokal, serta pembaruan skema tanpa henti.",
  },
  "05": {
    category: "Otomasi & Portal",
    description: "Otomasi pengolahan data, portal internal berbasis peran, dan proses batch terjadwal.",
  },
  "06": {
    category: "Pembayaran & Cloud",
    description: "Deployment produksi, gerbang pembayaran Indonesia (Midtrans/DOKU), dan integrasi API real-time.",
  },
};

export default function SkillsSection() {
  const { lang } = useLanguage();
  const [activeGroupIdx, setActiveGroupIdx] = useState(0);
  const activeGroup = TOOLKIT_GROUPS[activeGroupIdx] || TOOLKIT_GROUPS[0];

  return (
    <section
      id="skills"
      className="relative bg-gradient-to-b from-[#F4F8FF]/70 via-white to-white py-10 md:py-16 overflow-hidden scroll-mt-20"
    >
      {/* Subtle Bottom-Left Wave Watermark */}
      <TopographicWaves className="pointer-events-none absolute -bottom-16 -left-16 w-60 h-60 text-[#EFF1F4] select-none" />

      <div className="relative z-10 max-w-[1180px] mx-auto px-5 sm:px-8 lg:px-10">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start">
            {/* Left Column: Clean Editorial Intro */}
            <div className="lg:col-span-4 space-y-3 sm:space-y-5">
              <h2 className="font-display text-[clamp(2.4rem,4.8vw,4.2rem)] leading-[0.92] uppercase text-[#004AAD]">
                {lang === "id" ? "KEAHLIAN" : "MY SKILLS"}
              </h2>

              <p className="text-sm sm:text-base text-[#0D2448] leading-relaxed">
                {lang === "id" ? (
                  <>
                    Melalui{" "}
                    <strong className="font-bold text-[#004AAD]">
                      BUATWEB (Buatweb.com)
                    </strong>
                    , saya merancang produk web secara menyeluruh, mulai dari
                    antarmuka Next.js yang responsif dan backend Python/PHP yang
                    andal hingga gerbang pembayaran otomatis dan sistem
                    operasional internal.
                  </>
                ) : (
                  <>
                    Through{" "}
                    <strong className="font-bold text-[#004AAD]">
                      BUATWEB (Buatweb.com)
                    </strong>
                    , I engineer complete end-to-end web products, from
                    responsive Next.js frontends and dependable Python/PHP
                    backends to automated payment gateways and internal
                    operations systems.
                  </>
                )}
              </p>

              <p className="hidden sm:block text-sm sm:text-base text-[#3A5683] leading-relaxed">
                {lang === "id"
                  ? "Klik bidang keahlian di samping untuk melihat daftar teknologi dan perangkat yang saya gunakan di proyek nyata."
                  : "Select any capability area to inspect the exact technologies and tools used across shipped projects."}
              </p>
            </div>

            {/* Right Column: Clean 2x2 Capability Matrix + Tech Stack Explorer */}
            <div className="lg:col-span-8 space-y-4 sm:space-y-6">
              <div className="grid grid-cols-2 gap-2.5 sm:gap-4">
                {CORE_CAPABILITIES.map((cap) => {
                  const Icon = cap.icon;
                  const isLinkedActive = activeGroupIdx === cap.groupIdx;
                  return (
                    <button
                      key={cap.enTitle}
                      type="button"
                      onClick={() => setActiveGroupIdx(cap.groupIdx)}
                      aria-pressed={isLinkedActive}
                      className={`group text-left rounded-2xl p-3.5 sm:p-5 border transition-all duration-200 cursor-pointer flex flex-col sm:flex-row items-start gap-2.5 sm:gap-4 ${
                        isLinkedActive
                          ? "bg-[#F4F8FF] border-[#004AAD]/45 shadow-[0_10px_24px_rgba(0,74,173,0.09)]"
                          : "bg-white border-[#004AAD]/12 hover:border-[#004AAD]/35 hover:bg-[#FAFBFD]"
                      }`}
                    >
                      <div
                        className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center shrink-0 sm:mt-0.5 transition-colors ${
                          isLinkedActive
                            ? "bg-[#004AAD] text-white"
                            : "bg-[#EFF5FF] text-[#004AAD] group-hover:bg-[#004AAD] group-hover:text-white"
                        }`}
                      >
                        <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                      </div>

                      <div className="space-y-1 sm:space-y-1.5">
                        <h3 className="font-sans text-xs sm:text-[15px] font-extrabold tracking-tight text-[#0D2448] leading-snug">
                          {lang === "id" ? cap.idTitle : cap.enTitle}
                        </h3>
                        <p className="hidden sm:block text-xs sm:text-[13px] text-[#3A5683] leading-relaxed">
                          {lang === "id" ? cap.idScope : cap.enScope}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Interactive Tech Stack Explorer */}
              <div className="rounded-[22px] sm:rounded-[24px] border border-[#004AAD]/15 bg-[#F7FAFF] p-4 sm:p-6 space-y-4 sm:space-y-5">
                <div className="flex flex-nowrap overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:flex-wrap sm:pb-0 gap-2">
                  {TOOLKIT_GROUPS.map((group, idx) => {
                    const active = idx === activeGroupIdx;
                    const idMeta = TOOLKIT_ID_META[group.index];
                    return (
                      <button
                        key={group.category}
                        type="button"
                        onClick={() => setActiveGroupIdx(idx)}
                        aria-pressed={active}
                        className={`shrink-0 min-h-[34px] sm:min-h-[36px] px-3 sm:px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer active:scale-95 ${
                          active
                            ? "bg-[#004AAD] text-white shadow-[0_6px_14px_rgba(0,74,173,0.2)]"
                            : "bg-white text-[#3A5683] border border-[#004AAD]/15 hover:border-[#004AAD] hover:text-[#004AAD]"
                        }`}
                      >
                        {lang === "id" && idMeta
                          ? idMeta.category
                          : group.category}
                      </button>
                    );
                  })}
                </div>

                <div className="space-y-3 sm:space-y-3.5 pt-2 border-t border-[#004AAD]/10">
                  <p className="text-xs sm:text-sm text-[#3A5683] leading-relaxed">
                    {lang === "id" && TOOLKIT_ID_META[activeGroup.index]
                      ? TOOLKIT_ID_META[activeGroup.index].description
                      : activeGroup.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5 sm:gap-2">
                    {activeGroup.items.map((tool) => (
                      <span
                        key={tool}
                        className="px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-xl bg-white border border-[#004AAD]/12 text-[11px] sm:text-xs font-semibold text-[#0D2448] shadow-[0_2px_6px_rgba(0,45,110,0.04)]"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
