"use client";

import React, { useState } from "react";
import { ArrowUpRight, ArrowUp, Check, Copy } from "lucide-react";
import { useSceneStore } from "@/lib/store";

const INQUIRY_SCOPES = [
  {
    id: "custom-app",
    label: "Custom Web / E-Commerce App",
    subject: "Project Inquiry: Custom Web or E-Commerce Application",
    body: "Hi Misael,%0D%0A%0D%0AI'm reaching out to discuss building a custom web or e-commerce system.%0D%0A%0D%0AProject Goal:%0D%0ATimeline:%0D%0A",
  },
  {
    id: "ai-system",
    label: "AI Assistant & Automation",
    subject: "Project Inquiry: AI Assistant / Workflow Automation",
    body: "Hi Misael,%0D%0A%0D%0AI'd like to explore building an AI assistant or automating an internal workflow.%0D%0A%0D%0AUse Case:%0D%0ATimeline:%0D%0A",
  },
  {
    id: "edtech",
    label: "EdTech / Learning Platform",
    subject: "Project Inquiry: EdTech Platform / CBT System",
    body: "Hi Misael,%0D%0A%0D%0AWe are looking to build or upgrade an educational platform or testing system.%0D%0A%0D%0AOrganization:%0D%0ATimeline:%0D%0A",
  },
  {
    id: "creative-web",
    label: "Interactive 3D / Brand Website",
    subject: "Project Inquiry: High-Converting Interactive Brand Website",
    body: "Hi Misael,%0D%0A%0D%0AWe'd love to build a high-impact interactive website for our brand.%0D%0A%0D%0ACompany / Brand:%0D%0ATimeline:%0D%0A",
  },
  {
    id: "hiring",
    label: "Engineering Role / Advisory",
    subject: "Opportunity: Engineering Role / Technical Advisory",
    body: "Hi Misael,%0D%0A%0D%0AI'm reaching out regarding a software/AI engineering role or advisory opportunity.%0D%0A%0D%0ACompany:%0D%0ARole / Scope:%0D%0A",
  },
];

