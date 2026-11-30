"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";

export const Navbar: React.FC = () => {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#e3dacc] bg-[#faf9f5]/95 text-[#141413] backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[68px] sm:h-[72px] flex items-center justify-between">
        {/* Brand Wordmark (Typographic Token) */}
        <div className="flex items-center">
          <a
            href="#studio"
            className="flex items-center text-left focus-visible:ring-2 focus-visible:ring-[#141413] focus-visible:outline-none rounded-[4px]"
            aria-label="Gluvok Homepage"
          >
            <span className="font-sans text-2xl sm:text-[26px] font-bold tracking-tight text-[#141413]">
              GLUVOK
            </span>
          </a>
        </div>

        {/* Right CTA */}
        <div className="flex items-center">
          <a
            href="#audit"
            className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2.5 rounded-[8px] font-serif font-semibold text-sm transition-opacity bg-[#141413] text-[#faf9f5] hover:opacity-90 cursor-pointer focus-visible:ring-2 focus-visible:ring-[#141413] focus-visible:outline-none"
          >
            <span>Book a Demo</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </header>
  );
};
