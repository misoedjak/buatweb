"use client";

import React, { useState } from "react";
import { LAB_EXPERIMENTS } from "@/data/experience";
import { Terminal, Plus, Minus } from "lucide-react";

export default function LabSection() {
  const [expandedId, setExpandedId] = useState<string>("exp-01");

  return (
    <section
      id="lab"
      className="relative py-28 md:py-40 z-10 border-t border-[#34383D]/70"
    >
      <div className="max-w-[1600px] mx-auto px-6 md:px-10">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-16 md:pb-24 border-b border-[#34383D]">
          <div className="lg:col-span-4 space-y-3">
            <p className="font-mono text-xs tracking-[0.22em] uppercase text-[#A6D8CD]">
              06 / THE LAB
            </p>
            <div className="h-[1px] w-12 bg-[#34383D]" />
            <p className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#969B9F]">
              APPLIED R&amp;D, AUTOMATION &amp; TECHNICAL PROTOTYPES
            </p>
          </div>

          <div className="lg:col-span-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <h2 className="font-display text-[clamp(2.8rem,6.5vw,5.6rem)] font-bold leading-[0.94] tracking-[-0.04em] text-[#F2F0EA] uppercase">
              <span className="block">ALWAYS</span>
              <span className="block text-[#AEB8C1]">EXPERIMENTING.</span>
            </h2>
            <p className="font-mono text-xs text-[#969B9F] max-w-xs leading-relaxed">
              Practical engineering prototypes exploring AI coding workflows,
              automated QA testing, zero-loss accounting schemas, and fast desktop runtimes.
            </p>
          </div>
        </div>

        {/* Experimental Technical Gallery */}
        <div className="divide-y divide-[#34383D] border-b border-[#34383D]">
          {LAB_EXPERIMENTS.map((exp) => {
            const isOpen = expandedId === exp.id;
            return (
              <div
                key={exp.id}
                className="bg-[#0B0D10]/70 backdrop-blur-sm transition-colors hover:bg-[#15181B]/60"
              >
                <button
                  type="button"
                  onClick={() => setExpandedId(isOpen ? "" : exp.id)}
                  aria-expanded={isOpen}
                  className="w-full min-h-[56px] text-left py-7 px-3 md:px-6 grid grid-cols-1 lg:grid-cols-12 gap-4 items-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A6D8CD]"
                >
                  <div className="lg:col-span-3 flex items-center gap-3 font-mono text-xs text-[#A6D8CD]">
                    <Terminal className="w-3.5 h-3.5 shrink-0" />
                    <span>{exp.code}</span>
                  </div>

                  <div className="lg:col-span-4">
                    <h3 className="font-display text-xl md:text-2xl font-bold text-[#F2F0EA]">
                      {exp.title}
                    </h3>
                  </div>

                  <div className="lg:col-span-4 flex flex-wrap items-center gap-3">
                    <span className="font-mono text-[11px] tracking-[0.16em] uppercase text-[#969B9F]">
                      {exp.domain}
                    </span>
                    <span className="px-2.5 py-0.5 border border-[#34383D] font-mono text-[10px] tracking-[0.16em] text-[#A6C5E4]">
                      {exp.status}
                    </span>
                  </div>

                  <div className="lg:col-span-1 flex lg:justify-end text-[#969B9F]">
                    {isOpen ? (
                      <Minus className="w-4 h-4 text-[#A6D8CD]" />
                    ) : (
                      <Plus className="w-4 h-4" />
                    )}
                  </div>
                </button>

                {isOpen && (
                  <div className="px-3 md:px-6 pb-9 pt-4 grid grid-cols-1 lg:grid-cols-12 gap-8 border-t border-[#34383D]/50">
                    <div className="lg:col-span-3 border border-[#34383D] bg-[#15181B]/80 p-4 space-y-2">
                      <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#A6D8CD]">
                        REAL-WORLD BUSINESS VALUE
                      </p>
                      <p className="text-sm text-[#F2F0EA] leading-relaxed">
                        {exp.realWorldApplication}
                      </p>
                    </div>

                    <div className="lg:col-span-5 space-y-4">
                      <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#969B9F]">
                        WHAT THIS PROTOTYPE DOES
                      </p>
                      <p className="text-base text-[#F2F0EA]/90 leading-relaxed">
                        {exp.summary}
                      </p>
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {exp.stack.map((s) => (
                          <span
                            key={s}
                            className="px-2.5 py-1 border border-[#34383D] bg-[#15181B] font-mono text-[11px] text-[#A6D8CD]"
                          >
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="lg:col-span-4 border-l border-[#34383D] pl-6 space-y-2.5">
                      <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#969B9F]">
                        HOW IT WORKS UNDER THE HOOD
                      </p>
                      {exp.technicalNotes.map((note) => (
                        <p
                          key={note}
                          className="font-mono text-xs text-[#969B9F] leading-relaxed flex items-start gap-2"
                        >
                          <span className="text-[#A6D8CD]">&gt;</span>
                          <span>{note}</span>
                        </p>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
