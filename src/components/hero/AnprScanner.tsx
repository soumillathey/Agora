import React from "react";

interface AnprScannerProps {
  plateNumber?: string;
  confidence?: string;
}

export const AnprScanner: React.FC<AnprScannerProps> = ({
  plateNumber = "HR 38 AB 4821",
  confidence = "99.8%",
}) => {
  return (
    <g id="anprSystem" className="anpr-scanner select-none">
      {/* ============================================================== */}
      {/* 1. OVERHEAD CANTILEVER GANTRY (Elevated: NO COLLISION)         */}
      {/* Mast base at x = 790, column at x = 800, arm at y = 110       */}
      {/* ============================================================== */}
      {/* Concrete Foundation Footing */}
      <rect x="780" y="465" width="40" height="15" rx="2" fill="#DDD9CE" stroke="#CBD5E1" strokeWidth="1.2" />
      <circle cx="790" cy="472" r="2" fill="#94A3B8" />
      <circle cx="810" cy="472" r="2" fill="#94A3B8" />

      {/* Main Vertical Structural Steel Mast */}
      <rect x="792" y="100" width="16" height="365" fill="#3A3834" stroke="#1E293B" strokeWidth="1.2" />
      <line x1="796" y1="100" x2="796" y2="465" stroke="#1E293B" strokeWidth="2" />
      <line x1="804" y1="100" x2="804" y2="465" stroke="#1E293B" strokeWidth="2" />

      {/* OSHA Safety Hazard Striping on Lower Mast */}
      <g transform="translate(793, 410)">
        <rect x="0" y="0" width="14" height="45" fill="#FBBF24" />
        {[0, 10, 20, 30, 40].map((y) => (
          <polygon key={`mast-hzd-${y}`} points={`0,${y} 14,${y + 8} 14,${y + 14} 0,${y + 6}`} fill="#0F172A" />
        ))}
      </g>

      {/* Overhead Cantilever Arm (Reaching left 120px above truck cab) */}
      <path
        d="M792 115 L675 125 L675 133 L792 127 Z"
        fill="#475569"
        stroke="#3A3834"
        strokeWidth="1.2"
      />
      <line x1="792" y1="150" x2="700" y2="132" stroke="#3A3834" strokeWidth="2.5" />

      {/* Overhead Inspection Floodlight */}
      <g id="gantryFloodlight" transform="translate(720, 122)">
        <rect x="0" y="0" width="14" height="8" rx="1.5" fill="#1E293B" stroke="#475569" strokeWidth="1" />
        <polygon points="1,8 13,8 24,140 -10,140" fill="url(#floodlightBeamGradLight)" opacity="0.25" />
      </g>

      {/* ============================================================== */}
      {/* 2. INDUSTRIAL TELEPHOTO ANPR CAMERA (High above at y = 125)    */}
      {/* Aiming down-left to truck plate at (644, 414)                  */}
      {/* ============================================================== */}
      <g id="anprCameraUnit" transform="translate(660, 122)">
        {/* Weather Hood Sunshield */}
        <path
          d="M0 6 L32 0 L30 16 L-2 22 Z"
          fill="#1E293B"
          stroke="#475569"
          strokeWidth="1"
          transform="rotate(28 16 11)"
        />

        {/* Camera Main Body */}
        <rect
          x="4"
          y="5"
          width="28"
          height="14"
          rx="2"
          fill="#F0EDE5"
          stroke="#CBD5E1"
          strokeWidth="1.2"
          transform="rotate(28 16 11)"
        />

        {/* Telephoto Lens Bezel */}
        <rect
          x="-2"
          y="6"
          width="7"
          height="12"
          rx="1"
          fill="#0F172A"
          stroke="#3A3834"
          strokeWidth="1"
          transform="rotate(28 16 11)"
        />

        <circle cx="1.5" cy="12" r="3.5" fill="#022C22" stroke="#00C853" strokeWidth="1.2" />
        <circle cx="1" cy="11.5" r="1.2" fill="#00C853" />

        {/* Status LEDs */}
        <circle cx="20" cy="7" r="1.2" fill="#5E7F4A" />
        <circle id="anprTriggerLed" cx="25" cy="8" r="1.5" fill="#00C853" className="camera-trigger-led" />
      </g>

      {/* ============================================================== */}
      {/* 3. VOLUMETRIC LASER SCANNING BEAM                              */}
      {/* Projects from lens (662, 135) down to front bumper (644, 414)  */}
      {/* ============================================================== */}
      <g id="anprScanCone" className="anpr-scan-cone" opacity="0">
        <polygon
          points="662,135 628,405 664,420 665,138"
          fill="url(#anprFrustumGradLight)"
          opacity="0.45"
        />
        <line x1="662" y1="135" x2="628" y2="405" stroke="#00C853" strokeWidth="1" strokeDasharray="4 2" opacity="0.8" />
        <line x1="665" y1="138" x2="664" y2="420" stroke="#00C853" strokeWidth="1" strokeDasharray="4 2" opacity="0.8" />

        {/* High-Intensity Horizontal Laser Line */}
        <line
          id="anprLaserLine"
          x1="630"
          y1="414"
          x2="662"
          y2="414"
          stroke="#00C853"
          strokeWidth="3"
          filter="url(#laserGlowLight)"
        />
      </g>

      {/* ============================================================== */}
      {/* 4. COMPUTER VISION TARGET RETICLES OVER LICENSE PLATE          */}
      {/* Centered exactly over the front plate at (644, 414)            */}
      {/* ============================================================== */}
      <g id="anprCvBox" className="anpr-cv-box" opacity="0">
        <rect
          x="631"
          y="406"
          width="28"
          height="16"
          fill="rgba(0, 200, 83, 0.12)"
          stroke="#00C853"
          strokeWidth="1.2"
          strokeDasharray="3 3"
        />

        <path d="M628 411 L628 404 L635 404" fill="none" stroke="#00C853" strokeWidth="2" strokeLinecap="square" />
        <path d="M654 404 L661 404 L661 411" fill="none" stroke="#00C853" strokeWidth="2" strokeLinecap="square" />
        <path d="M628 417 L628 424 L635 424" fill="none" stroke="#00C853" strokeWidth="2" strokeLinecap="square" />
        <path d="M654 424 L661 424 L661 417" fill="none" stroke="#00C853" strokeWidth="2" strokeLinecap="square" />

        <rect x="633" y="397" width="24" height="7.5" rx="1.5" fill="#00C853" />
        <text x="645" y="402.5" fill="#FFFFFF" fontSize="4.2" fontWeight="900" textAnchor="middle" fontFamily="monospace">
          CV // LOCK
        </text>
      </g>

      {/* ============================================================== */}
      {/* 5. CRISP LIGHT-THEME TELEMETRY HUD CARD (In Open Sky Zone)     */}
      {/* Positioned at x = 400, y = 45 (Spacious, Zero Overlap)         */}
      {/* ============================================================== */}
      <g id="anprHudPanel" className="anpr-hud-panel" opacity="0">
        <path
          d="M660 130 L630 85 L590 85"
          fill="none"
          stroke="#00C853"
          strokeWidth="1.2"
          strokeDasharray="3 2"
          opacity="0.8"
        />
        <circle cx="660" cy="130" r="2.5" fill="#00C853" />
        <circle cx="590" cy="85" r="2.5" fill="#00C853" />

        <g transform="translate(390, 45)">
          <rect x="0" y="0" width="195" height="74" rx="8" fill="#0F172A" opacity="0.08" filter="url(#hudCardShadow)" />

          <rect
            x="0"
            y="0"
            width="195"
            height="74"
            rx="8"
            fill="#FFFFFF"
            stroke="#DDD9CE"
            strokeWidth="1.2"
          />

          <rect x="0" y="0" width="195" height="20" rx="8" fill="#F0EDE5" />
          <line x1="0" y1="20" x2="195" y2="20" stroke="#DDD9CE" strokeWidth="1" />
          <circle cx="10" cy="10" r="3" fill="#00C853" />
          <text x="18" y="13.5" fill="#0F172A" fontSize="7.8" fontWeight="800" letterSpacing="0.8" fontFamily="sans-serif">
            ANPR OPTICAL VISION
          </text>
          <rect x="140" y="4" width="48" height="12" rx="3" fill="#ECFDF5" stroke="#A7F3D0" strokeWidth="0.8" />
          <text x="164" y="12.5" fill="#047857" fontSize="6.8" fontWeight="bold" textAnchor="middle" fontFamily="monospace">
            {confidence}
          </text>

          <g transform="translate(10, 25)">
            <rect x="0" y="0" width="114" height="23" rx="3" fill="#0F172A" stroke="#3A3834" strokeWidth="1" />
            <rect x="1" y="1" width="112" height="21" rx="2" fill="#FFFFFF" />

            <rect x="1" y="1" width="15" height="21" rx="2" fill="#1E3A8A" />
            <circle cx="8.5" cy="6" r="1.6" fill="#FBBF24" />
            <text x="8.5" y="15.5" fill="#FFFFFF" fontSize="5.8" fontWeight="900" textAnchor="middle" fontFamily="sans-serif">
              IND
            </text>

            <text x="20" y="16.5" fill="#0F172A" fontSize="12" fontWeight="900" letterSpacing="1.6" fontFamily="monospace">
              {plateNumber}
            </text>
          </g>

          <g transform="translate(132, 26)">
            <text fill="#6B6862" fontSize="5.5" fontFamily="sans-serif">
              VEHICLE TYPE:
            </text>
            <text y="9" fill="#0F172A" fontSize="7" fontWeight="bold" fontFamily="sans-serif">
              10W TIPPER
            </text>
            <text y="17" fill="#6B6862" fontSize="5.2" fontFamily="monospace">
              AXLE: TANDEM 3
            </text>
          </g>

          <rect x="0" y="54" width="195" height="20" rx="0" fill="#F0EDE5" />
          <circle cx="10" cy="64" r="2.2" fill="#00C853" />
          <text x="17" y="67" fill="#047857" fontSize="6.5" fontWeight="bold" letterSpacing="0.6" fontFamily="monospace">
            STATUS: VEHICLE DETECTED & VERIFIED
          </text>
        </g>
      </g>
    </g>
  );
};