export default function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [selectedScopeId, setSelectedScopeId] = useState<string>("custom-app");
  const setCursor = useSceneStore((s) => s.setCursor);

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
      // Fallback ignored
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <section
      id="contact"
      className="relative pt-28 md:pt-40 pb-14 z-10 border-t border-[#34383D]/70"
    >
      <div className="max-w-[1600px] mx-auto px-6 md:px-10">
        {/* Main Contact Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-28 md:pb-36 border-b border-[#34383D]">
          <div className="lg:col-span-4 space-y-4">
            <p className="font-mono text-xs tracking-[0.22em] uppercase text-[#A6D8CD]">
              07 / START A CONVERSATION
            </p>
            <div className="h-[1px] w-12 bg-[#34383D]" />
            <p className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#969B9F]">
              AVAILABLE FOR CLIENT PROJECTS &amp; ROLES
            </p>
            <div className="pt-4 space-y-2 text-sm text-[#969B9F] leading-relaxed max-w-xs">
              <p>
                Based in Indonesia (GMT+7) · Working with clients &amp; teams
                worldwide.
              </p>
              <p className="font-mono text-xs text-[#A6D8CD]">
                Typical response time: Under 24 hours
              </p>
            </div>
          </div>

          <div className="lg:col-span-8 space-y-10">
            <h2 className="font-display text-[clamp(2.8rem,6.8vw,6rem)] font-bold leading-[0.94] tracking-[-0.04em] text-[#F2F0EA] uppercase">
              <span className="block">LET&apos;S BUILD</span>
              <span className="block">SOMETHING</span>
              <span className="block text-[#A6D8CD]">MEANINGFUL.</span>
            </h2>

            <p className="text-lg md:text-2xl text-[#969B9F] max-w-2xl leading-relaxed">
              Need a full-stack web application, an AI assistant for your business,
              an educational platform, or a high-converting brand website? Select
              what you&apos;re building below or email me directly.
            </p>

            {/* Interactive Scope Selector */}
            <div className="space-y-3 pt-2">
              <p className="font-mono text-[11px] tracking-[0.2em] uppercase text-[#AEB8C1]">
                1. WHAT WOULD YOU LIKE TO DISCUSS? (PRE-FILLS EMAIL SUBJECT)
              </p>
              <div className="flex flex-wrap gap-2.5">
                {INQUIRY_SCOPES.map((scope) => {
                  const active = scope.id === selectedScopeId;
                  return (
                    <button
                      key={scope.id}
                      type="button"
                      onClick={() => setSelectedScopeId(scope.id)}
                      aria-pressed={active}
                      className={`min-h-[44px] px-4 py-2.5 border font-mono text-xs tracking-[0.12em] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A6D8CD] ${
                        active
                          ? "border-[#A6D8CD] bg-[#A6D8CD]/15 text-[#F2F0EA]"
                          : "border-[#34383D] bg-[#15181B]/70 text-[#969B9F] hover:border-[#AEB8C1] hover:text-[#F2F0EA]"
                      }`}
                    >
                      {scope.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Primary Email CTA */}
            <div className="pt-2 space-y-4">
              <p className="font-mono text-[11px] tracking-[0.2em] uppercase text-[#AEB8C1]">
                2. SEND DIRECT EMAIL OR COPY ADDRESS
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <a
                  href={mailtoHref}
                  onMouseEnter={() => setCursor("project", "SEND EMAIL")}
                  onMouseLeave={() => setCursor("default")}
                  className="group min-h-[56px] inline-flex items-center gap-4 border border-[#A6D8CD]/70 bg-[#15181B]/95 px-6 md:px-8 py-4 hover:border-[#A6D8CD] hover:bg-[#A6D8CD]/10 transition-all focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A6D8CD]"
                >
                  <div>
                    <span className="block font-mono text-[10px] tracking-[0.18em] uppercase text-[#A6D8CD]">
                      START: {selectedScope.label.toUpperCase()}
                    </span>
                    <span className="font-mono text-base sm:text-xl md:text-2xl text-[#F2F0EA] group-hover:text-[#A6D8CD] transition-colors break-all">
                      misael.soedjak@gmail.com
                    </span>
                  </div>
                  <ArrowUpRight className="w-5 h-5 text-[#A6D8CD] shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-live="polite"
                  aria-label={
                    copied
                      ? "Email address copied to clipboard"
                      : "Copy email address misael.soedjak@gmail.com to clipboard"
                  }
                  className="min-h-[56px] inline-flex items-center gap-2 px-5 py-4 border border-[#34383D] bg-[#0B0D10]/80 font-mono text-xs tracking-[0.18em] uppercase text-[#969B9F] hover:text-[#F2F0EA] hover:border-[#AEB8C1] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A6D8CD]"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-[#A6D8CD]" />
                      <span className="text-[#A6D8CD]">EMAIL COPIED</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span>COPY EMAIL</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Social Channels */}
            <div className="pt-8 border-t border-[#34383D]/70 grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-xl">
              <a
                href="https://github.com/misoedjak"
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={() => setCursor("link")}
                onMouseLeave={() => setCursor("default")}
                className="group min-h-[56px] flex items-center justify-between p-4 border border-[#34383D] bg-[#0B0D10]/70 hover:border-[#A6D8CD] transition-colors"
              >
                <div>
                  <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#969B9F]">
                    CODE &amp; OPEN-SOURCE WORK
                  </p>
                  <p className="font-display text-lg font-bold text-[#F2F0EA] group-hover:text-[#A6D8CD] transition-colors mt-0.5">
                    GitHub / misoedjak
                  </p>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#969B9F] group-hover:text-[#A6D8CD] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href="https://www.linkedin.com/in/misael-soedjak-56b057261/"
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={() => setCursor("link")}
                onMouseLeave={() => setCursor("default")}
                className="group min-h-[56px] flex items-center justify-between p-4 border border-[#34383D] bg-[#0B0D10]/70 hover:border-[#A6C5E4] transition-colors"
              >
                <div>
                  <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#969B9F]">
                    EXPERIENCE &amp; CREDENTIALS
                  </p>
                  <p className="font-display text-lg font-bold text-[#F2F0EA] group-hover:text-[#A6C5E4] transition-colors mt-0.5">
                    LinkedIn / Misael Soedjak
                  </p>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#969B9F] group-hover:text-[#A6C5E4] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="pt-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 font-mono text-xs tracking-[0.18em] uppercase text-[#969B9F]">
          <div className="space-y-1.5">
            <p className="text-[#F2F0EA]">© 2026 MISAEL IMANUEL SOEDJAK</p>
            <p className="text-[11px] text-[#969B9F]">
              FULL-STACK ENGINEERING · AI SYSTEMS · PRODUCT DESIGN
            </p>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            onMouseEnter={() => setCursor("link")}
            onMouseLeave={() => setCursor("default")}
            className="group min-h-[44px] inline-flex items-center gap-3 px-4 py-2.5 border border-[#34383D] text-[#F2F0EA] hover:border-[#A6D8CD] hover:text-[#A6D8CD] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A6D8CD]"
          >
            <span>BACK TO TOP</span>
            <ArrowUp className="w-3.5 h-3.5 transition-transform group-hover:-translate-y-0.5" />
          </button>
        </footer>
      </div>
    </section>
  );
}
