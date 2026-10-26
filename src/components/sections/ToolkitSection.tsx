"use client";

import React from "react";
import { TOOLKIT_GROUPS } from "@/data/experience";

export default function ToolkitSection() {
  return (
    <section
      id="toolkit"
      className="relative py-28 md:py-40 z-10 border-t border-[#34383D]/70"
    >
      <div className="max-w-[1600px] mx-auto px-6 md:px-10">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-16 md:pb-24 border-b border-[#34383D]">
          <div className="lg:col-span-4 space-y-3">
            <p className="font-mono text-xs tracking-[0.22em] uppercase text-[#A6D8CD]">
              05 / THE TOOLKIT
            </p>
            <div className="h-[1px] w-12 bg-[#34383D]" />
            <p className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#969B9F]">
              TYPOGRAPHIC SPECIFICATION MATRIX
            </p>
          </div>

          <div className="lg:col-span-8">
            <h2 className="font-display text-[clamp(2.8rem,6.5vw,5.6rem)] font-bold leading-[0.94] tracking-[-0.04em] text-[#F2F0EA] uppercase">
              <span className="block">TOOLS ARE JUST</span>
              <span className="block text-[#AEB8C1]">THE BEGINNING.</span>
            </h2>
          </div>
        </div>

        {/* Typography-Based Architectural Specification Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-l border-r border-b border-[#34383D]">
          {TOOLKIT_GROUPS.map((group) => (
            <div
              key={group.category}
              className="p-8 md:p-10 border-t border-r border-[#34383D] bg-[#0B0D10]/70 backdrop-blur-sm flex flex-col justify-between space-y-8"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-[#34383D]/70 pb-3">
                  <span className="font-mono text-xs text-[#A6D8CD]">
                    SPEC // {group.index}
                  </span>
                  <span className="font-mono text-[10px] tracking-[0.18em] text-[#969B9F]">
                    {group.items.length} UNITS
                  </span>
                </div>

                <h3 className="font-display text-2xl font-bold text-[#F2F0EA]">
                  {group.category}
                </h3>

                <p className="text-sm text-[#969B9F] leading-relaxed">
                  {group.description}
                </p>
              </div>

              <div className="pt-4 border-t border-[#34383D]/50">
                <ul className="flex flex-wrap gap-x-4 gap-y-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="font-mono text-xs text-[#F2F0EA] flex items-center gap-1.5"
                    >
                      <span className="text-[#A6D8CD]">/</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
