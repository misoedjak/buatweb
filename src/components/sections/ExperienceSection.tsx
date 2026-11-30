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
      className="relative bg-gradient-to-b from-[#F8FAFF] via-[#F8FAFF]/45 to-white py-12 md:py-16 overflow-hidden scroll-mt-20"
    >
      {/* Subtle Bottom-Right Wave Watermark */}
      <TopographicWaves className="pointer-events-none absolute bottom-6 -right-12 w-56 h-56 text-[#EFF1F4] select-none" />

      <div className="relative z-10 max-w-[1180px] mx-auto px-5 sm:px-8 lg:px-10">
        <Reveal>
          {/* Clean Editorial Section Heading */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-10 md:pb-12">
            <h2 className="font-display text-[clamp(2.4rem,4.8vw,4.2rem)] leading-[0.92] uppercase text-[#004AAD]">
              {lang === "id" ? "PENGALAMAN KERJA" : "WORK EXPERIENCE"}
            </h2>
            <p className="text-xs sm:text-sm font-semibold text-[#3A5683]">
              {lang === "id"
                ? "Rekam jejak pengembangan sistem, operasional IT, dan edukasi"
                : "Track record across web engineering, IT operations, and education"}
            </p>
          </div>

          {/* 3 Equal-Height Cards with Aligned Header Rules & Bottom Baselines */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-7 items-stretch">
            {items.map((exp) => (
              <article
                key={`${exp.organization}-${exp.role}`}
                className="flex flex-col h-full rounded-[24px] border border-[#004AAD]/12 bg-white p-6 hover:border-[#004AAD]/35 hover:shadow-[0_14px_32px_rgba(0,74,173,0.08)] transition-all duration-200"
              >
                {/* Fixed-height Header so all 3 cobalt divider rules align horizontally */}
                <div className="md:min-h-[96px] flex flex-col justify-between">
                  <h3 className="font-sans text-xl font-extrabold text-[#004AAD] leading-snug">
                    {exp.role}
                  </h3>
                  <div className="mt-2 space-y-0.5">
                    <p className="text-sm font-bold text-[#0D2448] tabular-nums">
                      {exp.organization} · {exp.period}
                    </p>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#3A5683]">
                      {exp.location}
                    </p>
                  </div>
                </div>

                {/* Aligned Solid Cobalt Rule */}
                <div className="w-full h-[2px] bg-[#004AAD] my-5" />

                {/* Highlights */}
                <ul className="space-y-3 flex-1">
                  {exp.highlights.slice(0, 3).map((item) => (
                    <li
                      key={item}
                      className="text-sm text-[#0D2448] leading-relaxed"
                    >
                      {item}
                    </li>
                  ))}
                </ul>

                {/* Bottom-Aligned Tech Pills */}
                <div className="flex flex-wrap gap-1.5 pt-5 mt-5 border-t border-[#004AAD]/10">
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
        </Reveal>
      </div>
    </section>
  );
}
