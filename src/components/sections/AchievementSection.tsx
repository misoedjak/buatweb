"use client";

import React from "react";
import { TopographicWaves } from "@/components/ui/BrandMotifs";
import { useLanguage } from "@/lib/i18n";

const ACHIEVEMENTS = [
  {
    metric: "+120%",
    metricSubId: "Pendaftar",
    metricSubEn: "Inquiries",
    idTitle: "Nova Academy EdTech",
    enTitle: "Nova Academy EdTech",
    idDesc:
      "Membangun platform CBT Matematika Diskrit dengan pembayaran QRIS otomatis dan mentoring Discord.",
    enDesc:
      "Built a Discrete Math CBT platform with automated QRIS checkout and Discord mentoring.",
  },
  {
    metric: "99,9%",
    metricSubId: "Uptime Aktif",
    metricSubEn: "Live Uptime",
    idTitle: "Ekosistem Web Sekolah CAB",
    enTitle: "CAB School Web Ecosystem",
    idDesc:
      "Meluncurkan 4 sistem produksi aktif yang dipakai 100% guru dan 500+ keluarga tiap tahun.",
    enDesc:
      "Shipped 4 live school systems adopted by 100% of teachers and 500+ families yearly.",
  },
  {
    metric: "7",
    metricSubId: "Pendidik Lulus",
    metricSubEn: "Certified",
    idTitle: "Pendampingan Sertifikasi PPG",
    enTitle: "PPG Certification Mentorship",
    idDesc:
      "Membimbing 7 rekan guru lulus sertifikasi profesi nasional PPG sembari mengelola Dapodik.",
    enDesc:
      "Mentored 7 fellow educators to pass national PPG certification alongside Dapodik ops.",
  },
  {
    metric: "100%",
    metricSubId: "Validasi Bank",
    metricSubEn: "Bank Valid",
    idTitle: "Otomasi Payroll Keuangan",
    enTitle: "Finance Payroll Automation",
    idDesc:
      "Mengubah rekap gaji harian jadi kompilator batch BCA berbasis Python dalam hitungan menit.",
    enDesc:
      "Replaced manual payroll sheets with a Python BCA batch compiler running in minutes.",
  },
] as const;

const IMPACT_STATS = [
  { value: "7+", idLabel: "Sistem Produksi Aktif", enLabel: "Live Production Systems" },
  { value: "100%", idLabel: "Adopsi Guru & Staf", enLabel: "Teacher & Staff Adoption" },
  { value: "+120%", idLabel: "Pertumbuhan EdTech", enLabel: "EdTech Inquiry Growth" },
  { value: "500+", idLabel: "Keluarga Terlayani", enLabel: "Families Served Yearly" },
] as const;

export default function AchievementSection() {
  const { lang } = useLanguage();

  return (
    <section
      id="achievements"
      className="relative bg-gradient-to-b from-[#F8FAFF]/90 via-[#F8FAFF]/40 to-white py-12 md:py-16 overflow-hidden scroll-mt-20"
    >
      <TopographicWaves className="pointer-events-none absolute -bottom-16 -left-16 w-60 h-60 text-[#EFF1F4] select-none" />

      <div className="relative z-10 max-w-[1180px] mx-auto px-5 sm:px-8 lg:px-10 space-y-12">
        {/* Clean Editorial Heading */}
        <h2 className="font-display text-[clamp(2.4rem,4.8vw,4.2rem)] leading-[0.92] uppercase text-[#004AAD]">
          {lang === "id" ? "PENCAPAIAN" : "ACHIEVEMENT"}
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Unified Cobalt Architectural Plaque (Hairline Dividers, No Inner Boxes) */}
          <div className="lg:col-span-5">
            <div className="rounded-[28px] bg-[#004AAD] text-white p-8 sm:p-10 shadow-[0_18px_44px_rgba(0,74,173,0.18)] space-y-8 relative overflow-hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-12 -right-12 w-44 h-44 rounded-full bg-[#97C3FF]/15"
              />
              <div className="relative z-10 space-y-2">
                <p className="text-xs font-bold tracking-widest uppercase text-[#97C3FF]">
                  {lang === "id" ? "DAMPAK NYATA" : "VERIFIED IMPACT"}
                </p>
                <p className="font-display text-4xl sm:text-[2.75rem] uppercase leading-[0.95] text-white">
                  {lang === "id"
                    ? "TERBUKTI DI PRODUKSI"
                    : "PROVEN IN PRODUCTION"}
                </p>
              </div>

              <dl className="relative z-10 grid grid-cols-2 border-t border-white/20">
                {IMPACT_STATS.map((stat, idx) => (
                  <div
                    key={stat.enLabel}
                    className={`py-5 space-y-1 ${
                      idx % 2 === 0 ? "pr-5 border-r border-white/15" : "pl-5"
                    } ${idx < 2 ? "border-b border-white/15" : ""}`}
                  >
                    <dt className="font-display text-4xl sm:text-[2.6rem] leading-none text-white tabular-nums">
                      {stat.value}
                    </dt>
                    <dd className="text-xs sm:text-[13px] font-semibold leading-snug text-[#DCEBFF]">
                      {lang === "id" ? stat.idLabel : stat.enLabel}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          {/* Right Column: Non-Boxy Editorial Milestone Rows with Oversized Metric Anchors */}
          <div className="lg:col-span-7 divide-y divide-[#004AAD]/12">
            {ACHIEVEMENTS.map((item) => (
              <div
                key={item.enTitle}
                className="py-6 first:pt-1 last:pb-1 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-baseline"
              >
                <div className="sm:col-span-4 flex sm:flex-col items-baseline gap-2 sm:gap-0.5">
                  <span className="font-display text-4xl sm:text-[2.6rem] leading-none text-[#004AAD] tabular-nums">
                    {item.metric}
                  </span>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#3A5683]">
                    {lang === "id" ? item.metricSubId : item.metricSubEn}
                  </span>
                </div>

                <div className="sm:col-span-8 space-y-1">
                  <h3 className="font-sans text-lg sm:text-xl font-extrabold text-[#004AAD] leading-snug">
                    {lang === "id" ? item.idTitle : item.enTitle}
                  </h3>
                  <p className="text-sm sm:text-[15px] text-[#3A5683] leading-relaxed">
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
