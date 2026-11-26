"use client";

import React, { useState } from "react";
import {
  Mail,
  Globe,
  Github,
  Linkedin,
  Copy,
  Check,
  ArrowUp,
  ArrowUpRight,
} from "lucide-react";
import {
  DotMatrix,
  SparkleCluster,
  SwishUnderline,
  TopographicWaves,
} from "@/components/ui/BrandMotifs";

const INQUIRY_SCOPES = [
  {
    id: "custom-app",
    label: "Custom Web / E-Commerce",
    subject: "BUATWEB Inquiry: Custom Web or E-Commerce App",
    body: "Hi Misael,%0D%0A%0D%0AI'm reaching out via Buatweb.com to discuss building a custom web or e-commerce system.%0D%0A%0D%0AProject Goal:%0D%0ATimeline:%0D%0A",
  },
  {
    id: "ai-system",
    label: "AI Assistant & Automation",
    subject: "BUATWEB Inquiry: AI Assistant / Workflow Automation",
    body: "Hi Misael,%0D%0A%0D%0AI'd like to discuss an AI assistant or workflow automation project.%0D%0A%0D%0AUse Case:%0D%0ATimeline:%0D%0A",
  },
  {
    id: "edtech",
    label: "EdTech / LMS / CBT",
    subject: "BUATWEB Inquiry: EdTech Platform / CBT System",
    body: "Hi Misael,%0D%0A%0D%0AWe are looking to build or upgrade an educational platform or testing system.%0D%0A%0D%0AOrganization:%0D%0ATimeline:%0D%0A",
  },
  {
    id: "brand-web",
    label: "Company / Brand Website",
    subject: "BUATWEB Inquiry: Brand or Company Website",
    body: "Hi Misael,%0D%0A%0D%0AWe'd love to build a high-impact website with BUATWEB.%0D%0A%0D%0ABrand:%0D%0ATimeline:%0D%0A",
  },
] as const;

