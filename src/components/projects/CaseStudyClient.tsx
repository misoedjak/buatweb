"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ExternalLink,
  Lock,
  Check,
  X,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  ShoppingBag,
  GraduationCap,
  FileSpreadsheet,
} from "lucide-react";
import { ProjectItem } from "@/types/portfolio";
import { useLanguage } from "@/lib/i18n";

function LiveSystemPreview({
  project,
  lang,
}: {
  project: ProjectItem;
  lang: "id" | "en";
}) {
  const isBookstore = project.slug === "cab-bookstore";
  const isEraport = project.slug === "cab-eraport";

  const domain =
    project.liveUrl?.replace(/^https?:\/\//, "") || "buatweb.com";

  return (
    <div className="rounded-[24px] border-2 border-[#004AAD]/15 overflow-hidden bg-white shadow-[0_16px_40px_rgba(0,45,110,0.08)]">
      {/* Clean Browser Window Bar */}
      <div className="bg-[#F4F8FF] border-b border-[#004AAD]/12 px-4 py-3 flex items-center justify-between gap-3">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-[#004AAD]/25" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#004AAD]/25" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#004AAD]/25" />
        </div>
        <div className="px-3 py-1 rounded-full bg-white border border-[#004AAD]/12 text-xs font-semibold text-[#3A5683] truncate max-w-[260px] sm:max-w-md">
          https://{domain}
        </div>
        {project.liveUrl ? (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs font-bold text-[#004AAD] hover:text-[#003580]"
          >
            <span>{lang === "id" ? "Buka" : "Open"}</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        ) : (
          <span className="w-8" />
        )}
      </div>

      {/* System Interface Overview */}
      <div className="p-6 sm:p-8 bg-gradient-to-br from-[#F9FBFF] to-white space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#004AAD]/12">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-[#004AAD] text-white flex items-center justify-center shrink-0">
              {isBookstore ? (
                <ShoppingBag className="w-6 h-6" />
              ) : isEraport ? (
                <GraduationCap className="w-6 h-6" />
              ) : (
                <FileSpreadsheet className="w-6 h-6" />
              )}
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#3A5683]">
                {lang === "id" ? "Antarmuka Sistem Produksi" : "Live Production Interface"}
              </p>
              <h3 className="font-sans text-lg sm:text-xl font-extrabold text-[#004AAD]">
                {project.title}
              </h3>
            </div>
          </div>

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#004AAD] text-white text-xs sm:text-sm font-bold hover:bg-[#003580] transition-colors self-start sm:self-center"
            >
              <span>{lang === "id" ? "Buka Website Asli" : "Open Live Website"}</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          )}
        </div>

        {/* Clean Feature Modules Preview */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {project.caseStudy.architectureLayers.map((layer) => (
            <div
              key={layer.layer}
              className="rounded-2xl bg-white border border-[#004AAD]/12 p-4 space-y-1.5"
            >
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#3A5683]">
                {layer.layer}
              </p>
              <p className="text-sm font-extrabold text-[#004AAD]">
                {layer.component}
              </p>
              <p className="text-xs text-[#3A5683] leading-relaxed">
                {layer.specification}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function CaseStudyClient({
  project,
  nextProject,
  relatedProjects,
}: {
  project: ProjectItem;
  nextProject: ProjectItem;
  relatedProjects: ProjectItem[];
}) {
  const bp = process.env.NEXT_PUBLIC_BASE_PATH || "";
  const { lang } = useLanguage();
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    setLightboxIdx(null);
  }, [project.slug]);

  const galleryVisuals = project.visuals.filter((v) => v.src);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIdx(null);
      if (e.key === "ArrowRight") {
        setLightboxIdx((prev) =>
          prev === null ? null : (prev + 1) % galleryVisuals.length
        );
      }
      if (e.key === "ArrowLeft") {
        setLightboxIdx((prev) =>
          prev === null
            ? null
            : (prev - 1 + galleryVisuals.length) % galleryVisuals.length
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIdx, galleryVisuals.length]);

  const activeLightbox =
    lightboxIdx !== null ? galleryVisuals[lightboxIdx] : null;

  return (
    <main className="relative z-10 bg-white pt-24 md:pt-28 pb-20">
      <div className="max-w-[1180px] mx-auto px-5 sm:px-8 lg:px-10">
        {/* Top Navigation Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b-2 border-[#004AAD]/15">
          <Link
            href="/#work"
            className="min-h-[44px] inline-flex items-center gap-2 text-sm font-bold text-[#004AAD] hover:text-[#003580] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>
              {lang === "id"
                ? "Kembali ke Portofolio Proyek"
                : "Back to Project Portfolio"}
            </span>
          </Link>

          <span className="px-4 py-1.5 rounded-full bg-[#EFF5FF] text-xs font-bold uppercase tracking-wider text-[#004AAD]">
            {project.projectStatus}
          </span>
        </div>

        {/* Hero Header */}
        <header className="py-10 md:py-14 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8 space-y-4">
              <p className="text-sm font-bold uppercase tracking-wider text-[#3A5683]">
                {project.category} · {project.year}
              </p>
              <h1 className="font-display text-[clamp(2.4rem,4.8vw,4.4rem)] leading-[0.92] uppercase text-[#004AAD]">
                {project.title}
              </h1>
              <p className="text-xl sm:text-2xl font-bold text-[#0D2448]">
                {project.headline}
              </p>
            </div>

            {/* Metadata Card */}
            <div className="lg:col-span-4 rounded-[24px] bg-[#004AAD] text-white p-6 space-y-4">
              <div className="flex justify-between gap-4 border-b border-white/20 pb-3 text-sm">
                <span className="text-[#97C3FF] font-semibold">
                  {lang === "id" ? "Peran" : "Role"}
                </span>
                <span className="font-bold text-right">
                  {project.role || "Full-Stack Developer"}
                </span>
              </div>
              <div className="flex justify-between gap-4 border-b border-white/20 pb-3 text-sm">
                <span className="text-[#97C3FF] font-semibold">
                  {lang === "id" ? "Target Pengguna" : "Audience"}
                </span>
                <span className="font-bold text-right">{project.audience}</span>
              </div>
              <div className="flex justify-between gap-4 text-sm">
                <span className="text-[#97C3FF] font-semibold">Studio</span>
                <span className="font-bold text-right">
                  BUATWEB (Buatweb.com)
                </span>
              </div>

              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 w-full min-h-[46px] inline-flex items-center justify-center gap-2 rounded-full bg-white text-[#004AAD] text-sm font-bold hover:bg-[#EAF2FF] transition-colors"
                >
                  <span>
                    {lang === "id" ? "Kunjungi Situs Aktif" : "Visit Live Website"}
                  </span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              ) : (
                <div className="mt-2 w-full min-h-[46px] inline-flex items-center justify-center gap-2 rounded-full bg-white/15 border border-white/25 text-white/95 text-sm font-bold select-none cursor-default">
                  <Lock className="w-4 h-4" />
                  <span>
                    {lang === "id" ? "Proyek Internal" : "Internal Project"}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Verified Outcomes Strip */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {project.caseStudy.verifiedOutcomes.map((outcome) => (
              <div
                key={outcome.label}
                className="rounded-[24px] bg-[#F7FAFF] border border-[#004AAD]/15 p-6 space-y-1.5"
              >
                <p className="font-display text-4xl text-[#004AAD] tabular-nums">
                  {outcome.metric}
                </p>
                <p className="text-sm font-extrabold uppercase tracking-wide text-[#004AAD]">
                  {outcome.label}
                </p>
                <p className="text-sm text-[#3A5683] leading-relaxed">
                  {outcome.context}
                </p>
              </div>
            ))}
          </div>
        </header>

        {/* PRODUCT GALLERY / SCREEN SHOWCASE — Placed First (Product as Hero) */}
        <section className="py-12 border-t-2 border-[#004AAD]/15 space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-display text-3xl sm:text-4xl uppercase text-[#004AAD]">
              {lang === "id" ? "TAMPILAN PRODUK" : "PRODUCT SCREENS"}
            </h2>
            {galleryVisuals.length > 0 && (
              <p className="text-xs sm:text-sm font-semibold text-[#3A5683]">
                {lang === "id"
                  ? "Klik gambar untuk memperbesar tampilan"
                  : "Click any screen to view full size"}
              </p>
            )}
          </div>

          {galleryVisuals.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {galleryVisuals.map((vis, idx) => (
                <figure
                  key={vis.title}
                  className="group rounded-[24px] border border-[#004AAD]/15 overflow-hidden bg-white hover:border-[#004AAD] hover:shadow-[0_14px_34px_rgba(0,74,173,0.12)] transition-all"
                >
                  <button
                    type="button"
                    onClick={() => setLightboxIdx(idx)}
                    className="relative block w-full aspect-[16/10] bg-[#0F172A]/95 overflow-hidden cursor-zoom-in text-left"
                    aria-label={`Zoom ${vis.title}`}
                  >
                    <img
                      src={`${bp}${vis.src}`}
                      alt={vis.title}
                      width={1280}
                      height={800}
                      loading={idx === 0 ? "eager" : "lazy"}
                      decoding="async"
                      className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                    <span className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 text-[#004AAD] flex items-center justify-center shadow-sm opacity-0 group-hover:opacity-100 transition-opacity">
                      <Maximize2 className="w-4 h-4" />
                    </span>
                  </button>
                  <figcaption className="p-5 space-y-1">
                    <p className="font-sans text-base sm:text-lg font-extrabold text-[#004AAD]">
                      {vis.title}
                    </p>
                    <p className="text-sm text-[#3A5683] leading-relaxed">
                      {vis.caption}
                    </p>
                  </figcaption>
                </figure>
              ))}
            </div>
          ) : (
            <LiveSystemPreview project={project} lang={lang} />
          )}
        </section>

        {/* Narrative Sections */}
        <section className="py-12 border-t-2 border-[#004AAD]/15 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <h2 className="lg:col-span-4 font-display text-3xl uppercase text-[#004AAD]">
              {lang === "id" ? "RINGKASAN" : "OVERVIEW"}
            </h2>
            <p className="lg:col-span-8 text-base sm:text-lg text-[#0D2448] leading-relaxed">
              {project.caseStudy.introduction}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-8 border-t border-[#004AAD]/15">
            <h2 className="lg:col-span-4 font-display text-3xl uppercase text-[#004AAD]">
              {lang === "id" ? "TANTANGAN" : "THE CHALLENGE"}
            </h2>
            <p className="lg:col-span-8 text-base text-[#3A5683] leading-relaxed">
              {project.caseStudy.problemOrOpportunity}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-8 border-t border-[#004AAD]/15">
            <h2 className="lg:col-span-4 font-display text-3xl uppercase text-[#004AAD]">
              {lang === "id" ? "PENDEKATAN TEKNIS" : "ENGINEERING APPROACH"}
            </h2>
            <p className="lg:col-span-8 text-base text-[#0D2448] leading-relaxed">
              {project.caseStudy.engineeringApproach}
            </p>
          </div>
        </section>

        {/* Architecture & Features */}
        <section className="py-12 border-t-2 border-[#004AAD]/15 space-y-8">
          <h2 className="font-display text-3xl sm:text-4xl uppercase text-[#004AAD]">
            {lang === "id" ? "ARSITEKTUR SISTEM" : "SYSTEM ARCHITECTURE"}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {project.caseStudy.architectureLayers.map((layer) => (
              <div
                key={layer.layer}
                className="rounded-[24px] border border-[#004AAD]/15 bg-white p-6 space-y-3"
              >
                <p className="text-xs font-bold uppercase tracking-wider text-[#3A5683]">
                  {layer.layer}
                </p>
                <h3 className="font-sans text-xl font-extrabold text-[#004AAD]">
                  {layer.component}
                </h3>
                <p className="text-sm text-[#0D2448] leading-relaxed">
                  {layer.specification}
                </p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 rounded-[24px] bg-[#F7FAFF] border border-[#004AAD]/15 p-7 space-y-4">
              <h3 className="font-display text-2xl uppercase text-[#004AAD]">
                {lang === "id" ? "FITUR UTAMA" : "KEY DELIVERABLES"}
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {project.coreFeatures.map((feat) => (
                  <li
                    key={feat}
                    className="flex items-start gap-2.5 text-sm text-[#0D2448]"
                  >
                    <Check className="w-4 h-4 text-[#004AAD] shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5 rounded-[24px] bg-[#004AAD] text-white p-7 space-y-4">
              <h3 className="font-display text-2xl uppercase text-white">
                {lang === "id" ? "TEKNOLOGI" : "TECH STACK"}
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3.5 py-1.5 rounded-full bg-white/15 text-sm font-semibold text-white"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Related + Next Project */}
        <section className="pt-12 border-t-2 border-[#004AAD]/15 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {relatedProjects.map((rel) => (
              <Link
                key={rel.slug}
                href={`/work/${rel.slug}`}
                className="group rounded-[24px] border border-[#004AAD]/15 p-6 hover:border-[#004AAD] transition-colors flex flex-col justify-between space-y-4"
              >
                <div className="space-y-1.5">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#3A5683]">
                    {rel.category}
                  </p>
                  <h3 className="font-sans text-2xl font-extrabold text-[#004AAD]">
                    {rel.title}
                  </h3>
                  <p className="text-sm text-[#0D2448] line-clamp-2">
                    {rel.description}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#004AAD]">
                  <span>{lang === "id" ? "Lihat Tampilan" : "View Screens"}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </Link>
            ))}
          </div>

          <Link
            href={`/work/${nextProject.slug}`}
            className="group flex flex-col sm:flex-row sm:items-center justify-between gap-6 rounded-[24px] bg-[#004AAD] text-white p-8 md:p-10 hover:bg-[#003580] transition-colors"
          >
            <div className="space-y-1.5">
              <p className="text-xs font-bold uppercase tracking-widest text-[#97C3FF]">
                {lang === "id" ? "PROYEK BERIKUTNYA" : "NEXT PROJECT"}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl uppercase text-white">
                {nextProject.title}
              </h2>
              <p className="text-sm text-[#DCEBFF]">{nextProject.headline}</p>
            </div>
            <span className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white text-[#004AAD] text-sm font-bold shrink-0 self-start sm:self-center">
              <span>{lang === "id" ? "Lihat Berikutnya" : "Explore Next"}</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
            </span>
          </Link>
        </section>
      </div>

      {/* Interactive Fullscreen Lightbox for Product Screenshots */}
      {activeLightbox && lightboxIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeLightbox.title}
          onClick={() => setLightboxIdx(null)}
          className="fixed inset-0 z-[100] bg-[#0D2448]/90 backdrop-blur-sm p-4 sm:p-8 flex items-center justify-center"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-5xl w-full bg-white rounded-[24px] overflow-hidden shadow-2xl"
          >
            <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-[#004AAD]/12">
              <div>
                <p className="font-sans text-sm sm:text-base font-extrabold text-[#004AAD]">
                  {activeLightbox.title}
                </p>
                <p className="text-xs text-[#3A5683]">
                  {lightboxIdx + 1} / {galleryVisuals.length}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIdx(null)}
                aria-label="Close preview"
                className="w-9 h-9 rounded-full bg-[#EFF5FF] text-[#004AAD] hover:bg-[#004AAD] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="relative bg-[#EFF1F4] flex items-center justify-center max-h-[72vh] overflow-hidden">
              <img
                src={`${bp}${activeLightbox.src}`}
                alt={activeLightbox.title}
                className="max-h-[72vh] w-auto object-contain"
              />
              {galleryVisuals.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIdx(
                        (lightboxIdx - 1 + galleryVisuals.length) %
                          galleryVisuals.length
                      )
                    }
                    aria-label="Previous screen"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/95 text-[#004AAD] shadow-md hover:bg-[#004AAD] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIdx((lightboxIdx + 1) % galleryVisuals.length)
                    }
                    aria-label="Next screen"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/95 text-[#004AAD] shadow-md hover:bg-[#004AAD] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            <div className="px-5 py-3.5 text-xs sm:text-sm text-[#3A5683] border-t border-[#004AAD]/12">
              {activeLightbox.caption}
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
