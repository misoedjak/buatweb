"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  ExternalLink,
  ShoppingBag,
  GraduationCap,
  FileSpreadsheet,
} from "lucide-react";
import { PROJECTS } from "@/data/projects";
import {
  DotMatrix,
  SparkleCluster,
  TopographicWaves,
} from "@/components/ui/BrandMotifs";

function ProjectCardPreview({
  slug,
  src,
  title,
  bp,
}: {
  slug: string;
  src?: string;
  title: string;
  bp: string;
}) {
  if (src) {
    return (
      <img
        src={`${bp}${src}`}
        alt={title}
        width={960}
        height={640}
        loading="lazy"
        decoding="async"
        className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
      />
    );
  }

  // Clean high-craft graphic surface for live CAB web systems without static PNG captures
  const config: Record<
    string,
    { icon: React.ReactNode; domain: string; tag: string; metric: string }
  > = {
    "cab-bookstore": {
      icon: <ShoppingBag className="w-8 h-8 text-white" />,
      domain: "store.citraanakbangsa.com",
      tag: "E-Commerce · Midtrans QRIS",
      metric: "500+ Families Served",
    },
    "cab-eraport": {
      icon: <GraduationCap className="w-8 h-8 text-white" />,
      domain: "eraport.citraanakbangsa.com",
      tag: "Academic Grading Portal",
      metric: "100% Teacher Adoption",
    },
    "cab-payroll-portal": {
      icon: <FileSpreadsheet className="w-8 h-8 text-white" />,
      domain: "citraanakbangsa.com",
      tag: "Python BCA Multi-Payroll",
      metric: "Days Reduced to Minutes",
    },
  };

  const item = config[slug] || {
    icon: <ExternalLink className="w-8 h-8 text-white" />,
    domain: "buatweb.com",
    tag: "Production Web System",
    metric: "Live System",
  };

  return (
    <div className="w-full h-full bg-gradient-to-br from-[#004AAD] via-[#003E94] to-[#002B66] p-6 flex flex-col justify-between text-white relative overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute -right-8 -top-8 w-36 h-36 rounded-full bg-[#97C3FF]/20"
      />
      <div className="relative z-10 flex items-center justify-between">
        <div className="w-14 h-14 rounded-2xl bg-white/15 border border-white/20 flex items-center justify-center">
          {item.icon}
        </div>
        <span className="px-3 py-1 rounded-full bg-white/15 text-[11px] font-bold tracking-wider uppercase text-[#DCEBFF]">
          {item.tag}
        </span>
      </div>

      <div className="relative z-10 space-y-1">
        <p className="font-display text-2xl uppercase tracking-wide text-white">
          {item.metric}
        </p>
        <p className="text-xs font-semibold text-[#97C3FF]">{item.domain}</p>
      </div>
    </div>
  );
}

export default function SelectedWorkSection() {
  const bp = process.env.NEXT_PUBLIC_BASE_PATH || "";

  return (
    <section
      id="work"
      className="relative bg-white py-20 md:py-28 overflow-hidden scroll-mt-20"
    >
      {/* Top-Left Subtle Wave Watermark (Slide 6) */}
      <TopographicWaves className="pointer-events-none absolute -top-16 -left-16 w-60 h-60 text-[#EFF1F4] select-none" />

      {/* Top-Right Iconic Cobalt Rounded Block with 3 Sky Dots (Exact Slide 6 Geometry) */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:flex items-center justify-center gap-3 absolute top-0 right-0 w-56 h-52 bg-[#004AAD] rounded-bl-[44px]"
      >
        <span className="w-3 h-3 rounded-full bg-[#97C3FF]" />
        <span className="w-3 h-3 rounded-full bg-[#97C3FF]" />
        <span className="w-3 h-3 rounded-full bg-[#97C3FF]" />
      </div>

      <div className="relative z-10 max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Title Row */}
        <div className="flex flex-wrap items-start gap-4 pb-12 md:pb-16 lg:pr-60">
          <h2 className="font-display text-[clamp(3.2rem,7vw,5.8rem)] leading-[0.92] uppercase text-[#004AAD]">
            PROJECT PORTFOLIO
          </h2>
          <SparkleCluster className="w-12 h-12 text-[#004AAD] -mt-2 shrink-0" />
        </div>

        {/* 3-Column Rounded Card Grid (Exact Slide 6 Visual Structure for all 6 Projects) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-9">
          {PROJECTS.map((project) => {
            const heroVisual = project.visuals.find((v) => v.src)?.src;
            const leadMetric = project.caseStudy.verifiedOutcomes[0];

            return (
              <article
                id={`project-${project.slug}`}
                key={project.slug}
                className="group flex flex-col justify-between space-y-4"
              >
                <div className="space-y-4">
                  {/* Large Rounded Image / Preview Frame (Exact Slide 6 Rounded Corners) */}
                  <Link
                    href={`/work/${project.slug}`}
                    className="block aspect-[4/3] w-full rounded-[28px] overflow-hidden bg-[#EFF1F4] border-2 border-[#004AAD]/10 shadow-[0_12px_30px_rgba(0,74,173,0.08)] group-hover:border-[#004AAD] group-hover:shadow-[0_18px_40px_rgba(0,74,173,0.16)] transition-all"
                  >
                    <ProjectCardPreview
                      slug={project.slug}
                      src={heroVisual}
                      title={project.title}
                      bp={bp}
                    />
                  </Link>

                  {/* Bold Centered/Clean Blue Title + Category + Outcome */}
                  <div className="space-y-2 px-1">
                    <div className="flex items-center justify-between gap-2 text-xs font-bold uppercase tracking-wider text-[#3A5683]">
                      <span>{project.category.split("·")[0].trim()}</span>
                      {leadMetric && (
                        <span className="px-2.5 py-0.5 rounded-full bg-[#EFF5FF] text-[#004AAD]">
                          {leadMetric.metric} {leadMetric.label}
                        </span>
                      )}
                    </div>

                    <Link href={`/work/${project.slug}`} className="block">
                      <h3 className="font-sans text-xl sm:text-2xl font-extrabold text-[#004AAD] group-hover:text-[#003580] transition-colors">
                        {project.title}
                      </h3>
                    </Link>

                    <p className="text-sm text-[#0D2448] leading-relaxed line-clamp-3">
                      {project.description}
                    </p>
                  </div>
                </div>

                {/* Card Actions */}
                <div className="flex items-center justify-between gap-3 pt-3 border-t border-[#004AAD]/15 px-1">
                  <Link
                    href={`/work/${project.slug}`}
                    className="inline-flex items-center gap-1.5 min-h-[44px] text-sm font-bold text-[#004AAD] hover:text-[#003580] transition-colors"
                  >
                    <span>Case Study</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>

                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 min-h-[44px] text-xs font-bold uppercase tracking-wider text-[#3A5683] hover:text-[#004AAD] transition-colors"
                    >
                      <span>Live Site</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  ) : (
                    <span className="text-xs font-semibold text-[#3A5683] tabular-nums">
                      {project.year}
                    </span>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        {/* Bottom-Right Dot Matrix (Slide 6) */}
        <div className="flex justify-end pt-8">
          <DotMatrix rows={3} cols={3} className="text-[#004AAD]" />
        </div>
      </div>
    </section>
  );
}
