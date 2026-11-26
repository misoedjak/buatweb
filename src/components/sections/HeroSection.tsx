"use client";

import React from "react";
import Link from "next/link";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import {
  GlobeMark,
  SparkleCluster,
  TopographicWaves,
} from "@/components/ui/BrandMotifs";

export default function HeroSection() {
  const bp = process.env.NEXT_PUBLIC_BASE_PATH || "";

  return (
    <section
      id="hero"
      className="relative min-h-[92vh] bg-white overflow-hidden pt-24 lg:pt-28 flex items-end"
    >
      {/* Subtle Topographic Waves Watermark (Top-Right like Slide 1) */}
      <TopographicWaves className="pointer-events-none absolute -top-8 right-[16%] w-72 h-72 text-[#EFF1F4] select-none hidden md:block" />

      {/* Right-Edge Cobalt Royal Blue Rounded Architectural Block (Exact Slide 1 Geometry) */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute top-14 right-0 bottom-0 w-[24%] xl:w-[22%] bg-[#004AAD] rounded-tl-[44px]"
      />

      <div className="relative z-10 max-w-[1380px] w-full mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-end">
          {/* Left Typography & Brand Column */}
          <div className="lg:col-span-8 pb-12 lg:pb-20 pt-6 lg:pt-10">
            {/* Sparkle Cluster Above Script Signature */}
            <div className="relative inline-block max-w-full">
              <SparkleCluster className="w-12 h-12 md:w-14 md:h-14 text-[#004AAD] absolute -top-9 right-10 sm:right-20 pointer-events-none" />
              <p className="font-script text-[clamp(2.6rem,5.8vw,5.1rem)] leading-[1.2] pb-2 text-[#004AAD] pr-6">
                Misael Imanuel Soedjak
              </p>
            </div>

            {/* Oversized Condensed Display Headline (Exact Anton #004AAD) */}
            <h1 className="font-display text-[clamp(3.6rem,9.5vw,7.5rem)] leading-[0.9] uppercase text-[#004AAD] mt-3 sm:mt-4 tracking-[0.01em]">
              WEB DEVELOPER
            </h1>

            {/* Signature Slide 1 Brand Row: Wireframe Globe + BUATWEB | Vertical Rule | Bio */}
            <div className="mt-8 md:mt-10 flex flex-col sm:flex-row sm:items-center gap-5 sm:gap-7 max-w-3xl">
              <div className="flex items-center gap-4 shrink-0">
                <GlobeMark className="w-14 h-9 md:w-16 md:h-10 text-[#004AAD] shrink-0" />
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

              <p className="text-base md:text-[17px] leading-relaxed text-[#004AAD] font-medium max-w-[46ch]">
                Full-stack web developer, AI systems engineer, and founder of{" "}
                <strong className="font-bold">Buatweb.com</strong> — building
                production web platforms, online stores, EdTech systems, and
                custom AI workflows for real businesses.
              </p>
            </div>

            {/* Primary Actions */}
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                href="/#work"
                className="group inline-flex items-center gap-2.5 min-h-[50px] px-7 py-3.5 rounded-full bg-[#004AAD] text-white text-sm md:text-base font-semibold hover:bg-[#003580] transition-colors shadow-[0_10px_24px_rgba(0,74,173,0.22)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#004AAD]"
              >
                <span>Explore Project Portfolio</span>
                <ArrowDownRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </Link>

              <Link
                href="/#contact"
                className="group inline-flex items-center gap-2.5 min-h-[50px] px-7 py-3.5 rounded-full border-2 border-[#004AAD] bg-white text-[#004AAD] text-sm md:text-base font-semibold hover:bg-[#004AAD] hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#004AAD]"
              >
                <span>Start a Project</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </div>

          {/* Right Portrait Column — Overlapping White Ground & Cobalt Block */}
          <div className="lg:col-span-4 relative flex justify-center lg:justify-end items-end">
            {/* Mobile / Tablet Cobalt Backdrop Accent Behind Portrait */}
            <div
              aria-hidden="true"
              className="lg:hidden absolute bottom-0 inset-x-4 h-[78%] bg-[#004AAD] rounded-t-[36px]"
            />
            <img
              src={`${bp}/images/misael-portrait.png`}
              alt="Misael Imanuel Soedjak — Web Developer and Founder of BUATWEB"
              width={543}
              height={968}
              className="relative z-10 w-[260px] sm:w-[320px] lg:w-[360px] xl:w-[400px] h-auto object-contain object-bottom drop-shadow-[0_18px_30px_rgba(0,45,110,0.16)] select-none"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
