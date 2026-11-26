"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { GlobeMark } from "@/components/ui/BrandMotifs";

const NAV_ITEMS = [
  { label: "Education", href: "/#education" },
  { label: "About", href: "/#about" },
  { label: "Skills", href: "/#skills" },
  { label: "Experience", href: "/#experience" },
  { label: "Projects", href: "/#work" },
  { label: "Achievements", href: "/#achievements" },
] as const;

export default function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 flex items-center justify-between gap-4">
          {/* Brand Mark */}
          <Link
            href="/"
            className="group inline-flex items-center gap-3 min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#004AAD]"
          >
            <GlobeMark className="w-10 h-6 text-[#004AAD] transition-transform duration-300 group-hover:scale-105" />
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
            className="hidden lg:flex items-center gap-7"
          >
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="inline-flex items-center min-h-[44px] text-sm font-semibold text-[#0D2448] hover:text-[#004AAD] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#004AAD]"
              >
                {item.label}
              </Link>
            ))}

            <Link
              href="/#contact"
              className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full bg-[#004AAD] text-white text-sm font-semibold hover:bg-[#003580] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#004AAD]"
            >
              <span>Let&apos;s Work Together</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="lg:hidden inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-xl border-2 border-[#004AAD]/20 text-[#004AAD] hover:border-[#004AAD] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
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
                key={item.label}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="py-4 font-display text-3xl uppercase text-[#004AAD] hover:text-[#003580] transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="pt-6 border-t-2 border-[#004AAD] space-y-4">
            <Link
              href="/#contact"
              onClick={() => setMobileOpen(false)}
              className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-full bg-[#004AAD] text-white text-base font-semibold hover:bg-[#003580] transition-colors"
            >
              <span>Let&apos;s Work Together</span>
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
