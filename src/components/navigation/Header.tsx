"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { useSceneStore } from "@/lib/store";

const NAV_ITEMS = [
  { label: "PROJECTS", href: "/#work", section: "work" },
  { label: "ABOUT", href: "/#introduction", section: "introduction" },
  { label: "SERVICES", href: "/#capabilities", section: "capabilities" },
  { label: "EXPERIENCE", href: "/#experience", section: "experience" },
  { label: "CONTACT", href: "/#contact", section: "contact" },
] as const;

export default function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const activeSection = useSceneStore((s) => s.activeSection);
  const setCursor = useSceneStore((s) => s.setCursor);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  // Lock body scroll and listen for Escape key when mobile dialog is open
  useEffect(() => {
    if (!mobileOpen) {
      document.body.style.overflow = "";
      return;
    }

    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
      }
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
            ? "bg-[#0B0D10]/90 backdrop-blur-md border-b border-[#34383D]/80 py-3.5"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-[1600px] mx-auto px-6 md:px-10 flex items-center justify-between">
          {/* Left Brand Mark */}
          <Link
            href="/"
            onMouseEnter={() => setCursor("link")}
            onMouseLeave={() => setCursor("default")}
            className="group flex items-center gap-3 min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A6D8CD]"
          >
            <span className="font-display text-lg md:text-xl font-bold tracking-[-0.03em] text-[#F2F0EA]">
              MISAEL<span className="text-[#A6D8CD] font-normal">®</span>
            </span>
            <span className="hidden sm:inline-block font-mono text-[10px] tracking-[0.18em] uppercase text-[#969B9F] border-l border-[#34383D] pl-3">
              Full-Stack · AI · Product Studio
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-6 lg:gap-9"
          >
            {NAV_ITEMS.map((item, idx) => {
              const isActive =
                pathname === "/" && activeSection === item.section;
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  onMouseEnter={() => setCursor("link")}
                  onMouseLeave={() => setCursor("default")}
                  className={`group relative inline-flex items-center min-h-[44px] font-mono text-xs tracking-[0.16em] uppercase transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A6D8CD] ${
                    isActive
                      ? "text-[#F2F0EA]"
                      : "text-[#969B9F] hover:text-[#F2F0EA]"
                  }`}
                >
                  <span className="text-[#A6D8CD]/80 mr-1.5 text-[10px]">
                    0{idx + 1}
                  </span>
                  {item.label}
                  <span
                    className={`absolute bottom-2 left-0 h-[1px] bg-[#A6D8CD] transition-all duration-300 ${
                      isActive ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                </Link>
              );
            })}

            <a
              href="/#contact"
              onMouseEnter={() => setCursor("link")}
              onMouseLeave={() => setCursor("default")}
              className="inline-flex items-center gap-2 min-h-[44px] font-mono text-[11px] font-medium tracking-[0.16em] uppercase px-5 py-2.5 bg-[#F2F0EA] text-[#0B0D10] hover:bg-[#A6D8CD] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A6D8CD]"
            >
              <span>Hire / Contact</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </nav>

          {/* Mobile Menu Toggle (>= 44x44px touch target) */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="md:hidden inline-flex items-center justify-center min-w-[44px] min-h-[44px] border border-[#34383D] text-[#F2F0EA] hover:border-[#A6D8CD] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A6D8CD]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Responsive Mobile Navigation Overlay */}
      {mobileOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className="fixed inset-0 z-40 bg-[#0B0D10]/98 backdrop-blur-xl pt-24 px-6 pb-10 flex flex-col justify-between md:hidden border-b border-[#34383D] overflow-y-auto"
        >
          <div className="space-y-5">
            <p className="font-mono text-[11px] tracking-[0.2em] uppercase text-[#969B9F] border-b border-[#34383D] pb-3">
              MENU // PRESS ESC TO CLOSE
            </p>
            <nav className="flex flex-col space-y-3">
              {NAV_ITEMS.map((item, idx) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-baseline justify-between py-3 min-h-[48px] border-b border-[#34383D]/50 text-[#F2F0EA] hover:text-[#A6D8CD] transition-colors"
                >
                  <span className="font-display text-2xl font-bold tracking-tight">
                    {item.label}
                  </span>
                  <span className="font-mono text-xs text-[#A6D8CD]">
                    0{idx + 1} →
                  </span>
                </Link>
              ))}
            </nav>
          </div>

          <div className="space-y-4 border-t border-[#34383D] pt-6">
            <p className="font-mono text-[11px] tracking-[0.2em] uppercase text-[#969B9F]">
              START A PROJECT OR INQUIRY
            </p>
            <a
              href="mailto:misael.soedjak@gmail.com"
              className="inline-flex items-center min-h-[44px] font-mono text-sm text-[#A6D8CD] underline underline-offset-4"
            >
              misael.soedjak@gmail.com
            </a>
            <div className="flex items-center gap-6 pt-1 font-mono text-xs text-[#969B9F]">
              <a
                href="https://github.com/misoedjak"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center min-h-[44px] hover:text-[#F2F0EA]"
              >
                GITHUB ↗
              </a>
              <a
                href="https://www.linkedin.com/in/misael-soedjak-56b057261/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center min-h-[44px] hover:text-[#F2F0EA]"
              >
                LINKEDIN ↗
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
