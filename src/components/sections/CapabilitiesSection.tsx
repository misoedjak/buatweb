"use client";

import React from "react";
import { CAPABILITIES } from "@/data/experience";
import { useSceneStore } from "@/lib/store";

export default function CapabilitiesSection() {
  const setHighlightedClusters = useSceneStore((s) => s.setHighlightedClusters);
  const highlightedClusters = useSceneStore((s) => s.highlightedClusters);

  return (
    <section
      id="capabilities"
      className="relative py-28 md:py-40 z-10 border-t border-[#34383D]/70"
    >
      <div className="max-w-[1600px] mx-auto px-6 md:px-10">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-16 md:pb-24 border-b border-[#34383D]">
          <div className="lg:col-span-4 space-y-3">
            <p className="font-mono text-xs tracking-[0.22em] uppercase text-[#A6D8CD]">
              03 / CAPABILITIES &amp; SERVICES
            </p>
            <div className="h-[1px] w-12 bg-[#34383D]" />
            <p className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#969B9F]">
              WHAT I CAN BUILD FOR YOUR ORGANIZATION
            </p>
          </div>

          <div className="lg:col-span-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <h2 className="font-display text-[clamp(2.8rem,6.5vw,5.6rem)] font-bold leading-[0.94] tracking-[-0.04em] text-[#F2F0EA] uppercase">
              <span className="block">IDEAS INTO</span>
              <span className="block text-[#AEB8C1]">WORKING PRODUCTS.</span>
            </h2>
            <p className="font-mono text-xs text-[#969B9F] max-w-xs leading-relaxed">
              Hover or tab through any service row to see concrete deliverables,
              client outcomes, and its connected projects in the 3D network.
            </p>
          </div>
        </div>

        {/* Six Numbered Client Service Rows */}
        <div className="divide-y divide-[#34383D]">
          {CAPABILITIES.map((cap) => {
            const isHighlighted = cap.clusterFocus.some((c) =>
              highlightedClusters.includes(c)
            );

            return (
              <div
                key={cap.number}
                tabIndex={0}
                onMouseEnter={() => setHighlightedClusters(cap.clusterFocus)}
                onMouseLeave={() => setHighlightedClusters([])}
                onFocus={() => setHighlightedClusters(cap.clusterFocus)}
                onBlur={() => setHighlightedClusters([])}
                className="group py-9 md:py-12 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start transition-colors duration-300 hover:bg-[#15181B]/60 focus-visible:bg-[#15181B]/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A6D8CD] px-3 md:px-6"
              >
                <div className="lg:col-span-2 space-y-2">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-sm text-[#A6D8CD]">
                      {cap.number} —
                    </span>
                    <span
                      className={`inline-block w-2 h-2 rounded-full transition-transform duration-300 ${
                        isHighlighted
                          ? "bg-[#A6D8CD] scale-125"
                          : "bg-[#34383D] group-hover:bg-[#A6D8CD]"
                      }`}
                    />
                  </div>
                  <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-[#A6C5E4]">
                    {cap.deliverable}
                  </p>
                </div>

                <div className="lg:col-span-4 space-y-2">
                  <h3 className="font-display text-2xl md:text-3xl font-bold text-[#F2F0EA] group-hover:text-[#A6D8CD] group-focus-visible:text-[#A6D8CD] transition-colors">
                    {cap.title}
                  </h3>
                </div>

                <div className="lg:col-span-6 space-y-4">
                  <p className="text-base text-[#969B9F] group-hover:text-[#F2F0EA]/95 transition-colors leading-relaxed">
                    {cap.description}
                  </p>
                  <div className="inline-flex items-center gap-2.5 px-3.5 py-2 border border-[#34383D] bg-[#0B0D10]/80">
                    <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#A6D8CD]">
                      CLIENT OUTCOME:
                    </span>
                    <span className="font-mono text-xs text-[#F2F0EA]">
                      {cap.clientOutcome}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
