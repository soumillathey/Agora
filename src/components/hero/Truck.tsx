import React from "react";

interface TruckProps {
  plateNumber?: string;
}

/**
 * Hand-Drawn Sketch Truck (Faithfully matched to reference illustration).
 * - Charcoal sketch outlines with authentic hand-drawn / crayon jitter
 * - Pure white cab with door contour and door handle
 * - Pastel sky-blue windshield with interior sketch reflection line
 * - Open rack body with a toggleable cargo load (#truckLoad)
 * - Taupe / warm grey chassis beam
 * - Two sketch wheels with rotation markers
 * - Front bumper license plate (from plateNumber)
 * - Rear commercial fleet plate marker
 * - Supports GSAP physics suspension pitch (cab tilt on braking)
 */
export const Truck: React.FC<TruckProps> = ({ plateNumber = "DL1LAV0581" }) => {
  return (
    <g id="truckVehicle" className="truck-sketch select-none">
      <defs>
        {/* Subtle hand-drawn jitter / crayon sketch displacement */}
        <filter id="handDrawnFilter" x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="3" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="2" xChannelSelector="R" yChannelSelector="G" />
        </filter>

        {/* Soft ground sketch shadow */}
        <filter id="sketchShadow" x="-20%" y="-40%" width="140%" height="180%">
          <feGaussianBlur stdDeviation="4" />
        </filter>
      </defs>

      {/* Ground Contact Shadow (Soft Sketchy Tone) */}
      <ellipse
        cx="165"
        cy="166"
        rx="145"
        ry="4.5"
        fill="#18181B"
        opacity="0.12"
        filter="url(#sketchShadow)"
      />

      {/* ============================================================== */}
      {/* SUSPENSION PITCH GROUP (Cab dips slightly on braking)          */}
      {/* ============================================================== */}
      <g id="truckSuspensionGroup" transform-origin="248 144">
        {/* ============================================================ */}
        {/* 1. CHASSIS / UNDERCARRIAGE BEAM (Warm Taupe Charcoal)        */}
        {/* ============================================================ */}
        <g filter="url(#handDrawnFilter)">
          <path
            d="M 18 136 
               L 54 136 
               C 54 112, 102 112, 102 136 
               L 224 136 
               C 224 112, 272 112, 272 136 
               L 294 136 
               L 294 146 
               L 270 146 
               L 262 140 
               L 234 140 
               L 226 146 
               L 100 146 
               L 92 140 
               L 64 140 
               L 56 146 
               L 18 146 
               Z"
            fill="#69625D"
            stroke="#18181B"
            strokeWidth="3.2"
            strokeLinejoin="round"
            strokeLinecap="round"
          />

          {/* Rear Reflector / License Plate Marker (Captured by Rear Camera) */}
          <rect
            id="truckRearPlate"
            x="14"
            y="131"
            width="6"
            height="12"
            rx="1"
            fill="#EF4444"
            stroke="#18181B"
            strokeWidth="1.5"
          />
        </g>

        {/* ============================================================ */}
        {/* 2. OPEN RACK BODY + TOGGLEABLE CARGO LOAD                    */}
        {/* #truckLoad is hidden while the truck is empty (tare pass)    */}
        {/* and shown once it returns loaded (gross pass).               */}
        {/* ============================================================ */}
        <g id="truckLoad" filter="url(#handDrawnFilter)">
          {/* Heaped load */}
          <path
            d="M 24 94 L 24 64 C 44 50, 74 44, 102 49 C 128 40, 166 44, 203 60 L 203 94 Z"
            fill="#C9A27E"
            stroke="#18181B"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          {/* Sack outlines */}
          <path d="M 40 70 C 52 62, 70 62, 80 70" fill="none" stroke="#18181B" strokeWidth="2" strokeLinecap="round" />
          <path d="M 92 62 C 106 54, 124 54, 136 62" fill="none" stroke="#18181B" strokeWidth="2" strokeLinecap="round" />
          <path d="M 146 66 C 160 58, 178 60, 190 70" fill="none" stroke="#18181B" strokeWidth="2" strokeLinecap="round" />
          <path d="M 56 84 C 70 76, 90 76, 104 84" fill="none" stroke="#18181B" strokeWidth="2" strokeLinecap="round" />
          <path d="M 120 82 C 136 74, 156 74, 170 82" fill="none" stroke="#18181B" strokeWidth="2" strokeLinecap="round" />
        </g>

        <g id="sketchContainerGroup" filter="url(#handDrawnFilter)">
          {/* Open rack: top rail, mid rail and stake posts */}
          <line x1="19" y1="40" x2="207" y2="40" stroke="#18181B" strokeWidth="3.4" strokeLinecap="round" />
          <line x1="19" y1="66" x2="207" y2="66" stroke="#18181B" strokeWidth="2.4" strokeLinecap="round" />
          {[20, 58, 96, 134, 172, 206].map((x) => (
            <line key={x} x1={x} y1="40" x2={x} y2="94" stroke="#18181B" strokeWidth="3" strokeLinecap="round" />
          ))}

          {/* Low side wall */}
          <path
            d="M 22 94 L 204 94 C 207 94, 209 96, 209 99 L 209 135 L 22 135 C 19 135, 17 133, 17 130 L 17 99 C 17 96, 19 94, 22 94 Z"
            fill="#D2D6DC"
            stroke="#18181B"
            strokeWidth="3.6"
            strokeLinejoin="round"
          />
          <line x1="30" y1="108" x2="198" y2="108" stroke="#18181B" strokeWidth="2.6" strokeLinecap="round" />
          <line x1="26" y1="121" x2="199" y2="121" stroke="#18181B" strokeWidth="2.6" strokeLinecap="round" />
        </g>

        {/* ============================================================ */}
        {/* 3. CABIN (Pure White with Pastel Sky Blue Windshield)        */}
        {/* ============================================================ */}
        <g id="sketchCabGroup" filter="url(#handDrawnFilter)">
          {/* Cab Shell */}
          <path
            d="M 210 135 
               L 210 52 
               C 210 49, 212 48, 215 48 
               L 258 48 
               C 264 48, 270 51, 274 57 
               L 294 88 
               C 298 94, 299 101, 299 108 
               L 299 135 
               C 299 138, 297 140, 294 140 
               L 272 140 
               C 272 116, 224 116, 224 140 
               L 212 140 
               C 210 140, 210 138, 210 135 
               Z"
            fill="#FFFFFF"
            stroke="#18181B"
            strokeWidth="3.6"
            strokeLinejoin="round"
            strokeLinecap="round"
          />

          {/* Front Bumper Extension */}
          <path
            d="M 296 130 L 306 130 C 308 130, 309 132, 309 134 L 309 142 L 294 142 Z"
            fill="#E5E7EB"
            stroke="#18181B"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />

          {/* Pastel Sky Blue Windshield */}
          <path
            d="M 224 55 
               L 254 55 
               C 258 55, 262 57, 265 61 
               L 282 86 
               C 284 89, 283 93, 279 93 
               L 230 93 
               C 226 93, 223 90, 223 86 
               L 223 58 
               C 223 56, 224 55, 224 55 
               Z"
            fill="#C0DCF2"
            stroke="#18181B"
            strokeWidth="2.8"
            strokeLinejoin="round"
            strokeLinecap="round"
          />

          {/* Windshield Reflection Stroke */}
          <line
            x1="234"
            y1="64"
            x2="252"
            y2="84"
            stroke="#FFFFFF"
            strokeWidth="2.5"
            strokeLinecap="round"
            opacity="0.8"
          />

          {/* Door Contour Line */}
          <path
            d="M 224 93 L 224 126 C 224 129, 226 131, 229 131 L 270 131"
            fill="none"
            stroke="#18181B"
            strokeWidth="2.4"
            strokeLinecap="round"
          />

          {/* Door Handle Notch */}
          <rect
            x="218"
            y="98"
            width="3"
            height="10"
            rx="1.5"
            fill="#18181B"
          />

          {/* Front Headlamp Accent */}
          <rect
            x="298"
            y="114"
            width="6"
            height="10"
            rx="2"
            fill="#FEF08A"
            stroke="#18181B"
            strokeWidth="2"
          />

          {/* Front License Plate */}
          <g id="truckFrontPlate" transform="translate(294, 130)">
            <rect
              x="0"
              y="0"
              width="23"
              height="11"
              rx="1.5"
              fill="#FFFFFF"
              stroke="#18181B"
              strokeWidth="1.6"
            />
            {/* IND blue strip */}
            <rect x="0" y="0" width="3.5" height="11" rx="0.8" fill="#2563EB" />
            <text
              x="13.2"
              y="7.6"
              fill="#18181B"
              fontSize="3.3"
              fontWeight="900"
              fontFamily="monospace"
              letterSpacing="0.1"
              textAnchor="middle"
            >
              {plateNumber.slice(0, 6)}
            </text>
            <text
              x="13.2"
              y="10.2"
              fill="#18181B"
              fontSize="2.7"
              fontWeight="900"
              fontFamily="monospace"
              letterSpacing="0.2"
              textAnchor="middle"
            >
              {plateNumber.slice(6)}
            </text>
          </g>
        </g>
      </g>

      {/* ============================================================== */}
      {/* 4. TWO SKETCH WHEELS (Rear: 78, 146 | Front: 248, 146)         */}
      {/* ============================================================== */}
      {/* Rear Wheel */}
      <g id="wheel-rear" className="truck-wheel" transform-origin="78 146" filter="url(#handDrawnFilter)">
        <circle cx="78" cy="146" r="23" fill="#18181B" stroke="#18181B" strokeWidth="2" />
        <circle cx="78" cy="146" r="13" fill="#FFFFFF" stroke="#18181B" strokeWidth="2.4" />
        <circle cx="78" cy="146" r="5" fill="#18181B" />
        <line x1="78" y1="135" x2="78" y2="138" stroke="#18181B" strokeWidth="2.2" strokeLinecap="round" />
        <line x1="78" y1="154" x2="78" y2="157" stroke="#18181B" strokeWidth="2.2" strokeLinecap="round" />
        <line x1="67" y1="146" x2="70" y2="146" stroke="#18181B" strokeWidth="2.2" strokeLinecap="round" />
        <line x1="86" y1="146" x2="89" y2="146" stroke="#18181B" strokeWidth="2.2" strokeLinecap="round" />
      </g>

      {/* Front Wheel */}
      <g id="wheel-front" className="truck-wheel" transform-origin="248 146" filter="url(#handDrawnFilter)">
        <circle cx="248" cy="146" r="23" fill="#18181B" stroke="#18181B" strokeWidth="2" />
        <circle cx="248" cy="146" r="13" fill="#FFFFFF" stroke="#18181B" strokeWidth="2.4" />
        <circle cx="248" cy="146" r="5" fill="#18181B" />
        <line x1="248" y1="135" x2="248" y2="138" stroke="#18181B" strokeWidth="2.2" strokeLinecap="round" />
        <line x1="248" y1="154" x2="248" y2="157" stroke="#18181B" strokeWidth="2.2" strokeLinecap="round" />
        <line x1="237" y1="146" x2="240" y2="146" stroke="#18181B" strokeWidth="2.2" strokeLinecap="round" />
        <line x1="256" y1="146" x2="259" y2="146" stroke="#18181B" strokeWidth="2.2" strokeLinecap="round" />
      </g>
    </g>
  );
};
