"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  Download,
  FileCheck2,
  Copy,
  CheckCircle,
  Eye,
  Maximize2,
  X,
  FileText,
  ShieldCheck,
  Check,
} from "lucide-react";

export const AuditSlipViewer: React.FC = () => {
  const [viewMode, setViewMode] = useState<"interactive" | "scanned">("interactive");
  const [copied, setCopied] = useState<boolean>(false);
  const [selectedPhoto, setSelectedPhoto] = useState<{
    src: string;
    label: string;
    type: "In" | "Out";
    desc: string;
  } | null>(null);

  const evidencePhotos = [
    {
      id: 1,
      src: "/evidence-1-conway-in.jpg",
      type: "In" as const,
      label: "Con-way Truck Side Profile",
      desc: "Scale In transit capture at East Gate. Trailer alignment verified.",
    },
    {
      id: 2,
      src: "/evidence-2-freight-in.jpg",
      type: "In" as const,
      label: "Con-way Freight Branding & Tractor",
      desc: "Cabin and fleet logo OCR identification frame.",
    },
    {
      id: 3,
      src: "/evidence-3-walmart-out.jpg",
      type: "Out" as const,
      label: "Walmart Trailer Rear & Latch",
      desc: "Scale Out transit capture. Rear door sealed with tamper integrity check.",
    },
    {
      id: 4,
      src: "/evidence-4-jbhunt-out.jpg",
      type: "Out" as const,
      label: "J.B. Hunt Intermodal Container Front",
      desc: "Terminal bulk scale exit scan. Dual angle matching confirmed.",
    },
  ];

  const shaHash = "b7a2d449e29a8f104c995ef9012a9e38d7260f845a20194857b293847265c192";

  const copyHash = () => {
    navigator.clipboard?.writeText(shaHash);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="w-full">
      {/* Top Controller Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-4 pb-4 border-b border-[#e3dacc]">
        {/* View Mode Toggle */}
        <div className="flex items-center gap-1.5 p-1 rounded-[8px] bg-[#f0eee6] border border-[#d1cfc5]">
          <button
            type="button"
            onClick={() => setViewMode("interactive")}
            className={`min-h-[38px] px-3.5 py-1.5 rounded-[6px] text-xs font-mono transition-all cursor-pointer flex items-center gap-1.5 ${
              viewMode === "interactive"
                ? "bg-[#141413] text-[#faf9f5] font-semibold shadow-xs"
                : "text-[#5e5d59] hover:text-[#141413]"
            }`}
          >
            <FileText className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Interactive Slip</span>
          </button>

          <button
            type="button"
            onClick={() => setViewMode("scanned")}
            className={`min-h-[38px] px-3.5 py-1.5 rounded-[6px] text-xs font-mono transition-all cursor-pointer flex items-center gap-1.5 ${
              viewMode === "scanned"
                ? "bg-[#141413] text-[#faf9f5] font-semibold shadow-xs"
                : "text-[#5e5d59] hover:text-[#141413]"
            }`}
          >
            <Eye className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Scanned Document View</span>
          </button>
        </div>

        {/* Actions: Copy Hash & Download Official PDF */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={copyHash}
            aria-label="Copy SHA-256 ledger certificate hash"
            className="min-h-[44px] flex items-center gap-1.5 px-3 py-2 rounded-[8px] bg-[#faf9f5] hover:bg-[#e8e6dc] border border-[#d1cfc5] text-xs font-mono text-[#141413] transition-colors cursor-pointer focus-visible:ring-2 focus-visible:ring-[#141413]"
          >
            {copied ? (
              <>
                <CheckCircle className="w-3.5 h-3.5 text-[#10b981]" aria-hidden="true" />
                <span>Hash Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-[#5e5d59]" aria-hidden="true" />
                <span>Copy SHA-256</span>
              </>
            )}
          </button>

          <a
            href="/official-weighment-slip.pdf"
            download="Official-Weighment-Slip-KA01EF9012.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2 rounded-[8px] bg-[#141413] hover:opacity-90 text-xs font-serif font-semibold text-[#faf9f5] transition-opacity cursor-pointer focus-visible:ring-2 focus-visible:ring-[#141413]"
          >
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Download Official PDF</span>
          </a>
        </div>
      </div>

      {/* View Mode 1: Interactive Pixel-Perfect Receipt */}
      {viewMode === "interactive" ? (
        <div className="w-full max-w-4xl mx-auto rounded-[16px] border border-[#d1cfc5] bg-[#ffffff] p-6 sm:p-10 shadow-sm text-[#141413]">
          {/* Header */}
          <div className="flex flex-wrap items-start justify-between gap-6 pb-6 border-b border-[#e5e4de]">
            {/* Logo & Company */}
            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-[8px] bg-[#2e4d3a] flex items-center justify-center text-white shadow-xs">
                {/* Clean Geometric Logo Icon */}
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2L2 7l10 5 10-5-10-5z" />
                  <path d="M2 17l10 5 10-5" />
                  <path d="M2 12l10 5 10-5" />
                </svg>
              </div>
              <div>
                <h3 className="font-sans text-xl sm:text-2xl font-bold tracking-tight text-[#141413]">
                  Mesto Automations
                </h3>
                <p className="font-serif text-xs sm:text-sm text-[#64748b]">
                  Meow Meow factory name
                </p>
              </div>
            </div>

            {/* Slip Meta */}
            <div className="flex flex-col items-start sm:items-end gap-1.5 text-xs font-mono">
              <div className="flex items-center gap-2">
                <span className="font-sans font-bold text-base text-[#141413]">
                  Slip #3
                </span>
                <span className="px-2 py-0.5 rounded-[4px] bg-[#f1f5f9] border border-[#e2e8f0] text-[#334155] text-[11px] font-medium">
                  Automatic
                </span>
                <span className="px-2 py-0.5 rounded-[4px] bg-[#f8fafc] border border-[#e2e8f0] text-[#64748b] text-[11px] font-medium flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#ef4444]" />
                  <span>Void</span>
                </span>
              </div>
              <span className="text-[11px] text-[#64748b]">
                Recorded: Nov 26, 2026, 10:05 PM
              </span>
            </div>
          </div>

          {/* Row 1: Vehicle & Scale Timestamps Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 my-6">
            {/* Vehicle No */}
            <div className="rounded-[12px] border border-[#e5e4de] bg-[#fafaf9] p-4 flex flex-col justify-between">
              <span className="font-mono text-xs text-[#64748b] block mb-1">
                Vehicle No.
              </span>
              <span className="font-mono font-bold text-xl sm:text-2xl text-[#141413] tracking-wide">
                KA01EF9012
              </span>
              <span className="font-mono text-[11px] text-[#87867f] mt-1 block">
                Entries #5 → #6
              </span>
            </div>

            {/* Scale In */}
            <div className="rounded-[12px] border border-[#e5e4de] bg-[#fafaf9] p-4 flex flex-col justify-between">
              <div className="flex items-center gap-1.5 mb-1 font-mono text-xs text-[#64748b]">
                <span className="w-2 h-2 rounded-full bg-[#10b981]" aria-hidden="true" />
                <span>Scale In</span>
              </div>
              <span className="font-sans font-bold text-base sm:text-lg text-[#141413]">
                Nov 26, 2026, 9:25 PM
              </span>
              <span className="font-mono text-[11px] text-[#87867f] mt-1 block">
                #3 East Gate Outbound
              </span>
            </div>

            {/* Scale Out */}
            <div className="rounded-[12px] border border-[#e5e4de] bg-[#fafaf9] p-4 flex flex-col justify-between">
              <div className="flex items-center gap-1.5 mb-1 font-mono text-xs text-[#64748b]">
                <span className="w-2 h-2 rounded-full bg-[#ef4444]" aria-hidden="true" />
                <span>Scale Out</span>
              </div>
              <span className="font-sans font-bold text-base sm:text-lg text-[#141413]">
                Nov 26, 2026, 10:10 PM
              </span>
              <span className="font-mono text-[11px] text-[#87867f] mt-1 block">
                #4 Terminal 1 Bulk Scale
              </span>
            </div>
          </div>

          {/* Row 2: Weight Metrics Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 mb-8">
            {/* Gross Weight */}
            <div className="rounded-[12px] border border-[#e5e4de] bg-[#fafaf9] p-4 flex flex-col justify-between">
              <span className="font-mono text-xs text-[#64748b] block mb-1">
                Gross Weight
              </span>
              <div className="flex items-baseline gap-1.5">
                <span className="font-sans font-bold text-2xl sm:text-3xl text-[#141413] tabular-numbers">
                  25,740
                </span>
                <span className="font-mono text-xs text-[#64748b]">kg</span>
              </div>
              <span className="font-mono text-[11px] text-[#87867f] mt-1 block">
                Total platform weight
              </span>
            </div>

            {/* Tare Weight */}
            <div className="rounded-[12px] border border-[#e5e4de] bg-[#fafaf9] p-4 flex flex-col justify-between">
              <span className="font-mono text-xs text-[#64748b] block mb-1">
                Tare Weight
              </span>
              <div className="flex items-baseline gap-1.5">
                <span className="font-sans font-bold text-2xl sm:text-3xl text-[#141413] tabular-numbers">
                  25,740
                </span>
                <span className="font-mono text-xs text-[#64748b]">kg</span>
              </div>
              <span className="font-mono text-[11px] text-[#87867f] mt-1 block">
                Unladen weight
              </span>
            </div>

            {/* Net Weight */}
            <div className="rounded-[12px] border border-[#e5e4de] bg-[#fafaf9] p-4 flex flex-col justify-between">
              <span className="font-mono text-xs text-[#64748b] block mb-1">
                Net Weight (Gross - Tare)
              </span>
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-[#10b981] text-white flex items-center justify-center font-bold text-xs">
                  0
                </span>
                <span className="font-sans font-bold text-2xl sm:text-3xl text-[#141413] tabular-numbers">
                  0
                </span>
                <span className="font-mono text-xs text-[#64748b]">kg</span>
              </div>
              <span className="font-mono text-[11px] text-[#87867f] mt-1 block">
                Certified net payload
              </span>
            </div>
          </div>

          {/* Row 3: Transit Evidence (4) 2x2 Grid */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-3">
              <h4 className="font-sans font-bold text-sm text-[#334155] tracking-wide">
                Transit Evidence (4)
              </h4>
              <span className="font-mono text-[11px] text-[#64748b]">
                Click photo to expand high-resolution view
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {evidencePhotos.map((photo) => (
                <button
                  type="button"
                  key={photo.id}
                  onClick={() => setSelectedPhoto(photo)}
                  className="group relative rounded-[10px] overflow-hidden border border-[#e2e8f0] bg-[#f8fafc] aspect-[16/10] text-left cursor-pointer focus-visible:ring-2 focus-visible:ring-[#141413] focus-visible:outline-none transition-transform hover:scale-[1.01]"
                >
                  {/* Image */}
                  <img
                    src={photo.src}
                    alt={photo.label}
                    className="w-full h-full object-cover"
                  />

                  {/* Top Badge: In / Out */}
                  <span
                    className={`absolute top-2.5 left-2.5 px-2 py-0.5 rounded-[4px] text-[11px] font-bold text-white shadow-xs ${
                      photo.type === "In" ? "bg-[#10b981]" : "bg-[#ea580c]"
                    }`}
                  >
                    {photo.type}
                  </span>

                  {/* Expand Overlay on Hover */}
                  <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="p-2 rounded-full bg-white/90 text-[#141413] shadow-sm">
                      <Maximize2 className="w-4 h-4" />
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Footer Bar */}
          <div className="pt-4 border-t border-[#e5e4de] flex flex-col sm:flex-row items-center justify-between gap-2 font-mono text-xs text-[#64748b]">
            <div>
              Official Weighment Slip • Mesto Automations
            </div>
            <div>
              Page 1 of 1
            </div>
          </div>
        </div>
      ) : (
        /* View Mode 2: Original Scanned PDF Document View */
        <div className="w-full max-w-4xl mx-auto rounded-[16px] border border-[#d1cfc5] bg-[#ffffff] p-4 sm:p-6 shadow-sm flex flex-col items-center">
          <div className="w-full flex items-center justify-between mb-4 pb-3 border-b border-[#e5e4de] text-xs font-mono text-[#5e5d59]">
            <span>DOCUMENT: official-weighment-slip.pdf (1588 × 2246 px)</span>
            <a
              href="/official-weighment-slip.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#141413] underline"
            >
              Open raw PDF in new tab
            </a>
          </div>

          <div className="w-full max-h-[750px] overflow-y-auto rounded-[10px] border border-[#e5e4de] shadow-inner bg-[#f8fafc]">
            <img
              src="/official-weighment-slip.jpg"
              alt="Official Weighment Slip Scanned Document"
              className="w-full h-auto object-contain mx-auto"
            />
          </div>
        </div>
      )}

      {/* Lightbox Modal for Photo Inspection */}
      {selectedPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedPhoto(null)}
        >
          <div
            className="relative max-w-3xl w-full bg-[#141413] rounded-[16px] border border-[#3d3d3a] p-4 text-[#faf9f5] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#3d3d3a]">
              <div className="flex items-center gap-2">
                <span
                  className={`px-2 py-0.5 rounded-[4px] text-xs font-bold text-white ${
                    selectedPhoto.type === "In" ? "bg-[#10b981]" : "bg-[#ea580c]"
                  }`}
                >
                  {selectedPhoto.type}
                </span>
                <span className="font-sans font-bold text-sm text-[#faf9f5]">
                  {selectedPhoto.label}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedPhoto(null)}
                className="p-1 rounded-[6px] hover:bg-[#20201e] text-[#b0aea5] hover:text-[#faf9f5] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Photo */}
            <div className="rounded-[10px] overflow-hidden bg-black mb-3 aspect-[16/10]">
              <img
                src={selectedPhoto.src}
                alt={selectedPhoto.label}
                className="w-full h-full object-contain"
              />
            </div>

            {/* Modal Footer Description */}
            <p className="font-serif text-xs text-[#b0aea5]">
              {selectedPhoto.desc}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
