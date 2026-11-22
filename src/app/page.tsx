"use client";

import React from "react";
import { Navbar } from "@/components/hero/Navbar";
import { HeroSection } from "@/components/hero/HeroSection";
import { TelemetryShader } from "@/components/shaders/TelemetryShader";
import { AuditSlipViewer } from "@/components/audit/AuditSlipViewer";
import {
  Cpu,
  ShieldCheck,
  Eye,
  Server,
  Lock,
  ArrowUpRight,
  CheckCircle2,
  XCircle,
  FileText,
  Activity,
  Layers,
  Zap,
  ArrowRight,
  Sparkles,
} from "lucide-react";

export default function Home() {
  return (
    <main id="main-content" className="min-h-screen bg-[#faf9f5] text-[#141413] flex flex-col scroll-smooth">
      {/* ============================================================== */}
      {/* SECTION 1: TOP NAVIGATION & WEIGHBRIDGE STUDIO (#studio)       */}
      {/* ============================================================== */}
      <Navbar />
      <div id="studio">
        <HeroSection />
      </div>

      {/* ============================================================== */}
      {/* SECTION 2: FRONT-END ANIMATION SHADER STUDIO (#shaders)        */}
      {/* Full-bleed True Black (#000000) with interactive GLSL canvas   */}
      {/* ============================================================== */}
      <section
        id="shaders"
        className="w-full bg-[#000000] text-[#faf9f5] py-20 md:py-28 border-t border-[#141413]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <div className="inline-flex items-center gap-2 font-mono text-[12px] uppercase tracking-wider text-[#b0aea5] border border-[#3d3d3a] px-3 py-1 rounded-[6px] bg-[#141413] mb-5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#bcd1ca]" aria-hidden="true" />
              <span>Real-Time Sensor Decomposition</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-5xl md:text-[60px] font-normal tracking-tight text-[#faf9f5] leading-[1.08] text-balance">
              Continuous harmonic wave simulation. Built on WebGL shaders.
            </h2>

            <p className="mt-5 font-serif text-base sm:text-xl text-[#b0aea5] leading-[1.4] text-pretty">
              As a 40-ton vehicle rolls across the weighbridge, load cells emit high-frequency physical oscillations. Gluvok’s edge kernel decomposes raw analog micro-volt waves into stable static vectors using GPU-accelerated tensor arithmetic.
            </p>
          </div>

          {/* Interactive WebGL GLSL Shader Component */}
          <div className="w-full mb-8">
            <TelemetryShader />
          </div>

          {/* 3 Technical Sub-Pillars for the Shader */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-mono text-xs text-[#b0aea5]">
            <div className="border border-[#3d3d3a] rounded-[12px] p-5 bg-[#141413]">
              <span className="text-[#faf9f5] font-bold block mb-1">4th-Order Butterworth Filter</span>
              <p className="font-serif text-sm text-[#87867f] leading-relaxed">
                Isolates mechanical engine rumbling and wind gusts from pure gravitational load cell resistance.
              </p>
            </div>
            <div className="border border-[#3d3d3a] rounded-[12px] p-5 bg-[#141413]">
              <span className="text-[#faf9f5] font-bold block mb-1">Deterministic Edge Sampling</span>
              <p className="font-serif text-sm text-[#87867f] leading-relaxed">
                2,400 Hz continuous analog-to-digital conversion with zero software interrupt lag.
              </p>
            </div>
            <div className="border border-[#3d3d3a] rounded-[12px] p-5 bg-[#141413]">
              <span className="text-[#faf9f5] font-bold block mb-1">Sub-120ms Vector Lock</span>
              <p className="font-serif text-sm text-[#87867f] leading-relaxed">
                Calculates certified gross weight in under 120 ms from vehicle complete standstill.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* SECTION 3: DECENTRALIZED EDGE HARDWARE (#architecture)         */}
      {/* Full-bleed True Black (#000000) continuation                   */}
      {/* ============================================================== */}
      <section
        id="architecture"
        className="w-full bg-[#000000] text-[#faf9f5] py-20 md:py-28 border-t border-[#141413]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Eyebrow and Section Display Heading */}
          <div className="max-w-3xl mb-14 md:mb-18">
            <div className="inline-flex items-center gap-2 font-mono text-[12px] uppercase tracking-wider text-[#b0aea5] border border-[#3d3d3a] px-3 py-1 rounded-[6px] bg-[#141413] mb-5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#bcd1ca]" aria-hidden="true" />
              <span>Decentralized Architecture</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-5xl md:text-[60px] font-normal tracking-tight text-[#faf9f5] leading-[1.08] text-balance">
              Decentralized hardware. Zero cloud latency dependency.
            </h2>

            <p className="mt-5 font-serif text-base sm:text-xl text-[#b0aea5] leading-[1.4] text-pretty">
              Every weighment sequence executes autonomously on DIN-rail edge gateways. Load cell pressure curves, perimeter infrared barriers, and dual ANPR cameras arbitrate locally before committing cryptographically signed records to the cloud.
            </p>
          </div>

          {/* 3-Column Edge Telemetry Grid (Anthropic Dark Cards) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
            {/* Card 1 */}
            <div className="anthropic-card-dark rounded-[16px] p-7 md:p-8 flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-[8px] bg-[#141413] border border-[#3d3d3a] flex items-center justify-center text-[#faf9f5] mb-6">
                  <Cpu className="w-5 h-5 text-[#bcd1ca]" aria-hidden="true" />
                </div>
                <h3 className="font-sans font-bold text-xl text-[#faf9f5] mb-3">
                  Sub-Second Sensor Arbitration
                </h3>
                <p className="font-serif text-[15px] text-[#b0aea5] leading-[1.5]">
                  Microsecond load cell sampling via RS-485 Modbus protocol. Continuously evaluates vibration dampening and weight stabilization without waiting for round-trip cloud queries.
                </p>
              </div>
              <div className="mt-8 pt-4 border-t border-[#3d3d3a] font-mono text-xs text-[#87867f] flex items-center justify-between">
                <span>LATENCY FLOOR</span>
                <span className="tabular-numbers text-[#faf9f5] font-bold">&lt; 120 ms</span>
              </div>
            </div>

            {/* Card 2 */}
            <div className="anthropic-card-dark rounded-[16px] p-7 md:p-8 flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-[8px] bg-[#141413] border border-[#3d3d3a] flex items-center justify-center text-[#faf9f5] mb-6">
                  <Eye className="w-5 h-5 text-[#6a9bcc]" aria-hidden="true" />
                </div>
                <h3 className="font-sans font-bold text-xl text-[#faf9f5] mb-3">
                  Synchronized Dual Optical Lock
                </h3>
                <p className="font-serif text-[15px] text-[#b0aea5] leading-[1.5]">
                  Front gantry and rear mast cameras fire at precisely 150 ms shutter intervals upon vehicle standstill. Simultaneously captures license plate, driver compartment, and cargo bed profiles.
                </p>
              </div>
              <div className="mt-8 pt-4 border-t border-[#3d3d3a] font-mono text-xs text-[#87867f] flex items-center justify-between">
                <span>RECOGNITION ACCURACY</span>
                <span className="tabular-numbers text-[#faf9f5] font-bold">99.8%</span>
              </div>
            </div>

            {/* Card 3 */}
            <div className="anthropic-card-dark rounded-[16px] p-7 md:p-8 flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-[8px] bg-[#141413] border border-[#3d3d3a] flex items-center justify-center text-[#faf9f5] mb-6">
                  <Lock className="w-5 h-5 text-[#d97757]" aria-hidden="true" />
                </div>
                <h3 className="font-sans font-bold text-xl text-[#faf9f5] mb-3">
                  SHA-256 Ledger Immutability
                </h3>
                <p className="font-serif text-[15px] text-[#b0aea5] leading-[1.5]">
                  Every digital export slip pairs gross, tare, net weights with the 5 visual audit frames into a tamper-evident cryptographic hash before upstream database commit.
                </p>
              </div>
              <div className="mt-8 pt-4 border-t border-[#3d3d3a] font-mono text-xs text-[#87867f] flex items-center justify-between">
                <span>OFFLINE RETENTION</span>
                <span className="tabular-numbers text-[#faf9f5] font-bold">100,000+ slips</span>
              </div>
            </div>
          </div>

          {/* Performance Benchmark Bar */}
          <div className="border border-[#3d3d3a] rounded-[16px] p-6 md:p-8 bg-[#141413] flex flex-wrap items-center justify-between gap-6 font-mono text-xs">
            <div>
              <span className="text-[#87867f] block mb-1">NETWORK RESILIENCY</span>
              <span className="text-sm sm:text-base font-bold text-[#faf9f5]">Zero Offline Downtime</span>
            </div>
            <div className="h-8 w-px bg-[#3d3d3a] hidden sm:block" />
            <div>
              <span className="text-[#87867f] block mb-1">CAPTURE THROUGHPUT</span>
              <span className="text-sm sm:text-base font-bold text-[#faf9f5]">12 Vehicles/hr → 48/hr</span>
            </div>
            <div className="h-8 w-px bg-[#3d3d3a] hidden sm:block" />
            <div>
              <span className="text-[#87867f] block mb-1">OPERATOR DISCRETION</span>
              <span className="text-sm sm:text-base font-bold text-[#10b981]">0.00% Manual Override</span>
            </div>
            <div className="h-8 w-px bg-[#3d3d3a] hidden sm:block" />
            <a
              href="#specifications"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[8px] bg-[#faf9f5] text-[#141413] font-serif font-semibold text-sm hover:opacity-90 transition-opacity focus-visible:ring-2 focus-visible:ring-[#faf9f5]"
            >
              <span>View Hardware Specs</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* SECTION 4: INDUSTRIAL SPECIFICATIONS (#specifications)         */}
      {/* Ivory Canvas (#faf9f5)                                         */}
      {/* ============================================================== */}
      <section
        id="specifications"
        className="w-full bg-[#faf9f5] text-[#141413] py-20 md:py-28 border-t border-[#e3dacc]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-14">
            <div className="inline-flex items-center gap-2 font-mono text-[12px] uppercase tracking-wider text-[#5e5d59] border border-[#d1cfc5] px-3 py-1 rounded-[6px] bg-[#f0eee6] mb-5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#141413]" aria-hidden="true" />
              <span>Turnkey Industrial Engineering</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-5xl md:text-[60px] font-normal tracking-tight text-[#141413] leading-[1.08] text-balance">
              Engineered for pit, surface, and modular weighbridges.
            </h2>

            <p className="mt-5 font-serif text-base sm:text-xl text-[#3d3d3a] leading-[1.4] text-pretty">
              Whether retrofitting an existing analog weighbridge or deploying a new unmanned lane, Gluvok standardizes physical hardware with universal industrial protocols.
            </p>
          </div>

          {/* 4-Card Specifications Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
            <div className="anthropic-card rounded-[16px] p-8 flex flex-col justify-between">
              <div>
                <span className="font-mono text-xs uppercase tracking-wider text-[#5e5d59] block mb-2">
                  COMPONENT 01 // OPTICAL RECOGNITION
                </span>
                <h3 className="font-sans font-bold text-2xl text-[#141413] mb-3">
                  Dual ANPR High-Speed Gantries
                </h3>
                <p className="font-serif text-[16px] text-[#3d3d3a] leading-[1.5] mb-5">
                  Industrial IP67 weatherproof enclosures with integrated Starlight IR matrix illumination. Operates reliably through torrential rain, dust clouds, and direct sunlight glare at up to 60 fps.
                </p>
                <ul className="space-y-2 font-mono text-xs text-[#5e5d59]">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#141413]" aria-hidden="true" />
                    <span>Resolution: 1080p Ultra-Low Latency Sony Exmor Sensor</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#141413]" aria-hidden="true" />
                    <span>Optical Range: 4 m to 28 m variable focal motor</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#141413]" aria-hidden="true" />
                    <span>Vehicle Coverage: Front plate, rear plate, and cabin operator</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="anthropic-card rounded-[16px] p-8 flex flex-col justify-between">
              <div>
                <span className="font-mono text-xs uppercase tracking-wider text-[#5e5d59] block mb-2">
                  COMPONENT 02 // SENSOR FOUNDATION
                </span>
                <h3 className="font-sans font-bold text-2xl text-[#141413] mb-3">
                  Multi-Channel Load Cell Digitizer
                </h3>
                <p className="font-serif text-[16px] text-[#3d3d3a] leading-[1.5] mb-5">
                  Digitizes up to 8 independent analog or digital load cells (LC-01 through LC-08). Continuously detects axle misplacement, off-center positioning fraud, and perimeter interference.
                </p>
                <ul className="space-y-2 font-mono text-xs text-[#5e5d59]">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#141413]" aria-hidden="true" />
                    <span>Legal Metrology: OIML R76 &amp; NTEP Class III/IIIL certified</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#141413]" aria-hidden="true" />
                    <span>Perimeter Laser Curtain: 8-beam infrared boundary check</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#141413]" aria-hidden="true" />
                    <span>Anti-Fraud: Automatic hold if human or axle crosses perimeter</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="anthropic-card rounded-[16px] p-8 flex flex-col justify-between">
              <div>
                <span className="font-mono text-xs uppercase tracking-wider text-[#5e5d59] block mb-2">
                  COMPONENT 03 // EMBEDDED COMPUTE
                </span>
                <h3 className="font-sans font-bold text-2xl text-[#141413] mb-3">
                  DIN-Rail Edge Gateway (RPi-4B-GW01)
                </h3>
                <p className="font-serif text-[16px] text-[#3d3d3a] leading-[1.5] mb-5">
                  Fanless industrial DIN-rail enclosure engineered for high-vibration control cabinets. Executes edge OCR inferencing, traffic barrier signaling, and local print spooling.
                </p>
                <ul className="space-y-2 font-mono text-xs text-[#5e5d59]">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#141413]" aria-hidden="true" />
                    <span>I/O Interfaces: 2x RS-485, 4x Optocoupled Digital In/Out, Gigabit LAN</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#141413]" aria-hidden="true" />
                    <span>Operating Range: -20°C to +70°C industrial rating</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#141413]" aria-hidden="true" />
                    <span>Failover: Dual redundant power inputs with micro-UPS buffering</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="anthropic-card rounded-[16px] p-8 flex flex-col justify-between">
              <div>
                <span className="font-mono text-xs uppercase tracking-wider text-[#5e5d59] block mb-2">
                  COMPONENT 04 // ENTERPRISE LEDGER
                </span>
                <h3 className="font-sans font-bold text-2xl text-[#141413] mb-3">
                  Janus Cloud &amp; ERP Connectors
                </h3>
                <p className="font-serif text-[16px] text-[#3d3d3a] leading-[1.5] mb-5">
                  Direct bi-directional sync to enterprise ERP systems. Automatically matches weighment tickets against active purchase orders, delivery challans, and customer credit limits.
                </p>
                <ul className="space-y-2 font-mono text-xs text-[#5e5d59]">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#141413]" aria-hidden="true" />
                    <span>Pre-Built Adapters: SAP S/4HANA, Oracle NetSuite, Microsoft Dynamics</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#141413]" aria-hidden="true" />
                    <span>Protocols: Secure Webhooks, REST API, MQTT Telemetry Broker</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#141413]" aria-hidden="true" />
                    <span>Audit Proof: Instant digital PDF generation with signed barcode</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Architectural Comparison Matrix */}
          <div className="border border-[#e3dacc] rounded-[16px] bg-[#f0eee6] p-6 md:p-10 overflow-hidden">
            <div className="max-w-2xl mb-6">
              <span className="font-mono text-xs uppercase tracking-wider text-[#5e5d59] block mb-1">
                SYSTEM COMPARISON
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl font-normal text-[#141413]">
                Traditional Weighbridge vs. Gluvok Unmanned Lane
              </h3>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left font-serif text-sm sm:text-base border-collapse">
                <thead>
                  <tr className="border-b border-[#d1cfc5] font-mono text-xs text-[#5e5d59] uppercase tracking-wider">
                    <th className="py-3 pr-4">Dimension</th>
                    <th className="py-3 px-4">Traditional Operator Cabin</th>
                    <th className="py-3 pl-4 text-[#141413] font-bold">Gluvok Janus™ Autonomous Lane</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#e3dacc]">
                  <tr>
                    <td className="py-4 pr-4 font-sans font-semibold text-[#141413] text-sm">
                      Weighment Cycle Time
                    </td>
                    <td className="py-4 px-4 text-[#5e5d59]">
                      3 to 5 minutes (manual entry &amp; signing)
                    </td>
                    <td className="py-4 pl-4 text-[#141413] font-semibold">
                      10 seconds total throughput
                    </td>
                  </tr>
                  <tr>
                    <td className="py-4 pr-4 font-sans font-semibold text-[#141413] text-sm">
                      Number Plate Capture
                    </td>
                    <td className="py-4 px-4 text-[#5e5d59]">
                      Operator manual typing (prone to transcription error)
                    </td>
                    <td className="py-4 pl-4 text-[#141413] font-semibold">
                      Dual-angle 99.8% ANPR with 150 ms shutter sync
                    </td>
                  </tr>
                  <tr>
                    <td className="py-4 pr-4 font-sans font-semibold text-[#141413] text-sm">
                      Fraud &amp; Axle Positioning
                    </td>
                    <td className="py-4 px-4 text-[#5e5d59]">
                      Visual operator check through window (blind spots)
                    </td>
                    <td className="py-4 pl-4 text-[#141413] font-semibold">
                      AI perimeter scan + 8-beam infrared anti-hold
                    </td>
                  </tr>
                  <tr>
                    <td className="py-4 pr-4 font-sans font-semibold text-[#141413] text-sm">
                      Audit Trail &amp; Evidence
                    </td>
                    <td className="py-4 px-4 text-[#5e5d59]">
                      Paper printouts; disputed weights cannot be verified
                    </td>
                    <td className="py-4 pl-4 text-[#141413] font-semibold">
                      5 synchronized visual frames + SHA-256 cloud slip
                    </td>
                  </tr>
                  <tr>
                    <td className="py-4 pr-4 font-sans font-semibold text-[#141413] text-sm">
                      Network Outages
                    </td>
                    <td className="py-4 px-4 text-[#5e5d59]">
                      Weighbridge halts if internet disconnected
                    </td>
                    <td className="py-4 pl-4 text-[#141413] font-semibold">
                      100% offline edge caching on DIN-rail hardware
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* SECTION 5: INTERACTIVE CRYPTOGRAPHIC AUDIT LEDGER (#audit-ledger) */}
      {/* Ivory Canvas (#faf9f5)                                         */}
      {/* ============================================================== */}
      <section
        id="audit-ledger"
        className="w-full bg-[#faf9f5] text-[#141413] py-20 md:py-28 border-t border-[#e3dacc]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <div className="inline-flex items-center gap-2 font-mono text-[12px] uppercase tracking-wider text-[#5e5d59] border border-[#d1cfc5] px-3 py-1 rounded-[6px] bg-[#f0eee6] mb-5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#141413]" aria-hidden="true" />
              <span>Inspection &amp; Tamper Verification</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-5xl md:text-[60px] font-normal tracking-tight text-[#141413] leading-[1.08] text-balance">
              Every kilogram verified with 5 visual proofs.
            </h2>

            <p className="mt-5 font-serif text-base sm:text-xl text-[#3d3d3a] leading-[1.4] text-pretty">
              Inspect an active weighment transaction. Switch between the 5 synchronized camera snapshots, review axle placement metrics, and verify the immutable SHA-256 ledger certificate.
            </p>
          </div>

          {/* Interactive Audit Slip Viewer Component */}
          <AuditSlipViewer />
        </div>
      </section>

      {/* ============================================================== */}
      {/* SECTION 6: TECHNICAL DEMO & RETROFIT INQUIRY (#request-access) */}
      {/* Ivory Canvas (#faf9f5)                                         */}
      {/* ============================================================== */}
      <section
        id="request-access"
        className="w-full bg-[#f0eee6] text-[#141413] py-20 md:py-28 border-t border-[#e3dacc]"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 font-mono text-[12px] uppercase tracking-wider text-[#5e5d59] border border-[#d1cfc5] px-3 py-1 rounded-[6px] bg-[#faf9f5] mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-[#10b981]" aria-hidden="true" />
            <span>Industrial Pilot Program</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl font-normal tracking-tight text-[#141413] leading-[1.1] text-balance">
            Deploy Gluvok on your weighbridge in 48 hours.
          </h2>

          <p className="mt-5 font-serif text-base sm:text-xl text-[#3d3d3a] max-w-2xl mx-auto leading-[1.4] text-pretty">
            Schedule an on-site engineering audit or live remote telemetry demonstration. Compatible with all major load cell manufacturers including Avery, Mettler Toledo, and Rice Lake.
          </p>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              alert("Thank you. Gluvok engineering team will contact you within 24 hours.");
            }}
            className="mt-10 max-w-lg mx-auto flex flex-col sm:flex-row gap-3"
          >
            <label htmlFor="company-email" className="sr-only">
              Work Email Address
            </label>
            <input
              id="company-email"
              type="email"
              required
              placeholder="enterprise@company.com"
              className="flex-1 px-4 py-3 rounded-[8px] bg-[#faf9f5] border border-[#d1cfc5] text-sm font-mono text-[#141413] focus-visible:ring-2 focus-visible:ring-[#141413] focus-visible:outline-none"
            />
            <button
              type="submit"
              className="px-6 py-3 rounded-[8px] bg-[#141413] hover:opacity-90 text-[#faf9f5] font-serif font-semibold text-base transition-opacity cursor-pointer focus-visible:ring-2 focus-visible:ring-[#141413]"
            >
              Request Access
            </button>
          </form>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-6 font-mono text-xs text-[#5e5d59]">
            <span>✓ OIML R76 Legal Metrology</span>
            <span>✓ Zero Software Licensing Fee</span>
            <span>✓ 2-Day Non-Intrusive Retrofit</span>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* SECTION 7: FULL-BLEED TRUE BLACK FOOTER (#000000)               */}
      {/* ============================================================== */}
      <footer className="w-full bg-[#000000] text-[#faf9f5] border-t border-[#141413] py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-16 border-b border-[#3d3d3a]">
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
                <span>ALL SENSORS CALIBRATED · JANUS EDGE v4.9 ACTIVE</span>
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
                  <a href="#shaders" className="hover:text-[#faf9f5] transition-colors focus-visible:ring-1 focus-visible:ring-[#faf9f5]">
                    GLSL Shader Telemetry
                  </a>
                </li>
                <li>
                  <a href="#architecture" className="hover:text-[#faf9f5] transition-colors focus-visible:ring-1 focus-visible:ring-[#faf9f5]">
                    Edge Gateway RPi-4B
                  </a>
                </li>
                <li>
                  <a href="#specifications" className="hover:text-[#faf9f5] transition-colors focus-visible:ring-1 focus-visible:ring-[#faf9f5]">
                    Load Cell Digitizer
                  </a>
                </li>
              </ul>
            </div>

            {/* Compliance & Contact */}
            <div>
              <span className="font-mono text-xs uppercase tracking-wider text-[#87867f] block mb-4">
                Deployment
              </span>
              <ul className="space-y-3 font-serif text-[16px] text-[#b0aea5]">
                <li>
                  <a href="#audit-ledger" className="hover:text-[#faf9f5] transition-colors focus-visible:ring-1 focus-visible:ring-[#faf9f5]">
                    Audit Proof Ledger
                  </a>
                </li>
                <li>
                  <a href="#request-access" className="hover:text-[#faf9f5] transition-colors focus-visible:ring-1 focus-visible:ring-[#faf9f5]">
                    Book a Technical Demo
                  </a>
                </li>
                <li>
                  <span className="text-[#87867f]">OIML R76 / NTEP Class III</span>
                </li>
                <li>
                  <span className="text-[#87867f]">ISO 9001:2015 Certified</span>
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
              <span>/</span>
              <span>GLSL SHADER v4.9</span>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
