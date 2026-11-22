"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";

export const Navbar: React.FC = () => {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#e3dacc] bg-[#faf9f5]/95 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between">
        {/* Brand Wordmark (Typographic Token) */}
        <div className="flex items-center gap-3">
          <a
            href="#studio"
            className="flex items-center gap-2.5 text-[#141413] focus-visible:ring-2 focus-visible:ring-[#141413] focus-visible:outline-none rounded-[4px]"
            aria-label="Gluvok Homepage"
          >
            <span className="font-sans text-2xl font-bold tracking-tight text-[#141413]">
              GLUVOK
            </span>
            <span className="hidden sm:inline-block font-mono text-[11px] uppercase tracking-wider text-[#5e5d59] border border-[#d1cfc5] px-2 py-0.5 rounded-[4px] bg-[#f0eee6]">
              JANUS™ OS
            </span>
          </a>
        </div>

        {/* Section Navigation Links in Anthropic Serif */}
        <nav
          className="hidden md:flex items-center gap-6 font-serif text-[17px] text-[#141413]"
          aria-label="Section Navigation"
        >
          <a
            href="#studio"
            className="hover:text-[#5e5d59] transition-colors focus-visible:ring-2 focus-visible:ring-[#141413] rounded-[4px] px-1"
          >
            Studio
          </a>
          <a
            href="#shaders"
            className="hover:text-[#5e5d59] transition-colors focus-visible:ring-2 focus-visible:ring-[#141413] rounded-[4px] px-1"
          >
            Shader Telemetry
          </a>
          <a
            href="#architecture"
            className="hover:text-[#5e5d59] transition-colors focus-visible:ring-2 focus-visible:ring-[#141413] rounded-[4px] px-1"
          >
            Architecture
          </a>
          <a
            href="#specifications"
            className="hover:text-[#5e5d59] transition-colors focus-visible:ring-2 focus-visible:ring-[#141413] rounded-[4px] px-1"
          >
            Specifications
          </a>
          <a
            href="#audit-ledger"
            className="hover:text-[#5e5d59] transition-colors focus-visible:ring-2 focus-visible:ring-[#141413] rounded-[4px] px-1"
          >
            Audit Ledger
          </a>
        </nav>

        {/* Right CTA & System Telemetry Status */}
        <div className="flex items-center gap-3.5">
          <div className="hidden lg:flex items-center gap-2 font-mono text-[11px] text-[#5e5d59] border border-[#d1cfc5] px-2.5 py-1 rounded-[4px] bg-[#f0eee6]">
            <span className="inline-block w-2 h-2 rounded-full bg-[#10b981]" aria-hidden="true" />
            <span>CLOUD SYNCED</span>
          </div>

          <a
            href="#request-access"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[8px] bg-[#141413] text-[#faf9f5] hover:opacity-90 font-serif font-semibold text-[15px] transition-opacity focus-visible:ring-2 focus-visible:ring-[#141413] focus-visible:ring-offset-2"
          >
            <span>Book a Demo</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </header>
  );
};
