"use client";

import React, { useEffect, useRef, useState } from "react";
import { Download, Maximize2, X } from "lucide-react";
import { Hanko, Kanji } from "@/components/landing/ui";

export const AuditSlipViewer: React.FC = () => {
  const [selectedPhoto, setSelectedPhoto] = useState<{
    src: string;
    label: string;
    type: "In" | "Out";
    desc: string;
  } | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);

  // Lightbox: move focus in, keep it there, close on Escape, restore focus on close
  useEffect(() => {
    if (!selectedPhoto) return;
    returnFocusRef.current = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setSelectedPhoto(null);
      } else if (e.key === "Tab") {
        // The close button is the only focusable control in the dialog
        e.preventDefault();
        closeButtonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      returnFocusRef.current?.focus();
    };
  }, [selectedPhoto]);

  const evidencePhotos = [
    {
      id: 1,
      src: "/evidence-1-in-cam1.jpg",
      type: "In" as const,
      label: "Scale In · Camera 1 (rear plate)",
      desc: "Truck settled on the deck. Rear plate and load captured before gross weight lock.",
    },
    {
      id: 2,
      src: "/evidence-2-in-cam2.jpg",
      type: "In" as const,
      label: "Scale In · Camera 2 (front plate)",
      desc: "Front plate read by ANPR and matched to the incoming entry.",
    },
    {
      id: 3,
      src: "/evidence-3-out-cam1.jpg",
      type: "Out" as const,
      label: "Scale Out · Camera 1 (front plate)",
      desc: "Empty return on the deck. All axles inside the platform for tare weight.",
    },
    {
      id: 4,
      src: "/evidence-4-out-cam2.jpg",
      type: "Out" as const,
      label: "Scale Out · Camera 2 (rear plate)",
      desc: "Exit capture from the opposite side. Dual-angle plate match confirms the same vehicle.",
    },
  ];

  return (
    <div className="w-full">
      {/* Top Toolbar: Download Official PDF */}
      <div className="flex flex-wrap items-center justify-end gap-4 mb-4 pb-4 border-b border-[#D9D5CA]">
          <a
            href="/official-weighment-slip.pdf"
            download="Official-Weighment-Slip-DL1LAV0581.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2 rounded-[8px] bg-[#1E1D1B] hover:opacity-90 text-xs font-serif font-semibold text-[#F5F3EC] transition-opacity cursor-pointer focus-visible:ring-2 focus-visible:ring-[#1E1D1B]"
          >
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Download Official PDF</span>
          </a>
      </div>

      {/* Interactive Receipt */}
        <div className="w-full max-w-4xl mx-auto rounded-[16px] border border-[#CBC6B9] bg-[#F5F3EC] p-6 sm:p-10 shadow-sm text-[#1E1D1B]">
          {/* Header */}
          <div className="flex flex-wrap items-start justify-between gap-6 pb-6 border-b border-[#DDD9CE]">
            {/* Logo & Company */}
            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-[8px] bg-[#4A6741] flex items-center justify-center text-white shadow-xs">
                {/* Clean Geometric Logo Icon */}
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2L2 7l10 5 10-5-10-5z" />
                  <path d="M2 17l10 5 10-5" />
                  <path d="M2 12l10 5 10-5" />
                </svg>
              </div>
              <div>
                <h3 className="font-sans text-xl sm:text-2xl font-bold tracking-tight text-[#1E1D1B]">
                  Mesto Automations
                </h3>
                <p className="font-serif text-xs sm:text-sm text-[#6B6862]">
                  Meow Meow factory name
                </p>
              </div>
            </div>

            {/* Slip Meta */}
            <div className="flex flex-col items-start sm:items-end gap-1.5 text-xs font-mono">
              <div className="flex items-center gap-2">
                <span className="font-sans font-bold text-base text-[#1E1D1B]">
                  Slip #3
                </span>
                <span className="px-2 py-0.5 rounded-[4px] bg-[#E9E6DD] border border-[#DDD9CE] text-[#3A3834] text-[11px] font-medium">
                  Automatic
                </span>
                <span className="px-2 py-0.5 rounded-[4px] bg-[#F0EDE5] border border-[#DDD9CE] text-[#6B6862] text-[11px] font-medium flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#B33A2B]" />
                  <span>Void</span>
                </span>
              </div>
              <span className="text-[11px] text-[#6B6862]">
                Recorded: Nov 26, 2026, 10:05 PM
              </span>
            </div>
            <Hanko chars="検定" label="Verified seal" className="hidden sm:inline-grid" />
          </div>

          {/* Row 1: Vehicle & Scale Timestamps Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 my-6">
            {/* Vehicle No */}
            <div className="rounded-[12px] border border-[#DDD9CE] bg-[#F0EDE5] p-4 flex flex-col justify-between">
              <span className="font-mono text-xs text-[#6B6862] block mb-1">
                Vehicle No.
              </span>
              <span className="font-mono font-bold text-xl sm:text-2xl text-[#1E1D1B] tracking-wide">
                <span translate="no">DL1LAV0581</span>
              </span>
              <span className="font-mono text-[11px] text-[#8A867E] mt-1 block">
                Entries #5 → #6
              </span>
            </div>

            {/* Scale In */}
            <div className="rounded-[12px] border border-[#DDD9CE] bg-[#F0EDE5] p-4 flex flex-col justify-between">
              <div className="flex items-center gap-1.5 mb-1 font-mono text-xs text-[#6B6862]">
                <span className="w-2 h-2 rounded-full bg-[#5E7F4A]" aria-hidden="true" />
                <span>Scale In</span>
              </div>
              <span className="font-sans font-bold text-base sm:text-lg text-[#1E1D1B]">
                Nov 26, 2026, 9:25 PM
              </span>
              <span className="font-mono text-[11px] text-[#8A867E] mt-1 block">
                #3 East Gate Outbound
              </span>
            </div>

            {/* Scale Out */}
            <div className="rounded-[12px] border border-[#DDD9CE] bg-[#F0EDE5] p-4 flex flex-col justify-between">
              <div className="flex items-center gap-1.5 mb-1 font-mono text-xs text-[#6B6862]">
                <span className="w-2 h-2 rounded-full bg-[#B33A2B]" aria-hidden="true" />
                <span>Scale Out</span>
              </div>
              <span className="font-sans font-bold text-base sm:text-lg text-[#1E1D1B]">
                Nov 26, 2026, 10:10 PM
              </span>
              <span className="font-mono text-[11px] text-[#8A867E] mt-1 block">
                #4 Terminal 1 Bulk Scale
              </span>
            </div>
          </div>

          {/* Row 2: Weight Metrics Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 mb-8">
            {/* Gross Weight */}
            <div className="rounded-[12px] border border-[#DDD9CE] bg-[#F0EDE5] p-4 flex flex-col justify-between">
              <span className="font-mono text-xs text-[#6B6862] mb-1 flex items-baseline justify-between gap-2">
                <span>Gross Weight</span>
                <Kanji gloss="sōjūryō, gross weight" className="text-sm text-[#1E1D1B]/70">総重量</Kanji>
              </span>
              <div className="flex items-baseline gap-1.5">
                <span className="font-sans font-bold text-2xl sm:text-3xl text-[#1E1D1B] tabular-numbers">
                  6,750
                </span>
                <span className="font-mono text-xs text-[#6B6862]">kg</span>
              </div>
              <span className="font-mono text-[11px] text-[#8A867E] mt-1 block">
                Total platform weight
              </span>
            </div>

            {/* Tare Weight */}
            <div className="rounded-[12px] border border-[#DDD9CE] bg-[#F0EDE5] p-4 flex flex-col justify-between">
              <span className="font-mono text-xs text-[#6B6862] mb-1 flex items-baseline justify-between gap-2">
                <span>Tare Weight</span>
                <Kanji gloss="fūtai, tare" className="text-sm text-[#1E1D1B]/70">風袋</Kanji>
              </span>
              <div className="flex items-baseline gap-1.5">
                <span className="font-sans font-bold text-2xl sm:text-3xl text-[#1E1D1B] tabular-numbers">
                  3,550
                </span>
                <span className="font-mono text-xs text-[#6B6862]">kg</span>
              </div>
              <span className="font-mono text-[11px] text-[#8A867E] mt-1 block">
                Unladen weight
              </span>
            </div>

            {/* Net Weight */}
            <div className="rounded-[12px] border border-[#DDD9CE] bg-[#F0EDE5] p-4 flex flex-col justify-between">
              <span className="font-mono text-xs text-[#6B6862] mb-1 flex items-baseline justify-between gap-2">
                <span>Net Weight (Gross - Tare)</span>
                <Kanji gloss="shōmi, net" className="text-sm text-[#1E1D1B]/70">正味</Kanji>
              </span>
              <div className="flex items-center gap-2">
                <span className="font-sans font-bold text-2xl sm:text-3xl text-[#1E1D1B] tabular-numbers">
                  3,200
                </span>
                <span className="font-mono text-xs text-[#6B6862]">kg</span>
              </div>
              <span className="font-mono text-[11px] text-[#8A867E] mt-1 block">
                Certified net payload
              </span>
            </div>
          </div>

          {/* Row 3: Transit Evidence (4) 2x2 Grid */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-3">
              <h4 className="font-sans font-bold text-sm text-[#3A3834] tracking-wide">
                Transit Evidence (4)
              </h4>
              <span className="font-mono text-[11px] text-[#6B6862]">
                Click photo to expand high-resolution view
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {evidencePhotos.map((photo) => (
                <button
                  type="button"
                  key={photo.id}
                  onClick={() => setSelectedPhoto(photo)}
                  className="group relative rounded-[10px] overflow-hidden border border-[#DDD9CE] bg-[#F0EDE5] aspect-[16/10] text-left cursor-pointer focus-visible:ring-2 focus-visible:ring-[#1E1D1B] focus-visible:outline-none transition-transform hover:scale-[1.01]"
                >
                  {/* Image */}
                  <img
                    src={photo.src}
                    alt={photo.label}
                    width={1120}
                    height={700}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />

                  {/* Top Badge: In / Out */}
                  <span
                    className={`absolute top-2.5 left-2.5 px-2 py-0.5 rounded-[4px] text-[11px] font-bold text-white shadow-xs ${
                      photo.type === "In" ? "bg-[#5E7F4A]" : "bg-[#B33A2B]"
                    }`}
                  >
                    {photo.type}
                  </span>

                  {/* Expand Overlay on Hover */}
                  <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="p-2 rounded-full bg-white/90 text-[#1E1D1B] shadow-sm">
                      <Maximize2 className="w-4 h-4" aria-hidden="true" />
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Footer Bar */}
          <div className="pt-4 border-t border-[#DDD9CE] flex flex-col sm:flex-row items-center justify-between gap-2 font-mono text-xs text-[#6B6862]">
            <div>
              Official Weighment Slip • Mesto Automations
            </div>
            <div>
              Page 1 of 1
            </div>
          </div>
        </div>

      {/* Lightbox Modal for Photo Inspection */}
      {selectedPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="evidence-dialog-title"
          aria-describedby="evidence-dialog-desc"
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overscroll-contain"
          onClick={() => setSelectedPhoto(null)}
        >
          <div
            className="relative max-w-3xl w-full bg-[#1E1D1B] rounded-[16px] border border-[#3A3834] p-4 text-[#F5F3EC] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#3A3834]">
              <div className="flex items-center gap-2">
                <span
                  className={`px-2 py-0.5 rounded-[4px] text-xs font-bold text-white ${
                    selectedPhoto.type === "In" ? "bg-[#5E7F4A]" : "bg-[#B33A2B]"
                  }`}
                >
                  {selectedPhoto.type}
                </span>
                <span id="evidence-dialog-title" className="font-sans font-bold text-sm text-[#F5F3EC]">
                  {selectedPhoto.label}
                </span>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => setSelectedPhoto(null)}
                aria-label="Close photo"
                className="p-1 rounded-[6px] hover:bg-[#20201e] text-[#A9A49A] hover:text-[#F5F3EC] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5F3EC]"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            {/* Photo */}
            <div className="rounded-[10px] overflow-hidden bg-black mb-3 aspect-[16/10]">
              <img
                src={selectedPhoto.src}
                alt={selectedPhoto.label}
                width={1120}
                height={700}
                className="w-full h-full object-contain"
              />
            </div>

            {/* Modal Footer Description */}
            <p id="evidence-dialog-desc" className="font-serif text-xs text-[#A9A49A]">
              {selectedPhoto.desc}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
