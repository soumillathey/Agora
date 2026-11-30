"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/hero/Navbar";
import { WeighbridgeAnimation } from "@/components/hero/WeighbridgeAnimation";
import { AuditSlipViewer } from "@/components/audit/AuditSlipViewer";
import {
  ArrowRight,
  CheckCircle2,
  Loader2,
  Check,
} from "lucide-react";

export default function Home() {
  const [email, setEmail] = useState("");
  const [formStatus, setFormStatus] = useState<"idle" | "submitting" | "success">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setFormStatus("submitting");
    setTimeout(() => {
      setFormStatus("success");
    }, 600);
  };

  return (
    <main id="main-content" className="min-h-screen bg-[#faf9f5] text-[#141413] flex flex-col scroll-smooth">
      {/* Top Navigation */}
      <Navbar />

      {/* ============================================================== */}
      {/* SECTION 1: WEIGHBRIDGE STUDIO (#studio)                        */}
      {/* Surface: Warm Ivory Canvas (#faf9f5)                           */}
      {/* ============================================================== */}
      <section
        id="studio"
        className="relative w-full pt-12 pb-16 md:pt-20 md:pb-24 overflow-hidden bg-[#faf9f5] border-b border-[#e3dacc]"
        aria-label="Weighbridge Studio"
      >
        {/* Subtle Paper Dot Grid */}
        <div className="absolute inset-0 architectural-dot-grid opacity-70 pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Editorial Header Block */}
          <div className="flex flex-col items-center text-center space-y-5 max-w-4xl mx-auto mb-10 md:mb-12">
            {/* Impact Headline in Anthropic Sans */}
            <h1 className="text-4xl sm:text-6xl lg:text-[76px] font-bold tracking-tight text-[#141413] leading-[1.05] text-balance">
              Every weighment.
              <br />
              Verified at the edge.
            </h1>

            {/* Editorial Prose in Anthropic Serif */}
            <p className="font-serif text-lg sm:text-2xl text-[#3d3d3a] max-w-2xl leading-[1.4] text-pretty">
              Industrial dual-angle ANPR vision and sub-second load cell arbitration. Built with zero operator drift, offline ticket caching, and instant ERP ledger synchronization.
            </p>

            {/* Action CTA */}
            <div className="pt-2">
              <a
                href="#audit"
                className="inline-flex items-center gap-2 min-h-[48px] px-6 py-3 rounded-[8px] bg-[#141413] hover:opacity-90 text-[#faf9f5] font-serif font-semibold text-[17px] transition-opacity cursor-pointer focus-visible:ring-2 focus-visible:ring-[#141413] focus-visible:outline-none"
              >
                <span>Schedule Technical Demo</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Main Interactive Weighbridge Simulation Stage */}
          <div className="w-full">
            <WeighbridgeAnimation />
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* SECTION 2: AUDIT VERIFICATION & DEMO (#audit)                  */}
      {/* Surface: Warm Ivory Canvas (#faf9f5)                           */}
      {/* ============================================================== */}
      <section
        id="audit"
        className="w-full bg-[#faf9f5] text-[#141413] py-20 md:py-28"
        aria-label="Audit Verification and Demo"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="max-w-3xl mb-12">
            <h2 className="font-serif text-3xl sm:text-5xl md:text-[60px] font-normal tracking-tight text-[#141413] leading-[1.08] text-balance">
              Every kilogram verified with 5 visual proofs.
            </h2>

            <p className="mt-5 font-serif text-base sm:text-xl text-[#3d3d3a] leading-[1.4] text-pretty">
              Inspect an active weighment transaction. Switch between the 5 synchronized camera snapshots, review axle placement metrics, and verify the immutable SHA-256 ledger certificate.
            </p>
          </div>

          {/* Interactive Cryptographic Audit Ledger Viewer */}
          <div className="w-full mb-14">
            <AuditSlipViewer />
          </div>

          {/* 48-Hour Pilot Deployment Card & Benefit Highlights */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
            {/* Form Column */}
            <div className="lg:col-span-7 rounded-[16px] border border-[#e3dacc] bg-[#f0eee6] p-8 md:p-10 flex flex-col justify-between">
              <div>
                <span className="font-mono text-xs uppercase tracking-wider text-[#5e5d59] block mb-2">
                  PILOT PROGRAM
                </span>

                <h3 className="font-serif text-2xl sm:text-4xl font-normal text-[#141413] mb-4">
                  Deploy Gluvok on your weighbridge in 48 hours.
                </h3>

                <p className="font-serif text-base text-[#3d3d3a] leading-[1.5] mb-8">
                  Schedule an on-site engineering audit or live remote telemetry demonstration. Compatible with all major load cell manufacturers including Avery, Mettler Toledo, and Rice Lake.
                </p>

                {formStatus === "success" ? (
                  <div
                    role="alert"
                    className="p-5 rounded-[10px] bg-[#faf9f5] border border-[#d1cfc5] mb-6 flex flex-col gap-2"
                  >
                    <div className="flex items-center gap-2 text-[#10b981] font-sans font-bold text-base">
                      <Check className="w-5 h-5 stroke-[2.5]" aria-hidden="true" />
                      <span>Request Received</span>
                    </div>
                    <p className="font-serif text-sm text-[#3d3d3a] leading-relaxed">
                      Our industrial automation team has logged your inquiry for{" "}
                      <strong className="text-[#141413] font-mono">{email}</strong>. We will reach out within 24 hours with pilot documentation and calibration specifications.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setEmail("");
                        setFormStatus("idle");
                      }}
                      className="self-start mt-2 text-xs font-mono text-[#5e5d59] hover:text-[#141413] underline cursor-pointer"
                    >
                      Submit another inquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="mb-6">
                    <label
                      htmlFor="company-email"
                      className="block text-xs font-mono uppercase tracking-wider text-[#5e5d59] mb-2"
                    >
                      Work Email Address
                    </label>
                    <div className="flex flex-col sm:flex-row gap-3">
                      <input
                        id="company-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="enterprise@company.com"
                        className="flex-1 min-h-[48px] px-4 py-3 rounded-[8px] bg-[#faf9f5] border border-[#d1cfc5] text-sm font-mono text-[#141413] placeholder:text-[#87867f] focus-visible:ring-2 focus-visible:ring-[#141413] focus-visible:outline-none transition-shadow"
                      />
                      <button
                        type="submit"
                        disabled={formStatus === "submitting"}
                        className="min-h-[48px] px-6 py-3 rounded-[8px] bg-[#141413] hover:opacity-90 disabled:opacity-50 text-[#faf9f5] font-serif font-semibold text-base transition-opacity cursor-pointer flex items-center justify-center gap-2 focus-visible:ring-2 focus-visible:ring-[#141413] focus-visible:outline-none"
                      >
                        {formStatus === "submitting" ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                            <span>Verifying...</span>
                          </>
                        ) : (
                          <span>Request Access</span>
                        )}
                      </button>
                    </div>
                  </form>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-5 sm:gap-6 pt-4 border-t border-[#e3dacc] font-mono text-xs text-[#5e5d59]">
                <span>✓ OIML R76 Legal Metrology</span>
                <span>✓ Zero Software Licensing Fee</span>
                <span>✓ 2-Day Non-Intrusive Retrofit</span>
              </div>
            </div>

            {/* Benefit Highlights Column */}
            <div className="lg:col-span-5 rounded-[16px] border border-[#e3dacc] bg-[#faf9f5] p-8 md:p-10 flex flex-col justify-between">
              <div>
                <span className="font-mono text-xs uppercase tracking-wider text-[#5e5d59] block mb-2">
                  AUTONOMOUS BENEFIT
                </span>
                <h4 className="font-serif text-2xl font-normal text-[#141413] mb-5">
                  Why Industrial Sites Switch to Gluvok
                </h4>
                <ul className="space-y-4 font-serif text-[15px] text-[#3d3d3a]">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#10b981] flex-shrink-0 mt-0.5" aria-hidden="true" />
                    <span><strong>10s Throughput:</strong> Down from 3–5 min manual typing and paper stamping delays.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#10b981] flex-shrink-0 mt-0.5" aria-hidden="true" />
                    <span><strong>Anti-Fraud Shutter:</strong> 5 synchronized frames link plate, driver, cargo, and gross weight.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#10b981] flex-shrink-0 mt-0.5" aria-hidden="true" />
                    <span><strong>100% Offline Edge:</strong> DIN-rail gateway retains 100,000+ slips if WAN disconnects.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#10b981] flex-shrink-0 mt-0.5" aria-hidden="true" />
                    <span><strong>Direct ERP Sync:</strong> Instant push to SAP S/4HANA, Oracle NetSuite, and Dynamics.</span>
                  </li>
                </ul>
              </div>

              <div className="pt-6 mt-6 border-t border-[#e3dacc] font-mono text-xs text-[#5e5d59] flex items-center justify-between">
                <span>SYSTEM STATUS</span>
                <span className="text-[#10b981] font-semibold">PILOT SLOTS ACTIVE</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* FULL-BLEED TRUE BLACK FOOTER (#000000)                         */}
      {/* ============================================================== */}
      <footer className="w-full bg-[#000000] text-[#faf9f5] border-t border-[#141413] py-14 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-[#3d3d3a]">
            {/* Brand Column */}
            <div className="md:col-span-2">
              <span className="font-sans text-3xl font-bold tracking-tight text-[#faf9f5]">
                GLUVOK
              </span>
              <p className="mt-4 font-serif text-lg text-[#b0aea5] max-w-sm leading-[1.4]">
                Intelligent automated weighbridge infrastructure. Industrial edge computing, dual ANPR computer vision, and cloud telemetry.
              </p>
              <div className="mt-6 flex items-center gap-3 font-mono text-xs text-[#87867f]">
                <span className="w-2 h-2 rounded-full bg-[#10b981]" aria-hidden="true" />
                <span>ALL SENSORS CALIBRATED · EDGE KERNEL v4.9 ACTIVE</span>
              </div>
            </div>

            {/* Architecture Navigation */}
            <div>
              <span className="font-mono text-xs uppercase tracking-wider text-[#87867f] block mb-4">
                Architecture
              </span>
              <ul className="space-y-3 font-serif text-[16px] text-[#b0aea5]">
                <li>
                  <a href="#studio" className="hover:text-[#faf9f5] transition-colors focus-visible:ring-1 focus-visible:ring-[#faf9f5]">
                    Weighbridge Studio
                  </a>
                </li>
                <li>
                  <a href="#audit" className="hover:text-[#faf9f5] transition-colors focus-visible:ring-1 focus-visible:ring-[#faf9f5]">
                    Cryptographic Audit &amp; Demo
                  </a>
                </li>
              </ul>
            </div>

            {/* Compliance & Contact */}
            <div>
              <span className="font-mono text-xs uppercase tracking-wider text-[#87867f] block mb-4">
                Compliance &amp; Access
              </span>
              <ul className="space-y-3 font-serif text-[16px] text-[#b0aea5]">
                <li>
                  <a href="#audit" className="hover:text-[#faf9f5] transition-colors focus-visible:ring-1 focus-visible:ring-[#faf9f5]">
                    Schedule Technical Demo
                  </a>
                </li>
                <li>
                  <span className="text-[#87867f]">OIML R76 / NTEP Class III</span>
                </li>
                <li>
                  <span className="text-[#87867f]">ISO 9001:2015 Certified</span>
                </li>
                <li>
                  <span className="text-[#87867f]">DIN-Rail Fanless IP67</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Legal Bar */}
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs text-[#87867f]">
            <div>
              © 2026 Gluvok Technologies Inc. All rights reserved.
            </div>
            <div className="flex items-center gap-6">
              <span>UNMANNED WEIGHBRIDGE SYSTEMS</span>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
