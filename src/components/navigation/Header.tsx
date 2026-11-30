"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight, Globe } from "lucide-react";
import { BuatwebLogo } from "@/components/ui/BrandMotifs";
import { useLanguage } from "@/lib/i18n";

const NAV_ITEMS = [
  { id: "about", href: "/#about", idLabel: "Profil", enLabel: "Profile" },
  { id: "skills", href: "/#skills", idLabel: "Keahlian", enLabel: "Skills" },
  { id: "experience", href: "/#experience", idLabel: "Pengalaman", enLabel: "Experience" },
  { id: "education", href: "/#education", idLabel: "Pendidikan", enLabel: "Education" },
  { id: "work", href: "/#work", idLabel: "Proyek", enLabel: "Projects" },
  { id: "achievements", href: "/#achievements", idLabel: "Pencapaian", enLabel: "Achievements" },
] as const;

export default function Header() {
  const pathname = usePathname();
  const { lang, setLang } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (pathname !== "/") {
      setActiveSection("");
      return;
    }
    const sectionIds = NAV_ITEMS.map((i) => i.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.3, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) {
      document.body.style.overflow = "";
      return;
    }
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/95 backdrop-blur-md border-b border-[#004AAD]/15 py-3 shadow-[0_6px_24px_rgba(0,74,173,0.06)]"
            : "bg-white/85 backdrop-blur-sm py-4"
        }`}
      >
        <div className="max-w-[1180px] mx-auto px-5 sm:px-8 lg:px-10 flex items-center justify-between gap-4">
          {/* Brand Mark */}
          <Link
            href="/"
            className="group inline-flex items-center gap-3 min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#004AAD]"
          >
            <BuatwebLogo className="w-11 h-9 text-[#004AAD] transition-transform duration-300 group-hover:scale-105 shrink-0" />
            <div className="leading-none">
              <span className="font-display text-xl tracking-wide text-[#004AAD] block">
                BUATWEB
              </span>
              <span className="text-[11px] font-semibold tracking-wide text-[#3A5683] block">
                Buatweb.com
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-6"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              const label = lang === "id" ? item.idLabel : item.enLabel;
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  aria-current={isActive ? "location" : undefined}
                  className={`relative inline-flex items-center min-h-[44px] text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#004AAD] ${
                    isActive
                      ? "text-[#004AAD]"
                      : "text-[#0D2448] hover:text-[#004AAD]"
                  }`}
                >
                  {label}
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 right-0 bottom-1.5 h-[2.5px] rounded-full bg-[#004AAD] transition-transform duration-200 origin-left ${
                      isActive ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </Link>
              );
            })}

            {/* Seamless ID / EN Language Switcher with Globe Icon */}
            <div
              role="group"
              aria-label={lang === "id" ? "Pilih bahasa" : "Select language"}
              className="inline-flex items-center gap-1 rounded-full border border-[#004AAD]/20 bg-[#F4F8FF] pl-2.5 pr-1 py-0.5"
            >
              <Globe className="w-3.5 h-3.5 text-[#004AAD] shrink-0" aria-hidden="true" />
              <button
                type="button"
                onClick={() => setLang("id")}
                aria-pressed={lang === "id"}
                className={`px-2 py-1 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                  lang === "id"
                    ? "bg-[#004AAD] text-white"
                    : "text-[#3A5683] hover:text-[#004AAD]"
                }`}
              >
                ID
              </button>
              <button
                type="button"
                onClick={() => setLang("en")}
                aria-pressed={lang === "en"}
                className={`px-2 py-1 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                  lang === "en"
                    ? "bg-[#004AAD] text-white"
                    : "text-[#3A5683] hover:text-[#004AAD]"
                }`}
              >
                EN
              </button>
            </div>

            <Link
              href="/#contact"
              className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full bg-[#004AAD] text-white text-sm font-semibold hover:bg-[#003580] active:scale-[0.98] transition-all focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#004AAD]"
            >
              <span>{lang === "id" ? "Ayo Kerja Sama" : "Let's Work Together"}</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </nav>

          {/* Mobile Controls: Language Toggle + Menu Button */}
          <div className="lg:hidden flex items-center gap-2">
            <button
              type="button"
              onClick={() => setLang(lang === "id" ? "en" : "id")}
              aria-label={lang === "id" ? "Ganti ke Bahasa Inggris" : "Switch to Indonesian"}
              className="inline-flex items-center justify-center gap-1.5 min-h-[40px] px-3 rounded-full border border-[#004AAD]/25 bg-[#F4F8FF] text-xs font-extrabold text-[#004AAD] cursor-pointer"
            >
              <Globe className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{lang === "id" ? "ID / EN" : "EN / ID"}</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-xl border-2 border-[#004AAD]/20 text-[#004AAD] hover:border-[#004AAD] transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className="fixed inset-0 z-40 bg-white pt-24 px-6 pb-10 flex flex-col justify-between lg:hidden overflow-y-auto"
        >
          <nav className="flex flex-col divide-y divide-[#004AAD]/15">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="py-4 font-display text-3xl uppercase text-[#004AAD] hover:text-[#003580] transition-colors"
              >
                {lang === "id" ? item.idLabel : item.enLabel}
              </Link>
            ))}
          </nav>

          <div className="pt-6 border-t-2 border-[#004AAD] space-y-4">
            <Link
              href="/#contact"
              onClick={() => setMobileOpen(false)}
              className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-full bg-[#004AAD] text-white text-base font-semibold hover:bg-[#003580] transition-colors"
            >
              <span>{lang === "id" ? "Ayo Kerja Sama" : "Let's Work Together"}</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <p className="text-sm font-medium text-[#3A5683] text-center">
              BUATWEB · Buatweb.com · misael.soedjak@gmail.com
            </p>
          </div>
        </div>
      )}
    </>
  );
}
