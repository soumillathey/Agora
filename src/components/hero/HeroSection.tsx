"use client";

import React from "react";
import { WeighbridgeAnimation } from "./WeighbridgeAnimation";
import { ArrowRight, ChevronRight, ShieldCheck, Cpu, Eye, Cloud } from "lucide-react";

export const HeroSection: React.FC = () => {
  return (
    <section className="relative w-full pt-8 pb-16 md:pt-14 md:pb-24 overflow-hidden bg-[#F5F3EC]">
      {/* Background Architectural Dot Grid */}
      <div className="absolute inset-0 architectural-dot-grid opacity-70 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Header Block */}
        <div className="flex flex-col items-center text-center space-y-4 max-w-4xl mx-auto mb-10">
          {/* Eyebrow Label in Anthropic Mono */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-[6px] bg-[#E5E2D8] border border-[#CBC6B9] text-xs font-mono text-[#6B6862]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#5E7F4A]" aria-hidden="true" />
            <span className="uppercase tracking-wider">Unmanned Weighbridge Automation</span>
            <span className="text-[#A9A49A]">/</span>
            <span className="text-[#1E1D1B] font-semibold">Janus OS 4.9</span>
          </div>

          {/* Impact Headline in Anthropic Sans */}
          <h1 className="text-4xl sm:text-6xl lg:text-[76px] font-bold tracking-tight text-[#1E1D1B] leading-[1.05] text-balance">
            Every weighment.
            <br />
            Verified at the edge.
          </h1>

          {/* Editorial Prose in Anthropic Serif */}
          <p className="font-serif text-lg sm:text-2xl text-[#3A3834] max-w-2xl leading-[1.4] text-pretty">
            Industrial dual-angle ANPR vision and sub-second load cell arbitration. Built with zero operator drift, offline ticket caching, and instant ERP ledger synchronization.
          </p>

          {/* Action Group */}
          <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
            <a
              href="#request-access"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-[8px] bg-[#1E1D1B] hover:opacity-90 text-[#F5F3EC] font-serif font-semibold text-[17px] transition-opacity focus-visible:ring-2 focus-visible:ring-[#1E1D1B] focus-visible:ring-offset-2"
            >
              <span>Schedule Technical Demo</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>

            <a
              href="#architecture"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-[8px] bg-transparent hover:bg-[#E5E2D8] text-[#1E1D1B] border border-[#1E1D1B] font-serif font-semibold text-[17px] transition-colors focus-visible:ring-2 focus-visible:ring-[#1E1D1B]"
            >
              <span>System Specifications</span>
              <ChevronRight className="w-4 h-4 text-[#6B6862]" aria-hidden="true" />
            </a>
          </div>

          {/* Restrained Telemetry Pillars */}
          <div className="pt-2 flex flex-wrap items-center justify-center gap-6 sm:gap-8 text-xs font-mono text-[#6B6862]">
            <div className="flex items-center gap-1.5">
              <Eye className="w-3.5 h-3.5 text-[#1E1D1B]" aria-hidden="true" />
              <span className="tabular-nums font-semibold text-[#1E1D1B]">99.8%</span>
              <span>ANPR Accuracy</span>
            </div>
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-[#1E1D1B]" aria-hidden="true" />
              <span className="tabular-nums font-semibold text-[#1E1D1B]">0.00%</span>
              <span>Operator Drift</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Cpu className="w-3.5 h-3.5 text-[#1E1D1B]" aria-hidden="true" />
              <span>RPi-4B DIN-Rail Hub</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Cloud className="w-3.5 h-3.5 text-[#1E1D1B]" aria-hidden="true" />
              <span>Janus Cloud Sync</span>
            </div>
          </div>
        </div>

        {/* ============================================================== */}
        {/* MAIN WEIGHBRIDGE & TELEMETRY STUDIO STAGE                      */}
        {/* ============================================================== */}
        <div className="w-full">
          <WeighbridgeAnimation />
        </div>
      </div>
    </section>
  );
};
