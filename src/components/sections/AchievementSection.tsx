"use client";

import React from "react";
import { useLanguage } from "@/lib/i18n";

const IMPACT_STATS = [
  { value: "7+", idLabel: "Sistem Aktif", enLabel: "Live Systems" },
  { value: "100%", idLabel: "Adopsi Guru & Staf", enLabel: "Staff Adoption" },
  { value: "+120%", idLabel: "Pendaftar EdTech", enLabel: "EdTech Growth" },
  { value: "500+", idLabel: "Keluarga Terlayani", enLabel: "Families Served" },
] as const;

const ACHIEVEMENTS = [
  {
    badgeId: "+120% Pendaftar",
    badgeEn: "+120% Inquiries",
    idTitle: "Nova Academy EdTech",
    enTitle: "Nova Academy EdTech",
    idDesc: "Platform CBT Matematika Diskrit dengan QRIS otomatis dan mentoring Discord.",
    enDesc: "Discrete Math CBT platform with automated QRIS checkout and Discord mentoring.",
  },
  {
    badgeId: "99,9% Uptime",
    badgeEn: "99.9% Uptime",
    idTitle: "Ekosistem Web Sekolah CAB",
    enTitle: "CAB School Web Ecosystem",
    idDesc: "4 sistem aktif yang dipakai 100% guru dan 500+ keluarga tiap tahun.",
    enDesc: "4 live school systems used by 100% of teachers and 500+ families yearly.",
  },
  {
    badgeId: "Alkitab & Gereja",
    badgeEn: "Church & Bible App",
    idTitle: "Lighthouse Suite",
    enTitle: "Lighthouse Suite",
    idDesc: "Aplikasi gereja dan pembaca Alkitab multi-platform dengan pencarian ayat dan jadwal pelayanan.",
    enDesc: "Multi-platform church and Bible companion app with Scripture search and ministry coordination.",
  },
  {
    badgeId: "Redesign Web",
    badgeEn: "Web Redesign",
    idTitle: "Maganta Kreasi",
    enTitle: "Maganta Kreasi",
    idDesc: "Merancang ulang tampilan website dan portofolio produksi event agar lebih rapi dan modern.",
    enDesc: "Redesigned the event production website and portfolio showcase for a cleaner, modern structure.",
  },
] as const;

export default function AchievementSection() {
  const { lang } = useLanguage();

  return (
    <section
      id="achievements"
      className="relative bg-gradient-to-b from-[#F8FAFF]/80 via-white to-white py-10 md:py-14 overflow-hidden scroll-mt-20"
    >
      <div className="relative z-10 max-w-[1180px] mx-auto px-5 sm:px-8 lg:px-10 space-y-7">
        {/* Compact Heading + Slim Cobalt Stat Bar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <h2 className="font-display text-[clamp(2.2rem,4.2vw,3.4rem)] leading-[0.92] uppercase text-[#004AAD] shrink-0">
            {lang === "id" ? "PENCAPAIAN" : "ACHIEVEMENT"}
          </h2>

          <dl className="grid grid-cols-2 sm:grid-cols-4 rounded-2xl bg-[#004AAD] text-white px-5 py-4 gap-x-6 gap-y-3 shadow-[0_12px_30px_rgba(0,74,173,0.14)]">
            {IMPACT_STATS.map((stat) => (
              <div key={stat.enLabel} className="space-y-0.5">
                <dt className="font-display text-2xl sm:text-3xl leading-none text-white tabular-nums">
                  {stat.value}
                </dt>
                <dd className="text-[11px] sm:text-xs font-semibold text-[#DCEBFF]">
                  {lang === "id" ? stat.idLabel : stat.enLabel}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Clean 4-Column Compact Milestones (Zero Heavy Boxes) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-4 border-t border-[#004AAD]/12">
          {ACHIEVEMENTS.map((item) => (
            <div key={item.enTitle} className="space-y-1.5">
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#004AAD]/75 tabular-nums">
                {lang === "id" ? item.badgeId : item.badgeEn}
              </p>
              <h3 className="font-sans text-base font-extrabold text-[#004AAD] leading-snug">
                {lang === "id" ? item.idTitle : item.enTitle}
              </h3>
              <p className="text-xs sm:text-sm text-[#3A5683] leading-relaxed">
                {lang === "id" ? item.idDesc : item.enDesc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
