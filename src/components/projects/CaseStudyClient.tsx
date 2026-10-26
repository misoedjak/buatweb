"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, ExternalLink } from "lucide-react";
import { ProjectItem } from "@/types/portfolio";
import { useSceneStore } from "@/lib/store";
import ProjectVisualArt from "./ProjectVisualArt";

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
  const setActiveCluster = useSceneStore((s) => s.setActiveCluster);
  const setCursor = useSceneStore((s) => s.setCursor);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    setActiveCluster(project.clusterId);
    return () => {
      setActiveCluster(null);
    };
  }, [project.clusterId, setActiveCluster]);

  return (
    <main className="relative z-10 pt-28 md:pt-36 pb-20">
      <div className="max-w-[1600px] mx-auto px-6 md:px-10">
        {/* Back Navigation & Case Index */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-[#34383D]">
          <Link
            href="/#work"
            onMouseEnter={() => setCursor("link")}
            onMouseLeave={() => setCursor("default")}
            className="min-h-[44px] inline-flex items-center gap-2.5 font-mono text-xs tracking-[0.2em] uppercase text-[#969B9F] hover:text-[#A6D8CD] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>BACK TO ALL PROJECTS</span>
          </Link>

          <div className="flex items-center gap-4 font-mono text-xs tracking-[0.2em] uppercase">
            <span className="text-[#A6D8CD]">CASE STUDY // {project.number}</span>
            <span className="text-[#34383D]">|</span>
            <span className="text-[#969B9F]">{project.projectStatus}</span>
          </div>
        </div>

        {/* Case Study Hero Header */}
        <header className="py-16 md:py-24 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8 space-y-4">
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-mono text-xs tracking-[0.22em] uppercase text-[#A6D8CD]">
                  {project.category}
                </span>
                <span className="px-2.5 py-1 border border-[#34383D] bg-[#15181B] font-mono text-[10px] tracking-[0.16em] uppercase text-[#AEB8C1]">
                  {project.projectStatus}
                </span>
              </div>
              <h1 className="font-display text-[clamp(2.8rem,7vw,6.4rem)] font-bold leading-[0.94] tracking-[-0.04em] text-[#F2F0EA] uppercase">
                {project.title}
              </h1>
              <p className="font-display text-2xl md:text-3xl font-medium text-[#AEB8C1] pt-2">
                {project.headline}
              </p>

              {/* Plain-English Audience & Problem Summary */}
              <div className="pt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="border border-[#34383D] bg-[#15181B]/75 p-4 space-y-1">
                  <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#A6D8CD]">
                    WHO IT&apos;S BUILT FOR
                  </p>
                  <p className="text-sm text-[#F2F0EA] leading-relaxed">
                    {project.audience}
                  </p>
                </div>
                <div className="border border-[#34383D] bg-[#15181B]/75 p-4 space-y-1">
                  <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#A6C5E4]">
                    CORE PROBLEM SOLVED
                  </p>
                  <p className="text-sm text-[#F2F0EA] leading-relaxed">
                    {project.problemSolved}
                  </p>
                </div>
              </div>
            </div>

            {/* Metadata Specification Table */}
            <div className="lg:col-span-4 border border-[#34383D] bg-[#15181B]/85 backdrop-blur-md p-6 space-y-4 font-mono text-xs">
              <div className="flex justify-between border-b border-[#34383D] pb-2.5 gap-4">
                <span className="text-[#969B9F]">CATEGORY</span>
                <span className="text-[#F2F0EA] text-right">{project.category}</span>
              </div>
              {project.role && (
                <div className="flex justify-between border-b border-[#34383D] pb-2.5 gap-4">
                  <span className="text-[#969B9F]">ROLE</span>
                  <span className="text-[#F2F0EA] text-right">{project.role}</span>
                </div>
              )}
              <div className="flex justify-between border-b border-[#34383D] pb-2.5 gap-4">
                <span className="text-[#969B9F]">YEAR</span>
                <span className="text-[#A6D8CD] text-right">{project.year}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-[#969B9F]">STATUS</span>
                <span className="text-[#A6C5E4] text-right">
                  {project.projectStatus}
                </span>
              </div>

              {project.liveUrl && (
                <div className="pt-3 border-t border-[#34383D]">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 py-3 bg-[#F2F0EA] text-[#0B0D10] font-medium tracking-[0.18em] uppercase hover:bg-[#A6D8CD] transition-colors"
                  >
                    <span>VISIT LIVE WEBSITE</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              )}
            </div>
          </div>

          {/* Primary Interactive / Authentic Hero Visual */}
          <div className="pt-6">
            <ProjectVisualArt project={project} />
          </div>
        </header>

        {/* Verified Outcomes Strip */}
        <section
          aria-label="Verified Outcomes"
          className="py-12 border-t border-b border-[#34383D] grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {project.caseStudy.verifiedOutcomes.map((outcome, i) => (
            <div
              key={outcome.label}
              className="border-l-2 border-[#A6D8CD] pl-6 space-y-2"
            >
              <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#969B9F]">
                KEY RESULT 0{i + 1} // {outcome.label}
              </p>
              <p className="font-display text-3xl md:text-4xl font-bold text-[#F2F0EA]">
                {outcome.metric}
              </p>
              <p className="text-sm text-[#969B9F] leading-relaxed">
                {outcome.context}
              </p>
            </div>
          ))}
        </section>

        {/* Editorial Case Study Narrative: Introduction, Problem, Engineering Approach */}
        <section className="py-20 md:py-28 space-y-20 border-b border-[#34383D]">
          {/* 01 Project Introduction */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4 font-mono text-xs tracking-[0.2em] uppercase text-[#A6D8CD]">
              01 // OVERVIEW &amp; CONTEXT
            </div>
            <div className="lg:col-span-8">
              <p className="font-display text-xl md:text-2xl text-[#F2F0EA] leading-relaxed">
                {project.caseStudy.introduction}
              </p>
            </div>
          </div>

          {/* 02 Problem or Opportunity */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pt-12 border-t border-[#34383D]/60">
            <div className="lg:col-span-4 font-mono text-xs tracking-[0.2em] uppercase text-[#A6C5E4]">
              02 // THE CHALLENGE
            </div>
            <div className="lg:col-span-8">
              <p className="text-lg text-[#969B9F] leading-relaxed">
                {project.caseStudy.problemOrOpportunity}
              </p>
            </div>
          </div>

          {/* 03 Engineering Approach */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pt-12 border-t border-[#34383D]/60">
            <div className="lg:col-span-4 font-mono text-xs tracking-[0.2em] uppercase text-[#A6D8CD]">
              03 // HOW IT WAS ENGINEERED
            </div>
            <div className="lg:col-span-8">
              <p className="text-lg text-[#F2F0EA]/90 leading-relaxed">
                {project.caseStudy.engineeringApproach}
              </p>
            </div>
          </div>
        </section>

        {/* 04 Technology Architecture & Core Capabilities */}
        <section className="py-20 md:py-28 border-b border-[#34383D] space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-4 font-mono text-xs tracking-[0.2em] uppercase text-[#A6D8CD]">
              04 // SYSTEM ARCHITECTURE &amp; FEATURES
            </div>
            <div className="lg:col-span-8">
              <h2 className="font-display text-3xl md:text-5xl font-bold text-[#F2F0EA] tracking-tight">
                Engineered Layer by Layer.
              </h2>
            </div>
          </div>

          {/* 3-Layer Architectural Specification */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {project.caseStudy.architectureLayers.map((layer) => (
              <div
                key={layer.layer}
                className="border border-[#34383D] bg-[#15181B]/90 p-7 flex flex-col justify-between space-y-6"
              >
                <div className="space-y-3">
                  <p className="font-mono text-xs tracking-[0.18em] text-[#A6D8CD]">
                    {layer.layer}
                  </p>
                  <h3 className="font-display text-xl font-bold text-[#F2F0EA]">
                    {layer.component}
                  </h3>
                  <p className="text-sm text-[#969B9F] leading-relaxed">
                    {layer.specification}
                  </p>
                </div>
                <div className="pt-4 border-t border-[#34383D]/60 font-mono text-[10px] tracking-[0.18em] text-[#AEB8C1]">
                  PRODUCTION ARCHITECTURE LAYER
                </div>
              </div>
            ))}
          </div>

          {/* Core Capabilities + Stack Matrix */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-6">
            <div className="lg:col-span-7 border border-[#34383D] bg-[#0B0D10]/80 p-7 space-y-5">
              <p className="font-mono text-xs tracking-[0.2em] uppercase text-[#A6D8CD]">
                WHAT THIS DELIVERED FOR USERS
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {project.coreFeatures.map((feat) => (
                  <li
                    key={feat}
                    className="text-sm text-[#F2F0EA] flex items-start gap-2.5"
                  >
                    <span className="font-mono text-[#A6D8CD]">+</span>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5 border border-[#34383D] bg-[#0B0D10]/80 p-7 space-y-5">
              <p className="font-mono text-xs tracking-[0.2em] uppercase text-[#A6C5E4]">
                TECHNOLOGY STACK
              </p>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1.5 border border-[#34383D] bg-[#15181B] font-mono text-xs text-[#F2F0EA]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Authentic & Conceptual Visuals Gallery */}
        {project.visuals.some((v) => v.src) && (
          <section className="py-20 md:py-28 border-b border-[#34383D] space-y-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <p className="font-mono text-xs tracking-[0.2em] uppercase text-[#A6D8CD] mb-2">
                  05 // VISUAL GALLERY
                </p>
                <h2 className="font-display text-3xl md:text-4xl font-bold text-[#F2F0EA]">
                  Real Product Screenshots &amp; Captures
                </h2>
              </div>
              <span className="font-mono text-xs text-[#969B9F]">
                AUTHENTIC INTERFACE CAPTURES
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {project.visuals
                .filter((v) => v.src)
                .map((vis, idx) => (
                  <figure
                    key={vis.title}
                    className="border border-[#34383D] bg-[#15181B] overflow-hidden flex flex-col justify-between"
                  >
                    <div className="aspect-[16/10] bg-[#0B0D10] overflow-hidden">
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
                    <figcaption className="p-5 border-t border-[#34383D] space-y-1.5">
                      <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.18em] uppercase text-[#A6D8CD]">
                        <span>SCREENSHOT 0{idx + 1}</span>
                        <span>{vis.type.replace("-", " ")}</span>
                      </div>
                      <p className="font-display text-base font-bold text-[#F2F0EA]">
                        {vis.title}
                      </p>
                      <p className="text-xs text-[#969B9F] leading-relaxed">
                        {vis.caption}
                      </p>
                    </figcaption>
                  </figure>
                ))}
            </div>
          </section>
        )}

        {/* Related Projects */}
        <section className="py-20 border-b border-[#34383D] space-y-10">
          <div className="flex items-center justify-between">
            <p className="font-mono text-xs tracking-[0.22em] uppercase text-[#969B9F]">
              MORE PROJECTS TO EXPLORE
            </p>
            <Link
              href="/#work"
              className="min-h-[44px] inline-flex items-center font-mono text-xs tracking-[0.18em] uppercase text-[#A6D8CD] hover:underline"
            >
              VIEW ALL 06 PROJECTS ↗
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {relatedProjects.map((rel) => (
              <Link
                key={rel.slug}
                href={`/work/${rel.slug}`}
                onMouseEnter={() => setCursor("project", "VIEW CASE")}
                onMouseLeave={() => setCursor("default")}
                className="group border border-[#34383D] bg-[#15181B]/70 p-7 hover:border-[#A6D8CD] transition-all flex flex-col justify-between space-y-6"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between font-mono text-xs text-[#A6D8CD]">
                    <span>{rel.number} //</span>
                    <span>{rel.category}</span>
                  </div>
                  <h3 className="font-display text-2xl font-bold text-[#F2F0EA] group-hover:text-[#A6D8CD] transition-colors">
                    {rel.title}
                  </h3>
                  <p className="text-sm text-[#969B9F] line-clamp-2">
                    {rel.description}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-[#34383D]/60 font-mono text-xs text-[#F2F0EA]">
                  <span>READ CASE STUDY</span>
                  <ArrowUpRight className="w-4 h-4 text-[#A6D8CD] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Next Project Navigation */}
        <section className="pt-20">
          <Link
            href={`/work/${nextProject.slug}`}
            onMouseEnter={() => setCursor("project", "NEXT CASE")}
            onMouseLeave={() => setCursor("default")}
            className="group block border border-[#34383D] bg-[#15181B]/80 p-8 md:p-14 hover:border-[#A6D8CD] transition-all"
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="space-y-3">
                <p className="font-mono text-xs tracking-[0.22em] uppercase text-[#A6D8CD]">
                  NEXT PROJECT // {nextProject.number}
                </p>
                <h2 className="font-display text-3xl md:text-6xl font-bold text-[#F2F0EA] group-hover:text-[#A6D8CD] transition-colors uppercase">
                  {nextProject.title}
                </h2>
                <p className="font-mono text-xs tracking-[0.18em] uppercase text-[#969B9F]">
                  {nextProject.category} — {nextProject.headline}
                </p>
              </div>

              <div className="min-h-[44px] inline-flex items-center gap-3 px-6 py-4 bg-[#F2F0EA] text-[#0B0D10] font-mono text-xs font-medium tracking-[0.18em] uppercase group-hover:bg-[#A6D8CD] transition-colors self-start md:self-center shrink-0">
                <span>NEXT CASE STUDY</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </div>
            </div>
          </Link>
        </section>
      </div>
    </main>
  );
}
