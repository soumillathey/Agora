"use client";

import React, { useState } from "react";
import {
  FileCheck2,
  CheckCircle,
  Copy,
  Download,
  Camera,
  ShieldCheck,
  Scale,
  Hash,
  ExternalLink,
} from "lucide-react";

export const AuditSlipViewer: React.FC = () => {
  const [activeTab, setActiveTab] = useState<number>(0);
  const [copied, setCopied] = useState<boolean>(false);

  const attachments = [
    {
      id: 0,
      label: "Front Optical ANPR",
      code: "CAM-01-FRONT",
      time: "14:32:08.152 IST",
      details: "Plate UP24AT4598 locked at 99.8% confidence. High-speed shutter 1/2000s.",
      preview: "UP24AT4598 [Verified High-Contrast OCR]",
      color: "#6a9bcc",
    },
    {
      id: 1,
      label: "Rear Mast Profile",
      code: "CAM-02-REAR",
      time: "14:32:08.154 IST",
      details: "Trailer registration & rear axle confirmation. Dual verified match.",
      preview: "Trailer Axle #2 & #3 Positioned within legal curb markers.",
      color: "#bcd1ca",
    },
    {
      id: 2,
      label: "Driver Compartment",
      code: "CAM-03-CABIN",
      time: "14:32:08.160 IST",
      details: "Anti-fraud driver seat occupancy logged. Zero operator cabin tampering.",
      preview: "Driver inside cabin. No external ballast loading detected.",
      color: "#d97757",
    },
    {
      id: 3,
      label: "Perimeter Radar Scan",
      code: "LIDAR-01-PERIMETER",
      time: "14:32:08.180 IST",
      details: "8-beam infrared curtain clear. 0 humans on weighbridge platform.",
      preview: "Zone Clear · Zero boundary violation. Platform isolated.",
      color: "#10b981",
    },
    {
      id: 4,
      label: "Weight Tensor Vector",
      code: "LC-GRID-01:06",
      time: "14:32:08.204 IST",
      details: "All 6 strain gauges settled. Center-of-gravity delta within 0.08%.",
      preview: "Gross: 13,960 kg | Tare: 6,700 kg | Net: 7,260 kg.",
      color: "#141413",
    },
  ];

  const shaHash = "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855";

  const copyHash = () => {
    navigator.clipboard?.writeText(shaHash);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="w-full rounded-[16px] border border-[#e3dacc] bg-[#f0eee6] p-6 sm:p-8">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#e3dacc]">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="font-sans font-bold text-xl text-[#141413]">
              Cryptographic Audit Proof &amp; Weighment Ledger
            </span>
            <span className="font-mono text-[11px] px-2 py-0.5 rounded-[4px] bg-[#faf9f5] border border-[#d1cfc5] text-[#141413] font-bold">
              RECORD #00384
            </span>
          </div>
          <p className="font-serif text-sm text-[#5e5d59]">
            Every automated transaction seals physical load cell readings, dual camera captures, and infrared boundary scans into a single immutable audit package.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={copyHash}
            aria-label="Copy SHA-256 hash"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-[8px] bg-[#faf9f5] hover:bg-[#e8e6dc] border border-[#d1cfc5] text-xs font-mono text-[#141413] transition-colors cursor-pointer focus-visible:ring-2 focus-visible:ring-[#141413]"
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
            href="#request-access"
            className="flex items-center gap-1.5 px-4 py-1.5 rounded-[8px] bg-[#141413] hover:opacity-90 text-xs font-serif font-semibold text-[#faf9f5] transition-opacity focus-visible:ring-2 focus-visible:ring-[#141413]"
          >
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Export Official PDF</span>
          </a>
        </div>
      </div>

      {/* Main Grid: Left Tabs / Right Slip Viewer */}
      <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Attachment Switcher (5 Images Attached) */}
        <div className="lg:col-span-5 flex flex-col gap-2">
          <span className="font-mono text-xs uppercase tracking-wider text-[#5e5d59] mb-1">
            5 SYNCHRONIZED AUDIT ATTACHMENTS
          </span>

          {attachments.map((att) => (
            <button
              type="button"
              key={att.id}
              onClick={() => setActiveTab(att.id)}
              className={`text-left p-3.5 rounded-[8px] border transition-all cursor-pointer focus-visible:ring-2 focus-visible:ring-[#141413] ${
                activeTab === att.id
                  ? "bg-[#faf9f5] border-[#141413] shadow-xs"
                  : "bg-transparent border-transparent hover:bg-[#e8e6dc] text-[#5e5d59]"
              }`}
            >
              <div className="flex items-center justify-between text-xs font-mono mb-1">
                <span className="font-bold text-[#141413]">{att.label}</span>
                <span className="text-[#87867f] text-[10px]">{att.time}</span>
              </div>
              <p className="font-serif text-xs text-[#5e5d59] line-clamp-1">
                {att.details}
              </p>
            </button>
          ))}

          {/* Cryptographic Proof Pill */}
          <div className="mt-2 p-3 rounded-[8px] bg-[#faf9f5] border border-[#d1cfc5] font-mono text-[10px] text-[#5e5d59] break-all">
            <span className="text-[#141413] font-bold block mb-0.5">LEDGER SIGNATURE:</span>
            <span>{shaHash}</span>
          </div>
        </div>

        {/* Right Column: Live Proof Certificate Card */}
        <div className="lg:col-span-7 rounded-[12px] bg-[#faf9f5] border border-[#d1cfc5] p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-[#e3dacc]">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#10b981]" aria-hidden="true" />
                <span className="font-sans font-bold text-sm text-[#141413]">
                  Gluvok Verified Inspection Proof
                </span>
              </div>
              <span className="font-mono text-[11px] text-[#5e5d59]">
                {attachments[activeTab].code}
              </span>
            </div>

            {/* Simulated Live Viewport of Selected Attachment */}
            <div className="mt-5 rounded-[8px] border border-[#d1cfc5] bg-[#f0eee6] p-6 min-h-[170px] flex flex-col justify-center items-center text-center">
              <Camera className="w-8 h-8 text-[#5e5d59] mb-2" aria-hidden="true" />
              <span className="font-sans font-bold text-base text-[#141413] mb-1">
                {attachments[activeTab].label}
              </span>
              <p className="font-mono text-xs text-[#5e5d59] max-w-sm">
                {attachments[activeTab].preview}
              </p>
              <span className="mt-3 inline-block font-mono text-[10px] text-[#10b981] bg-[#faf9f5] border border-[#d1cfc5] px-2 py-0.5 rounded-[4px]">
                CRYPTOGRAPHICALLY SEALED // NO MANUAL OVERRIDE
              </span>
            </div>

            {/* Weights Summary Strip */}
            <div className="mt-5 grid grid-cols-3 gap-3 text-center font-mono">
              <div className="p-2.5 rounded-[6px] bg-[#f0eee6] border border-[#e3dacc]">
                <span className="text-[10px] text-[#5e5d59] block">GROSS WEIGHT</span>
                <span className="text-sm font-bold text-[#141413] tabular-nums">13,960 kg</span>
              </div>
              <div className="p-2.5 rounded-[6px] bg-[#f0eee6] border border-[#e3dacc]">
                <span className="text-[10px] text-[#5e5d59] block">TARE WEIGHT</span>
                <span className="text-sm font-bold text-[#5e5d59] tabular-nums">6,700 kg</span>
              </div>
              <div className="p-2.5 rounded-[6px] bg-[#f0eee6] border border-[#141413]">
                <span className="text-[10px] text-[#141413] font-bold block">NET WEIGHT</span>
                <span className="text-sm font-black text-[#141413] tabular-nums">7,260 kg</span>
              </div>
            </div>
          </div>

          <div className="mt-5 pt-3 border-t border-[#e3dacc] flex items-center justify-between font-mono text-[11px] text-[#87867f]">
            <span>Vehicle: UP24AT4598</span>
            <span>Gateway: RPi-4B-GW01</span>
            <span className="text-[#10b981]">Status: Synced ✓</span>
          </div>
        </div>
      </div>
    </div>
  );
};
