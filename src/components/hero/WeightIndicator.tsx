import React from "react";

interface WeightIndicatorProps {
  currentWeight?: number;
  isStable?: boolean;
}

export const WeightIndicator: React.FC<WeightIndicatorProps> = () => {
  return (
    <g id="weightIndicatorTerminal" className="weight-terminal select-none" transform="translate(935, 235)">
      {/* Industrial Pedestal Mount Pole & Foundation Conduit */}
      <rect x="85" y="155" width="12" height="115" fill="#334155" stroke="#1E293B" strokeWidth="1.2" />
      <rect x="74" y="260" width="34" height="10" rx="2" fill="#E2E8F0" stroke="#CBD5E1" strokeWidth="1" />
      <path d="M91 245 C91 265, -30 265, -75 265" fill="none" stroke="#64748B" strokeWidth="2.5" />

      {/* TERMINAL HOUSING (Precision Brushed Aluminum / Stainless Steel IP69K) */}
      <rect x="4" y="4" width="170" height="152" rx="8" fill="#0F172A" opacity="0.08" filter="url(#hudCardShadow)" />

      {/* Main Chassis Body */}
      <rect
        x="2"
        y="2"
        width="170"
        height="152"
        rx="8"
        fill="#FFFFFF"
        stroke="#E2E8F0"
        strokeWidth="1.5"
      />

      {/* Brushed Bezel Border */}
      <rect
        x="8"
        y="8"
        width="158"
        height="140"
        rx="6"
        fill="#F8FAFC"
        stroke="#CBD5E1"
        strokeWidth="1"
      />

      {/* Stainless Steel Hex Head Corner Fasteners */}
      {[
        [12, 12],
        [162, 12],
        [12, 144],
        [162, 144],
      ].map(([bx, by], idx) => (
        <circle key={`hex-${idx}`} cx={bx} cy={by} r="2" fill="#94A3B8" stroke="#475569" strokeWidth="0.8" />
      ))}

      {/* Brand Header */}
      <text x="20" y="22" fill="#0F172A" fontSize="8" fontWeight="800" letterSpacing="1" fontFamily="sans-serif">
        GLUVOK
      </text>
      <text x="63" y="22" fill="#00C853" fontSize="6.8" fontWeight="bold" fontFamily="monospace">
        IND-9000 SMART INDICATOR
      </text>
      <line x1="16" y1="26" x2="158" y2="26" stroke="#E2E8F0" strokeWidth="1" />

      {/* HIGH-CONTRAST DIGITAL DISPLAY WINDOW */}
      <rect
        x="16"
        y="32"
        width="142"
        height="60"
        rx="4"
        fill="#0A140E"
        stroke="#1E3A27"
        strokeWidth="1.5"
      />

      {/* 88888 7-Segment Ghosting */}
      <text
        x="124"
        y="72"
        fill="#122B1B"
        fontSize="32"
        fontWeight="bold"
        textAnchor="end"
        fontFamily="monospace"
        letterSpacing="2"
      >
        88888
      </text>

      {/* LIVE NUMERIC DIGITAL WEIGHT VALUE */}
      <text
        id="digitalWeightValue"
        x="124"
        y="72"
        fill="#00FF66"
        fontSize="32"
        fontWeight="bold"
        textAnchor="end"
        fontFamily="monospace"
        letterSpacing="2"
        filter="url(#numberGlowLight)"
        className="weight-display-digits font-mono-tech"
      >
        00,000
      </text>

      {/* Unit Indicator */}
      <text x="131" y="58" fill="#00FF66" fontSize="11" fontWeight="900" fontFamily="sans-serif">
        KG
      </text>
      <text x="131" y="70" fill="#6EE7B7" fontSize="6" fontWeight="bold" fontFamily="monospace">
        GROSS
      </text>

      {/* STATUS ANNUNCIATORS BAR */}
      <g transform="translate(20, 80)">
        <rect id="annuncZero" x="0" y="0" width="20" height="7.5" rx="1" fill="#071A0E" stroke="#10361C" strokeWidth="0.8" />
        <text x="10" y="5.5" fill="#3B7D50" fontSize="5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">
          ZERO
        </text>

        <g id="annuncMotion">
          <rect x="24" y="0" width="26" height="7.5" rx="1" fill="#071A0E" stroke="#10361C" strokeWidth="0.8" />
          <circle cx="28" cy="3.8" r="1.2" fill="#3B7D50" />
          <text x="38" y="5.5" fill="#3B7D50" fontSize="5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">
            MOTION
          </text>
        </g>

        <g id="annuncStable" className="annunc-stable">
          <rect
            id="annuncStableBg"
            x="54"
            y="0"
            width="32"
            height="7.5"
            rx="1"
            fill="#071A0E"
            stroke="#10361C"
            strokeWidth="0.8"
          />
          <circle id="annuncStableLed" cx="60" cy="3.8" r="1.5" fill="#174D26" />
          <text
            id="annuncStableText"
            x="71"
            y="5.5"
            fill="#3B7D50"
            fontSize="5"
            fontWeight="bold"
            textAnchor="middle"
            fontFamily="monospace"
          >
            STABLE
          </text>
        </g>

        <rect x="90" y="0" width="18" height="7.5" rx="1" fill="#071A0E" stroke="#10361C" strokeWidth="0.8" />
        <text x="99" y="5.5" fill="#3B7D50" fontSize="5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">
          NET
        </text>

        <rect x="112" y="0" width="22" height="7.5" rx="1" fill="#071A0E" stroke="#10361C" strokeWidth="0.8" />
        <text x="123" y="5.5" fill="#3B7D50" fontSize="5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">
          e=10kg
        </text>
      </g>

      {/* SECONDARY INFO DISPLAY (Tare & Net Strip) */}
      <g transform="translate(16, 98)">
        <rect x="0" y="0" width="142" height="18" rx="3" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1" />
        <text x="8" y="12" fill="#64748B" fontSize="6" fontFamily="monospace">
          TARE: <tspan fill="#0F172A" fontWeight="bold">11,200 KG</tspan>
        </text>
        <line x1="68" y1="3" x2="68" y2="15" stroke="#E2E8F0" strokeWidth="1" />
        <text x="74" y="12" fill="#64748B" fontSize="6" fontFamily="monospace">
          NET: <tspan fill="#047857" fontWeight="bold">21,250 KG</tspan>
        </text>
      </g>

      {/* TACTILE HARDWARE BUTTONS & CALIBRATION SEALS */}
      <g transform="translate(18, 122)">
        <rect x="0" y="0" width="20" height="13" rx="2" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="0.8" />
        <text x="10" y="9" fill="#0F172A" fontSize="5.2" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">
          ZERO
        </text>

        <rect x="24" y="0" width="20" height="13" rx="2" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="0.8" />
        <text x="34" y="9" fill="#0F172A" fontSize="5.2" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">
          TARE
        </text>

        <rect x="48" y="0" width="20" height="13" rx="2" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="0.8" />
        <text x="58" y="9" fill="#0F172A" fontSize="5.2" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">
          PRINT
        </text>

        <rect x="72" y="0" width="24" height="13" rx="2" fill="#ECFDF5" stroke="#A7F3D0" strokeWidth="0.8" />
        <text x="84" y="9" fill="#047857" fontSize="5.2" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">
          JANUS
        </text>

        <g transform="translate(108, 0)">
          <circle cx="12" cy="6.5" r="5.5" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="0.8" strokeDasharray="1.5 1" />
          <text x="12" y="8.5" fill="#B45309" fontSize="4.2" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">
            STAMP
          </text>
        </g>
      </g>
    </g>
  );
};
