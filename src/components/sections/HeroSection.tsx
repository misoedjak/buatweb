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
      className="relative min-h-0 lg:min-h-[600px] bg-white overflow-hidden pt-20 lg:pt-24 flex items-end"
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
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-end">
          {/* Left Typography & Brand Column — centered & punchy on mobile, left-aligned on desktop */}
          <div className="lg:col-span-8 self-center pt-5 pb-2 lg:py-12 text-center lg:text-left">
            {/* Script Signature */}
            <div className="relative inline-block max-w-full">
              <p className="font-script text-[clamp(2rem,6vw,3.9rem)] leading-[1.15] pb-1 text-[#004AAD] lg:pr-4">
                Misael Imanuel Soedjak
              </p>
            </div>

            {/* Oversized Condensed Display Headline (Exact Anton #004AAD) */}
            <h1 className="font-display text-[clamp(2.85rem,11vw,5.6rem)] leading-[0.92] uppercase text-[#004AAD] mt-1 sm:mt-3 tracking-[0.01em]">
              WEB DEVELOPER
            </h1>

            {/* Signature Slide 1 Brand Row: Logo hidden on mobile (already in navbar), shown on sm+ */}
            <div className="mt-4 sm:mt-8 flex flex-col sm:flex-row sm:items-center justify-center lg:justify-start gap-4 sm:gap-7 max-w-3xl mx-auto lg:mx-0">
              <div className="hidden sm:flex items-center gap-3.5 shrink-0">
                <BuatwebLogo className="w-14 h-11 md:w-16 md:h-12 text-[#004AAD] shrink-0" />
                <div className="leading-tight text-left">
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

              <p className="text-[14.5px] sm:text-base md:text-[17px] leading-relaxed text-[#1A3561] lg:text-[#004AAD] font-medium max-w-[44ch] sm:max-w-[48ch] mx-auto lg:mx-0">
                {lang === "id" ? (
                  <>
                    Full-stack web developer dan pendiri{" "}
                    <strong className="font-bold text-[#004AAD]">Buatweb.com</strong>,
                    membangun website, aplikasi web, toko online, sistem
                    internal, dan berbagai solusi digital lainnya{" "}
                    <strong className="font-bold text-[#004AAD]">sesuai request</strong>{" "}
                    kebutuhan bisnis maupun organisasi Anda.
                  </>
                ) : (
                  <>
                    Full-stack web developer and founder of{" "}
                    <strong className="font-bold text-[#004AAD]">Buatweb.com</strong>,
                    building websites, web apps, online stores, internal
                    systems, and any other digital solutions{" "}
                    <strong className="font-bold text-[#004AAD]">custom-built to request</strong>.
                  </>
                )}
              </p>
            </div>

            {/* Primary Actions — 2 balanced side-by-side pills on mobile */}
            <div className="mt-6 sm:mt-8 grid grid-cols-2 sm:flex sm:flex-wrap items-center justify-center lg:justify-start gap-2.5 sm:gap-4 max-w-md sm:max-w-none mx-auto lg:mx-0">
              <Link
                href="/#work"
                className="group inline-flex items-center justify-center gap-1.5 sm:gap-2.5 min-h-[46px] sm:min-h-[48px] px-4 sm:px-7 py-2.5 sm:py-3 rounded-full bg-[#004AAD] text-white text-[13px] sm:text-base font-semibold hover:bg-[#003580] hover:-translate-y-0.5 active:scale-[0.98] transition-all shadow-[0_10px_24px_rgba(0,74,173,0.22)] hover:shadow-[0_14px_28px_rgba(0,74,173,0.3)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#004AAD]"
              >
                <span>
                  {lang === "id"
                    ? "Portofolio"
                    : "Portfolio"}
                </span>
                <ArrowDownRight className="w-4 h-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </Link>

              <Link
                href="/#contact"
                className="group inline-flex items-center justify-center gap-1.5 sm:gap-2.5 min-h-[46px] sm:min-h-[48px] px-4 sm:px-7 py-2.5 sm:py-3 rounded-full border-2 border-[#004AAD] bg-white text-[#004AAD] text-[13px] sm:text-base font-semibold hover:bg-[#004AAD] hover:text-white hover:-translate-y-0.5 active:scale-[0.98] transition-all focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#004AAD]"
              >
                <span>{lang === "id" ? "Mulai Proyek" : "Start a Project"}</span>
                <ArrowUpRight className="w-4 h-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </div>

          {/* Right Portrait Column — Editorial framed mobile portrait with live proof badges */}
          <div className="lg:col-span-4 relative flex justify-center lg:justify-end items-end pt-2 lg:pt-0">
            {/* Mobile / Tablet Cobalt Backdrop Accent Behind Portrait */}
            <div
              aria-hidden="true"
              className="lg:hidden absolute bottom-0 inset-x-1 sm:inset-x-4 h-[82%] bg-gradient-to-b from-[#0057CC] to-[#004AAD] rounded-t-[32px] shadow-[0_-12px_36px_rgba(0,74,173,0.16)]"
            />

            {/* Floating Interactive Proof Bubble 1 (Visible on Mobile & Desktop) */}
            <Link
              href="/#work"
              className="inline-flex items-center gap-2 sm:gap-2.5 absolute z-20 left-2 sm:left-0 lg:-left-10 bottom-[46%] px-3 sm:px-3.5 py-1.5 sm:py-2 rounded-full bg-white/95 backdrop-blur-md border border-[#004AAD]/15 shadow-[0_12px_28px_rgba(0,45,110,0.18)] hover:border-[#004AAD] hover:scale-105 transition-all animate-float-slow"
            >
              <span className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-[#004AAD] text-white text-[11px] sm:text-xs font-extrabold flex items-center justify-center tabular-nums">
                9+
              </span>
              <span className="text-[11px] sm:text-xs font-bold text-[#0D2448] pr-0.5 sm:pr-1">
                {lang === "id" ? "Sistem Aktif" : "Live Systems"}
              </span>
            </Link>

            {/* Floating Interactive Proof Bubble 2 (Visible on Mobile & Desktop) */}
            <Link
              href="/#achievements"
              className="inline-flex items-center gap-2 sm:gap-2.5 absolute z-20 right-2 sm:right-auto sm:left-2 lg:-left-6 bottom-5 sm:bottom-8 px-3 sm:px-3.5 py-1.5 sm:py-2 rounded-full bg-[#0D2448]/95 sm:bg-[#004AAD] text-white border border-white/25 shadow-[0_14px_30px_rgba(0,30,80,0.3)] hover:bg-[#003580] hover:scale-105 transition-all animate-float-delayed"
            >
              <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-[#97C3FF]" />
              <span className="text-[11px] sm:text-xs font-bold pr-0.5 tabular-nums">
                {lang === "id"
                  ? "Custom · Mobile-First"
                  : "Custom · Mobile-First"}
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
              className="relative z-10 w-[235px] sm:w-[270px] lg:w-[290px] xl:w-[320px] h-auto object-contain object-bottom drop-shadow-[0_18px_30px_rgba(0,45,110,0.18)] select-none transition-transform duration-300 ease-out will-change-transform"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
