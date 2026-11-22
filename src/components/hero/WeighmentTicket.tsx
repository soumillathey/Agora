import React from "react";

interface WeighmentTicketProps {
  plateNumber?: string;
  grossWeight?: string;
  tareWeight?: string;
  netWeight?: string;
  ticketNumber?: string;
}

export const WeighmentTicket: React.FC<WeighmentTicketProps> = ({
  plateNumber = "HR 38 AB 4821",
  grossWeight = "32,450 KG",
  tareWeight = "11,200 KG",
  netWeight = "21,250 KG",
  ticketNumber = "GW-88419",
}) => {
  return (
    <g
      id="weighmentTicketCard"
      className="weighment-ticket select-none"
      opacity="0"
      transform="translate(80, 45)"
    >
      {/* Soft Drop Shadow */}
      <rect x="0" y="0" width="210" height="138" rx="8" fill="#0F172A" opacity="0.08" filter="url(#hudCardShadow)" />

      {/* Pure White Surface */}
      <rect
        x="0"
        y="0"
        width="210"
        height="138"
        rx="8"
        fill="#FFFFFF"
        stroke="#E2E8F0"
        strokeWidth="1.2"
      />

      {/* Top Header */}
      <rect x="0" y="0" width="210" height="20" rx="8" fill="#F8FAFC" />
      <line x1="0" y1="20" x2="210" y2="20" stroke="#E2E8F0" strokeWidth="1" />

      {/* Header Info */}
      <circle cx="10" cy="10" r="3" fill="#00C853" />
      <text x="18" y="13.5" fill="#0F172A" fontSize="7.5" fontWeight="800" letterSpacing="0.8" fontFamily="sans-serif">
        DIGITAL WEIGHMENT RECORD
      </text>
      <text x="200" y="13.5" fill="#047857" fontSize="7" fontWeight="bold" textAnchor="end" fontFamily="monospace">
        #{ticketNumber}
      </text>

      {/* Scanning Shimmer Laser Line */}
      <line
        id="ticketScanLine"
        x1="2"
        y1="21"
        x2="208"
        y2="21"
        stroke="#00C853"
        strokeWidth="2.5"
        opacity="0"
        filter="url(#laserGlowLight)"
      />

      {/* Row 1: Vehicle Plate */}
      <g transform="translate(12, 34)">
        <text fill="#64748B" fontSize="5.8" fontFamily="sans-serif">
          VEHICLE REGISTRATION:
        </text>
        <text y="11" fill="#0F172A" fontSize="10.5" fontWeight="900" letterSpacing="1" fontFamily="monospace">
          {plateNumber}
        </text>
      </g>

      {/* Row 2: Weight Metrics Grid */}
      <g transform="translate(12, 62)">
        <g>
          <text fill="#64748B" fontSize="5.2" fontFamily="sans-serif">
            GROSS WT
          </text>
          <text y="9.5" fill="#047857" fontSize="9" fontWeight="bold" fontFamily="monospace">
            {grossWeight}
          </text>
        </g>
        <g transform="translate(65, 0)">
          <text fill="#64748B" fontSize="5.2" fontFamily="sans-serif">
            TARE WT
          </text>
          <text y="9.5" fill="#334155" fontSize="9" fontWeight="bold" fontFamily="monospace">
            {tareWeight}
          </text>
        </g>
        <g transform="translate(130, 0)">
          <text fill="#64748B" fontSize="5.2" fontFamily="sans-serif">
            NET WT
          </text>
          <text y="9.5" fill="#0284C7" fontSize="9" fontWeight="bold" fontFamily="monospace">
            {netWeight}
          </text>
        </g>
      </g>

      <line x1="12" y1="84" x2="198" y2="84" stroke="#F1F5F9" strokeWidth="1.2" strokeDasharray="3 2" />

      {/* Row 3: Timestamp & Edge Node */}
      <g transform="translate(12, 95)">
        <text fill="#64748B" fontSize="5.2" fontFamily="sans-serif">
          TIMESTAMP:
        </text>
        <text x="44" y="0" fill="#0F172A" fontSize="5.8" fontWeight="bold" fontFamily="monospace">
          22-NOV-2026 14:32:08 IST
        </text>

        <text y="10" fill="#64748B" fontSize="5.2" fontFamily="sans-serif">
          EDGE NODE:
        </text>
        <text x="44" y="10" fill="#047857" fontSize="5.8" fontWeight="bold" fontFamily="monospace">
          RPi-4B // GW-NODE-01
        </text>
      </g>

      {/* Footer Status Banner & Barcode */}
      <g transform="translate(12, 116)">
        <rect
          id="ticketStatusPill"
          x="0"
          y="0"
          width="125"
          height="14"
          rx="3"
          fill="#ECFDF5"
          stroke="#A7F3D0"
          strokeWidth="0.8"
        />
        <circle id="ticketStatusLed" cx="6" cy="7" r="2" fill="#00C853" />
        <text
          id="ticketStatusText"
          x="12"
          y="10"
          fill="#047857"
          fontSize="5.8"
          fontWeight="bold"
          letterSpacing="0.4"
          fontFamily="monospace"
        >
          STATUS: PROCESSED & VERIFIED
        </text>

        {/* Digital Barcode */}
        <g transform="translate(135, 0)">
          {[0, 3, 5, 8, 12, 14, 18, 22, 25, 29, 32, 36, 40, 44, 48, 52].map((bx, i) => (
            <line
              key={`bar-${i}`}
              x1={bx}
              y1="0"
              x2={bx}
              y2="14"
              stroke="#64748B"
              strokeWidth={i % 3 === 0 ? 1.8 : 0.9}
            />
          ))}
        </g>
      </g>
    </g>
  );
};