export default function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [selectedScopeId, setSelectedScopeId] = useState<string>("custom-app");

  const selectedScope =
    INQUIRY_SCOPES.find((s) => s.id === selectedScopeId) ?? INQUIRY_SCOPES[0];

  const mailtoHref = `mailto:misael.soedjak@gmail.com?subject=${encodeURIComponent(
    selectedScope.subject
  )}&body=${selectedScope.body}`;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText("misael.soedjak@gmail.com");
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard fallback ignored
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      {/* SLIDE 9: LET'S WORK TOGETHER */}
      <section
        id="contact"
        className="relative bg-white py-20 md:py-28 overflow-hidden scroll-mt-20 border-t border-[#004AAD]/10"
      >
        <TopographicWaves className="pointer-events-none absolute -bottom-16 -left-16 w-60 h-60 text-[#EFF1F4] select-none" />

        <div className="relative z-10 max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            {/* Left Column: Massive Stacked LETS WORK TOGETHER + Scope Selector */}
            <div className="lg:col-span-5 space-y-7">
              <div className="relative inline-flex items-start gap-4">
                <h2 className="font-display text-[clamp(3.4rem,7.2vw,6rem)] leading-[0.9] uppercase text-[#004AAD]">
                  <span className="block">LETS WORK</span>
                  <span className="block">TOGETHER</span>
                </h2>
                <SparkleCluster className="w-12 h-12 text-[#004AAD] mt-1 shrink-0" />
              </div>

              <p className="text-base md:text-lg text-[#0D2448] leading-relaxed max-w-[42ch]">
                Have a web app, e-commerce store, AI tool, or company site in
                mind? Pick a topic below to pre-fill your email or reach out
                directly.
              </p>

              {/* Interactive Scope Pills */}
              <div className="flex flex-wrap gap-2">
                {INQUIRY_SCOPES.map((scope) => {
                  const active = scope.id === selectedScopeId;
                  return (
                    <button
                      key={scope.id}
                      type="button"
                      onClick={() => setSelectedScopeId(scope.id)}
                      aria-pressed={active}
                      className={`min-h-[42px] px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                        active
                          ? "bg-[#004AAD] text-white"
                          : "bg-[#F4F8FF] text-[#004AAD] border border-[#004AAD]/20 hover:border-[#004AAD]"
                      }`}
                    >
                      {scope.label}
                    </button>
                  );
                })}
              </div>

              <div className="pt-2">
                <DotMatrix rows={3} cols={3} className="text-[#004AAD]" />
              </div>
            </div>

            {/* Right Column: Slide 9 Signature Contact Rows with Bold #004AAD Underlines */}
            <div className="lg:col-span-7 space-y-6 lg:pt-4">
              {/* Row 1: Email + Copy */}
              <div className="pb-5 border-b-2 border-[#004AAD] flex flex-wrap items-center justify-between gap-4">
                <a
                  href={mailtoHref}
                  className="group inline-flex items-center gap-4 text-[#004AAD] hover:text-[#003580] transition-colors min-h-[48px]"
                >
                  <Mail className="w-7 h-7 shrink-0" />
                  <span className="font-sans text-xl sm:text-2xl md:text-3xl font-extrabold break-all">
                    misael.soedjak@gmail.com
                  </span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-live="polite"
                  className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-full border-2 border-[#004AAD] text-xs font-bold uppercase tracking-wider text-[#004AAD] hover:bg-[#004AAD] hover:text-white transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* Row 2: Buatweb.com */}
              <div className="pb-5 border-b-2 border-[#004AAD] flex items-center justify-between gap-4">
                <a
                  href="https://buatweb.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-4 text-[#004AAD] hover:text-[#003580] transition-colors min-h-[48px]"
                >
                  <Globe className="w-7 h-7 shrink-0" />
                  <span className="font-sans text-xl sm:text-2xl md:text-3xl font-extrabold">
                    www.buatweb.com
                  </span>
                </a>
                <ArrowUpRight className="w-6 h-6 text-[#004AAD] shrink-0" />
              </div>

              {/* Row 3: GitHub */}
              <div className="pb-5 border-b-2 border-[#004AAD] flex items-center justify-between gap-4">
                <a
                  href="https://github.com/misoedjak"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-4 text-[#004AAD] hover:text-[#003580] transition-colors min-h-[48px]"
                >
                  <Github className="w-7 h-7 shrink-0" />
                  <span className="font-sans text-xl sm:text-2xl md:text-3xl font-extrabold">
                    github.com/misoedjak
                  </span>
                </a>
                <ArrowUpRight className="w-6 h-6 text-[#004AAD] shrink-0" />
              </div>

              {/* Row 4: LinkedIn */}
              <div className="pb-5 border-b-2 border-[#004AAD] flex items-center justify-between gap-4">
                <a
                  href="https://www.linkedin.com/in/misael-soedjak-56b057261/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-4 text-[#004AAD] hover:text-[#003580] transition-colors min-h-[48px]"
                >
                  <Linkedin className="w-7 h-7 shrink-0" />
                  <span className="font-sans text-xl sm:text-2xl md:text-3xl font-extrabold">
                    LinkedIn / Misael Soedjak
                  </span>
                </a>
                <ArrowUpRight className="w-6 h-6 text-[#004AAD] shrink-0" />
              </div>

              {/* Primary Quick Email Button */}
              <div className="pt-3">
                <a
                  href={mailtoHref}
                  className="inline-flex items-center gap-3 min-h-[52px] px-8 py-3.5 rounded-full bg-[#004AAD] text-white text-base font-bold hover:bg-[#003580] transition-colors shadow-[0_10px_24px_rgba(0,74,173,0.22)]"
                >
                  <span>Email About: {selectedScope.label}</span>
                  <ArrowUpRight className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SLIDE 10: CLOSING / THANK YOU FOOTER */}
      <footer className="relative bg-white overflow-hidden">
        {/* Top-Right Rounded Cobalt Bar (Exact Slide 10) */}
        <div className="pl-12 sm:pl-28 lg:pl-44">
          <div className="h-10 sm:h-12 w-full bg-[#004AAD] rounded-bl-[24px]" />
        </div>

        {/* Corner Wave Watermarks */}
        <TopographicWaves className="pointer-events-none absolute top-4 -left-16 w-52 h-52 text-[#EFF1F4] select-none" />
        <TopographicWaves className="pointer-events-none absolute bottom-4 -right-16 w-52 h-52 text-[#EFF1F4] select-none" />

        <div className="relative z-10 max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 py-16 md:py-24 text-center flex flex-col items-center">
          <div className="relative inline-block">
            <SparkleCluster className="hidden sm:block w-12 h-12 text-[#004AAD] absolute -top-2 -right-24" />
            <p className="font-script text-5xl sm:text-6xl md:text-7xl text-[#004AAD] leading-[1.2] pb-2">
              Closing
            </p>
            <p className="font-display text-[clamp(4rem,11vw,8.5rem)] leading-[0.9] uppercase text-[#004AAD] mt-2">
              THANK YOU
            </p>
            <div className="flex justify-center mt-2">
              <SwishUnderline className="w-48 sm:w-64 h-8 text-[#004AAD]" />
            </div>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-sm font-semibold text-[#3A5683]">
            <span>© 2026 BUATWEB · Buatweb.com</span>
            <span aria-hidden="true" className="hidden sm:inline">·</span>
            <span>Misael Imanuel Soedjak</span>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-2 min-h-[42px] px-5 py-2 rounded-full border-2 border-[#004AAD] text-[#004AAD] text-xs font-bold uppercase tracking-wider hover:bg-[#004AAD] hover:text-white transition-colors cursor-pointer"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Bottom-Left Rounded Cobalt Bar (Exact Slide 10) */}
        <div className="pr-12 sm:pr-28 lg:pr-44">
          <div className="h-10 sm:h-12 w-full bg-[#004AAD] rounded-tr-[24px]" />
        </div>
      </footer>
    </>
  );
}
