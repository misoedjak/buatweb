"use client";

import React from "react";
import Reveal from "@/components/ui/Reveal";
import { useLanguage } from "@/lib/i18n";

const FOCUS_PILLARS = [
  {
    idTitle: "Pengembangan Web",
    enTitle: "Web Development",
    detail: "Next.js, React, TypeScript, PHP, Python",
  },
  {
    idTitle: "Sistem & Integrasi",
    enTitle: "Systems & Integrations",
    detail: "Midtrans, DOKU, Portal Internal, SQL",
  },
  {
    idTitle: "Operasional IT & Edukasi",
    enTitle: "IT Ops & Education",
    detail: "Infrastruktur, Pengajaran Informatika",
  },
] as const;

export default function AboutSection() {
  const { lang } = useLanguage();

  return (
    <section
      id="about"
      className="relative bg-[#004AAD] text-white py-10 md:py-20 scroll-mt-20 overflow-hidden"
    >
      <div className="max-w-[1180px] mx-auto px-5 sm:px-8 lg:px-10">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-14 items-start">
            {/* Left Column: Heading + Grounded Identity Summary */}
            <div className="lg:col-span-5 space-y-4 sm:space-y-6">
              <h2 className="font-display text-[clamp(2.5rem,4.8vw,4.2rem)] leading-[0.92] uppercase text-white">
                {lang === "id" ? "PROFIL" : "PROFILE"}
              </h2>

              <div className="space-y-1 sm:space-y-1.5 pt-0.5 sm:pt-1">
                <p className="font-sans text-xl sm:text-2xl font-extrabold tracking-tight text-white">
                  Misael Imanuel Soedjak
                </p>
                <p className="text-xs sm:text-sm font-semibold text-[#97C3FF]">
                  {lang === "id"
                    ? "IT Web Developer · Staf IT · Pengajar Informatika"
                    : "IT Web Developer · IT Staff · Informatics Educator"}
                </p>
              </div>

              <div className="w-full h-[1px] bg-white/25" />

              <dl className="grid grid-cols-2 gap-3 sm:gap-4 text-xs sm:text-sm">
                <div>
                  <dt className="text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-[#97C3FF]">
                    Studio
                  </dt>
                  <dd className="font-bold text-white mt-0.5">
                    BUATWEB (Buatweb.com)
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-[#97C3FF]">
                    {lang === "id" ? "Domisili" : "Location"}
                  </dt>
                  <dd className="font-bold text-white mt-0.5">Indonesia</dd>
                </div>
                <div className="col-span-2">
                  <dt className="text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-[#97C3FF]">
                    {lang === "id" ? "Layanan" : "Services"}
                  </dt>
                  <dd className="font-medium text-[#EAF2FF] mt-0.5">
                    {lang === "id"
                      ? "Website & aplikasi custom sesuai kebutuhan bisnis maupun institusi"
                      : "Custom websites & web applications tailored for businesses and institutions"}
                  </dd>
                </div>
              </dl>
            </div>

            {/* Right Column: Natural, Human Bio + 3 Clean Focus Pillars */}
            <div className="lg:col-span-7 space-y-4 sm:space-y-6 lg:pt-2">
              <p className="text-sm sm:text-lg text-white leading-relaxed">
                {lang === "id" ? (
                  <>
                    Saya Misael Imanuel Soedjak, seorang IT Web Developer, Staf
                    IT, dan Pengajar Informatika yang juga mendirikan{" "}
                    <strong className="font-bold text-white">
                      Buatweb.com
                    </strong>
                    . Sehari-hari saya terbiasa menangani teknologi dari dua
                    sisi: membangun sistem web yang rapi sekaligus memastikan
                    operasional dan penggunaannya berjalan lancar di lapangan.
                  </>
                ) : (
                  <>
                    I&apos;m Misael Imanuel Soedjak, an IT Web Developer, IT
                    Staff, and Informatics Educator who also founded{" "}
                    <strong className="font-bold text-white">
                      Buatweb.com
                    </strong>
                    . My daily work bridges both sides of technology: building
                    dependable web systems while ensuring smooth day-to-day
                    operations and real adoption.
                  </>
                )}
              </p>

              <p className="hidden sm:block text-base text-[#DCEBFF] leading-relaxed">
                {lang === "id"
                  ? "Berbagai proyek yang sudah saya kerjakan mencakup portal akademik sekolah, toko online dengan pembayaran otomatis, platform belajar, hingga aplikasi operasional tim. Melalui Buatweb.com, saya membantu bisnis maupun organisasi mewujudkan website dan aplikasi sesuai request mereka."
                  : "My shipped work spans school academic portals, automated online stores, learning platforms, and internal operations apps. Through Buatweb.com, I help businesses and organizations build custom websites and applications tailored to their exact request."}
              </p>

              {/* Clean 3-Column Focus Strip (Swipeable row on mobile) */}
              <div className="pt-3 sm:pt-4 flex overflow-x-auto snap-x snap-mandatory gap-3 pb-1 -mx-5 px-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:px-0 sm:pb-0 sm:grid sm:grid-cols-3 sm:gap-4 border-t border-white/25">
                {FOCUS_PILLARS.map((pillar) => (
                  <div
                    key={pillar.enTitle}
                    className="w-[215px] shrink-0 snap-start sm:w-auto sm:shrink rounded-2xl bg-white/8 hover:bg-white/14 transition-colors p-3.5 sm:p-4 space-y-1"
                  >
                    <p className="text-xs sm:text-sm font-extrabold text-white">
                      {lang === "id" ? pillar.idTitle : pillar.enTitle}
                    </p>
                    <p className="text-[11px] sm:text-xs text-[#DCEBFF] leading-relaxed">
                      {pillar.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
