"use client";

import React, { useState, useEffect } from "react";
import { MessageCircle, Mail, X, ArrowUp } from "lucide-react";
import { useLanguage } from "@/lib/i18n";

const WHATSAPP_PRIMARY_NUM = "6281216721788";
const CONTACT_EMAIL = "misael.soedjak@gmail.com";

const PROJECT_TYPES = [
  "Web App",
  "E-Commerce",
  "Company Site",
  "Custom / Other",
] as const;

const TIMELINES = [
  { id: "< 1 Bulan", en: "< 1 Month" },
  { id: "1–2 Bulan", en: "1–2 Months" },
  { id: "Fleksibel", en: "Flexible" },
] as const;

export default function InteractiveBubbleDock() {
  const { lang } = useLanguage();
  const [open, setOpen] = useState(false);
  const [selectedType, setSelectedType] = useState<string>("Web App");
  const [selectedTimelineIdx, setSelectedTimelineIdx] = useState<number>(1);
  const [showTop, setShowTop] = useState(false);

  const activeTimeline = TIMELINES[selectedTimelineIdx] ?? TIMELINES[1];
  const timelineLabel = lang === "id" ? activeTimeline.id : activeTimeline.en;

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 420);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const briefText =
    lang === "id"
      ? `Halo Misael,\n\nSaya ingin berdiskusi tentang pembuatan proyek ${selectedType} bersama BUATWEB.\nTarget waktu: ${timelineLabel}\n\nDetail singkat proyek:\n`
      : `Hi Misael,\n\nI'd like to discuss a ${selectedType} project with BUATWEB.\nTarget timeline: ${timelineLabel}\n\nProject details:\n`;

  const whatsappHref = `https://wa.me/${WHATSAPP_PRIMARY_NUM}?text=${encodeURIComponent(
    briefText
  )}`;

  const mailtoHref = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    `BUATWEB Brief: ${selectedType} (${timelineLabel})`
  )}&body=${encodeURIComponent(briefText)}`;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-2.5">
      {/* Quick Brief Popover */}
      {open && (
        <div
          role="dialog"
          aria-label="BUATWEB Quick Brief"
          className="w-[310px] sm:w-[330px] rounded-[24px] bg-white border-2 border-[#004AAD]/15 shadow-[0_24px_60px_rgba(0,45,110,0.22)] overflow-hidden animate-fade-in"
        >
          {/* Header */}
          <div className="bg-[#004AAD] text-white px-4 py-3.5 flex items-center justify-between gap-2">
            <div>
              <p className="text-xs font-extrabold tracking-wide uppercase">
                {lang === "id" ? "Brief Cepat · BUATWEB" : "Quick Brief · BUATWEB"}
              </p>
              <p className="text-[11px] text-[#DCEBFF]">
                {lang === "id"
                  ? "Pilih kebutuhan, lalu kirim lewat Chat atau Email"
                  : "Pick your scope, then send via Chat or Email"}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close quick brief"
              className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Brief Form */}
          <div className="p-4 space-y-4">
            <div className="space-y-1.5">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#3A5683]">
                {lang === "id" ? "1. Jenis Proyek" : "1. Project Type"}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {PROJECT_TYPES.map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setSelectedType(type)}
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer active:scale-95 ${
                      selectedType === type
                        ? "bg-[#004AAD] text-white"
                        : "bg-[#EFF5FF] text-[#004AAD] hover:bg-[#DCEBFF]"
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#3A5683]">
                {lang === "id" ? "2. Target Waktu" : "2. Target Timeline"}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {TIMELINES.map((time, idx) => (
                  <button
                    key={time.en}
                    type="button"
                    onClick={() => setSelectedTimelineIdx(idx)}
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer active:scale-95 ${
                      selectedTimelineIdx === idx
                        ? "bg-[#004AAD] text-white"
                        : "bg-[#EFF5FF] text-[#004AAD] hover:bg-[#DCEBFF]"
                    }`}
                  >
                    {lang === "id" ? time.id : time.en}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-1 grid grid-cols-2 gap-2">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-full bg-[#004AAD] text-white text-xs font-bold hover:bg-[#003580] transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5 shrink-0" />
                <span>{lang === "id" ? "Chat WA" : "WhatsApp"}</span>
              </a>
              <a
                href={mailtoHref}
                className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-full border-2 border-[#004AAD] text-[#004AAD] text-xs font-bold hover:bg-[#004AAD] hover:text-white transition-colors"
              >
                <Mail className="w-3.5 h-3.5 shrink-0" />
                <span>{lang === "id" ? "Email" : "Email"}</span>
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Floating Action Bubbles Row */}
      <div className="flex items-center gap-2">
        {showTop && (
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Scroll back to top"
            className="w-11 h-11 rounded-full bg-white text-[#004AAD] border-2 border-[#004AAD]/20 hover:border-[#004AAD] hover:-translate-y-0.5 active:scale-95 shadow-[0_8px_22px_rgba(0,45,110,0.14)] flex items-center justify-center transition-all cursor-pointer"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        )}

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-label="Toggle BUATWEB Quick Brief"
          className="group inline-flex items-center justify-center gap-2.5 w-12 h-12 sm:w-auto sm:h-12 sm:px-5 rounded-full bg-[#004AAD] text-white border-2 border-white/85 text-xs sm:text-sm font-bold shadow-[0_12px_28px_rgba(0,30,80,0.38)] hover:bg-[#003580] hover:-translate-y-0.5 active:scale-95 transition-all cursor-pointer"
        >
          <span className="hidden sm:flex relative h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#97C3FF] opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#97C3FF]" />
          </span>
          <MessageCircle className="w-5 h-5 sm:w-4 sm:h-4 shrink-0" />
          <span className="hidden sm:inline">
            {open
              ? lang === "id"
                ? "Tutup"
                : "Close"
              : lang === "id"
              ? "Brief Cepat"
              : "Quick Brief"}
          </span>
        </button>
      </div>
    </div>
  );
}
