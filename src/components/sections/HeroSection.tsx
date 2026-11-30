"use client";

import React, { useState, useRef } from "react";
import Link from "next/link";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import {
  BuatwebLogo,
  TopographicWaves,
} from "@/components/ui/BrandMotifs";
import { useLanguage } from "@/lib/i18n";

export default function HeroSection() {
  const bp = process.env.NEXT_PUBLIC_BASE_PATH || "";
  const { lang } = useLanguage();
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const sectionRef = useRef<HTMLElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const normX = (e.clientX - rect.left) / rect.width - 0.5;
    const normY = (e.clientY - rect.top) / rect.height - 0.5;
    setParallax({
      x: Math.max(-1, Math.min(1, normX)),
      y: Math.max(-1, Math.min(1, normY)),
    });
  };

  const handleMouseLeave = () => {
    setParallax({ x: 0, y: 0 });
  };

  return (
    <section
      ref={sectionRef}
      id="hero"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-[84vh] lg:min-h-[600px] bg-white overflow-hidden pt-20 lg:pt-24 flex items-end"
    >
      {/* Subtle Topographic Waves Watermark — shifted left to keep portrait silhouette clean */}
      <TopographicWaves
        style={{
          transform: `translate3d(${parallax.x * -10}px, ${parallax.y * -8}px, 0)`,
        }}
        className="pointer-events-none absolute -top-6 right-[24%] w-64 h-64 text-[#EFF1F4] select-none hidden md:block transition-transform duration-500 ease-out"
      />

      {/* Right-Edge Cobalt Royal Blue Rounded Architectural Block — lowered below header */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute top-20 right-0 bottom-0 w-[23%] xl:w-[21%] bg-[#004AAD] rounded-tl-[40px]"
      />

      <div className="relative z-10 max-w-[1180px] w-full mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-end">
          {/* Left Typography & Brand Column — vertically balanced */}
          <div className="lg:col-span-8 self-center py-8 lg:py-12">
            {/* Script Signature */}
            <div className="relative inline-block max-w-full">
              <p className="font-script text-[clamp(2.2rem,4.2vw,3.9rem)] leading-[1.18] pb-1 text-[#004AAD] pr-4">
                Misael Imanuel Soedjak
              </p>
            </div>

            {/* Oversized Condensed Display Headline (Exact Anton #004AAD) */}
            <h1 className="font-display text-[clamp(3rem,6.8vw,5.6rem)] leading-[0.9] uppercase text-[#004AAD] mt-2 sm:mt-3 tracking-[0.01em]">
              WEB DEVELOPER
            </h1>

            {/* Signature Slide 1 Brand Row: Logo + BUATWEB | Vertical Rule | Open Bio */}
            <div className="mt-7 md:mt-8 flex flex-col sm:flex-row sm:items-center gap-5 sm:gap-7 max-w-3xl">
              <div className="flex items-center gap-3.5 shrink-0">
                <BuatwebLogo className="w-14 h-11 md:w-16 md:h-12 text-[#004AAD] shrink-0" />
                <div className="leading-tight">
                  <p className="font-sans text-xl md:text-2xl font-extrabold tracking-tight text-[#004AAD]">
                    BUATWEB
                  </p>
                  <p className="text-xs font-bold tracking-wider uppercase text-[#3A5683]">
                    Buatweb.com
                  </p>
                </div>
              </div>

              <div
                aria-hidden="true"
                className="hidden sm:block w-[2px] h-16 bg-[#004AAD] shrink-0"
              />

              <p className="text-base md:text-[17px] leading-relaxed text-[#004AAD] font-medium max-w-[48ch]">
                {lang === "id" ? (
                  <>
                    Full-stack web developer dan pendiri{" "}
                    <strong className="font-bold">Buatweb.com</strong>,
                    membangun website, aplikasi web, toko online, sistem
                    internal, dan berbagai solusi digital lainnya{" "}
                    <strong className="font-bold">sesuai request</strong>{" "}
                    kebutuhan bisnis maupun organisasi Anda.
                  </>
                ) : (
                  <>
                    Full-stack web developer and founder of{" "}
                    <strong className="font-bold">Buatweb.com</strong>,
                    building websites, web apps, online stores, internal
                    systems, and any other digital solutions{" "}
                    <strong className="font-bold">custom-built to request</strong>.
                  </>
                )}
              </p>
            </div>

            {/* Primary Actions */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/#work"
                className="group inline-flex items-center gap-2.5 min-h-[48px] px-7 py-3 rounded-full bg-[#004AAD] text-white text-sm md:text-base font-semibold hover:bg-[#003580] hover:-translate-y-0.5 active:scale-[0.98] transition-all shadow-[0_10px_24px_rgba(0,74,173,0.22)] hover:shadow-[0_14px_28px_rgba(0,74,173,0.3)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#004AAD]"
              >
                <span>
                  {lang === "id"
                    ? "Lihat Portofolio Proyek"
                    : "Explore Project Portfolio"}
                </span>
                <ArrowDownRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </Link>

              <Link
                href="/#contact"
                className="group inline-flex items-center gap-2.5 min-h-[48px] px-7 py-3 rounded-full border-2 border-[#004AAD] bg-white text-[#004AAD] text-sm md:text-base font-semibold hover:bg-[#004AAD] hover:text-white hover:-translate-y-0.5 active:scale-[0.98] transition-all focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#004AAD]"
              >
                <span>{lang === "id" ? "Mulai Proyek" : "Start a Project"}</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </div>

          {/* Right Portrait Column — Overlapping White Ground & Cobalt Block with floating proof bubbles */}
          <div className="lg:col-span-4 relative flex justify-center lg:justify-end items-end">
            {/* Mobile / Tablet Cobalt Backdrop Accent Behind Portrait */}
            <div
              aria-hidden="true"
              className="lg:hidden absolute bottom-0 inset-x-4 h-[78%] bg-[#004AAD] rounded-t-[36px]"
            />

            {/* Floating Interactive Proof Bubble 1 (Top-Left of Portrait) */}
            <Link
              href="/#work"
              className="hidden sm:inline-flex items-center gap-2.5 absolute z-20 left-0 lg:-left-10 bottom-[48%] px-3.5 py-2 rounded-full bg-white/95 backdrop-blur-md border border-[#004AAD]/15 shadow-[0_12px_28px_rgba(0,45,110,0.14)] hover:border-[#004AAD] hover:scale-105 transition-all animate-float-slow"
            >
              <span className="w-7 h-7 rounded-full bg-[#004AAD] text-white text-xs font-extrabold flex items-center justify-center tabular-nums">
                6+
              </span>
              <span className="text-xs font-bold text-[#0D2448] pr-1">
                {lang === "id" ? "Sistem Aktif" : "Live Systems"}
              </span>
            </Link>

            {/* Floating Interactive Proof Bubble 2 (Bottom-Left of Portrait) */}
            <Link
              href="/#achievements"
              className="hidden sm:inline-flex items-center gap-2.5 absolute z-20 left-2 lg:-left-6 bottom-8 px-3.5 py-2 rounded-full bg-[#004AAD] text-white shadow-[0_14px_30px_rgba(0,74,173,0.3)] hover:bg-[#003580] hover:scale-105 transition-all animate-float-delayed"
            >
              <span className="w-2.5 h-2.5 rounded-full bg-[#97C3FF]" />
              <span className="text-xs font-bold pr-0.5 tabular-nums">
                {lang === "id"
                  ? "+120% Pertumbuhan · 100% Adopsi"
                  : "+120% Growth · 100% Adoption"}
              </span>
            </Link>

            <img
              src={`${bp}/images/misael-portrait.png`}
              alt="Misael Imanuel Soedjak - Web Developer and Founder of BUATWEB"
              width={543}
              height={968}
              fetchPriority="high"
              style={{
                transform: `translate3d(${parallax.x * 7}px, ${parallax.y * 4}px, 0)`,
              }}
              className="relative z-10 w-[220px] sm:w-[270px] lg:w-[290px] xl:w-[320px] h-auto object-contain object-bottom drop-shadow-[0_18px_30px_rgba(0,45,110,0.16)] select-none transition-transform duration-300 ease-out will-change-transform"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
