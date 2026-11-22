"use client";

import React, { useRef, useState } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { Truck } from "./Truck";
import {
  Play,
  Pause,
  RotateCcw,
  Cpu,
  Wifi,
  Eye,
  Layers,
  AlertTriangle,
  Camera,
  FileCheck2,
  CloudUpload,
  UserCheck,
} from "lucide-react";

export const WeighbridgeAnimation: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [activeStage, setActiveStage] = useState<number>(1);
  const [displayedPlate, setDisplayedPlate] = useState<string>("");
  const [humanSafetyStatus, setHumanSafetyStatus] = useState<"scanning" | "detected" | "clear">("scanning");

  const stages = [
    { id: 1, name: "1. Arrival & Load Cells", time: 0 },
    { id: 2, name: "2. AI Human Detection", time: 3.2 },
    { id: 3, name: "3. ANPR & Dual Capture", time: 7.0 },
    { id: 4, name: "4. Official Slip Build", time: 10.6 },
    { id: 5, name: "5. Sync & Clearance", time: 15.6 },
  ];

  useGSAP(
    () => {
      const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      // 18.5-Second Story-Driven Master Timeline with relaxed, comfortable reading speeds
      const tl = gsap.timeline({
        repeat: -1,
        repeatDelay: 1.5,
        defaults: { ease: "power2.inOut" },
      });

      timelineRef.current = tl;

      if (prefersReducedMotion) {
        gsap.set("#truckContainer", { x: 230, y: 185 });
        gsap.set("#officialExportSlip", { opacity: 1, y: 0, scale: 1 });
        gsap.set("#grossWeightVal", { textContent: "13,960 kg" });
        gsap.set("#tareWeightVal", { textContent: "6,700 kg" });
        gsap.set("#netWeightVal", { textContent: "7,260 kg" });
        setDisplayedPlate("UP24AT4598");
        setHumanSafetyStatus("clear");
        gsap.set("#exitSignalGreenLight", { opacity: 1 });
        gsap.set("#exitSignalRedLight", { opacity: 0.15 });
        return;
      }

      // ==============================================================
      // INITIAL SYSTEM STATES
      // ==============================================================
      gsap.set("#truckContainer", { x: -360, y: 185 });
      gsap.set("#truckSuspensionGroup", { rotation: 0, y: 0, transformOrigin: "248px 144px" });
      gsap.set(".truck-wheel", { rotation: 0, transformOrigin: "center center" });

      // Signal lights
      gsap.set("#entrySignalGreenLight", { opacity: 1 });
      gsap.set("#entrySignalRedLight", { opacity: 0.15 });
      gsap.set("#exitSignalRedLight", { opacity: 1 });
      gsap.set("#exitSignalGreenLight", { opacity: 0.15 });

      // Load Cells & Pressure Ripples
      gsap.set(".lc-pressure-ripple", { scale: 0.5, opacity: 0, transformOrigin: "center center" });
      gsap.set(".lc-pulse-bar", { scaleY: 0, transformOrigin: "bottom center" });
      gsap.set(".loadcell-glow-dot", { fill: "#A1A1AA" });

      // Perimeter Radar Grid & Human Silhouette
      gsap.set("#perimeterRadarGrid", { opacity: 0, stroke: "#0284C7" });
      gsap.set("#humanFigure", { x: 0, opacity: 0 });
      gsap.set("#humanBoundingBox", { opacity: 0, scale: 1.25, transformOrigin: "center center" });
      gsap.set("#safetyClearBadge", { opacity: 0, scale: 0.8 });

      // Dual Cameras & Synchronized Shutter Flashes
      gsap.set("#frontShutterFlash", { opacity: 0, scale: 0.95 });
      gsap.set("#rearShutterFlash", { opacity: 0, scale: 0.95 });
      gsap.set("#anprLaserSweepContainer", { opacity: 0, rotation: -3.5, transformOrigin: "0px 0px" });
      gsap.set("#anprSnapReticle", { opacity: 0, scale: 1.3, transformOrigin: "center center" });

      // Flying Thumbnails
      gsap.set(".flying-thumbnail-frame", { opacity: 0, scale: 0 });
      gsap.set("#edgeHubActivityLed", { fill: "#A1A1AA" });

      // Official Export Slip Card
      gsap.set("#officialExportSlip", { opacity: 0, y: 20, scale: 0.94, transformOrigin: "center center" });
      gsap.set("#slipSyncedBadge", { opacity: 0 });
      gsap.set("#slipSyncSweep", { x: -220, opacity: 0 });
      gsap.set("#grossWeightVal", { textContent: "0 kg" });
      gsap.set("#tareWeightVal", { textContent: "6,700 kg" });
      gsap.set("#netWeightVal", { textContent: "0 kg" });
      setDisplayedPlate("");
      setHumanSafetyStatus("scanning");

      // ==============================================================
      // PHASE 1: ARRIVAL & LOAD CELLS (0.0s – 3.2s)
      // ==============================================================
      tl.call(() => {
        setActiveStage(1);
        setHumanSafetyStatus("scanning");
      }, [], 0);

      // Truck rolls smoothly onto weighbridge with realistic gradual deceleration
      tl.to(
        "#truckContainer",
        {
          x: 230,
          duration: 2.5,
          ease: "power2.out",
        },
        0
      );

      // Synchronized wheel rotation
      tl.to(
        ".truck-wheel",
        {
          rotation: 850,
          duration: 2.5,
          ease: "power2.out",
        },
        0
      );

      // Sequential load cell pressure ripples as wheels pass over
      tl.call(() => {
        gsap.fromTo("#lcRipple1", { scale: 0.5, opacity: 0.85 }, { scale: 2.2, opacity: 0, duration: 0.45 });
        gsap.to("#lcDot1", { fill: "#0284C7", duration: 0.2 });
      }, [], 0.8);

      tl.call(() => {
        gsap.fromTo("#lcRipple2", { scale: 0.5, opacity: 0.85 }, { scale: 2.2, opacity: 0, duration: 0.45 });
        gsap.to("#lcDot2", { fill: "#0284C7", duration: 0.2 });
      }, [], 1.3);

      tl.call(() => {
        gsap.fromTo("#lcRipple3", { scale: 0.5, opacity: 0.85 }, { scale: 2.2, opacity: 0, duration: 0.45 });
        gsap.to("#lcDot3", { fill: "#0284C7", duration: 0.2 });
      }, [], 1.8);

      tl.call(() => {
        gsap.fromTo("#lcRipple4", { scale: 0.5, opacity: 0.85 }, { scale: 2.2, opacity: 0, duration: 0.45 });
        gsap.to("#lcDot4", { fill: "#0284C7", duration: 0.2 });
      }, [], 2.2);

      // HIGH-BUDGET BRAKING SUSPENSION DIP (2.3s – 2.9s)
      tl.to(
        "#truckSuspensionGroup",
        {
          rotation: 1.6,
          y: 2.5,
          duration: 0.2,
          ease: "power2.in",
        },
        2.3
      );

      tl.to(
        "#truckSuspensionGroup",
        {
          rotation: -0.6,
          y: -0.8,
          duration: 0.25,
          ease: "sine.inOut",
        },
        2.5
      );

      tl.to(
        "#truckSuspensionGroup",
        {
          rotation: 0,
          y: 0,
          duration: 0.35,
          ease: "sine.out",
        },
        2.75
      );

      // Entry Traffic Signal switches to Red
      tl.to("#entrySignalGreenLight", { opacity: 0.15, duration: 0.15 }, 2.8);
      tl.to("#entrySignalRedLight", { opacity: 1, duration: 0.15 }, 2.8);

      // All load cells illuminate in synchronous emerald
      tl.to(".loadcell-glow-dot", { fill: "#10B981", duration: 0.35, stagger: 0.04 }, 2.9);

      // ==============================================================
      // PHASE 2: AI HUMAN DETECTION (SAFETY & ANTI-FRAUD) (3.2s – 7.0s)
      // Generous reading duration for the alert and clearance
      // ==============================================================
      tl.call(() => {
        setActiveStage(2);
        setHumanSafetyStatus("detected");
      }, [], 3.2);

      // Project perimeter radar grid in amber
      tl.to(
        "#perimeterRadarGrid",
        {
          opacity: 0.95,
          stroke: "#F59E0B",
          duration: 0.3,
        },
        3.2
      );

      // Human inspector silhouette appears standing near platform edge
      tl.to("#humanFigure", { opacity: 1, duration: 0.25 }, 3.3);

      // Crisp RED AI bounding box snaps around the person: Human Detected • Hold
      tl.to(
        "#humanBoundingBox",
        {
          opacity: 1,
          scale: 1,
          duration: 0.3,
          ease: "back.out(2.0)",
        },
        3.45
      );

      // Bounding box pulses with amber warning state (ample time to read)
      tl.to("#humanBoundingBox", { opacity: 0.55, duration: 0.2, yoyo: true, repeat: 3 }, 3.8);

      // Person looks at tablet and smoothly steps back off the platform to the right
      tl.to(
        "#humanFigure",
        {
          x: 52,
          duration: 0.9,
          ease: "power2.inOut",
        },
        5.0
      );

      // Red bounding box dissolves smoothly
      tl.to("#humanBoundingBox", { opacity: 0, scale: 0.9, duration: 0.3 }, 5.7);

      // Perimeter radar grid smoothly cross-fades to crisp EMERALD: Zone Clear • 0 Humans
      tl.to(
        "#perimeterRadarGrid",
        {
          stroke: "#10B981",
          duration: 0.35,
        },
        5.9
      );

      tl.call(() => setHumanSafetyStatus("clear"), [], 6.0);

      tl.to(
        "#safetyClearBadge",
        {
          opacity: 1,
          scale: 1,
          duration: 0.3,
          ease: "back.out(1.8)",
        },
        6.05
      );

      // Clear badge stays visible for comfortable confirmation
      tl.to(["#perimeterRadarGrid", "#safetyClearBadge", "#humanFigure"], { opacity: 0, duration: 0.4 }, 6.7);

      // ==============================================================
      // PHASE 3: ANPR & DUAL CAPTURE (FRONT & REAR) (7.0s – 10.6s)
      // ==============================================================
      tl.call(() => setActiveStage(3), [], 7.0);

      // Front ANPR Laser sweep pivoting directly from the camera lens
      tl.to("#anprLaserSweepContainer", { opacity: 1, duration: 0.2 }, 7.0);
      tl.fromTo(
        "#anprLaserSweepContainer",
        { rotation: -4.0 },
        { rotation: 4.0, duration: 1.1, ease: "power1.inOut", transformOrigin: "0px 0px" },
        7.15
      );

      // Viewfinder reticle snaps cleanly around the plate: UP24AT4598
      tl.to(
        "#anprSnapReticle",
        {
          opacity: 1,
          scale: 1,
          duration: 0.3,
          ease: "back.out(2.4)",
        },
        7.9
      );

      // Brief reticle lock pulse
      tl.to("#anprSnapReticle", { opacity: 0.45, duration: 0.15, yoyo: true, repeat: 2 }, 8.2);

      tl.to("#anprLaserSweepContainer", { opacity: 0, duration: 0.25 }, 8.35);

      // SYNCHRONIZED DUAL SHUTTER FLASH (photo snap at 8.5s)
      tl.to(
        ["#frontShutterFlash", "#rearShutterFlash"],
        {
          opacity: 0.9,
          duration: 0.1,
          ease: "power1.in",
        },
        8.5
      );
      tl.to(
        ["#frontShutterFlash", "#rearShutterFlash"],
        {
          opacity: 0,
          duration: 0.2,
          ease: "power2.out",
        },
        8.6
      );

      // FLYING THUMBNAIL PHOTO FRAMES ARC INTO RPi-4B HUB
      tl.set(".flying-thumbnail-frame", { opacity: 1, scale: 0.85 }, 8.7);

      // Front Camera Thumbnail arcs from front plate (535, 320) into hub (148, 295)
      tl.fromTo(
        "#thumbFront",
        { x: 535, y: 320 },
        {
          x: 148,
          y: 295,
          duration: 0.8,
          ease: "power2.inOut",
        },
        8.7
      );

      // Rear Camera Thumbnail arcs from rear plate (244, 316) into hub (148, 295)
      tl.fromTo(
        "#thumbRear",
        { x: 244, y: 316 },
        {
          x: 148,
          y: 295,
          duration: 0.7,
          ease: "power1.inOut",
        },
        8.75
      );

      // Cabin / Driver Thumbnail arcs from cabin window (475, 260) into hub (148, 295)
      tl.fromTo(
        "#thumbCabin",
        { x: 475, y: 260 },
        {
          x: 148,
          y: 295,
          duration: 0.75,
          ease: "power2.inOut",
        },
        8.8
      );

      tl.to(".flying-thumbnail-frame", { opacity: 0, scale: 0, duration: 0.15 }, 9.7);

      // RPi DIN-Rail Hub activity LED flashes rapidly
      tl.to("#edgeHubActivityLed", { fill: "#10B981", duration: 0.1, repeat: 6, yoyo: true }, 8.9);

      // ==============================================================
      // PHASE 4: OFFICIAL SLIP BUILD (10.6s – 15.6s)
      // Generous 5-second display window so all weights and text are effortlessly readable
      // ==============================================================
      tl.call(() => setActiveStage(4), [], 10.6);

      // Floating Official System Export Slip unfolds into open space above truck
      tl.to(
        "#officialExportSlip",
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.65,
          ease: "power3.out",
        },
        10.7
      );

      // Live Weight Numbers breakdown lock in smoothly over 1.6s
      const weights = { gross: 0, net: 0 };
      tl.to(
        weights,
        {
          gross: 13960,
          net: 7260,
          duration: 1.6,
          ease: "power2.out",
          onUpdate: () => {
            const grossEl = containerRef.current?.querySelector("#grossWeightVal");
            const netEl = containerRef.current?.querySelector("#netWeightVal");
            if (grossEl) grossEl.textContent = `${Math.round(weights.gross).toLocaleString("en-US")} kg`;
            if (netEl) netEl.textContent = `${Math.round(weights.net).toLocaleString("en-US")} kg`;
          },
        },
        10.9
      );

      // Plate typewriter at easy reading pace: UP24AT4598
      tl.call(() => setDisplayedPlate("UP24"), [], 11.0);
      tl.call(() => setDisplayedPlate("UP24AT"), [], 11.3);
      tl.call(() => setDisplayedPlate("UP24AT4598"), [], 11.6);

      // Slide in the 5 Images Attached thumbnail strip
      tl.fromTo(
        "#slipAttachmentStrip",
        { opacity: 0, y: 8 },
        { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" },
        12.3
      );

      // Slip stays steadily on screen through 15.6s (over 3 full seconds of stable reading time!)

      // ==============================================================
      // PHASE 5: SYNC & CLEARANCE (15.6s – 19.5s)
      // ==============================================================
      tl.call(() => setActiveStage(5), [], 15.6);

      // Checkmark sweep animation across the slip: Synced to Cloud ✓
      tl.to("#slipSyncSweep", { x: 300, opacity: 0.6, duration: 0.6, ease: "power1.inOut" }, 15.7);
      tl.to("#slipSyncedBadge", { opacity: 1, scale: 1, duration: 0.3, ease: "back.out(2)" }, 15.9);

      // Traffic light switches Red -> Green
      tl.to("#exitSignalRedLight", { opacity: 0.15, duration: 0.25 }, 16.3);
      tl.to("#exitSignalGreenLight", { opacity: 1, duration: 0.25 }, 16.3);

      // Floating slip gently glides up and fades out
      tl.to(
        "#officialExportSlip",
        {
          opacity: 0,
          y: -14,
          scale: 0.96,
          duration: 0.5,
          ease: "power2.in",
        },
        16.9
      );

      tl.to("#anprSnapReticle", { opacity: 0, duration: 0.3 }, 16.9);

      // Truck accelerates smoothly off-screen with subtle rear squat & wheel-spin ease-in
      tl.to(
        "#truckSuspensionGroup",
        {
          rotation: -0.7,
          y: 1.2,
          duration: 0.45,
          ease: "power1.in",
        },
        17.1
      );

      tl.to(
        "#truckContainer",
        {
          x: 960,
          duration: 2.1,
          ease: "power2.in",
        },
        17.1
      );

      tl.to(
        ".truck-wheel",
        {
          rotation: "+=820",
          duration: 2.1,
          ease: "power2.in",
        },
        17.1
      );

      // Reset for seamless loop restart
      tl.to("#exitSignalGreenLight", { opacity: 0.15, duration: 0.2 }, 19.2);
      tl.to("#exitSignalRedLight", { opacity: 1, duration: 0.2 }, 19.2);
      tl.to("#entrySignalRedLight", { opacity: 0.15, duration: 0.2 }, 19.2);
      tl.to("#entrySignalGreenLight", { opacity: 1, duration: 0.2 }, 19.2);

      tl.to(".loadcell-glow-dot", { fill: "#A1A1AA", duration: 0.25 }, 19.2);
      tl.call(() => setDisplayedPlate(""), [], 19.3);

      tl.set("#truckContainer", { x: -360, y: 185 }, 19.5);
      tl.set("#truckSuspensionGroup", { rotation: 0, y: 0 }, 19.5);
      tl.set("#humanFigure", { x: 0, opacity: 0 }, 19.5);
    },
    { scope: containerRef }
  );

  const togglePlay = () => {
    if (!timelineRef.current) return;
    if (isPlaying) {
      timelineRef.current.pause();
      setIsPlaying(false);
    } else {
      timelineRef.current.play();
      setIsPlaying(true);
    }
  };

  const jumpToStage = (time: number, stageId: number) => {
    if (!timelineRef.current) return;
    timelineRef.current.seek(time);
    setActiveStage(stageId);
    if (!isPlaying) {
      timelineRef.current.play();
      setIsPlaying(true);
    }
  };

  const resetAnimation = () => {
    if (!timelineRef.current) return;
    timelineRef.current.restart();
    setIsPlaying(true);
    setActiveStage(1);
  };

  return (
    <div
      ref={containerRef}
      className="relative w-full rounded-[16px] border border-[#e3dacc] bg-[#f0eee6] overflow-hidden p-4 sm:p-6"
    >
      {/* Top Header / IoT Telemetry Status Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-[#e3dacc] text-xs font-mono">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-3 py-1 rounded-[6px] bg-[#faf9f5] border border-[#d1cfc5]">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10b981] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#10b981]" />
            </span>
            <span className="text-[#141413] font-bold tracking-wider">LANE 01 // UNMANNED WEIGHBRIDGE</span>
          </div>
          <span className="text-[#5e5d59] hidden sm:inline">GLUVOK JANUS™ OS v4.9</span>
        </div>

        <div className="flex items-center gap-4 text-[#5e5d59]">
          <span className="hidden md:inline flex items-center gap-1.5">
            <Cpu className="w-3.5 h-3.5 text-[#141413]" aria-hidden="true" />
            <span>EDGE HUB: <strong className="text-[#141413]">RPi-4B-GW01 (Dual ANPR)</strong></span>
          </span>
          <span className="text-[#b0aea5] hidden md:inline">/</span>
          <div className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-[6px] bg-[#faf9f5] text-[#141413] border border-[#d1cfc5] font-medium">
            <Wifi className="w-3.5 h-3.5 text-[#10b981]" aria-hidden="true" />
            <span>JANUS CLOUD SYNCED</span>
          </div>
        </div>
      </div>

      {/* ============================================================== */}
      {/* MAIN ARCHITECTURAL SKETCH STAGE (Ivory Canvas)                 */}
      {/* ============================================================== */}
      <div className="relative w-full aspect-[16/8] min-h-[380px] sm:min-h-[440px] bg-[#faf9f5] rounded-[12px] border border-[#d1cfc5] overflow-hidden select-none flex items-center justify-center">
        {/* Subtle Architectural Paper Dot Grid */}
        <div className="absolute inset-0 architectural-dot-grid opacity-70 pointer-events-none" />

        {/* Top Viewport Dual Camera Indicator */}
        <div className="absolute top-3 left-3 z-10 flex items-center gap-2">
          <span className="text-[10px] font-mono font-bold text-[#141413] px-2.5 py-1 rounded-[6px] border border-[#d1cfc5] bg-[#faf9f5] flex items-center gap-1.5">
            <Camera className="w-3 h-3 text-[#141413]" aria-hidden="true" />
            <span>DUAL CAMERAS // FRONT & REAR</span>
          </span>
          <span className="text-[10px] font-mono text-[#10b981] font-semibold px-2 py-0.5 rounded-[4px] bg-[#faf9f5] border border-[#d1cfc5]">
            60 FPS LIVE
          </span>
        </div>

        {/* Safety Zone Status Pill (Top Right) */}
        <div className="absolute top-3 right-3 z-10">
          {humanSafetyStatus === "detected" ? (
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-[6px] bg-[#faf9f5] border border-[#d97757] text-[#d97757] text-[10px] font-mono font-bold animate-pulse">
              <AlertTriangle className="w-3 h-3 text-[#d97757]" aria-hidden="true" />
              <span>PERIMETER ALERT: HUMAN DETECTED</span>
            </div>
          ) : (
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-[6px] bg-[#faf9f5] border border-[#d1cfc5] text-[#141413] text-[10px] font-mono font-medium">
              <UserCheck className="w-3 h-3 text-[#10b981]" aria-hidden="true" />
              <span>PERIMETER CLEAR · 0 HUMANS</span>
            </div>
          )}
        </div>

        {/* ============================================================ */}
        {/* THE OFFICIAL GLUVOK SYSTEM EXPORT SLIP CARD                  */}
        {/* Positioned above the truck cargo container with zero overlap */}
        {/* ============================================================ */}
        <div
          id="officialExportSlip"
          className="absolute top-4 sm:top-5 left-[39%] -translate-x-1/2 z-20 w-[92%] sm:w-[440px] p-3.5 sm:p-4 rounded-[12px] bg-[#faf9f5]/98 border border-[#141413]/20 pointer-events-none transition-all overflow-hidden"
        >
          {/* Subtle Sync Checkmark Scan Sweep Effect */}
          <div
            id="slipSyncSweep"
            className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-transparent via-[#bcd1ca]/40 to-transparent pointer-events-none"
          />

          {/* Slip Header */}
          <div className="flex items-center justify-between pb-2 mb-2 border-b border-[#e3dacc] text-xs font-mono">
            <div className="flex items-center gap-2">
              <span className="font-bold tracking-tight text-[#141413] font-sans">
                GLUVOK
              </span>
              <span className="px-2 py-0.5 rounded-[4px] bg-[#f0eee6] border border-[#d1cfc5] text-[10px] font-bold text-[#141413]">
                OFFICIAL SYSTEM EXPORT
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-medium text-[#5e5d59]">Record #3</span>
              <div
                id="slipSyncedBadge"
                className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-[4px] bg-[#141413] text-[#faf9f5] text-[10px] font-bold"
              >
                <CloudUpload className="w-2.5 h-2.5" aria-hidden="true" />
                <span>Synced to Cloud ✓</span>
              </div>
            </div>
          </div>

          {/* Live Weight Breakdown Format */}
          <div className="grid grid-cols-4 gap-2.5 items-center py-0.5">
            {/* 1. Vehicle Plate */}
            <div className="flex flex-col min-w-0">
              <span className="text-[9px] font-mono text-[#5e5d59] uppercase tracking-wider flex items-center gap-0.5">
                <Eye className="w-2.5 h-2.5 text-[#5e5d59] shrink-0" aria-hidden="true" />
                Vehicle
              </span>
              <span className="text-xs sm:text-sm font-mono font-bold text-[#141413] tracking-wider truncate">
                {displayedPlate || "Scanning..."}
              </span>
            </div>

            {/* 2. Gross Weight */}
            <div className="flex flex-col min-w-0">
              <span className="text-[9px] font-mono text-[#5e5d59] uppercase tracking-wider">
                Gross
              </span>
              <span
                id="grossWeightVal"
                className="text-xs sm:text-sm font-mono font-bold text-[#3d3d3a] truncate tabular-nums"
              >
                0 kg
              </span>
            </div>

            {/* 3. Tare Weight */}
            <div className="flex flex-col min-w-0">
              <span className="text-[9px] font-mono text-[#5e5d59] uppercase tracking-wider">
                Tare
              </span>
              <span
                id="tareWeightVal"
                className="text-xs sm:text-sm font-mono font-bold text-[#5e5d59] truncate tabular-nums"
              >
                6,700 kg
              </span>
            </div>

            {/* 4. Net Weight */}
            <div className="flex flex-col items-end justify-center min-w-0">
              <span className="text-[9px] font-mono text-[#141413] uppercase tracking-wider font-bold">
                Net Weight
              </span>
              <span
                id="netWeightVal"
                className="text-xs sm:text-sm font-mono font-black text-[#141413] bg-[#f0eee6] px-2 py-0.5 rounded-[4px] border border-[#d1cfc5] tabular-nums"
              >
                0 kg
              </span>
            </div>
          </div>

          {/* Attached Scans Strip: 5 images attached */}
          <div
            id="slipAttachmentStrip"
            className="mt-2.5 pt-2 border-t border-[#e3dacc] flex items-center justify-between text-[10px] font-mono text-[#5e5d59]"
          >
            <div className="flex items-center gap-1.5">
              <FileCheck2 className="w-3 h-3 text-[#141413]" aria-hidden="true" />
              <span className="font-semibold text-[#141413]">5 images attached:</span>
              <span className="text-[#87867f] hidden sm:inline">(Front·Rear·Cab·Axle·Doc)</span>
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
                  className="w-4.5 h-4 rounded-[3px] bg-[#faf9f5] border border-[#d1cfc5] flex items-center justify-center text-[7.5px] font-bold text-[#141413]"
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
          className="w-full h-full object-contain"
          preserveAspectRatio="xMidYMid meet"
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
              <stop offset="35%" stopColor="#10B981" stopOpacity="0.3" />
              <stop offset="85%" stopColor="#10B981" stopOpacity="0.1" />
              <stop offset="100%" stopColor="#10B981" stopOpacity="0.0" />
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
                    fill="#10B981"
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
              <text x="6" y="9.5" fill="#10B981" fontSize="4.5" fontWeight="bold" fontFamily="monospace">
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
              <circle id="entrySignalRedLight" cx="2" cy="8" r="4.2" fill="#EF4444" opacity="0.15" />
              <circle id="entrySignalGreenLight" cx="2" cy="23" r="4.2" fill="#10B981" opacity="1" />
            </g>

            {/* Exit Signal */}
            <g transform="translate(782, 275)">
              <rect x="0" y="0" width="4" height="78" fill="#18181B" />
              <rect x="-6" y="0" width="16" height="32" rx="3" fill="#FFFFFF" stroke="#18181B" strokeWidth="2" />
              <circle id="exitSignalRedLight" cx="2" cy="8" r="4.2" fill="#EF4444" opacity="1" />
              <circle id="exitSignalGreenLight" cx="2" cy="23" r="4.2" fill="#10B981" opacity="0.15" />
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
                UP24AT4598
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
                  stroke="#EF4444"
                  strokeWidth="1.8"
                  strokeDasharray="4 2"
                />
                {/* Precise Corner Reticle Brackets */}
                <path d="M-5 9 L-5 0 L4 0" fill="none" stroke="#EF4444" strokeWidth="2.4" strokeLinecap="round" />
                <path d="M19 0 L28 0 L28 9" fill="none" stroke="#EF4444" strokeWidth="2.4" strokeLinecap="round" />
                <path d="M-5 49 L-5 58 L4 58" fill="none" stroke="#EF4444" strokeWidth="2.4" strokeLinecap="round" />
                <path d="M19 58 L28 58 L28 49" fill="none" stroke="#EF4444" strokeWidth="2.4" strokeLinecap="round" />

                {/* Status Pill Badge Above Person */}
                <rect x="-18" y="-13" width="60" height="9" rx="2.5" fill="#EF4444" />
                <text x="12" y="-7.2" fill="#FFFFFF" fontSize="4" fontWeight="bold" textAnchor="middle" fontFamily="monospace">
                  HUMAN DETECTED • HOLD
                </text>
                <text x="12" y="-1.5" fill="#FECA28" fontSize="2.8" fontWeight="bold" textAnchor="middle" fontFamily="monospace">
                  ZONE #01 · CONFIDENCE 99.2%
                </text>
              </g>

              {/* Green Zone Clear Badge */}
              <g id="safetyClearBadge" opacity="0" transform="translate(12, -4)">
                <rect x="-26" y="0" width="52" height="9" rx="2.5" fill="#10B981" />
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
              <rect x="-8" y="-6" width="16" height="12" rx="1.5" fill="#FFFFFF" stroke="#10B981" strokeWidth="1.5" />
              <rect x="-6" y="-4" width="12" height="8" fill="#DCFCE7" />
              <circle cx="0" cy="0" r="2" fill="#10B981" />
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
            <Truck plateNumber="UP24AT4598" />
          </g>
        </svg>

        {/* Current Sequence Stage Tag (Bottom Left) */}
        <div className="absolute bottom-3 left-3 z-10 flex items-center gap-2 px-3 py-1.5 rounded-[6px] bg-[#faf9f5] border border-[#d1cfc5] text-xs font-mono">
          <Layers className="w-3.5 h-3.5 text-[#141413]" aria-hidden="true" />
          <span className="text-[#5e5d59]">
            PHASE:{" "}
            <strong className="text-[#141413]">
              {stages.find((s) => s.id === activeStage)?.name || "1. Arrival & Load Cells"}
            </strong>
          </span>
        </div>
      </div>

      {/* ============================================================== */}
      {/* INTERACTIVE PLAYBACK & MASTER STAGE SCRUBBER CONTROLS          */}
      {/* ============================================================== */}
      <div className="mt-4 pt-4 border-t border-[#e3dacc] flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
        {/* Play/Pause & Reset */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={togglePlay}
            aria-label={isPlaying ? "Pause weighbridge animation" : "Play weighbridge animation"}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-[8px] bg-[#141413] text-[#faf9f5] hover:opacity-90 transition-opacity cursor-pointer font-serif font-semibold focus-visible:ring-2 focus-visible:ring-[#141413]"
          >
            {isPlaying ? (
              <>
                <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                <span>PAUSE</span>
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5" aria-hidden="true" />
                <span>PLAY</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={resetAnimation}
            aria-label="Restart weighbridge animation from beginning"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-[8px] bg-[#faf9f5] text-[#141413] hover:bg-[#e8e6dc] border border-[#d1cfc5] font-serif transition-colors cursor-pointer focus-visible:ring-2 focus-visible:ring-[#141413]"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>RESTART</span>
          </button>
        </div>

        {/* Stage Selector Pills */}
        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Animation Stage Selector">
          {stages.map((stg) => (
            <button
              type="button"
              key={stg.id}
              onClick={() => jumpToStage(stg.time, stg.id)}
              aria-current={activeStage === stg.id ? "step" : undefined}
              className={`px-2.5 py-1 rounded-[6px] text-[11px] font-mono transition-all cursor-pointer focus-visible:ring-2 focus-visible:ring-[#141413] ${
                activeStage === stg.id
                  ? "bg-[#141413] text-[#faf9f5] font-bold"
                  : "bg-[#faf9f5] text-[#5e5d59] hover:text-[#141413] border border-[#d1cfc5]"
              }`}
            >
              {stg.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
