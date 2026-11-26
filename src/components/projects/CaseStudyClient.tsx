"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, ExternalLink, Check } from "lucide-react";
import { ProjectItem } from "@/types/portfolio";
import { SparkleCluster } from "@/components/ui/BrandMotifs";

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

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [project.slug]);

  const galleryVisuals = project.visuals.filter((v) => v.src);

  return (
    <main className="relative z-10 bg-white pt-24 md:pt-28 pb-20">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Top Navigation Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b-2 border-[#004AAD]/15">
          <Link
            href="/#work"
            className="min-h-[44px] inline-flex items-center gap-2 text-sm font-bold text-[#004AAD] hover:text-[#003580] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Project Portfolio</span>
          </Link>

          <span className="px-4 py-1.5 rounded-full bg-[#EFF5FF] text-xs font-bold uppercase tracking-wider text-[#004AAD]">
            {project.projectStatus}
          </span>
        </div>

        {/* Hero Header */}
        <header className="py-12 md:py-16 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8 space-y-4">
              <p className="text-sm font-bold uppercase tracking-wider text-[#3A5683]">
                {project.category} · {project.year}
              </p>
              <div className="inline-flex items-start gap-4">
                <h1 className="font-display text-[clamp(3rem,7vw,5.8rem)] leading-[0.92] uppercase text-[#004AAD]">
                  {project.title}
                </h1>
                <SparkleCluster className="hidden sm:block w-10 h-10 text-[#004AAD] shrink-0" />
              </div>
              <p className="text-xl sm:text-2xl font-bold text-[#0D2448]">
                {project.headline}
              </p>
            </div>

            {/* Metadata Card */}
            <div className="lg:col-span-4 rounded-[28px] bg-[#004AAD] text-white p-6 space-y-4">
              <div className="flex justify-between gap-4 border-b border-white/20 pb-3 text-sm">
                <span className="text-[#97C3FF] font-semibold">Role</span>
                <span className="font-bold text-right">{project.role || "Full-Stack Developer"}</span>
              </div>
              <div className="flex justify-between gap-4 border-b border-white/20 pb-3 text-sm">
                <span className="text-[#97C3FF] font-semibold">Audience</span>
                <span className="font-bold text-right">{project.audience}</span>
              </div>
              <div className="flex justify-between gap-4 text-sm">
                <span className="text-[#97C3FF] font-semibold">Studio</span>
                <span className="font-bold text-right">BUATWEB (Buatweb.com)</span>
              </div>

              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 w-full min-h-[46px] inline-flex items-center justify-center gap-2 rounded-full bg-white text-[#004AAD] text-sm font-bold hover:bg-[#EAF2FF] transition-colors"
                >
                  <span>Visit Live Website</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              )}
            </div>
          </div>

          {/* Verified Outcomes Strip */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {project.caseStudy.verifiedOutcomes.map((outcome) => (
              <div
                key={outcome.label}
                className="rounded-[24px] bg-[#F7FAFF] border-2 border-[#004AAD]/15 p-6 space-y-1.5"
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

        {/* Narrative Sections */}
        <section className="py-12 border-t-2 border-[#004AAD]/15 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <h2 className="lg:col-span-4 font-display text-3xl uppercase text-[#004AAD]">
              OVERVIEW
            </h2>
            <p className="lg:col-span-8 text-lg text-[#0D2448] leading-relaxed">
              {project.caseStudy.introduction}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-10 border-t border-[#004AAD]/15">
            <h2 className="lg:col-span-4 font-display text-3xl uppercase text-[#004AAD]">
              THE CHALLENGE
            </h2>
            <p className="lg:col-span-8 text-base sm:text-lg text-[#3A5683] leading-relaxed">
              {project.caseStudy.problemOrOpportunity}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-10 border-t border-[#004AAD]/15">
            <h2 className="lg:col-span-4 font-display text-3xl uppercase text-[#004AAD]">
              ENGINEERING APPROACH
            </h2>
            <p className="lg:col-span-8 text-base sm:text-lg text-[#0D2448] leading-relaxed">
              {project.caseStudy.engineeringApproach}
            </p>
          </div>
        </section>

        {/* Architecture & Features */}
        <section className="py-14 border-t-2 border-[#004AAD]/15 space-y-10">
          <h2 className="font-display text-4xl sm:text-5xl uppercase text-[#004AAD]">
            SYSTEM ARCHITECTURE
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {project.caseStudy.architectureLayers.map((layer) => (
              <div
                key={layer.layer}
                className="rounded-[24px] border-2 border-[#004AAD]/15 bg-white p-6 space-y-3"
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
            <div className="lg:col-span-7 rounded-[24px] bg-[#F7FAFF] border-2 border-[#004AAD]/15 p-7 space-y-4">
              <h3 className="font-display text-2xl uppercase text-[#004AAD]">
                KEY DELIVERABLES
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {project.coreFeatures.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5 text-sm text-[#0D2448]">
                    <Check className="w-4 h-4 text-[#004AAD] shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5 rounded-[24px] bg-[#004AAD] text-white p-7 space-y-4">
              <h3 className="font-display text-2xl uppercase text-white">
                TECH STACK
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

        {/* Authentic Screenshots Gallery */}
        {galleryVisuals.length > 0 && (
          <section className="py-14 border-t-2 border-[#004AAD]/15 space-y-8">
            <h2 className="font-display text-4xl sm:text-5xl uppercase text-[#004AAD]">
              PRODUCT GALLERY
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
              {galleryVisuals.map((vis) => (
                <figure
                  key={vis.title}
                  className="rounded-[28px] border-2 border-[#004AAD]/15 overflow-hidden bg-white"
                >
                  <div className="aspect-[16/10] bg-[#EFF1F4] overflow-hidden">
                    <img
                      src={`${bp}${vis.src}`}
                      alt={vis.title}
                      width={1280}
                      height={800}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <figcaption className="p-5 space-y-1">
                    <p className="font-sans text-lg font-extrabold text-[#004AAD]">
                      {vis.title}
                    </p>
                    <p className="text-sm text-[#3A5683] leading-relaxed">
                      {vis.caption}
                    </p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>
        )}

        {/* Related + Next Project */}
        <section className="pt-14 border-t-2 border-[#004AAD]/15 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {relatedProjects.map((rel) => (
              <Link
                key={rel.slug}
                href={`/work/${rel.slug}`}
                className="group rounded-[24px] border-2 border-[#004AAD]/15 p-6 hover:border-[#004AAD] transition-colors flex flex-col justify-between space-y-4"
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
                  <span>Read Case Study</span>
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </Link>
            ))}
          </div>

          <Link
            href={`/work/${nextProject.slug}`}
            className="group flex flex-col sm:flex-row sm:items-center justify-between gap-6 rounded-[28px] bg-[#004AAD] text-white p-8 md:p-10 hover:bg-[#003580] transition-colors"
          >
            <div className="space-y-1.5">
              <p className="text-xs font-bold uppercase tracking-widest text-[#97C3FF]">
                NEXT PROJECT
              </p>
              <h2 className="font-display text-4xl sm:text-5xl uppercase text-white">
                {nextProject.title}
              </h2>
              <p className="text-sm text-[#DCEBFF]">{nextProject.headline}</p>
            </div>
            <span className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white text-[#004AAD] text-sm font-bold shrink-0 self-start sm:self-center">
              <span>Explore Next</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </span>
          </Link>
        </section>
      </div>
    </main>
  );
}
