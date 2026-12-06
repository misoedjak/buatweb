"use client";

import React, { useState } from "react";
import {
  Mail,
  MessageCircle,
  Copy,
  Check,
  ArrowUpRight,
} from "lucide-react";
import { TopographicWaves } from "@/components/ui/BrandMotifs";
import { useLanguage } from "@/lib/i18n";

const CONTACT_EMAIL = "misael.soedjak@gmail.com";
const WHATSAPP_PRIMARY_NUM = "6281216721788";
const WHATSAPP_PRIMARY_DISPLAY = "+62 812-1672-1788";
const WHATSAPP_SECONDARY_NUM = "6281927674208";
const WHATSAPP_SECONDARY_DISPLAY = "+62 819-2767-4208";

export default function ContactSection() {
  const { lang } = useLanguage();
  const [copied, setCopied] = useState(false);

  const mailtoHref = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    lang === "id"
      ? "Diskusi Proyek Website / Aplikasi - BUATWEB"
      : "Project Inquiry - BUATWEB"
  )}`;

  const waMessage = encodeURIComponent(
    lang === "id"
      ? "Halo Misael, saya ingin berdiskusi mengenai pembuatan website/aplikasi."
      : "Hi Misael, I'd like to discuss building a website or web application."
  );
  const whatsappPrimaryHref = `https://wa.me/${WHATSAPP_PRIMARY_NUM}?text=${waMessage}`;
  const whatsappSecondaryHref = `https://wa.me/${WHATSAPP_SECONDARY_NUM}?text=${waMessage}`;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard fallback ignored
    }
  };

  return (
    <>
      {/* CONTACT SECTION: SIMPLE & HIGH-CRAFT (EMAIL + WHATSAPP ONLY) */}
      <section
        id="contact"
        className="relative bg-white py-10 md:py-16 overflow-hidden scroll-mt-20"
      >
        <TopographicWaves className="pointer-events-none absolute -bottom-16 -left-16 w-60 h-60 text-[#EFF1F4] select-none" />

        <div className="relative z-10 max-w-[1180px] mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-center">
            {/* Left Column: Clean Title & Concise Invitation */}
            <div className="lg:col-span-5 space-y-3 sm:space-y-5">
              <p className="text-xs font-bold tracking-widest uppercase text-[#3A5683]">
                {lang === "id" ? "HUBUNGI LANGSUNG" : "GET IN TOUCH"}
              </p>

              <h2 className="font-display text-[clamp(2.4rem,5vw,4.4rem)] leading-[0.9] uppercase text-[#004AAD]">
                {lang === "id" ? (
                  <>
                    <span className="block">AYO KERJA</span>
                    <span className="block">SAMA</span>
                  </>
                ) : (
                  <>
                    <span className="block">LET&apos;S WORK</span>
                    <span className="block">TOGETHER</span>
                  </>
                )}
              </h2>

              <p className="text-sm sm:text-base md:text-lg text-[#0D2448] leading-relaxed max-w-[38ch]">
                {lang === "id"
                  ? "Punya rencana membangun website, aplikasi web, atau sistem khusus sesuai kebutuhan? Hubungi langsung lewat Email atau WhatsApp."
                  : "Planning a custom website, web app, or internal system? Reach out directly via Email or WhatsApp."}
              </p>
            </div>

            {/* Right Column: Two Focused Contact Cards (Email + WhatsApp) */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
              {/* Card 1: Email */}
              <div className="rounded-[24px] sm:rounded-[28px] bg-[#F8FAFF] border border-[#004AAD]/15 hover:border-[#004AAD]/45 p-5 sm:p-7 flex flex-col justify-between gap-4 sm:gap-8 transition-colors duration-200">
                <div className="flex items-center justify-between gap-3">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-[#004AAD] text-white flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 sm:w-6 sm:h-6" />
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-live="polite"
                    className="inline-flex items-center gap-1.5 min-h-[36px] sm:min-h-[38px] px-3.5 py-1.5 rounded-full bg-white border border-[#004AAD]/20 text-xs font-bold text-[#004AAD] hover:bg-[#004AAD] hover:text-white transition-colors cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>{lang === "id" ? "Disalin" : "Copied"}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>{lang === "id" ? "Salin" : "Copy"}</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="space-y-1 sm:space-y-1.5">
                  <p className="text-[11px] sm:text-xs font-bold tracking-widest uppercase text-[#3A5683]">
                    {lang === "id" ? "Email Langsung" : "Direct Email"}
                  </p>
                  <p className="font-sans text-base sm:text-xl font-extrabold text-[#004AAD] break-all">
                    {CONTACT_EMAIL}
                  </p>
                </div>

                <a
                  href={mailtoHref}
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] sm:min-h-[48px] px-6 py-2.5 sm:py-3 rounded-full border-2 border-[#004AAD] text-[#004AAD] text-sm font-bold hover:bg-[#004AAD] hover:text-white transition-colors"
                >
                  <span>{lang === "id" ? "Kirim Email" : "Send Email"}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>

              {/* Card 2: WhatsApp */}
              <div className="rounded-[24px] sm:rounded-[28px] bg-[#004AAD] text-white p-5 sm:p-7 shadow-[0_18px_40px_rgba(0,74,173,0.2)] flex flex-col justify-between gap-4 sm:gap-8 relative overflow-hidden">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-10 -right-10 w-36 h-36 rounded-full bg-[#97C3FF]/15"
                />
                <div className="relative z-10 flex items-center justify-between gap-3">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-white/15 border border-white/20 text-white flex items-center justify-center shrink-0">
                    <MessageCircle className="w-5 h-5 sm:w-6 sm:h-6" />
                  </div>
                  <span className="px-3 py-1 rounded-full bg-white/15 text-[11px] font-bold tracking-wider uppercase text-[#DCEBFF]">
                    {lang === "id" ? "Diskusi Cepat" : "Quick Chat"}
                  </span>
                </div>

                <div className="relative z-10 space-y-1.5 sm:space-y-2">
                  <p className="text-[11px] sm:text-xs font-bold tracking-widest uppercase text-[#97C3FF]">
                    WhatsApp
                  </p>
                  <p className="font-sans text-base sm:text-xl font-extrabold text-white tabular-nums">
                    {WHATSAPP_PRIMARY_DISPLAY}
                  </p>
                  <a
                    href={whatsappSecondaryHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#DCEBFF] hover:text-white transition-colors tabular-nums"
                  >
                    <span>
                      {lang === "id" ? "Alternatif:" : "Alt:"}{" "}
                      {WHATSAPP_SECONDARY_DISPLAY}
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>

                <a
                  href={whatsappPrimaryHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative z-10 inline-flex items-center justify-center gap-2 min-h-[44px] sm:min-h-[48px] px-6 py-2.5 sm:py-3 rounded-full bg-white text-[#004AAD] text-sm font-bold hover:bg-[#EAF2FF] transition-colors"
                >
                  <span>
                    {lang === "id" ? "Chat via WhatsApp" : "Chat on WhatsApp"}
                  </span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SLIM COPYRIGHT FOOTER */}
      <footer className="bg-white border-t border-[#004AAD]/10">
        <div className="max-w-[1180px] mx-auto px-5 sm:px-8 lg:px-10 py-6 pb-8 pr-5 sm:pr-64 text-xs sm:text-sm font-semibold text-[#3A5683]">
          <span>© 2026 BUATWEB · Buatweb.com · Misael Imanuel Soedjak</span>
        </div>
      </footer>
    </>
  );
}
