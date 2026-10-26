"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, ExternalLink, Users, CheckCircle2 } from "lucide-react";
import { PROJECTS } from "@/data/projects";
import { useSceneStore } from "@/lib/store";
import ProjectVisualArt from "@/components/projects/ProjectVisualArt";

export default function SelectedWorkSection() {
  const setActiveCluster = useSceneStore((s) => s.setActiveCluster);
  const activeCluster = useSceneStore((s) => s.activeCluster);
  const setCursor = useSceneStore((s) => s.setCursor);

  return (
    <section
      id="work"
      className="relative py-28 md:py-40 z-10 border-t border-[#34383D]/70"
    >
      <div className="max-w-[1600px] mx-auto px-6 md:px-10">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-16 md:pb-24 border-b border-[#34383D]">
          <div className="lg:col-span-4 space-y-3">
            <p className="font-mono text-xs tracking-[0.22em] uppercase text-[#A6D8CD]">
              02 / SELECTED WORK
            </p>
            <div className="h-[1px] w-12 bg-[#34383D]" />
            <p className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#969B9F]">
              VERIFIED PRODUCTS, CLIENT SYSTEMS &amp; CASE STUDIES (01—06)
            </p>
          </div>

          <div className="lg:col-span-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <h2 className="font-display text-[clamp(2.8rem,6.5vw,5.6rem)] font-bold leading-[0.94] tracking-[-0.04em] text-[#F2F0EA] uppercase">
              <span className="block">SELECTED</span>
              <span className="block text-[#AEB8C1]">PROJECTS.</span>
            </h2>
            <p className="text-sm text-[#969B9F] max-w-sm leading-relaxed">
              Real products built for students, schools, event organizers, and
              creative teams—complete with live interactive previews and
              verified business outcomes.
            </p>
          </div>
        </div>

        {/* Editorial Project Showcases */}
        <div className="divide-y divide-[#34383D]">
          {PROJECTS.map((project, idx) => {
            const isEven = idx % 2 === 1;
            const isClusterActive = activeCluster === project.clusterId;

            return (
              <article
                id={`project-${project.slug}`}
                key={project.slug}
                onMouseEnter={() => {
                  setActiveCluster(project.clusterId);
                }}
                onMouseLeave={() => {
                  setActiveCluster(null);
                }}
                className="py-20 md:py-28 transition-colors duration-500 scroll-mt-24"
              >
                {/* Project Top Meta Row */}
                <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-[#34383D]/60">
                  <div className="flex flex-wrap items-center gap-3 md:gap-4">
                    <span className="font-mono text-sm md:text-base font-medium text-[#A6D8CD]">
                      {project.number} //
                    </span>
                    <span className="font-mono text-xs tracking-[0.18em] uppercase text-[#F2F0EA]">
                      {project.category}
                    </span>
                    {project.role && (
                      <span className="hidden sm:inline-block font-mono text-[11px] tracking-[0.15em] uppercase text-[#969B9F] border-l border-[#34383D] pl-4">
                        ROLE: {project.role}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] tracking-[0.16em] uppercase">
                    <span
                      className={`inline-flex items-center gap-1.5 px-3 py-1 border transition-colors ${
                        isClusterActive
                          ? "border-[#A6D8CD] text-[#A6D8CD] bg-[#A6D8CD]/10"
                          : "border-[#34383D] text-[#F2F0EA] bg-[#15181B]"
                      }`}
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#A6D8CD]" />
                      {project.projectStatus}
                    </span>
                    <span className="text-[#969B9F]">{project.year}</span>
                  </div>
                </div>

                {/* Verified Impact Metrics Banner (Immediately Visible on Homepage!) */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
                  {project.caseStudy.verifiedOutcomes.map((outcome) => (
                    <div
                      key={outcome.label}
                      className="border border-[#34383D] bg-[#15181B]/75 px-5 py-4 flex items-baseline justify-between gap-4"
                    >
                      <div>
                        <p className="font-display text-2xl md:text-3xl font-bold text-[#F2F0EA]">
                          {outcome.metric}
                        </p>
                        <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#A6D8CD] mt-0.5">
                          {outcome.label}
                        </p>
                      </div>
                      <p className="text-xs text-[#969B9F] text-right max-w-[200px] leading-snug">
                        {outcome.context}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Main Asymmetric Showcase Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
                  {/* Editorial Narrative Column */}
                  <div
                    className={`lg:col-span-5 space-y-6 ${
                      isEven ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <div className="space-y-2.5">
                      <h3 className="font-display text-3xl md:text-5xl font-bold tracking-[-0.03em] text-[#F2F0EA] leading-[1.02]">
                        {project.title}
                      </h3>
                      <p className="font-display text-xl md:text-2xl font-medium text-[#A6D8CD]">
                        {project.headline}
                      </p>
                    </div>

                    <p className="text-base md:text-lg text-[#F2F0EA]/90 leading-relaxed">
                      {project.description}
                    </p>

                    {/* Plain-English Audience & Problem Solved Box */}
                    <div className="border-l-2 border-[#A6C5E4] bg-[#15181B]/70 p-4 space-y-2">
                      <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.16em] uppercase text-[#A6C5E4]">
                        <Users className="w-3.5 h-3.5" />
                        <span>BUILT FOR: {project.audience}</span>
                      </div>
                      <p className="text-xs md:text-sm text-[#969B9F] leading-relaxed">
                        <strong className="text-[#F2F0EA] font-medium">
                          Problem Solved:{" "}
                        </strong>
                        {project.problemSolved}
                      </p>
                    </div>

                    {/* Key Capabilities & User Value */}
                    <div className="pt-1 space-y-2">
                      <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#969B9F]">
                        KEY FEATURES &amp; USER VALUE
                      </p>
                      <ul className="grid grid-cols-1 gap-y-2 pt-1">
                        {project.coreFeatures.slice(0, 5).map((feat) => (
                          <li
                            key={feat}
                            className="text-xs md:text-sm text-[#F2F0EA]/90 flex items-start gap-2.5"
                          >
                            <span className="text-[#A6D8CD] font-mono mt-0.5 shrink-0">
                              ✓
                            </span>
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Technology Metadata */}
                    <div className="pt-2">
                      <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#969B9F] mb-2">
                        BUILT WITH
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-1 border border-[#34383D] bg-[#15181B]/90 font-mono text-[11px] text-[#AEB8C1]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Primary Action Links (>= 44px touch targets) */}
                    <div className="pt-4 flex flex-wrap items-center gap-4">
                      <Link
                        href={`/work/${project.slug}`}
                        onFocus={() => setActiveCluster(project.clusterId)}
                        onMouseEnter={() => setCursor("project", "VIEW CASE")}
                        onMouseLeave={() => setCursor("default")}
                        className="group inline-flex items-center gap-3 min-h-[48px] px-6 py-3.5 bg-[#F2F0EA] text-[#0B0D10] font-mono text-xs font-medium tracking-[0.18em] uppercase hover:bg-[#A6D8CD] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A6D8CD]"
                      >
                        <span>Read Full Case Study</span>
                        <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </Link>

                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onMouseEnter={() => setCursor("link")}
                          onMouseLeave={() => setCursor("default")}
                          className="inline-flex items-center gap-2 min-h-[48px] px-5 py-3.5 border border-[#34383D] text-[#F2F0EA] font-mono text-xs tracking-[0.16em] uppercase hover:border-[#A6D8CD] hover:text-[#A6D8CD] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A6D8CD]"
                        >
                          <span>Visit Live Website</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Large Interactive Art / Visual Showcase Column */}
                  <div
                    className={`lg:col-span-7 ${
                      isEven ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <ProjectVisualArt project={project} />
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
