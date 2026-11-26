"use client";

import React from "react";
import { DotMatrix, SparkleCluster } from "@/components/ui/BrandMotifs";

export default function AboutSection() {
  const bp = process.env.NEXT_PUBLIC_BASE_PATH || "";

  return (
    <section
      id="about"
      className="relative bg-white pt-6 pb-20 md:pb-24 scroll-mt-20 overflow-hidden"
    >
      {/* Full-Bleed Cobalt Royal Blue Backdrop with Bottom White Strip (Exact Slide 3) */}
      <div className="relative bg-[#004AAD] text-white pb-16 lg:pb-24 pt-16 md:pt-20">
        {/* Top-Right White Dot Matrix */}
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 relative">
          <DotMatrix
            rows={2}
            cols={3}
            className="hidden lg:block absolute -top-10 right-24 text-white/85"
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center">
            {/* Left Column: Giant White ABOUT ME + Real Bio */}
            <div className="lg:col-span-4 space-y-6">
              <h2 className="font-display text-[clamp(3.4rem,7vw,5.8rem)] leading-[0.92] uppercase text-white">
                ABOUT ME
              </h2>

              <p className="text-base md:text-[17px] text-[#EAF2FF] leading-relaxed">
                I&apos;m Misael Imanuel Soedjak — a full-stack web developer,
                AI systems builder, and founder of{" "}
                <strong className="font-bold text-white">BUATWEB (Buatweb.com)</strong>.
                I don&apos;t just write code; I turn messy manual workflows into
                fast, reliable digital products.
              </p>

              <p className="text-base md:text-[17px] text-[#DCEBFF] leading-relaxed">
                My work spans live institutional school portals, automated
                QRIS/Virtual Account checkouts, online learning platforms, and
                role-safe AI assistants built for real users every day.
              </p>
            </div>

            {/* Center Column: Tall Rounded Portrait Card Overlapping Bottom White Floor (Exact Slide 3) */}
            <div className="lg:col-span-4 flex justify-center lg:-mb-36 relative z-20">
              <div className="w-full max-w-[340px] aspect-[3/4] rounded-[34px] bg-gradient-to-b from-[#D6E7FF] via-[#BDD8FF] to-[#A4C9FF] overflow-hidden flex items-end justify-center pt-5 shadow-[0_24px_56px_rgba(0,38,94,0.28)] border-4 border-white/15">
                <img
                  src={`${bp}/images/misael-portrait.png`}
                  alt="Misael Imanuel Soedjak portrait"
                  width={543}
                  height={968}
                  className="h-full w-auto max-w-[90%] object-contain object-bottom"
                />
              </div>
            </div>

            {/* Right Column: Name, White Rule, Studio Focus, 4-Star Sparkle Row */}
            <div className="lg:col-span-4 space-y-6 lg:pl-4">
              <div>
                <p className="font-sans text-2xl md:text-3xl font-extrabold uppercase tracking-tight leading-tight text-white">
                  MISAEL
                  <br />
                  SOEDJAK
                </p>
                <p className="text-sm font-semibold text-[#97C3FF] mt-1">
                  Founder · Buatweb.com
                </p>
              </div>

              <div className="w-full h-[2px] bg-white/90" />

              <p className="text-base text-[#EAF2FF] leading-relaxed">
                Focused on full-stack web engineering (Next.js, React,
                TypeScript, PHP, Python), EdTech &amp; CBT systems, Midtrans/DOKU
                payment automation, and permission-aware AI assistants.
              </p>

              <SparkleCluster
                variant="row"
                className="w-36 h-9 text-white pt-1"
              />
            </div>
          </div>
        </div>
      </div>

      {/* White Floor Below the Blue Band to Let Center Portrait Overlap Cleanly */}
      <div className="hidden lg:block h-16 bg-white" />
    </section>
  );
}
