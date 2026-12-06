"use client";

import React from "react";
import { EXPERIENCES } from "@/data/experience";
import { TopographicWaves } from "@/components/ui/BrandMotifs";
import Reveal from "@/components/ui/Reveal";
import { useLanguage } from "@/lib/i18n";

const EXPERIENCES_ID = [
  {
    role: "Founder & Lead Developer",
    organization: "Nova Academy",
    period: "2026–Sekarang",
    location: "Indonesia · Startup EdTech Komersial",
    highlights: [
      "Mendirikan dan membangun platform belajar online yang membantu mahasiswa menguasai Matematika Diskrit.",
      "Merancang sistem ujian berbasis komputer (CBT) lengkap dengan penilaian otomatis, pembahasan langkah demi langkah, dan standar ketuntasan 75%.",
      "Mengintegrasikan pembayaran otomatis QRIS & Virtual Account (DOKU & Midtrans) serta sinkronisasi peran komunitas Discord setelah pembayaran terverifikasi.",
    ],
    technologies: ["PHP", "React", "Tailwind CSS", "MySQL", "Midtrans"],
  },
  {
    role: "Full-Stack Developer",
    organization: "Sekolah Citra Anak Bangsa",
    period: "2023–Sekarang",
    location: "Indonesia · Sistem Institusi & E-Commerce",
    highlights: [
      "Merancang, membangun, dan memelihara 4 sistem produksi aktif yang melayani pimpinan sekolah, guru, tim keuangan, dan 500+ orang tua siswa.",
      "Meluncurkan CAB Online Bookstore (store.citraanakbangsa.com) dengan checkout Midtrans otomatis dan portal E-Rapor (eraport.citraanakbangsa.com) untuk rapor semester.",
      "Mencapai 100% adopsi guru di jenjang SD dan SMP dengan uptime portal 99,9% pada masa penilaian akhir semester.",
    ],
    technologies: ["React 18", "TypeScript", "FastAPI", "Flask", "Python"],
  },
  {
    role: "Pengajar Informatika & Staf IT",
    organization: "Sekolah Citra Anak Bangsa",
    period: "2023–Sekarang",
    location: "Indonesia · Edukasi & Operasional IT",
    highlights: [
      "Menyusun kurikulum pemrograman praktis dan berpikir komputasional mencakup Python, logika algoritma, serta pengembangan web modern.",
      "Mendampingi 7 rekan pendidik hingga lulus program sertifikasi profesi nasional PPG.",
      "Mengelola operasional data institusi Dapodik serta infrastruktur digital sekolah.",
    ],
    technologies: ["Python", "Web Development", "Sistem Data", "Infrastruktur IT", "Mentoring"],
  },
] as const;

export default function ExperienceSection() {
  const { lang } = useLanguage();
  const items = lang === "id" ? EXPERIENCES_ID : EXPERIENCES;

  return (
    <section
      id="experience"
      className="relative bg-gradient-to-b from-[#F8FAFF] via-[#F8FAFF]/45 to-white py-10 md:py-16 overflow-hidden scroll-mt-20"
    >
      {/* Subtle Bottom-Right Wave Watermark */}
      <TopographicWaves className="pointer-events-none absolute bottom-6 -right-12 w-56 h-56 text-[#EFF1F4] select-none" />

      <div className="relative z-10 max-w-[1180px] mx-auto px-5 sm:px-8 lg:px-10">
        <Reveal>
          {/* Clean Editorial Section Heading */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 sm:gap-4 pb-5 md:pb-12">
            <h2 className="font-display text-[clamp(2.4rem,4.8vw,4.2rem)] leading-[0.92] uppercase text-[#004AAD]">
              {lang === "id" ? "PENGALAMAN KERJA" : "WORK EXPERIENCE"}
            </h2>
            <p className="text-xs sm:text-sm font-semibold text-[#3A5683]">
              {lang === "id"
                ? "Rekam jejak pengembangan sistem, operasional IT, dan edukasi"
                : "Track record across web engineering, IT operations, and education"}
            </p>
          </div>

          {/* Mobile Swipe Hint */}
          <div className="md:hidden flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-[#3A5683] pb-3">
            <span>
              {items.length} {lang === "id" ? "Peran Utama" : "Key Roles"}
            </span>
            <span className="text-[#004AAD]">
              {lang === "id" ? "Geser ke samping →" : "Swipe sideways →"}
            </span>
          </div>

          {/* Mobile Horizontal Snap Carousel + Desktop 3 Equal-Height Cards */}
          <div className="flex overflow-x-auto snap-x snap-mandatory gap-4 pb-3 -mx-5 px-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:mx-0 md:px-0 md:pb-0 md:grid md:grid-cols-3 md:gap-6 lg:gap-7 items-stretch">
            {items.map((exp) => (
              <article
                key={`${exp.organization}-${exp.role}`}
                className="w-[84vw] max-w-[325px] shrink-0 snap-start md:w-auto md:max-w-none md:shrink flex flex-col h-full rounded-[24px] border border-[#004AAD]/12 bg-white p-5 md:p-6 hover:border-[#004AAD]/35 hover:shadow-[0_14px_32px_rgba(0,74,173,0.08)] transition-all duration-200"
              >
                {/* Fixed-height Header so all 3 cobalt divider rules align horizontally */}
                <div className="md:min-h-[96px] flex flex-col justify-between">
                  <h3 className="font-sans text-lg md:text-xl font-extrabold text-[#004AAD] leading-snug">
                    {exp.role}
                  </h3>
                  <div className="mt-1.5 md:mt-2 space-y-0.5">
                    <p className="text-xs md:text-sm font-bold text-[#0D2448] tabular-nums">
                      {exp.organization} · {exp.period}
                    </p>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#3A5683]">
                      {exp.location}
                    </p>
                  </div>
                </div>

                {/* Aligned Solid Cobalt Rule */}
                <div className="w-full h-[2px] bg-[#004AAD] my-4 md:my-5" />

                {/* Highlights (2 concise bullets on mobile, all 3 on desktop) */}
                <ul className="space-y-2.5 md:space-y-3 flex-1">
                  {exp.highlights.slice(0, 3).map((item, idx) => (
                    <li
                      key={item}
                      className={`text-xs md:text-sm text-[#0D2448] leading-relaxed ${
                        idx === 2 ? "hidden md:list-item" : ""
                      }`}
                    >
                      {item}
                    </li>
                  ))}
                </ul>

                {/* Bottom-Aligned Tech Pills */}
                <div className="flex flex-wrap gap-1.5 pt-4 mt-4 md:pt-5 md:mt-5 border-t border-[#004AAD]/10">
                  {exp.technologies.slice(0, 5).map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-full bg-[#EFF5FF] text-[11px] md:text-xs font-semibold text-[#004AAD]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
