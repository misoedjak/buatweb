"use client";

import React, { useState } from "react";
import { ProjectItem } from "@/types/portfolio";
import {
  Check,
  Lock,
  Sparkles,
  Sliders,
  ExternalLink,
  ShoppingBag,
  GraduationCap,
  FileSpreadsheet,
  Eye,
} from "lucide-react";

export default function ProjectVisualArt({
  project,
  compact = false,
}: {
  project: ProjectItem;
  compact?: boolean;
}) {
  const bp = process.env.NEXT_PUBLIC_BASE_PATH || "";
  const [activeSlide, setActiveSlide] = useState(0);

  // 02: Nova Academy view mode (Visual Captures vs Interactive Mastery Simulator)
  const [novaTab, setNovaTab] = useState<"interactive" | "screenshots">("interactive");
  const [novaPhotoIdx, setNovaPhotoIdx] = useState(0);
  const [novaPassed, setNovaPassed] = useState<boolean[]>([true, true, true, false]);
  const allPrereqsPassed = novaPassed.every(Boolean);

  // 03: Maganta Stage Configurator
  const [stagePreset, setStagePreset] = useState<0 | 1 | 2>(0);
  const [rigLighting, setRigLighting] = useState<"ARCHITECTURAL" | "KINETIC BEAM" | "WARM GALA">(
    "ARCHITECTURAL"
  );
  const [ledWall, setLedWall] = useState<"P2.6 CURVED WALL" | "SPLIT MATRIX" | "PANORAMIC 18M">(
    "P2.6 CURVED WALL"
  );

  // 04: CAB Online Bookstore Interactive Grade Selector
  const [bookGradeIdx, setBookGradeIdx] = useState(0);
  const [paymentMethod, setPaymentMethod] = useState<"QRIS" | "BCA VA">("QRIS");

  // 05: CAB E-Raport Interactive Teacher Grading Simulator
  const [studentScores, setStudentScores] = useState<number[]>([92, 88, 79, 95]);

  // 06: CAB BCA Multi-Payroll & School Portal Simulator
  const [payrollMode, setPayrollMode] = useState<"PAYROLL" | "PORTAL">("PAYROLL");

  // ============================================================================
  // 11: BREW & BAGEL — Authentic Multi-Screen Storefront Gallery
  // ============================================================================
  if (project.slug === "brew-and-bagel") {
    const visuals = project.visuals.filter((v) => v.src);
    const current = visuals[activeSlide] || visuals[0];
    const tabNames = ["01 Hero", "02 Signatures", "03 1L & Bulk", "04 FAQ & Bag"];

    return (
      <div className="relative bg-[#15181B] border border-[#34383D] overflow-hidden group">
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 border-b border-[#34383D] bg-[#0B0D10]/95 font-mono text-[11px] tracking-[0.14em] uppercase text-[#969B9F]">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#6F9DFF]" />
            <span className="text-[#F2F0EA]">LIVE STOREFRONT (BREW-AND-BAGEL.VERCEL.APP)</span>
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            {visuals.map((v, idx) => (
              <button
                key={v.title}
                type="button"
                aria-pressed={activeSlide === idx}
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setActiveSlide(idx);
                }}
                className={`min-h-[44px] px-3 py-2 border transition-colors cursor-pointer ${
                  activeSlide === idx
                    ? "border-[#6F9DFF] text-[#F2F0EA] bg-[#6F9DFF]/15 font-medium"
                    : "border-[#34383D] text-[#969B9F] hover:text-[#F2F0EA]"
                }`}
              >
                {tabNames[idx] || `0${idx + 1}`}
              </button>
            ))}
          </div>
        </div>

        <div
          className={`relative ${
            compact ? "aspect-[16/10]" : "aspect-[16/9]"
          } w-full bg-[#0B0D10] overflow-hidden`}
        >
          {current?.src && (
            <img
              src={`${bp}${current.src}`}
              alt={current.title}
              loading="lazy"
              decoding="async"
              width={1280}
              height={800}
              className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.02]"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B0D10] via-[#0B0D10]/20 to-transparent opacity-90" />

          <div className="absolute bottom-0 left-0 right-0 p-5 md:p-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#6F9DFF] mb-1">
                SCREEN 0{activeSlide + 1} OF 0{visuals.length} // LIVE PRODUCT CAPTURE
              </p>
              <p className="font-display text-base md:text-xl font-bold text-[#F2F0EA]">
                {current?.title}
              </p>
              <p className="text-xs md:text-sm text-[#F2F0EA]/80 max-w-xl mt-1">
                {current?.caption}
              </p>
            </div>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#6F9DFF] text-[#0B0D10] font-mono text-[11px] font-bold tracking-[0.14em] uppercase hover:bg-[#91b6ff] transition-colors shrink-0"
              >
                <span>Open Live Site</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </div>
      </div>
    );
  }

  // ============================================================================
  // 10: MLC PRESCHOOL — Authentic Multi-Screen Preschool & Portal Gallery
  // ============================================================================
  if (project.slug === "mlc-preschool") {
    const visuals = project.visuals.filter((v) => v.src);
    const current = visuals[activeSlide] || visuals[0];
    const tabNames = ["01 Hero & Profile", "02 Programs & Filter"];

    return (
      <div className="relative bg-[#15181B] border border-[#34383D] overflow-hidden group">
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 border-b border-[#34383D] bg-[#0B0D10]/95 font-mono text-[11px] tracking-[0.14em] uppercase text-[#969B9F]">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#E06D94]" />
            <span className="text-[#F2F0EA]">LIVE PRESCHOOL PORTAL (MLC PRESCHOOL BEKASI)</span>
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            {visuals.map((v, idx) => (
              <button
                key={v.title}
                type="button"
                aria-pressed={activeSlide === idx}
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setActiveSlide(idx);
                }}
                className={`min-h-[44px] px-3 py-2 border transition-colors cursor-pointer ${
                  activeSlide === idx
                    ? "border-[#E06D94] text-[#F2F0EA] bg-[#E06D94]/15 font-medium"
                    : "border-[#34383D] text-[#969B9F] hover:text-[#F2F0EA]"
                }`}
              >
                {tabNames[idx] || `0${idx + 1}`}
              </button>
            ))}
          </div>
        </div>

        <div
          className={`relative ${
            compact ? "aspect-[16/10]" : "aspect-[16/9]"
          } w-full bg-[#0B0D10] overflow-hidden`}
        >
          {current?.src && (
            <img
              src={`${bp}${current.src}`}
              alt={current.title}
              loading="lazy"
              decoding="async"
              width={1280}
              height={800}
              className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.02]"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B0D10] via-[#0B0D10]/20 to-transparent opacity-90" />

          <div className="absolute bottom-0 left-0 right-0 p-5 md:p-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#E06D94] mb-1">
                SCREEN 0{activeSlide + 1} OF 0{visuals.length} // LIVE PRODUCT CAPTURE
              </p>
              <p className="font-display text-base md:text-xl font-bold text-[#F2F0EA]">
                {current?.title}
              </p>
              <p className="text-xs md:text-sm text-[#F2F0EA]/80 max-w-xl mt-1">
                {current?.caption}
              </p>
            </div>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#E06D94] text-[#0B0D10] font-mono text-[11px] font-bold tracking-[0.14em] uppercase hover:bg-[#f28ab0] transition-colors shrink-0"
              >
                <span>Open Live Site</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </div>
      </div>
    );
  }

  // ============================================================================
  // 09: DM CATERING BEKASI — Live Wedding & 94-Venue Flagship Gallery
  // ============================================================================
  if (project.slug === "dm-catering-bekasi") {
    const visuals = project.visuals.filter((v) => v.src);
    const current = visuals[activeSlide] || visuals[0];
    const tabNames = [
      "01 Live Hero",
      "02 Showcase",
      "03 Video Reels",
      "04 Gallery",
      "05 Calculator",
      "06 Expo",
      "07 Maps & WA",
    ];

    return (
      <div className="relative bg-[#15181B] border border-[#34383D] overflow-hidden group">
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 border-b border-[#34383D] bg-[#0B0D10]/95 font-mono text-[11px] tracking-[0.14em] uppercase text-[#969B9F]">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#C9965B]" />
            <span className="text-[#F2F0EA]">WEDDING &amp; CATERING FLAGSHIP</span>
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            {visuals.map((v, idx) => (
              <button
                key={v.title}
                type="button"
                aria-pressed={activeSlide === idx}
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setActiveSlide(idx);
                }}
                className={`min-h-[44px] px-3 py-2 border transition-colors cursor-pointer ${
                  activeSlide === idx
                    ? "border-[#C9965B] text-[#F2F0EA] bg-[#C9965B]/15 font-medium"
                    : "border-[#34383D] text-[#969B9F] hover:text-[#F2F0EA]"
                }`}
              >
                {tabNames[idx] || `0${idx + 1}`}
              </button>
            ))}
          </div>
        </div>

        <div
          className={`relative ${
            compact ? "aspect-[16/10]" : "aspect-[16/9]"
          } w-full bg-[#0B0D10] overflow-hidden`}
        >
          {current?.src && (
            <img
              src={`${bp}${current.src}`}
              alt={current.title}
              loading="lazy"
              decoding="async"
              width={1280}
              height={720}
              className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.02]"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B0D10] via-[#0B0D10]/25 to-transparent opacity-90" />

          <div className="absolute bottom-0 left-0 right-0 p-5 md:p-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#C9965B] mb-1">
                CAPTURE 0{activeSlide + 1} OF 0{visuals.length} // LIVE DEPLOYMENT
              </p>
              <p className="font-display text-base md:text-xl font-bold text-[#F2F0EA]">
                {current?.title}
              </p>
              <p className="text-xs md:text-sm text-[#F2F0EA]/80 max-w-xl mt-1">
                {current?.caption}
              </p>
            </div>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 border border-[#C9965B] bg-[#C9965B]/15 text-[#F2F0EA] font-mono text-xs uppercase tracking-[0.12em] hover:bg-[#C9965B] hover:text-[#0B0D10] transition-colors shrink-0"
              >
                <span>Open Live Site</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </div>
      </div>
    );
  }

  // ============================================================================
  // 07: D'CIKA CAKES & BAKERY — Live Flagship & 34-Outlet Map Gallery
  // ============================================================================
  if (project.slug === "dcika-bakery") {
    const visuals = project.visuals.filter((v) => v.src);
    const current = visuals[activeSlide] || visuals[0];
    const tabNames = [
      "01 Video Hero",
      "02 2026 Catalog",
      "03 Custom Cake",
      "04 Brand Story",
      "05 34-Outlet Map",
      "06 Order Hub",
    ];

    return (
      <div className="relative bg-[#15181B] border border-[#34383D] overflow-hidden group">
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 border-b border-[#34383D] bg-[#0B0D10]/95 font-mono text-[11px] tracking-[0.14em] uppercase text-[#969B9F]">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#E8551A]" />
            <span className="text-[#F2F0EA]">LIVE F&amp;B FLAGSHIP &amp; ADMIN CMS</span>
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            {visuals.map((v, idx) => (
              <button
                key={v.title}
                type="button"
                aria-pressed={activeSlide === idx}
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setActiveSlide(idx);
                }}
                className={`min-h-[44px] px-3 py-2 border transition-colors cursor-pointer ${
                  activeSlide === idx
                    ? "border-[#E8551A] text-[#F2F0EA] bg-[#E8551A]/15 font-medium"
                    : "border-[#34383D] text-[#969B9F] hover:text-[#F2F0EA]"
                }`}
              >
                {tabNames[idx] || `0${idx + 1}`}
              </button>
            ))}
          </div>
        </div>

        <div
          className={`relative ${
            compact ? "aspect-[16/10]" : "aspect-[16/9]"
          } w-full bg-[#0B0D10] overflow-hidden`}
        >
          {current?.src && (
            <img
              src={`${bp}${current.src}`}
              alt={current.title}
              loading="lazy"
              decoding="async"
              width={1280}
              height={720}
              className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.02]"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B0D10] via-[#0B0D10]/20 to-transparent opacity-90" />

          <div className="absolute bottom-0 left-0 right-0 p-5 md:p-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#E8551A] mb-1">
                CAPTURE 0{activeSlide + 1} OF 0{visuals.length} // LIVE DEPLOYMENT
              </p>
              <p className="font-display text-base md:text-xl font-bold text-[#F2F0EA]">
                {current?.title}
              </p>
              <p className="text-xs md:text-sm text-[#F2F0EA]/80 max-w-xl mt-1">
                {current?.caption}
              </p>
            </div>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 border border-[#E8551A] bg-[#E8551A]/15 text-[#F2F0EA] font-mono text-xs uppercase tracking-[0.12em] hover:bg-[#E8551A] transition-colors shrink-0"
              >
                <span>Open Live Site</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </div>
      </div>
    );
  }

  // ============================================================================
  // 01: LIGHTHOUSE SUITE — Authentic Multi-Screen Workspace Gallery
  // ============================================================================
  if (project.slug === "lighthouse-suite") {
    const visuals = project.visuals.filter((v) => v.src);
    const current = visuals[activeSlide] || visuals[0];
    const tabNames = ["01 Dashboard", "02 Planner", "03 Slide Builder", "04 Permissions"];

    return (
      <div className="relative bg-[#15181B] border border-[#34383D] overflow-hidden group">
        {/* Top Bar with >= 44px touch targets */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 border-b border-[#34383D] bg-[#0B0D10]/95 font-mono text-[11px] tracking-[0.14em] uppercase text-[#969B9F]">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#A6D8CD]" />
            <span className="text-[#F2F0EA]">LIVE APP SCREENS (MOBILE &amp; WEB)</span>
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            {visuals.map((v, idx) => (
              <button
                key={v.title}
                type="button"
                aria-pressed={activeSlide === idx}
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setActiveSlide(idx);
                }}
                className={`min-h-[44px] px-3 py-2 border transition-colors cursor-pointer ${
                  activeSlide === idx
                    ? "border-[#A6D8CD] text-[#F2F0EA] bg-[#A6D8CD]/15 font-medium"
                    : "border-[#34383D] text-[#969B9F] hover:text-[#F2F0EA]"
                }`}
              >
                {tabNames[idx] || `0${idx + 1}`}
              </button>
            ))}
          </div>
        </div>

        {/* Main Image Surface */}
        <div
          className={`relative ${
            compact ? "aspect-[16/10]" : "aspect-[16/9]"
          } w-full bg-[#0B0D10] overflow-hidden`}
        >
          {current?.src && (
            <img
              src={`${bp}${current.src}`}
              alt={current.title}
              loading="lazy"
              decoding="async"
              width={1280}
              height={720}
              className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.02]"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B0D10] via-[#0B0D10]/20 to-transparent opacity-90" />

          {/* Bottom Plain-English Caption Overlay */}
          <div className="absolute bottom-0 left-0 right-0 p-5 md:p-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#A6D8CD] mb-1">
                SCREEN 0{activeSlide + 1} OF 0{visuals.length} // REAL PRODUCT CAPTURE
              </p>
              <p className="font-display text-base md:text-xl font-bold text-[#F2F0EA]">
                {current?.title}
              </p>
              <p className="text-xs md:text-sm text-[#F2F0EA]/80 max-w-xl mt-1">
                {current?.caption}
              </p>
            </div>
            <div className="font-mono text-[10px] tracking-[0.15em] uppercase text-[#A6D8CD] border border-[#A6D8CD]/40 bg-[#0B0D10]/90 px-3.5 py-2 shrink-0">
              OFFLINE-READY · ROLE-SAFE AI
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ============================================================================
  // 02: NOVA ACADEMY — Real Platform Visuals + Plain-English Mastery Simulator
  // ============================================================================
  if (project.slug === "nova-academy") {
    const chapters = [
      { ch: "CHAPTER 01", name: "Number Theory & Induction", mode: "Free Trial Preview", score: 88 },
      { ch: "CHAPTER 02", name: "Algebra & Propositions", mode: "Part 1 Core", score: 82 },
      { ch: "CHAPTER 03", name: "Formal Logic Proofs", mode: "Part 1 Core", score: 90 },
      {
        ch: "CHAPTER 04",
        name: "Quantifiers & Predicates",
        mode: "Part 1 Core",
        score: novaPassed[3] ? 84 : 65,
      },
    ];
    const photos = project.visuals.filter((v) => v.src);
    const currentPhoto = photos[novaPhotoIdx] || photos[0];

    return (
      <div className="relative bg-[#15181B] border border-[#34383D] overflow-hidden">
        {/* Top Mode Switcher Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 border-b border-[#34383D] bg-[#0B0D10]/95 font-mono text-[11px] tracking-[0.14em] uppercase">
          <div className="flex items-center gap-2 text-[#F2F0EA]">
            <span className="w-2 h-2 rounded-full bg-[#A6C5E4]" />
            <span>NOVA ACADEMY // STUDENT EXPERIENCE</span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              aria-pressed={novaTab === "interactive"}
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setNovaTab("interactive");
              }}
              className={`min-h-[44px] px-3.5 py-2 border transition-colors cursor-pointer ${
                novaTab === "interactive"
                  ? "border-[#A6D8CD] bg-[#A6D8CD]/15 text-[#F2F0EA] font-medium"
                  : "border-[#34383D] text-[#969B9F] hover:text-[#F2F0EA]"
              }`}
            >
              Interactive Exam Demo
            </button>
            <button
              type="button"
              aria-pressed={novaTab === "screenshots"}
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setNovaTab("screenshots");
              }}
              className={`min-h-[44px] px-3.5 py-2 border transition-colors cursor-pointer inline-flex items-center gap-1.5 ${
                novaTab === "screenshots"
                  ? "border-[#A6D8CD] bg-[#A6D8CD]/15 text-[#F2F0EA] font-medium"
                  : "border-[#34383D] text-[#969B9F] hover:text-[#F2F0EA]"
              }`}
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Platform Visuals ({photos.length})</span>
            </button>
          </div>
        </div>

        {novaTab === "screenshots" ? (
          <div className="p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs text-[#969B9F]">
                Authentic visual assets from the Nova Academy student platform:
              </p>
              <div className="flex gap-2">
                {photos.map((p, idx) => (
                  <button
                    key={p.title}
                    type="button"
                    aria-pressed={novaPhotoIdx === idx}
                    onClick={() => setNovaPhotoIdx(idx)}
                    className={`min-h-[44px] px-3 py-1.5 border font-mono text-xs cursor-pointer ${
                      novaPhotoIdx === idx
                        ? "border-[#A6D8CD] text-[#F2F0EA] bg-[#A6D8CD]/15"
                        : "border-[#34383D] text-[#969B9F]"
                    }`}
                  >
                    Visual 0{idx + 1}
                  </button>
                ))}
              </div>
            </div>

            <div className="relative aspect-[16/9] bg-[#0B0D10] border border-[#34383D] overflow-hidden">
              {currentPhoto?.src && (
                <img
                  src={`${bp}${currentPhoto.src}`}
                  alt={currentPhoto.title}
                  loading="lazy"
                  decoding="async"
                  width={1200}
                  height={675}
                  className="w-full h-full object-cover"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0D10] via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <p className="font-display text-lg font-bold text-[#F2F0EA]">
                  {currentPhoto?.title}
                </p>
                <p className="text-xs md:text-sm text-[#F2F0EA]/80 mt-1">
                  {currentPhoto?.caption}
                </p>
              </div>
            </div>
          </div>
        ) : (
          <div className="p-6 md:p-8 space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#34383D]/70 pb-5">
              <div>
                <p className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#A6C5E4]">
                  TRY THE STUDENT MASTERY SYSTEM (75% PASSING SCORE RULE)
                </p>
                <h4 className="font-display text-lg md:text-xl font-bold text-[#F2F0EA] mt-1">
                  How Nova Academy Ensures Real Student Understanding
                </h4>
                <p className="text-xs text-[#969B9F] mt-1">
                  Click any chapter quiz below (or the button on the right) to see how passing Chapters 1–4 with ≥ 75% automatically unlocks the Chapter 5 Final Exam:
                </p>
              </div>
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setNovaPassed((prev) => [prev[0], prev[1], prev[2], !prev[3]]);
                }}
                className="self-start md:self-auto min-h-[44px] px-4 py-2.5 border border-[#A6D8CD] bg-[#A6D8CD]/15 hover:bg-[#A6D8CD]/25 text-[#F2F0EA] font-mono text-[11px] tracking-[0.14em] uppercase transition-colors cursor-pointer shrink-0"
              >
                {allPrereqsPassed
                  ? "Reset Chapter 04 to 65% (Lock Exam)"
                  : "Pass Chapter 04 Quiz with 84% (Unlock Exam)"}
              </button>
            </div>

            {/* Chapters 1 - 4 Semantic Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {chapters.map((c, i) => {
                const passed = novaPassed[i];
                return (
                  <button
                    key={c.ch}
                    type="button"
                    aria-pressed={passed}
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      setNovaPassed((prev) => prev.map((v, idx) => (idx === i ? !v : v)));
                    }}
                    className={`text-left p-4 border transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A6D8CD] ${
                      passed
                        ? "border-[#A6D8CD]/60 bg-[#0B0D10]"
                        : "border-[#34383D] bg-[#0B0D10]/60"
                    }`}
                  >
                    <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.14em] text-[#969B9F] mb-2">
                      <span>{c.ch}</span>
                      <span className={passed ? "text-[#A6D8CD] font-medium" : "text-[#969B9F]"}>
                        {passed ? `SCORE: ${c.score}%` : "SCORE: 65%"}
                      </span>
                    </div>
                    <p className="font-display text-sm font-semibold text-[#F2F0EA] mb-3">
                      {c.name}
                    </p>
                    <div className="flex items-center justify-between pt-2 border-t border-[#34383D]/60 font-mono text-[10px]">
                      <span className="text-[#969B9F]">{c.mode}</span>
                      {passed ? (
                        <span className="inline-flex items-center gap-1 text-[#A6D8CD]">
                          <Check className="w-3 h-3" /> PASSED (≥75%)
                        </span>
                      ) : (
                        <span className="text-[#A6C5E4]">NEEDS RETRY</span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Chapter 5 Capstone Gate Status in Plain English */}
            <div
              className={`p-5 border transition-all duration-300 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                allPrereqsPassed
                  ? "border-[#A6D8CD] bg-[#A6D8CD]/10"
                  : "border-[#34383D] bg-[#0B0D10]"
              }`}
            >
              <div className="flex items-start gap-3.5">
                <div
                  className={`p-2.5 border ${
                    allPrereqsPassed
                      ? "border-[#A6D8CD] text-[#A6D8CD]"
                      : "border-[#34383D] text-[#969B9F]"
                  }`}
                >
                  {allPrereqsPassed ? (
                    <Sparkles className="w-4 h-4" />
                  ) : (
                    <Lock className="w-4 h-4" />
                  )}
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] tracking-[0.16em] uppercase">
                    <span className="text-[#F2F0EA] font-medium">
                      CHAPTER 05 // BOOLEAN ALGEBRA (PART 1 FINAL EXAM)
                    </span>
                    <span
                      className={`px-2.5 py-0.5 border ${
                        allPrereqsPassed
                          ? "border-[#A6D8CD] text-[#A6D8CD]"
                          : "border-[#34383D] text-[#969B9F]"
                      }`}
                    >
                      {allPrereqsPassed ? "UNLOCKED & READY" : "LOCKED UNTIL CH 1–4 PASSED"}
                    </span>
                  </div>
                  <p className="text-xs md:text-sm text-[#969B9F] mt-1.5 leading-relaxed">
                    {allPrereqsPassed
                      ? "All Chapters 1–4 quizzes passed with at least 75%! The Chapter 5 Final Exam and Part 2 advanced modules are now unlocked for the student."
                      : "Complete the practice quizzes on Chapters 1–4 with a minimum score of 75% to automatically unlock the Chapter 5 Final Exam."}
                  </p>
                </div>
              </div>
              <div className="font-mono text-[10px] tracking-[0.15em] uppercase text-[#A6D8CD] shrink-0">
                INSTANT QRIS CHECKOUT · DISCORD MENTORING
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // ============================================================================
  // 03: MAGANTA KREASI × CREO PRODUCTION — Authentic Stage Photography + Configurator
  // ============================================================================
  if (project.slug === "maganta-creo") {
    const presets = [
      {
        label: "01 Festival Stage",
        name: "FESTIVAL MAIN STAGE",
        image: "/images/projects/maganta/festival_stage.jpg",
        span: "24M × 14M OUTDOOR ROOFING RIG",
        summary: "Built for 5,000+ audience capacity concerts with dual line-array sound towers.",
      },
      {
        label: "02 Exhibition Booth",
        name: "CUSTOM EXHIBITION PAVILION",
        image: "/images/projects/maganta/exhibition_booth.jpg",
        span: "12M × 8M ARCHITECTURAL BOOTH",
        summary: "Designed for flagship brand activations, trade shows, and interactive product demos.",
      },
      {
        label: "03 Corporate Gala",
        name: "EXECUTIVE GALA & SUMMIT STAGE",
        image: "/images/projects/maganta/corporate_seminar.jpg",
        span: "18M PANORAMIC WIDESCREEN STAGE",
        summary: "Tailored for corporate conferences, award nights, and keynote presentations.",
      },
    ];
    const currentStage = presets[stagePreset];

    return (
      <div className="relative bg-[#15181B] border border-[#34383D] overflow-hidden group">
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 border-b border-[#34383D] bg-[#0B0D10]/95 font-mono text-[11px] tracking-[0.14em] uppercase text-[#969B9F]">
          <div className="flex items-center gap-2">
            <Sliders className="w-3.5 h-3.5 text-[#A6D8CD]" />
            <span className="text-[#F2F0EA]">INTERACTIVE EVENT STAGE CONFIGURATOR</span>
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            {presets.map((p, idx) => (
              <button
                key={p.name}
                type="button"
                aria-pressed={stagePreset === idx}
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setStagePreset(idx as 0 | 1 | 2);
                }}
                className={`min-h-[44px] px-3 py-2 border transition-colors cursor-pointer ${
                  stagePreset === idx
                    ? "border-[#A6D8CD] text-[#F2F0EA] bg-[#A6D8CD]/15 font-medium"
                    : "border-[#34383D] text-[#969B9F] hover:text-[#F2F0EA]"
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        <div
          className={`relative ${
            compact ? "aspect-[16/10]" : "aspect-[16/9]"
          } w-full bg-[#0B0D10] overflow-hidden`}
        >
          <img
            src={`${bp}${currentStage.image}`}
            alt={currentStage.name}
            loading="lazy"
            decoding="async"
            width={1280}
            height={720}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B0D10] via-[#0B0D10]/40 to-transparent" />

          {/* Interactive Staging Rig Overlay */}
          <div className="absolute bottom-0 left-0 right-0 p-5 md:p-6 space-y-4">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#A6D8CD]">
                  SELECTED STAGE SCALE // {currentStage.span}
                </p>
                <h4 className="font-display text-xl md:text-2xl font-bold text-[#F2F0EA] mt-0.5">
                  {currentStage.name}
                </h4>
                <p className="text-xs md:text-sm text-[#F2F0EA]/85 mt-1 max-w-lg">
                  {currentStage.summary}
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    setRigLighting((prev) =>
                      prev === "ARCHITECTURAL"
                        ? "KINETIC BEAM"
                        : prev === "KINETIC BEAM"
                        ? "WARM GALA"
                        : "ARCHITECTURAL"
                    );
                  }}
                  className="min-h-[44px] px-3.5 py-2 border border-[#34383D] bg-[#0B0D10]/90 font-mono text-[11px] tracking-[0.14em] text-[#F2F0EA] hover:border-[#A6D8CD] cursor-pointer"
                >
                  LIGHTING: <span className="text-[#A6D8CD]">{rigLighting}</span>
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    setLedWall((prev) =>
                      prev === "P2.6 CURVED WALL"
                        ? "SPLIT MATRIX"
                        : prev === "SPLIT MATRIX"
                        ? "PANORAMIC 18M"
                        : "P2.6 CURVED WALL"
                    );
                  }}
                  className="min-h-[44px] px-3.5 py-2 border border-[#34383D] bg-[#0B0D10]/90 font-mono text-[11px] tracking-[0.14em] text-[#F2F0EA] hover:border-[#A6C5E4] cursor-pointer"
                >
                  LED SCREEN: <span className="text-[#A6C5E4]">{ledWall}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ============================================================================
  // 04: CAB ONLINE BOOKSTORE — Interactive Grade Bundle & Midtrans Checkout
  // ============================================================================
  if (project.slug === "cab-bookstore") {
    const gradeBundles = [
      {
        label: "SD Grade 4",
        level: "ELEMENTARY SCHOOL (SD) — GRADE 4 PACKAGE",
        books: [
          { title: "Cambridge Primary Mathematics 4", price: "Rp 185.000" },
          { title: "Cambridge Global English Learner Book 4", price: "Rp 195.000" },
          { title: "Tematik Terpadu Kurikulum Merdeka SD 4", price: "Rp 145.000" },
          { title: "Informatics & Coding Workbook SD 4", price: "Rp 95.000" },
        ],
        total: "Rp 620.000",
      },
      {
        label: "SMP Grade 7",
        level: "MIDDLE SCHOOL (SMP) — GRADE 7 PACKAGE",
        books: [
          { title: "Mathematics for Junior High Grade 7", price: "Rp 210.000" },
          { title: "Integrated Science & Lab Manual SMP 7", price: "Rp 225.000" },
          { title: "Academic English & Literature SMP 7", price: "Rp 190.000" },
          { title: "Python & Computational Thinking SMP 7", price: "Rp 120.000" },
        ],
        total: "Rp 745.000",
      },
      {
        label: "SMA Grade 10",
        level: "HIGH SCHOOL (SMA) — GRADE 10 PACKAGE",
        books: [
          { title: "Advanced Calculus & Discrete Foundations 10", price: "Rp 240.000" },
          { title: "Physics, Chemistry & Biology Core Pack 10", price: "Rp 310.000" },
          { title: "TOEFL / IELTS Academic Preparation 10", price: "Rp 215.000" },
          { title: "Full-Stack Web & Algorithms Module 10", price: "Rp 135.000" },
        ],
        total: "Rp 900.000",
      },
    ];
    const currentBundle = gradeBundles[bookGradeIdx];

    return (
      <div className="relative bg-[#15181B] border border-[#34383D] overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 border-b border-[#34383D] bg-[#0B0D10]/95 font-mono text-[11px] tracking-[0.15em] uppercase text-[#969B9F]">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-3.5 h-3.5 text-[#A6D8CD]" />
            <span className="text-[#F2F0EA]">
              CAB ONLINE BOOKSTORE (STORE.CITRAANAKBANGSA.COM)
            </span>
          </div>
          <a
            href="https://store.citraanakbangsa.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[#A6D8CD] hover:underline"
          >
            <span>LIVE STORE</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>

        <div className="p-6 md:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#A6D8CD]">
                INTERACTIVE PARENT ORDER FLOW
              </p>
              <h4 className="font-display text-lg font-bold text-[#F2F0EA] mt-0.5">
                Select a student grade level to preview textbook bundle &amp; instant Midtrans checkout:
              </h4>
            </div>
            <div className="flex flex-wrap gap-2">
              {gradeBundles.map((b, idx) => (
                <button
                  key={b.label}
                  type="button"
                  aria-pressed={bookGradeIdx === idx}
                  onClick={() => setBookGradeIdx(idx)}
                  className={`min-h-[44px] px-3.5 py-2 border font-mono text-xs cursor-pointer transition-colors ${
                    bookGradeIdx === idx
                      ? "border-[#A6D8CD] bg-[#A6D8CD]/15 text-[#F2F0EA] font-medium"
                      : "border-[#34383D] text-[#969B9F] hover:text-[#F2F0EA]"
                  }`}
                >
                  {b.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left Book List */}
            <div className="lg:col-span-7 border border-[#34383D] bg-[#0B0D10] p-5 space-y-3">
              <div className="flex items-center justify-between border-b border-[#34383D] pb-2.5 font-mono text-[10px] tracking-[0.16em] text-[#A6C5E4]">
                <span>{currentBundle.level}</span>
                <span>4 REQUIRED BOOKS</span>
              </div>
              <div className="divide-y divide-[#34383D]/60">
                {currentBundle.books.map((book) => (
                  <div
                    key={book.title}
                    className="py-3 flex items-center justify-between gap-4 text-sm"
                  >
                    <span className="text-[#F2F0EA] font-medium">{book.title}</span>
                    <span className="font-mono text-xs text-[#AEB8C1] shrink-0">
                      {book.price}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Midtrans Checkout Box */}
            <div className="lg:col-span-5 border border-[#34383D] bg-[#0B0D10] p-5 flex flex-col justify-between space-y-5">
              <div className="space-y-3">
                <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#A6D8CD]">
                  MIDTRANS AUTOMATED CHECKOUT
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {(["QRIS", "BCA VA"] as const).map((method) => (
                    <button
                      key={method}
                      type="button"
                      aria-pressed={paymentMethod === method}
                      onClick={() => setPaymentMethod(method)}
                      className={`min-h-[44px] border font-mono text-xs cursor-pointer ${
                        paymentMethod === method
                          ? "border-[#A6D8CD] bg-[#A6D8CD]/15 text-[#F2F0EA]"
                          : "border-[#34383D] text-[#969B9F]"
                      }`}
                    >
                      {method}
                    </button>
                  ))}
                </div>
                <div className="p-3.5 border border-[#34383D] bg-[#15181B] space-y-1.5 font-mono text-xs">
                  <div className="flex justify-between">
                    <span className="text-[#969B9F]">BUNDLE TOTAL</span>
                    <span className="text-[#F2F0EA] font-bold">{currentBundle.total}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#969B9F]">VERIFICATION</span>
                    <span className="text-[#A6D8CD]">INSTANT WEBHOOK</span>
                  </div>
                </div>
              </div>

              <div className="p-3 border border-[#A6D8CD]/50 bg-[#A6D8CD]/10 font-mono text-[11px] text-[#A6D8CD]">
                ✓ Zero WhatsApp receipts needed — order status updates to PAID automatically.
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ============================================================================
  // 05: CAB E-RAPORT GRADING SYSTEM — Interactive Teacher Grading & Report Card
  // ============================================================================
  if (project.slug === "cab-eraport") {
    const subjects = [
      { name: "Mathematics", kkm: 75 },
      { name: "Informatics & Coding", kkm: 75 },
      { name: "English Language", kkm: 75 },
      { name: "Integrated Science", kkm: 75 },
    ];
    const avgScore = Math.round(
      studentScores.reduce((a, b) => a + b, 0) / studentScores.length
    );

    const getPredicate = (score: number) => {
      if (score >= 90) return { grade: "A (Excellent)", color: "text-[#A6D8CD]" };
      if (score >= 80) return { grade: "B (Good)", color: "text-[#A6C5E4]" };
      return { grade: "C (Satisfactory)", color: "text-[#AEB8C1]" };
    };

    return (
      <div className="relative bg-[#15181B] border border-[#34383D] overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 border-b border-[#34383D] bg-[#0B0D10] font-mono text-[11px] tracking-[0.15em] uppercase">
          <div className="flex items-center gap-2 text-[#F2F0EA]">
            <GraduationCap className="w-4 h-4 text-[#A6C5E4]" />
            <span>CAB E-RAPORT PORTAL (ERAPORT.CITRAANAKBANGSA.COM)</span>
          </div>
          <span className="text-[#A6D8CD]">● 100% TEACHER ADOPTION</span>
        </div>

        <div className="p-6 md:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#34383D]/70 pb-4">
            <div>
              <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#A6C5E4]">
                INTERACTIVE TEACHER GRADING SIMULATOR
              </p>
              <h4 className="font-display text-lg font-bold text-[#F2F0EA] mt-0.5">
                Click any subject below to adjust scores and see automatic report card calculation:
              </h4>
            </div>
            <button
              type="button"
              onClick={() =>
                setStudentScores((prev) =>
                  prev[2] === 79 ? [94, 91, 89, 96] : [92, 88, 79, 95]
                )
              }
              className="min-h-[44px] px-4 py-2 border border-[#A6D8CD] bg-[#A6D8CD]/15 text-[#F2F0EA] font-mono text-xs cursor-pointer hover:bg-[#A6D8CD]/25"
            >
              Simulate Score Update (+Boost Grades)
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Subject Score Rows */}
            <div className="lg:col-span-7 space-y-2.5">
              {subjects.map((sub, idx) => {
                const score = studentScores[idx];
                const pred = getPredicate(score);
                return (
                  <button
                    key={sub.name}
                    type="button"
                    onClick={() =>
                      setStudentScores((prev) =>
                        prev.map((s, i) => (i === idx ? (s >= 95 ? 82 : s + 5) : s))
                      )
                    }
                    className="w-full min-h-[52px] p-3.5 border border-[#34383D] bg-[#0B0D10] hover:border-[#A6D8CD] transition-colors flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <div>
                      <p className="font-display text-sm font-semibold text-[#F2F0EA]">
                        {sub.name}
                      </p>
                      <p className="font-mono text-[10px] text-[#969B9F]">
                        Minimum Passing (KKM): {sub.kkm} · Click to cycle score
                      </p>
                    </div>
                    <div className="text-right font-mono">
                      <span className="text-base font-bold text-[#F2F0EA] block">
                        {score} / 100
                      </span>
                      <span className={`text-[10px] ${pred.color}`}>{pred.grade}</span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Live Generated Report Card Summary */}
            <div className="lg:col-span-5 border border-[#34383D] bg-[#0B0D10] p-5 flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between font-mono text-[10px] text-[#A6D8CD] border-b border-[#34383D] pb-2">
                  <span>OFFICIAL SEMESTER REPORT PREVIEW</span>
                  <span>READY TO PRINT</span>
                </div>
                <div>
                  <p className="font-mono text-[10px] text-[#969B9F]">OVERALL AVERAGE</p>
                  <p className="font-display text-3xl font-bold text-[#F2F0EA] mt-0.5">
                    {avgScore}.0{" "}
                    <span className="text-sm font-mono text-[#A6D8CD]">
                      ({getPredicate(avgScore).grade})
                    </span>
                  </p>
                </div>
                <p className="text-xs text-[#969B9F] leading-relaxed">
                  E-Raport automatically merges subject teacher scores, homeroom attendance, and competency narratives into a standardized PDF report card.
                </p>
              </div>

              <div className="p-3 border border-[#34383D] bg-[#15181B] font-mono text-[11px] text-[#AEB8C1]">
                ✓ Used by 100% of Elementary &amp; Middle School teachers at Sekolah Citra Anak Bangsa.
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ============================================================================
  // 06: CAB BCA PAYROLL AUTOMATION & SCHOOL PORTAL
  // ============================================================================
  const payrollBatches = [
    {
      role: "Elementary & Middle School Teachers",
      staffCount: "34 Staff",
      attendance: "100% Verified",
      status: "BCA BATCH READY",
    },
    {
      role: "Homeroom & Curriculum Coordinators",
      staffCount: "12 Staff",
      attendance: "Allowances Synced",
      status: "BCA BATCH READY",
    },
    {
      role: "Administration & Operations Staff",
      staffCount: "10 Staff",
      attendance: "Overtime Calculated",
      status: "BCA BATCH READY",
    },
  ];

  return (
    <div className="relative bg-[#15181B] border border-[#34383D] overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 border-b border-[#34383D] bg-[#0B0D10]/95 font-mono text-[11px] tracking-[0.15em] uppercase text-[#969B9F]">
        <div className="flex items-center gap-2">
          <FileSpreadsheet className="w-3.5 h-3.5 text-[#A6D8CD]" />
          <span className="text-[#F2F0EA]">
            CAB FINANCE AUTOMATION &amp; OFFICIAL SCHOOL PORTAL
          </span>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            aria-pressed={payrollMode === "PAYROLL"}
            onClick={() => setPayrollMode("PAYROLL")}
            className={`min-h-[44px] px-3 py-1.5 border font-mono text-[11px] cursor-pointer ${
              payrollMode === "PAYROLL"
                ? "border-[#A6D8CD] text-[#F2F0EA] bg-[#A6D8CD]/15"
                : "border-[#34383D] text-[#969B9F]"
            }`}
          >
            BCA Payroll Engine
          </button>
          <button
            type="button"
            aria-pressed={payrollMode === "PORTAL"}
            onClick={() => setPayrollMode("PORTAL")}
            className={`min-h-[44px] px-3 py-1.5 border font-mono text-[11px] cursor-pointer ${
              payrollMode === "PORTAL"
                ? "border-[#A6D8CD] text-[#F2F0EA] bg-[#A6D8CD]/15"
                : "border-[#34383D] text-[#969B9F]"
            }`}
          >
            School Website Hub
          </button>
        </div>
      </div>

      {payrollMode === "PAYROLL" ? (
        <div className="p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 border border-[#34383D] bg-[#0B0D10] p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-[#34383D] pb-3">
              <div>
                <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#A6D8CD]">
                  PYTHON + PANDAS + OPENPYXL PIPELINE
                </p>
                <h4 className="font-display text-base font-bold text-[#F2F0EA] mt-0.5">
                  Automated BCA Multi-Payroll Batch Generator
                </h4>
              </div>
              <span className="font-mono text-xs text-[#A6D8CD]">0 ERRORS</span>
            </div>

            <div className="space-y-2.5">
              {payrollBatches.map((item) => (
                <div
                  key={item.role}
                  className="p-3.5 border border-[#34383D] bg-[#15181B]/90 flex items-center justify-between gap-3"
                >
                  <div>
                    <p className="font-display text-sm font-semibold text-[#F2F0EA]">
                      {item.role}
                    </p>
                    <p className="font-mono text-[10px] text-[#969B9F] mt-0.5">
                      {item.staffCount} · {item.attendance}
                    </p>
                  </div>
                  <span className="px-2.5 py-1 bg-[#A6D8CD]/15 border border-[#A6D8CD] font-mono text-[10px] text-[#A6D8CD] shrink-0">
                    ✓ {item.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 space-y-3">
            <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#A6D8CD]">
              HOW THIS SAVES DAYS OF FINANCE WORK
            </p>
            {[
              {
                step: "01 // ATTENDANCE & ALLOWANCE INGEST",
                text: "Reads monthly fingerprint/attendance logs and calculates teaching & homeroom incentives automatically.",
              },
              {
                step: "02 // ACCOUNT & RULE VALIDATION",
                text: "Verifies employee BCA account numbers and deduction formulas with zero manual Excel typing.",
              },
              {
                step: "03 // 1-CLICK BCA MULTI-PAYROLL EXPORT",
                text: "Outputs a ready-to-upload bank disbursement file—turning days of accounting prep into minutes.",
              },
            ].map((s) => (
              <div key={s.step} className="border border-[#34383D] bg-[#0B0D10] p-4 space-y-1">
                <p className="font-mono text-[10px] text-[#A6C5E4]">{s.step}</p>
                <p className="text-xs text-[#969B9F] leading-relaxed">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="p-6 md:p-8 space-y-5">
          <div className="border border-[#34383D] bg-[#0B0D10] p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-xs text-[#A6D8CD]">
                OFFICIAL INSTITUTIONAL HUB // CITRAANAKBANGSA.COM
              </span>
              <a
                href="https://citraanakbangsa.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 min-h-[44px] font-mono text-xs text-[#F2F0EA] hover:text-[#A6D8CD] underline underline-offset-4"
              >
                <span>Visit citraanakbangsa.com</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
            <h4 className="font-display text-2xl font-bold text-[#F2F0EA]">
              Sekolah Citra Anak Bangsa — Public Website &amp; Digital Operations
            </h4>
            <p className="text-sm text-[#969B9F] leading-relaxed">
              Alongside the internal web apps, I built and manage the main school website (citraanakbangsa.com), oversee Dapodik institutional data synchronization, and mentored 7 fellow teachers to pass their national PPG certification.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
