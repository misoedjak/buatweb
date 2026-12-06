"use client";

import React from "react";
import { TopographicWaves } from "@/components/ui/BrandMotifs";
import { useLanguage } from "@/lib/i18n";

const IMPACT_STATS = [
  { value: "9+", idLabel: "Sistem Aktif", enLabel: "Live Systems" },
  { value: "100%", idLabel: "Adopsi Guru & Staf", enLabel: "Staff Adoption" },
  { value: "+120%", idLabel: "Pertumbuhan EdTech", enLabel: "EdTech Growth" },
  { value: "500+", idLabel: "Keluarga Terlayani", enLabel: "Families Served" },
] as const;

const ACHIEVEMENTS = [
  {
    metric: "+120%",
    metricSubId: "Pendaftar",
    metricSubEn: "Inquiries",
    idTitle: "Nova Academy EdTech",
    enTitle: "Nova Academy EdTech",
    idDesc:
      "Platform CBT Matematika Diskrit dengan pembayaran QRIS otomatis dan mentoring Discord.",
    enDesc:
      "Discrete Math CBT platform with automated QRIS checkout and Discord mentoring.",
  },
  {
    metric: "99,9%",
    metricSubId: "Uptime Aktif",
    metricSubEn: "Live Uptime",
    idTitle: "Ekosistem Web Sekolah CAB",
    enTitle: "CAB School Web Ecosystem",
    idDesc:
      "4 sistem web produksi aktif yang dipakai 100% guru dan 500+ keluarga tiap tahun.",
    enDesc:
      "4 live school web systems adopted by 100% of teachers and 500+ families yearly.",
  },
  {
    metric: "Bible",
    metricSubId: "Aplikasi Gereja",
    metricSubEn: "Church App",
    idTitle: "Lighthouse Suite",
    enTitle: "Lighthouse Suite",
    idDesc:
      "Aplikasi gereja dan pembaca Alkitab multi-platform dengan pencarian ayat dan jadwal pelayanan.",
    enDesc:
      "Multi-platform church and Bible companion app with Scripture search and ministry schedules.",
  },
  {
    metric: "2026",
    metricSubId: "Redesign Web",
    metricSubEn: "Web Redesign",
    idTitle: "Maganta Kreasi",
    enTitle: "Maganta Kreasi",
    idDesc:
      "Merancang ulang tampilan website dan katalog produksi event agar jauh lebih rapi dan modern.",
    enDesc:
      "Redesigned the event production website and portfolio showcase for a cleaner, modern look.",
  },
] as const;

export default function AchievementSection() {
  const { lang } = useLanguage();

  return (
    <section
      id="achievements"
      className="relative bg-gradient-to-b from-[#F8FAFF]/85 via-[#F8FAFF]/35 to-white py-10 md:py-16 overflow-hidden scroll-mt-20"
    >
      <TopographicWaves className="pointer-events-none absolute -bottom-16 -left-16 w-52 h-52 text-[#EFF1F4] select-none" />

      <div className="relative z-10 max-w-[1180px] mx-auto px-5 sm:px-8 lg:px-10 space-y-5 md:space-y-8">
        <h2 className="font-display text-[clamp(2.3rem,4.4vw,3.6rem)] leading-[0.92] uppercase text-[#004AAD]">
          {lang === "id" ? "PENCAPAIAN" : "ACHIEVEMENT"}
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 lg:gap-12 items-center">
          {/* Left Column: Compact, Neat Cobalt Impact Plaque */}
          <div className="lg:col-span-5">
            <div className="rounded-[24px] bg-[#004AAD] text-white p-5 sm:p-8 shadow-[0_14px_36px_rgba(0,74,173,0.16)] space-y-4 sm:space-y-6 relative overflow-hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-10 -right-10 w-36 h-36 rounded-full bg-[#97C3FF]/15"
              />
              <div className="relative z-10 space-y-1">
                <p className="text-[11px] font-bold tracking-widest uppercase text-[#97C3FF]">
                  {lang === "id" ? "DAMPAK NYATA" : "VERIFIED IMPACT"}
                </p>
                <p className="font-display text-2xl sm:text-4xl uppercase leading-[0.95] text-white">
                  {lang === "id"
                    ? "TERBUKTI DI PRODUKSI"
                    : "PROVEN IN PRODUCTION"}
                </p>
              </div>

              <dl className="relative z-10 grid grid-cols-2 border-t border-white/20">
                {IMPACT_STATS.map((stat, idx) => (
                  <div
                    key={stat.enLabel}
                    className={`py-3 sm:py-4 space-y-0.5 ${
                      idx % 2 === 0 ? "pr-3 sm:pr-4 border-r border-white/15" : "pl-3 sm:pl-4"
                    } ${idx < 2 ? "border-b border-white/15" : ""}`}
                  >
                    <dt className="font-display text-2xl sm:text-[2.15rem] leading-none text-white tabular-nums">
                      {stat.value}
                    </dt>
                    <dd className="text-[11px] sm:text-xs font-semibold leading-snug text-[#DCEBFF]">
                      {lang === "id" ? stat.idLabel : stat.enLabel}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          {/* Right Column: Compact 2x2 Grid on Mobile + Editorial 4-Row List on Desktop */}
          <div className="lg:col-span-7 grid grid-cols-2 gap-3 sm:block sm:divide-y sm:divide-[#004AAD]/12">
            {ACHIEVEMENTS.map((item) => (
              <div
                key={item.enTitle}
                className="rounded-2xl bg-white border border-[#004AAD]/12 p-3.5 sm:p-0 sm:rounded-none sm:bg-transparent sm:border-0 sm:py-4 sm:first:pt-0 sm:last:pb-0 flex flex-col sm:grid sm:grid-cols-12 gap-1.5 sm:gap-5 items-start sm:items-baseline"
              >
                <div className="sm:col-span-3 flex flex-col items-start gap-0.5">
                  <span className="font-display text-2xl sm:text-3xl leading-none text-[#004AAD] tabular-nums">
                    {item.metric}
                  </span>
                  <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-[#3A5683]">
                    {lang === "id" ? item.metricSubId : item.metricSubEn}
                  </span>
                </div>

                <div className="sm:col-span-9 space-y-0.5">
                  <h3 className="font-sans text-xs sm:text-lg font-extrabold text-[#004AAD] leading-snug">
                    {lang === "id" ? item.idTitle : item.enTitle}
                  </h3>
                  <p className="text-[11px] sm:text-sm text-[#3A5683] leading-relaxed line-clamp-2 sm:line-clamp-none">
                    {lang === "id" ? item.idDesc : item.enDesc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
