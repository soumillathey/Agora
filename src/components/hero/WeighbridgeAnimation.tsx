"use client";

import React, { useRef, useState } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { Truck } from "./Truck";
import {
  Eye,
  AlertTriangle,
  Camera,
  FileCheck2,
  CloudUpload,
  UserCheck,
  Pause,
  Play,
} from "lucide-react";

export const WeighbridgeAnimation: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const [displayedPlate, setDisplayedPlate] = useState<string>("");
  const [humanSafetyStatus, setHumanSafetyStatus] = useState<"scanning" | "detected" | "clear">("scanning");
  const [isPaused, setIsPaused] = useState(false);

  const togglePause = () => {
    const tl = timelineRef.current;
    if (!tl) return;
    if (isPaused) tl.play();
    else tl.pause();
    setIsPaused(!isPaused);
  };

  // Record #89 from the site export: empty in (tare) → loaded out (gross) → net
  const PLATE = "DL1LAV0581";
  const TARE_KG = 3550;
  const GROSS_KG = 6750;
  const NET_KG = GROSS_KG - TARE_KG;
  const kg = (n: number) => `${Math.round(n).toLocaleString("en-US")} kg`;

  // Story beats: 0 empty arrival · 3.0 tare · 7.6 out to loading · 10.8 loaded return & safety · 17.2 gross & net · 23.2 sync & exit

  useGSAP(
    () => {
      const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const $ = (sel: string) => containerRef.current?.querySelector(sel);
      const setText = (sel: string, text: string) => {
        const el = $(sel);
        if (el) el.textContent = text;
      };

      const tl = gsap.timeline({
        repeat: -1,
        repeatDelay: 1.2,
        defaults: { ease: "power2.inOut" },
      });
      timelineRef.current = tl;

      if (prefersReducedMotion) {
        gsap.set("#truckContainer", { x: 230, y: 185 });
        gsap.set("#truckLoad", { opacity: 1 });
        gsap.set("#officialExportSlip", { opacity: 1, y: 0, scale: 1 });
        gsap.set("#loadingBadge", { opacity: 0 });
        setText("#tareWeightVal", kg(TARE_KG));
        setText("#grossWeightVal", kg(GROSS_KG));
        setText("#netWeightVal", kg(NET_KG));
        setDisplayedPlate(PLATE);
        setHumanSafetyStatus("clear");
        gsap.set("#exitSignalGreenLight", { opacity: 1 });
        gsap.set("#exitSignalRedLight", { opacity: 0.15 });
        return;
      }

      // ---------------------------------------------------------------
      // Reusable beats
      // ---------------------------------------------------------------
      /**
       * Truck drives forward onto the deck and brakes. Empty pass comes in from
       * the left; the loaded pass comes back from the loading bay on the right,
       * mirrored (#truckFlip) so it drives in nose-first facing left.
       * Wheel spin and braking pitch are in the truck's own (mirrored) space,
       * so they stay the same in both directions.
       */
      const driveIn = (t: number, loaded: boolean, fromRight = false) => {
        if (fromRight) tl.set("#truckContainer", { x: 960, y: 185 }, t);
        tl.to("#truckContainer", { x: 230, duration: fromRight ? 3.0 : 2.5, ease: "power2.out" }, t);
        tl.to(".truck-wheel", { rotation: "+=850", duration: fromRight ? 3.0 : 2.5, ease: "power2.out" }, t);
        const cells = fromRight ? [4, 3, 2, 1] : [1, 2, 3, 4];
        [0.8, 1.3, 1.8, 2.2].forEach((dt, i) => {
          const n = cells[i];
          tl.call(() => {
            gsap.fromTo(`#lcRipple${n}`, { scale: 0.5, opacity: 0.85 }, { scale: 2.2, opacity: 0, duration: 0.45 });
            gsap.to(`#lcDot${n}`, { fill: "#0284C7", duration: 0.2 });
          }, [], t + dt + (fromRight ? 0.4 : 0));
        });
        const b = t + (fromRight ? 2.8 : 2.3);
        const pitch = 1.6;
        const dip = loaded ? 3.4 : 2.0;
        tl.to("#truckSuspensionGroup", { rotation: pitch, y: dip, duration: 0.2, ease: "power2.in" }, b);
        tl.to("#truckSuspensionGroup", { rotation: -pitch * 0.4, y: loaded ? 0.6 : -0.8, duration: 0.25, ease: "sine.inOut" }, b + 0.2);
        tl.to("#truckSuspensionGroup", { rotation: 0, y: loaded ? 1.2 : 0, duration: 0.35, ease: "sine.out" }, b + 0.45);
        const signalRed = fromRight ? "#exitSignalRedLight" : "#entrySignalRedLight";
        const signalGreen = fromRight ? "#exitSignalGreenLight" : "#entrySignalGreenLight";
        tl.to(signalGreen, { opacity: 0.15, duration: 0.15 }, b + 0.5);
        tl.to(signalRed, { opacity: 1, duration: 0.15 }, b + 0.5);
        tl.to(".loadcell-glow-dot", { fill: "#5E7F4A", duration: 0.35, stagger: 0.04 }, b + 0.6);
      };

      /** Signal goes green and the truck drives off forward (right, or left when mirrored). */
      const driveOut = (t: number, toLeft = false) => {
        const red = toLeft ? "#entrySignalRedLight" : "#exitSignalRedLight";
        const green = toLeft ? "#entrySignalGreenLight" : "#exitSignalGreenLight";
        tl.to(red, { opacity: 0.15, duration: 0.25 }, t);
        tl.to(green, { opacity: 1, duration: 0.25 }, t);
        tl.to("#truckSuspensionGroup", { rotation: -0.7, y: "+=1", duration: 0.45, ease: "power1.in" }, t + 0.2);
        tl.to("#truckContainer", { x: toLeft ? -360 : 960, duration: 2.0, ease: "power2.in" }, t + 0.2);
        tl.to(".truck-wheel", { rotation: "+=820", duration: 2.0, ease: "power2.in" }, t + 0.2);
      };

      /** Lights, load cells and truck position back to the "waiting at entry" state. */
      const resetLane = (t: number) => {
        tl.to(["#exitSignalGreenLight", "#entrySignalRedLight"], { opacity: 0.15, duration: 0.2 }, t);
        tl.to(["#exitSignalRedLight", "#entrySignalGreenLight"], { opacity: 1, duration: 0.2 }, t);
        tl.to(".loadcell-glow-dot", { fill: "#A1A1AA", duration: 0.25 }, t);
        tl.set("#truckContainer", { x: -360, y: 185 }, t + 0.3);
        tl.set(["#truckFlip", "#truckFrontPlate"], { scaleX: 1 }, t + 0.3);
        tl.set("#truckSuspensionGroup", { rotation: 0, y: 0 }, t + 0.3);
      };

      /**
       * Plate lock and synced front/rear shutter flash. When the truck faces
       * left (loaded pass) its front plate sits at the left end of the deck,
       * so the reticle and photo origins move there and the right-gantry laser
       * sweep is skipped.
       */
      const anprCapture = (t: number, withThumbnails: boolean, facingLeft = false) => {
        const plate = facingLeft ? { x: 255.5, y: 320.5 } : { x: 535.5, y: 320.5 };
        tl.set("#anprSnapReticle", { x: plate.x, y: plate.y, scale: 1.3 }, t);
        if (!facingLeft) {
          tl.to("#anprLaserSweepContainer", { opacity: 1, duration: 0.2 }, t);
          tl.fromTo(
            "#anprLaserSweepContainer",
            { rotation: -4.0 },
            { rotation: 4.0, duration: 0.9, ease: "power1.inOut", transformOrigin: "0px 0px" },
            t + 0.1
          );
          tl.to("#anprLaserSweepContainer", { opacity: 0, duration: 0.25 }, t + 1.1);
        }
        tl.to("#anprSnapReticle", { opacity: 1, scale: 1, duration: 0.3, ease: "back.out(2.4)" }, t + 0.7);
        tl.to("#anprSnapReticle", { opacity: 0.45, duration: 0.15, yoyo: true, repeat: 2 }, t + 1.0);
        tl.to(["#frontShutterFlash", "#rearShutterFlash"], { opacity: 0.9, duration: 0.1, ease: "power1.in" }, t + 1.25);
        tl.to(["#frontShutterFlash", "#rearShutterFlash"], { opacity: 0, duration: 0.2, ease: "power2.out" }, t + 1.35);
        tl.to("#edgeHubActivityLed", { fill: "#5E7F4A", duration: 0.1, repeat: 6, yoyo: true }, t + 1.4);
        if (withThumbnails) {
          tl.set(".flying-thumbnail-frame", { opacity: 1, scale: 0.85 }, t + 1.4);
          const rear = facingLeft ? { x: 544, y: 316 } : { x: 244, y: 316 };
          const cabin = facingLeft ? { x: 311, y: 260 } : { x: 475, y: 260 };
          tl.fromTo("#thumbFront", { x: plate.x, y: plate.y }, { x: 148, y: 295, duration: 0.8 }, t + 1.4);
          tl.fromTo("#thumbRear", rear, { x: 148, y: 295, duration: 0.7, ease: "power1.inOut" }, t + 1.45);
          tl.fromTo("#thumbCabin", cabin, { x: 148, y: 295, duration: 0.75 }, t + 1.5);
          tl.to(".flying-thumbnail-frame", { opacity: 0, scale: 0, duration: 0.15 }, t + 2.3);
        }
      };

      /** Animated weight readout that counts up into a slip field. */
      const countUp = (t: number, sel: string, to: number, duration = 1.3) => {
        const v = { n: 0 };
        tl.to(v, { n: to, duration, ease: "power2.out", onUpdate: () => setText(sel, kg(v.n)) }, t);
      };

      const showSlip = (t: number) =>
        tl.to("#officialExportSlip", { opacity: 1, y: 0, scale: 1, duration: 0.6, ease: "power3.out" }, t);
      const hideSlip = (t: number) =>
        tl.to("#officialExportSlip", { opacity: 0, y: -14, scale: 0.96, duration: 0.45, ease: "power2.in" }, t);

      // ---------------------------------------------------------------
      // Initial state: empty truck waiting off-screen left
      // ---------------------------------------------------------------
      gsap.set("#truckContainer", { x: -360, y: 185 });
      // Mirror axis at the truck's middle (local x ≈ 165.5) so the flipped truck keeps the same footprint
      gsap.set("#truckFlip", { scaleX: 1, svgOrigin: "165.5 0" });
      gsap.set("#truckFrontPlate", { scaleX: 1, transformOrigin: "50% 50%" }); // counter-flipped so the plate stays readable
      gsap.set("#truckLoad", { opacity: 0, y: -10 });
      gsap.set("#truckSuspensionGroup", { rotation: 0, y: 0, transformOrigin: "248px 144px" });
      gsap.set(".truck-wheel", { rotation: 0, transformOrigin: "center center" });
      gsap.set("#entrySignalGreenLight", { opacity: 1 });
      gsap.set("#entrySignalRedLight", { opacity: 0.15 });
      gsap.set("#exitSignalRedLight", { opacity: 1 });
      gsap.set("#exitSignalGreenLight", { opacity: 0.15 });
      gsap.set(".lc-pressure-ripple", { scale: 0.5, opacity: 0, transformOrigin: "center center" });
      gsap.set(".lc-pulse-bar", { scaleY: 0, transformOrigin: "bottom center" });
      gsap.set(".loadcell-glow-dot", { fill: "#A1A1AA" });
      gsap.set("#perimeterRadarGrid", { opacity: 0, stroke: "#0284C7" });
      gsap.set("#humanFigure", { x: 0, opacity: 0 });
      gsap.set("#humanBoundingBox", { opacity: 0, scale: 1.25, transformOrigin: "center center" });
      gsap.set("#safetyClearBadge", { opacity: 0, scale: 0.8 });
      gsap.set(["#frontShutterFlash", "#rearShutterFlash"], { opacity: 0, scale: 0.95 });
      gsap.set("#anprLaserSweepContainer", { opacity: 0, rotation: -3.5, transformOrigin: "0px 0px" });
      gsap.set("#anprSnapReticle", { opacity: 0, scale: 1.3, transformOrigin: "center center" });
      gsap.set(".flying-thumbnail-frame", { opacity: 0, scale: 0 });
      gsap.set("#edgeHubActivityLed", { fill: "#A1A1AA" });
      gsap.set("#officialExportSlip", { opacity: 0, y: 20, scale: 0.94, transformOrigin: "center center" });
      gsap.set("#slipSyncedBadge", { opacity: 0 });
      gsap.set("#slipSyncSweep", { x: -220, opacity: 0 });
      gsap.set("#slipAttachmentStrip", { opacity: 0 });
      gsap.set("#loadingBadge", { opacity: 0, y: 6 });
      setText("#tareWeightVal", "—");
      setText("#grossWeightVal", "—");
      setText("#netWeightVal", "—");
      setDisplayedPlate("");
      setHumanSafetyStatus("scanning");

      // ===============================================================
      // 1. EMPTY ARRIVAL (0 – 3.0s): empty truck rolls in from the left
      // ===============================================================
      tl.call(() => {
        setHumanSafetyStatus("scanning");
        setDisplayedPlate("");
        setText("#tareWeightVal", "—");
        setText("#grossWeightVal", "—");
        setText("#netWeightVal", "—");
      }, [], 0);
      tl.set("#truckLoad", { opacity: 0, y: -10 }, 0);
      tl.set(["#truckFlip", "#truckFrontPlate"], { scaleX: 1 }, 0);
      tl.set("#slipAttachmentStrip", { opacity: 0 }, 0);
      tl.set("#slipSyncedBadge", { opacity: 0 }, 0);
      tl.set("#slipSyncSweep", { x: -220, opacity: 0 }, 0);
      driveIn(0, false);

      // ===============================================================
      // 2. TARE WEIGHT (3.0 – 7.6s): plate read, empty weight registered
      // ===============================================================
      anprCapture(3.0, false);
      tl.call(() => setDisplayedPlate("DL1L"), [], 4.0);
      tl.call(() => setDisplayedPlate("DL1LAV"), [], 4.25);
      tl.call(() => setDisplayedPlate(PLATE), [], 4.5);
      showSlip(4.1);
      countUp(4.6, "#tareWeightVal", TARE_KG);
      tl.call(() => setText("#grossWeightVal", "Pending"), [], 4.6);
      tl.to("#anprSnapReticle", { opacity: 0, duration: 0.3 }, 6.9);
      hideSlip(7.1);

      // ===============================================================
      // 3. OUT TO LOADING (7.6 – 10.8s): empty truck exits right
      // ===============================================================
      driveOut(7.6);
      tl.to("#loadingBadge", { opacity: 1, y: 0, duration: 0.35, ease: "power2.out" }, 9.4);
      // Lane resets while the truck is away; it stays parked off-screen right
      tl.to(".loadcell-glow-dot", { fill: "#A1A1AA", duration: 0.25 }, 9.8);
      tl.to("#exitSignalGreenLight", { opacity: 1, duration: 0.2 }, 9.8);
      tl.to("#exitSignalRedLight", { opacity: 0.15, duration: 0.2 }, 9.8);
      tl.set("#truckSuspensionGroup", { rotation: 0, y: 0 }, 10.1);
      tl.set(["#truckFlip", "#truckFrontPlate"], { scaleX: -1 }, 10.1); // turns around at the bay, comes back facing left
      tl.to("#truckLoad", { opacity: 1, y: 0, duration: 0.01 }, 10.0); // loaded off-screen
      tl.to("#loadingBadge", { opacity: 0, y: -6, duration: 0.3 }, 10.5);

      // ===============================================================
      // 4. LOADED RETURN & SAFETY (10.8 – 17.2s): drives in nose-first from the right
      // ===============================================================
      tl.call(() => {
        setHumanSafetyStatus("scanning");
      }, [], 10.8);
      driveIn(10.8, true, true);
      tl.call(() => setHumanSafetyStatus("detected"), [], 13.8);
      tl.to("#perimeterRadarGrid", { opacity: 0.95, stroke: "#F59E0B", duration: 0.3 }, 13.8);
      tl.to("#humanFigure", { opacity: 1, duration: 0.25 }, 13.9);
      tl.to("#humanBoundingBox", { opacity: 1, scale: 1, duration: 0.3, ease: "back.out(2.0)" }, 14.05);
      tl.to("#humanBoundingBox", { opacity: 0.55, duration: 0.2, yoyo: true, repeat: 3 }, 14.4);
      tl.to("#humanFigure", { x: 52, duration: 0.9 }, 15.2);
      tl.to("#humanBoundingBox", { opacity: 0, scale: 0.9, duration: 0.3 }, 15.9);
      tl.to("#perimeterRadarGrid", { stroke: "#5E7F4A", duration: 0.35 }, 16.0);
      tl.call(() => setHumanSafetyStatus("clear"), [], 16.1);
      tl.to("#safetyClearBadge", { opacity: 1, scale: 1, duration: 0.3, ease: "back.out(1.8)" }, 16.15);
      tl.to(["#perimeterRadarGrid", "#safetyClearBadge", "#humanFigure"], { opacity: 0, duration: 0.4 }, 16.8);

      // ===============================================================
      // 5. GROSS & NET WEIGHT (17.2 – 23.2s)
      // ===============================================================
      anprCapture(17.2, true, true);
      showSlip(18.4);
      countUp(18.9, "#grossWeightVal", GROSS_KG);
      countUp(20.4, "#netWeightVal", NET_KG, 1.0);
      tl.fromTo("#slipAttachmentStrip", { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" }, 21.2);

      // ===============================================================
      // 6. SYNC & EXIT (23.2 – 27.2s): loaded truck drives on, out to the left
      // ===============================================================
      tl.to("#slipSyncSweep", { x: 300, opacity: 0.6, duration: 0.6, ease: "power1.inOut" }, 23.3);
      tl.to("#slipSyncedBadge", { opacity: 1, scale: 1, duration: 0.3, ease: "back.out(2)" }, 23.5);
      hideSlip(24.4);
      tl.to("#anprSnapReticle", { opacity: 0, duration: 0.3 }, 24.4);
      driveOut(24.6, true);
      resetLane(26.9);
      tl.set("#truckLoad", { opacity: 0, y: -10 }, 27.2);
      tl.set("#humanFigure", { x: 0, opacity: 0 }, 27.2);
      tl.call(() => setDisplayedPlate(""), [], 27.2);
    },
    { scope: containerRef }
  );

  return (
    <div
      ref={containerRef}
      className="relative w-full rounded-[16px] border border-[#D9D5CA] bg-[#E5E2D8] overflow-hidden p-2 sm:p-6"
    >
      {/* ============================================================== */}
      {/* MAIN ARCHITECTURAL SKETCH STAGE (Ivory Canvas)                 */}
      {/* ============================================================== */}
      <div className="relative w-full flex flex-col pb-12 sm:pb-0 sm:flex-row sm:items-center sm:justify-center sm:aspect-[16/8] sm:min-h-[440px] bg-[#F5F3EC] rounded-[12px] border border-[#CBC6B9] overflow-hidden select-none">
        {/* Subtle Architectural Paper Dot Grid */}
        <div className="absolute inset-0 architectural-dot-grid opacity-70 pointer-events-none" />

        {/* Top Viewport Dual Camera Indicator */}
        <div className="absolute top-3 left-3 z-10 hidden sm:flex items-center gap-2">
          <span className="text-[10px] font-mono font-bold text-[#1E1D1B] px-2.5 py-1 rounded-[6px] border border-[#CBC6B9] bg-[#F5F3EC] flex items-center gap-1.5">
            <Camera className="w-3 h-3 text-[#1E1D1B]" aria-hidden="true" />
            <span>DUAL CAMERAS // FRONT & REAR</span>
          </span>
          <span className="text-[10px] font-mono text-[#5E7F4A] font-semibold px-2 py-0.5 rounded-[4px] bg-[#F5F3EC] border border-[#CBC6B9]">
            60 FPS LIVE
          </span>
        </div>

        {/* Safety Zone Status Pill (Top Right) */}
        <div className="absolute top-3 right-3 z-10 hidden sm:block">
          {humanSafetyStatus === "detected" ? (
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-[6px] bg-[#F5F3EC] border border-[#6f9152] text-[#6f9152] text-[10px] font-mono font-bold animate-pulse">
              <AlertTriangle className="w-3 h-3 text-[#6f9152]" aria-hidden="true" />
              <span>PERIMETER ALERT: HUMAN DETECTED</span>
            </div>
          ) : (
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-[6px] bg-[#F5F3EC] border border-[#CBC6B9] text-[#1E1D1B] text-[10px] font-mono font-medium">
              <UserCheck className="w-3 h-3 text-[#5E7F4A]" aria-hidden="true" />
              <span>PERIMETER CLEAR · 0 HUMANS</span>
            </div>
          )}
        </div>

        {/* ============================================================ */}
        {/* THE OFFICIAL MESTO SYSTEM EXPORT SLIP CARD                  */}
        {/* Positioned above the truck cargo container with zero overlap */}
        {/* ============================================================ */}
        <div
          id="officialExportSlip"
          className="relative mx-2 mt-2 sm:absolute sm:mx-auto sm:mt-0 sm:top-5 sm:inset-x-0 z-20 sm:w-[92%] max-w-[440px] p-3 sm:p-4 max-sm:!opacity-100 max-sm:!transform-none rounded-[12px] bg-[#F5F3EC]/98 border border-[#1E1D1B]/20 pointer-events-none overflow-hidden"
        >
          {/* Subtle Sync Checkmark Scan Sweep Effect */}
          <div
            id="slipSyncSweep"
            className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-transparent via-[#D6DCC0]/40 to-transparent pointer-events-none"
          />

          {/* Slip Header */}
          <div className="flex items-center justify-between pb-2 mb-2 border-b border-[#D9D5CA] text-xs font-mono">
            <div className="flex items-center gap-2">
              <span className="font-bold tracking-tight text-[#1E1D1B] font-sans">
                MESTO
              </span>
              <span className="px-2 py-0.5 rounded-[4px] bg-[#E5E2D8] border border-[#CBC6B9] text-[10px] font-bold text-[#1E1D1B]">
                OFFICIAL SYSTEM EXPORT
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-medium text-[#6B6862]">Record #89</span>
              <div
                id="slipSyncedBadge"
                className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-[4px] bg-[#1E1D1B] text-[#F5F3EC] text-[10px] font-bold"
              >
                <CloudUpload className="w-2.5 h-2.5" aria-hidden="true" />
                <span>Synced to Cloud ✓</span>
              </div>
            </div>
          </div>

          {/* Live Weight Breakdown Format */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-2.5 gap-y-2 items-center py-0.5">
            {/* 1. Vehicle Plate */}
            <div className="flex flex-col min-w-0">
              <span className="text-[9px] font-mono text-[#6B6862] uppercase tracking-wider flex items-center gap-0.5">
                <Eye className="w-2.5 h-2.5 text-[#6B6862] shrink-0" aria-hidden="true" />
                Vehicle
              </span>
              <span translate="no" className="text-xs sm:text-sm font-mono font-bold text-[#1E1D1B] tracking-wider truncate">
                {displayedPlate || "Scanning…"}
              </span>
            </div>

            {/* 2. Gross Weight */}
            <div className="flex flex-col min-w-0">
              <span className="text-[9px] font-mono text-[#6B6862] uppercase tracking-wider">
                Gross
              </span>
              <span
                id="grossWeightVal"
                className="text-xs sm:text-sm font-mono font-bold text-[#3A3834] truncate tabular-nums"
              >
                —
              </span>
            </div>

            {/* 3. Tare Weight */}
            <div className="flex flex-col min-w-0">
              <span className="text-[9px] font-mono text-[#6B6862] uppercase tracking-wider">
                Tare
              </span>
              <span
                id="tareWeightVal"
                className="text-xs sm:text-sm font-mono font-bold text-[#6B6862] truncate tabular-nums"
              >
                —
              </span>
            </div>

            {/* 4. Net Weight */}
            <div className="flex flex-col items-start sm:items-end justify-center min-w-0">
              <span className="text-[9px] font-mono text-[#1E1D1B] uppercase tracking-wider font-bold">
                Net Weight
              </span>
              <span
                id="netWeightVal"
                className="text-xs sm:text-sm font-mono font-black text-[#1E1D1B] bg-[#E5E2D8] px-2 py-0.5 rounded-[4px] border border-[#CBC6B9] tabular-nums"
              >
                —
              </span>
            </div>
          </div>

          {/* Attached photos strip: any number of cameras */}
          <div
            id="slipAttachmentStrip"
            className="mt-2.5 pt-2 border-t border-[#D9D5CA] max-sm:hidden flex items-center justify-between text-[10px] font-mono text-[#6B6862]"
          >
            <div className="flex items-center gap-1.5">
              <FileCheck2 className="w-3 h-3 text-[#1E1D1B]" aria-hidden="true" />
              <span className="font-semibold text-[#1E1D1B]">Photos attached:</span>
              <span className="text-[#8A867E] hidden sm:inline">(from every camera)</span>
            </div>

            {/* 5 Miniature thumbnail previews */}
            <div className="flex items-center gap-1">
              {[
                { label: "F", title: "Front Plate" },
                { label: "R", title: "Rear Plate" },
                { label: "D", title: "Driver Cab" },
                { label: "A", title: "Axle Scan" },
                { label: "M", title: "Manifest" },
              ].map((th, idx) => (
                <div
                  key={idx}
                  title={th.title}
                  className="w-4.5 h-4 rounded-[3px] bg-[#F5F3EC] border border-[#CBC6B9] flex items-center justify-center text-[7.5px] font-bold text-[#1E1D1B]"
                >
                  {th.label}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ============================================================ */}
        {/* SVG ARCHITECTURAL SKETCH STAGE                               */}
        {/* ============================================================ */}
        <svg
          viewBox="0 0 920 400"
          className="w-full h-auto sm:h-full object-contain"
          preserveAspectRatio="xMidYMid meet"
          role="img"
          aria-label="Animated weighbridge: an empty truck drives on from the left and its tare weight is recorded, leaves to be loaded, returns loaded from the right for its gross weight, and the net weight is calculated before it drives off."
        >
          <defs>
            {/* Hand-Drawn Sketch Jitter Filter */}
            <filter id="sketchStageFilter" x="-10%" y="-10%" width="120%" height="120%">
              <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="3" result="noise" />
              <feDisplacementMap in="SourceGraphic" in2="noise" scale="1.8" xChannelSelector="R" yChannelSelector="G" />
            </filter>

            {/* Translucent Soft-Gradient Laser Cone */}
            <linearGradient id="anprSketchLight" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#0284C7" stopOpacity="0.5" />
              <stop offset="35%" stopColor="#5E7F4A" stopOpacity="0.3" />
              <stop offset="85%" stopColor="#5E7F4A" stopOpacity="0.1" />
              <stop offset="100%" stopColor="#5E7F4A" stopOpacity="0.0" />
            </linearGradient>

            {/* Camera Shutter Flash Gradient */}
            <linearGradient id="shutterFlashGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.9" />
              <stop offset="50%" stopColor="#38BDF8" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.0" />
            </linearGradient>
          </defs>

          {/* ========================================================== */}
          {/* 1. ARCHITECTURAL WEIGHBRIDGE & SENSOR FOUNDATION           */}
          {/* ========================================================== */}
          <g id="weighbridgeStage" filter="url(#sketchStageFilter)">
            {/* Runway Base Ground Line */}
            <line x1="0" y1="352" x2="920" y2="352" stroke="#18181B" strokeWidth="3" strokeLinecap="round" />
            <line x1="10" y1="365" x2="910" y2="365" stroke="#71717A" strokeWidth="2" strokeDasharray="10 8" />

            {/* Left Approach Ramp */}
            <polygon
              points="15,352 145,342 145,372 15,372"
              fill="#F4F4F5"
              stroke="#18181B"
              strokeWidth="2.8"
              strokeLinejoin="round"
            />

            {/* Right Departure Ramp */}
            <polygon
              points="765,342 895,352 895,372 765,372"
              fill="#F4F4F5"
              stroke="#18181B"
              strokeWidth="2.8"
              strokeLinejoin="round"
            />

            {/* Foundation Pit Recess */}
            <rect
              x="145"
              y="342"
              width="620"
              height="30"
              fill="#E4E4E7"
              stroke="#18181B"
              strokeWidth="2.4"
            />

            {/* Heavy Structural Steel Weighbridge Deck */}
            <rect
              x="148"
              y="336"
              width="614"
              height="8"
              rx="2"
              fill="#FFFFFF"
              stroke="#18181B"
              strokeWidth="3.2"
              strokeLinejoin="round"
            />

            {/* Yellow Technical Curb Ticks */}
            {Array.from({ length: 30 }).map((_, i) => (
              <line
                key={`tick-${i}`}
                x1={156 + i * 20}
                y1="337"
                x2={162 + i * 20}
                y2="343"
                stroke="#F59E0B"
                strokeWidth="2"
                strokeLinecap="round"
              />
            ))}

            {/* 6 Load Cells (LC-01 to LC-06) */}
            {[
              { id: "1", x: 180, label: "LC-01" },
              { id: "2", x: 290, label: "LC-02" },
              { id: "3", x: 400, label: "LC-03" },
              { id: "4", x: 510, label: "LC-04" },
              { id: "5", x: 620, label: "LC-05" },
              { id: "6", x: 730, label: "LC-06" },
            ].map((lc) => (
              <g key={lc.id} transform={`translate(${lc.x}, 346)`}>
                {/* Pressure Ripple Waves */}
                <circle
                  id={`lcRipple${lc.id}`}
                  cx="0"
                  cy="9"
                  r="12"
                  fill="none"
                  stroke="#0284C7"
                  strokeWidth="2"
                  className="lc-pressure-ripple"
                />

                {/* Vertical Bar-Graph Pulse */}
                <g transform="translate(-1.5, 17)">
                  <rect
                    id={`lcPulseBar${lc.id}`}
                    x="0"
                    y="0"
                    width="3"
                    height="8"
                    rx="1"
                    fill="#5E7F4A"
                    className="lc-pulse-bar"
                  />
                </g>

                {/* Load Cell Housing & Active LED Dot */}
                <rect
                  x="-8"
                  y="0"
                  width="16"
                  height="18"
                  rx="2"
                  fill="#FFFFFF"
                  stroke="#18181B"
                  strokeWidth="2.2"
                />
                <circle
                  id={`lcDot${lc.id}`}
                  cx="0"
                  cy="9"
                  r="3"
                  fill="#A1A1AA"
                  className="loadcell-glow-dot"
                />
                <text
                  x="0"
                  y="26"
                  fill="#71717A"
                  fontSize="5"
                  fontWeight="bold"
                  textAnchor="middle"
                  fontFamily="monospace"
                >
                  {lc.label}
                </text>
              </g>
            ))}

            {/* PERIMETER RADAR GRID (Anti-Fraud & Human Safety Detection) */}
            <rect
              id="perimeterRadarGrid"
              x="146"
              y="334"
              width="618"
              height="38"
              rx="3"
              fill="rgba(2, 132, 199, 0.04)"
              stroke="#0284C7"
              strokeWidth="2"
              strokeDasharray="6 4"
              opacity="0"
            />

            {/* Sketched Circuit Traces */}
            <path
              d="M 180 372 L 148 372 L 148 324"
              fill="none"
              stroke="#A1A1AA"
              strokeWidth="2"
              strokeDasharray="4 3"
            />
            <path
              d="M 290 372 L 148 372"
              fill="none"
              stroke="#A1A1AA"
              strokeWidth="2"
              strokeDasharray="4 3"
            />
            <path
              d="M 645 125 L 740 125 L 740 372 L 148 372"
              fill="none"
              stroke="#A1A1AA"
              strokeWidth="2"
              strokeDasharray="4 3"
            />
            {/* Trace from rear camera mast to hub */}
            <path
              d="M 88 128 L 88 310 L 126 310"
              fill="none"
              stroke="#A1A1AA"
              strokeWidth="2"
              strokeDasharray="4 3"
            />

            {/* RPi-4B DIN-Rail Edge Hub */}
            <g transform="translate(126, 292)">
              <rect x="0" y="0" width="46" height="30" rx="3" fill="#FFFFFF" stroke="#18181B" strokeWidth="2.2" />
              <rect x="3" y="3" width="40" height="9" rx="1.5" fill="#F4F4F5" />
              <text x="6" y="9.5" fill="#5E7F4A" fontSize="4.5" fontWeight="bold" fontFamily="monospace">
                RPi-4B HUB
              </text>
              <circle id="edgeHubActivityLed" cx="10" cy="20" r="2.2" fill="#A1A1AA" />
              <text x="15" y="21.5" fill="#71717A" fontSize="4" fontFamily="monospace">
                TX/RX
              </text>
              <circle cx="33" cy="20" r="2" fill="#0284C7" />
            </g>

            {/* Traffic Signal Pylons */}
            {/* Entry Signal */}
            <g transform="translate(118, 275)">
              <rect x="0" y="0" width="4" height="78" fill="#18181B" />
              <rect x="-6" y="0" width="16" height="32" rx="3" fill="#FFFFFF" stroke="#18181B" strokeWidth="2" />
              <circle id="entrySignalRedLight" cx="2" cy="8" r="4.2" fill="#B33A2B" opacity="0.15" />
              <circle id="entrySignalGreenLight" cx="2" cy="23" r="4.2" fill="#5E7F4A" opacity="1" />
            </g>

            {/* Exit Signal */}
            <g transform="translate(782, 275)">
              <rect x="0" y="0" width="4" height="78" fill="#18181B" />
              <rect x="-6" y="0" width="16" height="32" rx="3" fill="#FFFFFF" stroke="#18181B" strokeWidth="2" />
              <circle id="exitSignalRedLight" cx="2" cy="8" r="4.2" fill="#B33A2B" opacity="1" />
              <circle id="exitSignalGreenLight" cx="2" cy="23" r="4.2" fill="#5E7F4A" opacity="0.15" />
            </g>
          </g>

          {/* ========================================================== */}
          {/* 2. REAR CAMERA MAST (Left side near RPi-4B Hub)            */}
          {/* ========================================================== */}
          <g id="rearCameraMastGroup" filter="url(#sketchStageFilter)">
            {/* Rear Mast Column */}
            <rect x="88" y="112" width="7" height="234" fill="#FFFFFF" stroke="#18181B" strokeWidth="2.2" />
            <line x1="91.5" y1="112" x2="91.5" y2="346" stroke="#A1A1AA" strokeWidth="1.5" />

            {/* Arm angled toward rear of truck */}
            <path
              d="M 91 120 L 124 128 L 124 135 L 91 126 Z"
              fill="#FFFFFF"
              stroke="#18181B"
              strokeWidth="2.2"
            />

            {/* Rear Camera Head pointing down-right with lens at (136, 126) */}
            <g id="rearCameraUnit">
              <polygon
                points="118,118 136,124 133,134 115,128"
                fill="#FFFFFF"
                stroke="#18181B"
                strokeWidth="2.2"
                strokeLinejoin="round"
              />
              <circle cx="136" cy="126" r="3.2" fill="#0284C7" stroke="#18181B" strokeWidth="1.5" />
              <circle cx="136.8" cy="125.2" r="1.2" fill="#FFFFFF" />
            </g>

            {/* Synchronized Rear Shutter Flash Cone (150ms) originating directly from rear lens (136, 126) */}
            <polygon
              id="rearShutterFlash"
              points="136,126 210,335 285,335 136,126"
              fill="url(#shutterFlashGrad)"
              opacity="0"
            />
          </g>

          {/* ========================================================== */}
          {/* 3. FRONT ANPR GANTRY & CAMERA (Right Side)                 */}
          {/* ========================================================== */}
          <g id="frontGantryGroup" filter="url(#sketchStageFilter)">
            {/* Front Column */}
            <rect x="735" y="88" width="9" height="258" fill="#FFFFFF" stroke="#18181B" strokeWidth="2.5" />
            <line x1="739.5" y1="88" x2="739.5" y2="346" stroke="#A1A1AA" strokeWidth="1.5" />

            {/* Cantilever Arm */}
            <path
              d="M 735 102 L 638 112 L 638 118 L 735 114 Z"
              fill="#FFFFFF"
              stroke="#18181B"
              strokeWidth="2.5"
            />

            {/* Front ANPR Camera Unit with lens at EXACTLY (624, 122) */}
            <g id="frontCameraUnit">
              {/* Swivel bracket connecting to cantilever arm */}
              <line x1="638" y1="114" x2="634" y2="116" stroke="#18181B" strokeWidth="2.5" />
              
              {/* Camera body angled down-left toward plate */}
              <polygon
                points="626,117 646,108 650,118 630,127"
                fill="#FFFFFF"
                stroke="#18181B"
                strokeWidth="2.2"
                strokeLinejoin="round"
              />
              {/* Sun visor hood */}
              <line x1="623" y1="115" x2="648" y2="104" stroke="#18181B" strokeWidth="2" strokeLinecap="round" />
              {/* Camera Lens Aperture at (624, 122) */}
              <circle cx="624" cy="122" r="3.6" fill="#0284C7" stroke="#18181B" strokeWidth="1.5" />
              <circle cx="623" cy="121" r="1.2" fill="#FFFFFF" />
            </g>

            {/* Front Shutter Flash Cone (150ms) originating directly from lens (624, 122) */}
            <polygon
              id="frontShutterFlash"
              points="624,122 485,335 585,335 624,122"
              fill="url(#shutterFlashGrad)"
              opacity="0"
            />

            {/* Front Laser Rays & Cone: anchored directly at the camera lens (624, 122) */}
            <g id="anprLaserSweepContainer" transform="translate(624, 122)">
              {/* Soft volumetric translucent light cone */}
              <polygon
                id="anprVolumetricCone"
                points="0,0 -108,199 -68,199 0,0"
                fill="url(#anprSketchLight)"
                opacity="0.5"
              />
              {/* Crisp laser beam boundary rays */}
              <line x1="0" y1="0" x2="-108" y2="199" stroke="#0284C7" strokeWidth="1.2" strokeDasharray="5 3" opacity="0.6" />
              <line x1="0" y1="0" x2="-68" y2="199" stroke="#0284C7" strokeWidth="1.2" strokeDasharray="5 3" opacity="0.6" />
              {/* Center scan beam ray */}
              <line x1="0" y1="0" x2="-88.5" y2="199" stroke="#38BDF8" strokeWidth="2" opacity="0.9" />
              {/* Lens active emitter glow */}
              <circle cx="0" cy="0" r="4.2" fill="#38BDF8" opacity="0.8" />
            </g>

            {/* Minimalist Viewfinder Reticle snapping EXACTLY around the front number plate (x: 535.5, y: 320.5) */}
            <g id="anprSnapReticle" opacity="0" transform="translate(535.5, 320.5)">
              <rect x="-15" y="-8.5" width="30" height="17" rx="1.5" fill="rgba(2, 132, 199, 0.1)" stroke="#0284C7" strokeWidth="1.6" />
              {/* Corner brackets */}
              <path d="M-17 -4 L-17 -11 L-10 -11" fill="none" stroke="#0284C7" strokeWidth="2.2" strokeLinecap="round" />
              <path d="M10 -11 L17 -11 L17 -4" fill="none" stroke="#0284C7" strokeWidth="2.2" strokeLinecap="round" />
              <path d="M-17 4 L-17 11 L-10 11" fill="none" stroke="#0284C7" strokeWidth="2.2" strokeLinecap="round" />
              <path d="M10 11 L17 11 L17 4" fill="none" stroke="#0284C7" strokeWidth="2.2" strokeLinecap="round" />

              {/* Pill badge above the plate */}
              <rect x="-18" y="-19" width="36" height="7.5" rx="2" fill="#0284C7" />
              <text x="0" y="-14" fill="#FFFFFF" fontSize="3.6" fontWeight="900" textAnchor="middle" fontFamily="monospace">
                DL1LAV0581
              </text>
            </g>
          </g>

          {/* ========================================================== */}
          {/* 4. ARCHITECTURAL SAFETY INSPECTOR & AI BOUNDING BOX        */}
          {/* Scaled 1.45x for prominent visibility and realistic scale  */}
          {/* ========================================================== */}
          <g id="humanSilhouetteGroup" transform="translate(664, 263) scale(1.45)">
            <g id="humanFigure" opacity="0">
              {/* Safety Hard Hat */}
              <path
                d="M 5 9 C 5 3.5, 17 3.5, 17 9 Z"
                fill="#F59E0B"
                stroke="#18181B"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
              {/* Helmet Rim / Visor */}
              <path
                d="M 3.5 9.5 L 18.5 9.5 L 17.5 11 L 4.5 11 Z"
                fill="#D97706"
                stroke="#18181B"
                strokeWidth="1.2"
                strokeLinejoin="round"
              />
              
              {/* Head & Profile Silhouette */}
              <path
                d="M 7.5 10.5 L 14.5 10.5 L 14.5 15 C 14.5 17.5, 7.5 17.5, 7.5 15 Z"
                fill="#18181B"
              />
              <rect x="9.5" y="15" width="3" height="3" fill="#18181B" />
              
              {/* Safety Eyewear Profile */}
              <rect x="13" y="11.5" width="2" height="2" rx="0.5" fill="#38BDF8" opacity="0.9" />

              {/* Workwear Jacket Torso */}
              <path
                d="M 4 18 L 18 18 L 16.5 34 L 5.5 34 Z"
                fill="#27272A"
                stroke="#18181B"
                strokeWidth="1.8"
                strokeLinejoin="round"
              />

              {/* High-Visibility Safety Vest */}
              <path
                d="M 5.5 18 L 16.5 18 L 15.5 30 L 6.5 30 Z"
                fill="#F59E0B"
                stroke="#18181B"
                strokeWidth="1.2"
              />
              {/* Reflective Silver Cross Stripes */}
              <line x1="6.5" y1="22" x2="15.5" y2="22" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" />
              <line x1="6.8" y1="26" x2="15.2" y2="26" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" />
              <line x1="11" y1="18" x2="11" y2="30" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" />

              {/* Left Arm (Relaxed at side) */}
              <path
                d="M 4 19 L 2.5 27 L 3.5 34"
                fill="none"
                stroke="#18181B"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* Left Hand Glove */}
              <circle cx="3.5" cy="35" r="1.5" fill="#F59E0B" stroke="#18181B" strokeWidth="1" />

              {/* Right Arm (Holding Industrial Inspection Tablet) */}
              <path
                d="M 18 19 L 20 25 L 17 29"
                fill="none"
                stroke="#18181B"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* Rugged Field Tablet */}
              <rect
                x="16"
                y="24"
                width="7"
                height="10"
                rx="1"
                fill="#18181B"
                stroke="#0284C7"
                strokeWidth="1.2"
              />
              {/* Glowing Tablet Screen */}
              <rect x="17" y="25" width="5" height="8" rx="0.5" fill="#38BDF8" />
              <line x1="18" y1="27" x2="21" y2="27" stroke="#0369A1" strokeWidth="0.8" />
              <line x1="18" y1="29" x2="21" y2="29" stroke="#0369A1" strokeWidth="0.8" />
              <line x1="18" y1="31" x2="20" y2="31" stroke="#0369A1" strokeWidth="0.8" />

              {/* Contoured Work Trousers */}
              <path
                d="M 5.5 34 L 16.5 34 L 15.5 49 L 12 49 L 11 38 L 10 38 L 9 49 L 5.5 49 Z"
                fill="#3F3F46"
                stroke="#18181B"
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
              {/* Knee Seams */}
              <line x1="6.8" y1="42" x2="9.2" y2="42" stroke="#18181B" strokeWidth="1" />
              <line x1="12.8" y1="42" x2="15.2" y2="42" stroke="#18181B" strokeWidth="1" />

              {/* Heavy-Duty Work Safety Boots Grounded on Deck */}
              <path
                d="M 4.5 49 L 9.5 49 L 9.5 54 L 3.5 54 C 3.5 52, 4 50, 4.5 49 Z"
                fill="#18181B"
                stroke="#18181B"
                strokeWidth="1.2"
              />
              <path
                d="M 12 49 L 16.5 49 C 17.5 50, 18 52, 18 54 L 12 54 Z"
                fill="#18181B"
                stroke="#18181B"
                strokeWidth="1.2"
              />

              {/* Crisp Red AI Bounding Box */}
              <g id="humanBoundingBox" opacity="0">
                <rect
                  x="-3"
                  y="2"
                  width="29"
                  height="54"
                  rx="2"
                  fill="rgba(239, 68, 68, 0.12)"
                  stroke="#B33A2B"
                  strokeWidth="1.8"
                  strokeDasharray="4 2"
                />
                {/* Precise Corner Reticle Brackets */}
                <path d="M-5 9 L-5 0 L4 0" fill="none" stroke="#B33A2B" strokeWidth="2.4" strokeLinecap="round" />
                <path d="M19 0 L28 0 L28 9" fill="none" stroke="#B33A2B" strokeWidth="2.4" strokeLinecap="round" />
                <path d="M-5 49 L-5 58 L4 58" fill="none" stroke="#B33A2B" strokeWidth="2.4" strokeLinecap="round" />
                <path d="M19 58 L28 58 L28 49" fill="none" stroke="#B33A2B" strokeWidth="2.4" strokeLinecap="round" />

                {/* Status Pill Badge Above Person */}
                <rect x="-18" y="-13" width="60" height="9" rx="2.5" fill="#B33A2B" />
                <text x="12" y="-7.2" fill="#FFFFFF" fontSize="4" fontWeight="bold" textAnchor="middle" fontFamily="monospace">
                  HUMAN DETECTED • HOLD
                </text>
                <text x="12" y="-1.5" fill="#FECA28" fontSize="2.8" fontWeight="bold" textAnchor="middle" fontFamily="monospace">
                  ZONE #01 · CONFIDENCE 99.2%
                </text>
              </g>

              {/* Green Zone Clear Badge */}
              <g id="safetyClearBadge" opacity="0" transform="translate(12, -4)">
                <rect x="-26" y="0" width="52" height="9" rx="2.5" fill="#5E7F4A" />
                <text x="0" y="5.8" fill="#FFFFFF" fontSize="3.8" fontWeight="bold" textAnchor="middle" fontFamily="monospace">
                  ZONE CLEAR • 0 HUMANS ✓
                </text>
              </g>
            </g>
          </g>

          {/* ========================================================== */}
          {/* 5. FLYING THUMBNAIL FRAMES (Front, Rear, Cabin)            */}
          {/* ========================================================== */}
          <g id="flyingThumbnailsGroup">
            {/* Front Photo Frame */}
            <g id="thumbFront" className="flying-thumbnail-frame" opacity="0">
              <rect x="-8" y="-6" width="16" height="12" rx="1.5" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1.5" />
              <rect x="-6" y="-4" width="12" height="8" fill="#E0F2FE" />
              <circle cx="0" cy="0" r="2" fill="#0284C7" />
            </g>

            {/* Rear Photo Frame */}
            <g id="thumbRear" className="flying-thumbnail-frame" opacity="0">
              <rect x="-8" y="-6" width="16" height="12" rx="1.5" fill="#FFFFFF" stroke="#5E7F4A" strokeWidth="1.5" />
              <rect x="-6" y="-4" width="12" height="8" fill="#DCFCE7" />
              <circle cx="0" cy="0" r="2" fill="#5E7F4A" />
            </g>

            {/* Cabin Photo Frame */}
            <g id="thumbCabin" className="flying-thumbnail-frame" opacity="0">
              <rect x="-8" y="-6" width="16" height="12" rx="1.5" fill="#FFFFFF" stroke="#F59E0B" strokeWidth="1.5" />
              <rect x="-6" y="-4" width="12" height="8" fill="#FEF3C7" />
              <circle cx="0" cy="0" r="2" fill="#F59E0B" />
            </g>
          </g>

          {/* ========================================================== */}
          {/* 6. TRUCK CONTAINER (Hand-Drawn Sketch Model)                */}
          {/* ========================================================== */}
          <g id="truckContainer">
            <g id="truckFlip">
              <Truck plateNumber="DL1LAV0581" />
            </g>
          </g>
        </svg>

        {/* Shown while the empty truck is away being loaded */}
        <div
          id="loadingBadge"
          className="absolute inset-x-0 top-1/2 z-20 mx-auto w-fit -mt-5 max-sm:top-auto max-sm:bottom-3 max-sm:mt-0 max-sm:left-3 max-sm:right-auto max-sm:mx-0 flex items-center gap-2 px-4 py-2 rounded-[10px] bg-[#F5F3EC] border border-[#CBC6B9] text-xs font-mono text-[#1E1D1B] pointer-events-none opacity-0"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#F59E0B] opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#F59E0B]" />
          </span>
          <span>
            Loading at bay<span className="hidden sm:inline"> · returning for <strong>gross weight</strong></span>
          </span>
        </div>

        {/* Pause / play for the looping animation */}
        <button
          type="button"
          onClick={togglePause}
          aria-label={isPaused ? "Play animation" : "Pause animation"}
          aria-pressed={isPaused}
          className="absolute bottom-3 right-3 z-30 inline-flex h-9 w-9 items-center justify-center rounded-[8px] border border-[#CBC6B9] bg-[#F5F3EC] text-[#1E1D1B] transition-colors hover:bg-[#DEDAD0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4A6741]"
        >
          {isPaused ? <Play className="h-4 w-4" aria-hidden="true" /> : <Pause className="h-4 w-4" aria-hidden="true" />}
        </button>

      </div>

    </div>
  );
};
