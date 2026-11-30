import React from "react";

export const JanusCloud: React.FC = () => {
  return (
    <g id="janusCloudSystem" className="janus-cloud select-none">
      {/* ============================================================== */}
      {/* 1. PERIMETER TELEMETRY CONDUIT (Runs along top perimeter)      */}
      {/* ============================================================== */}
      <path
        d="M210 405 C210 180, 500 50, 990 75"
        fill="none"
        stroke="#00C853"
        strokeWidth="4"
        strokeOpacity="0.15"
      />

      <path
        id="janusDataPath"
        d="M210 405 C210 180, 500 50, 990 75"
        fill="none"
        stroke="#CBD5E1"
        strokeWidth="2.2"
      />

      <path
        id="janusPulsePath"
        d="M210 405 C210 180, 500 50, 990 75"
        fill="none"
        stroke="#00C853"
        strokeWidth="2"
        strokeDasharray="6 12"
        opacity="0.6"
      />

      {/* GLOWING DATA PACKETS */}
      <g id="janusPacketsGroup" opacity="0">
        <g id="packet1" className="data-packet">
          <circle cx="0" cy="0" r="5" fill="#00C853" opacity="0.4" />
          <circle cx="0" cy="0" r="3.5" fill="#00C853" />
          <circle cx="0" cy="0" r="1.5" fill="#FFFFFF" />
        </g>
        <g id="packet2" className="data-packet">
          <circle cx="0" cy="0" r="5" fill="#00C853" opacity="0.4" />
          <circle cx="0" cy="0" r="3.5" fill="#00C853" />
          <circle cx="0" cy="0" r="1.5" fill="#FFFFFF" />
        </g>
        <g id="packet3" className="data-packet">
          <circle cx="0" cy="0" r="5" fill="#00C853" opacity="0.4" />
          <circle cx="0" cy="0" r="3.5" fill="#00C853" />
          <circle cx="0" cy="0" r="1.5" fill="#FFFFFF" />
        </g>
      </g>

      {/* ============================================================== */}
      {/* 2. JANUS CLOUD ARCHITECTURE HUB (Top Right)                    */}
      {/* ============================================================== */}
      <g id="janusHub" transform="translate(1010, 75)">
        <circle id="janusGlowCircle" cx="0" cy="0" r="55" fill="#00C853" opacity="0.08" />

        <circle
          id="janusOrbitOuter"
          cx="0"
          cy="0"
          r="42"
          fill="none"
          stroke="#E2E8F0"
          strokeWidth="1.2"
          strokeDasharray="6 6"
        />
        <circle
          id="janusOrbitInner"
          cx="0"
          cy="0"
          r="32"
          fill="none"
          stroke="#00C853"
          strokeWidth="1.2"
          strokeDasharray="4 4"
          opacity="0.6"
        />

        <circle id="janusRipple1" cx="0" cy="0" r="24" fill="none" stroke="#00C853" strokeWidth="2" opacity="0" />
        <circle id="janusRipple2" cx="0" cy="0" r="24" fill="none" stroke="#00C853" strokeWidth="1.5" opacity="0" />

        <circle cx="0" cy="0" r="25" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.8" filter="url(#hudCardShadow)" />

        <path
          d="M-12 4 C-16 4, -17 -2, -13 -5 C-14 -11, -5 -15, -1 -11 C2 -16, 12 -15, 14 -8 C18 -7, 18 2, 13 4 Z"
          fill="#ECFDF5"
          stroke="#00C853"
          strokeWidth="1.5"
        />

        <g transform="translate(0, -3)">
          <ellipse cx="0" cy="-3" rx="6" ry="2" fill="#00C853" />
          <path d="M-6 1 C-6 2.4, 6 2.4, 6 1 L6 3 C6 4.4, -6 4.4, -6 3 Z" fill="#059669" />
          <path d="M-6 5 C-6 6.4, 6 6.4, 6 5 L6 7 C6 8.4, -6 8.4, -6 7 Z" fill="#047857" />
        </g>

        {[0, 90, 180, 270].map((deg) => (
          <g key={`sat-${deg}`} transform={`rotate(${deg}) translate(32, 0)`}>
            <circle cx="0" cy="0" r="2.5" fill="#FFFFFF" stroke="#00C853" strokeWidth="1" />
            <circle cx="0" cy="0" r="1" fill="#00C853" />
          </g>
        ))}

        <g transform="translate(0, 34)">
          <rect
            x="-40"
            y="0"
            width="80"
            height="18"
            rx="4"
            fill="#FFFFFF"
            stroke="#E2E8F0"
            strokeWidth="1"
          />
          <text x="0" y="12" fill="#0F172A" fontSize="9" fontWeight="900" letterSpacing="2" textAnchor="middle" fontFamily="sans-serif">
            GLUVOK
          </text>
          <text x="0" y="22" fill="#64748B" fontSize="5.5" fontWeight="bold" letterSpacing="1" textAnchor="middle" fontFamily="monospace">
            CLOUD ENGINE
          </text>
        </g>
      </g>

      {/* ============================================================== */}
      {/* 3. CONFIRMATION POP-UP BADGE                                   */}
      {/* ============================================================== */}
      <g
        id="janusSuccessBadge"
        className="janus-success-badge"
        opacity="0"
        transform="translate(870, 135)"
      >
        <rect x="0" y="0" width="215" height="64" rx="8" fill="#0F172A" opacity="0.08" filter="url(#hudCardShadow)" />
        <rect
          x="0"
          y="0"
          width="215"
          height="64"
          rx="8"
          fill="#FFFFFF"
          stroke="#A7F3D0"
          strokeWidth="1.2"
        />

        <rect x="0" y="0" width="215" height="3.5" rx="1" fill="#00C853" />

        <g transform="translate(24, 32)">
          <circle cx="0" cy="0" r="12" fill="#ECFDF5" stroke="#00C853" strokeWidth="1.5" />
          <path
            d="M-5 0 L-2 3.5 L5 -4"
            fill="none"
            stroke="#00C853"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>

        <g transform="translate(46, 21)">
          <text fill="#047857" fontSize="9.5" fontWeight="900" letterSpacing="1" fontFamily="sans-serif">
            CLOUD SYNCHRONIZED
          </text>
          <text y="14" fill="#0F172A" fontSize="7.8" fontWeight="bold" fontFamily="sans-serif">
            RECORD SAVED // #GW-88419
          </text>
          <text y="24" fill="#64748B" fontSize="6.2" fontFamily="monospace">
            ERP DATABASE COMMITTED • ZERO LATENCY
          </text>
        </g>

        <circle cx="202" cy="15" r="2.5" fill="#00C853" />
      </g>
    </g>
  );
};
