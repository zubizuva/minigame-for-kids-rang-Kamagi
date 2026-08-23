import React from 'react';

// Flower Bed with colorful tulips & daisies (matching the picture book)
export const FlowerBed: React.FC<{ className?: string; width?: string }> = ({
  className = '',
  width = 'w-full',
}) => {
  return (
    <div className={`${width} ${className} relative pointer-events-none select-none`}>
      <svg viewBox="0 0 600 130" className="w-full h-auto overflow-visible" fill="none">
        {/* Dirt & Green Bush Backing */}
        <path
          d="M0 120 Q60 90 120 110 Q180 85 240 105 Q300 80 360 100 Q420 85 480 105 Q540 85 600 120 L600 130 L0 130 Z"
          fill="#4ADE80"
          stroke="#16A34A"
          strokeWidth="2"
        />
        <path
          d="M20 120 Q80 95 140 115 Q200 90 260 110 Q320 88 380 112 Q440 92 500 110 Q560 95 590 120 Z"
          fill="#22C55E"
          opacity="0.6"
        />

        {/* Individual Stems & Flowers */}
        {/* Tulip 1 - Red */}
        <g transform="translate(45, 45)">
          <path d="M15 70 Q12 40 15 25" stroke="#15803D" strokeWidth="4" strokeLinecap="round" />
          <path d="M5 45 Q-5 35 15 45" stroke="#15803D" strokeWidth="3" fill="#86EFAC" />
          <path d="M15 25 Q5 25 3 10 Q15 2 15 25 Q15 2 27 10 Q25 25 15 25 Z" fill="#EF4444" stroke="#B91C1C" strokeWidth="2" />
        </g>

        {/* Tulip 2 - Yellow */}
        <g transform="translate(110, 35)">
          <path d="M15 80 Q18 45 15 25" stroke="#15803D" strokeWidth="4" strokeLinecap="round" />
          <path d="M22 55 Q35 45 16 58" stroke="#15803D" strokeWidth="3" fill="#86EFAC" />
          <path d="M15 25 Q5 25 3 10 Q15 2 15 25 Q15 2 27 10 Q25 25 15 25 Z" fill="#FBBF24" stroke="#D97706" strokeWidth="2" />
        </g>

        {/* Tulip 3 - Purple */}
        <g transform="translate(180, 48)">
          <path d="M15 70 Q10 40 15 25" stroke="#15803D" strokeWidth="4" strokeLinecap="round" />
          <path d="M15 25 Q5 25 3 10 Q15 2 15 25 Q15 2 27 10 Q25 25 15 25 Z" fill="#A855F7" stroke="#7E22CE" strokeWidth="2" />
        </g>

        {/* Daisy / Chamomile */}
        <g transform="translate(245, 60)">
          <path d="M15 55 Q18 35 15 18" stroke="#15803D" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="15" cy="18" r="14" fill="#FDE047" opacity="0.3" />
          {/* Petals */}
          {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
            <ellipse
              key={i}
              cx="15"
              cy="18"
              rx="4"
              ry="10"
              fill="#FFFFFF"
              stroke="#E2E8F0"
              strokeWidth="1"
              transform={`rotate(${angle} 15 18)`}
            />
          ))}
          <circle cx="15" cy="18" r="6" fill="#F59E0B" stroke="#D97706" strokeWidth="1.5" />
        </g>

        {/* Tulip 4 - Orange */}
        <g transform="translate(320, 40)">
          <path d="M15 75 Q12 45 15 25" stroke="#15803D" strokeWidth="4" strokeLinecap="round" />
          <path d="M15 25 Q5 25 3 10 Q15 2 15 25 Q15 2 27 10 Q25 25 15 25 Z" fill="#F97316" stroke="#C2410C" strokeWidth="2" />
        </g>

        {/* Tulip 5 - Pink */}
        <g transform="translate(390, 50)">
          <path d="M15 65 Q17 40 15 25" stroke="#15803D" strokeWidth="4" strokeLinecap="round" />
          <path d="M15 25 Q5 25 3 10 Q15 2 15 25 Q15 2 27 10 Q25 25 15 25 Z" fill="#EC4899" stroke="#BE185D" strokeWidth="2" />
        </g>

        {/* Daisy 2 */}
        <g transform="translate(460, 58)">
          <path d="M15 60 Q12 35 15 18" stroke="#15803D" strokeWidth="3.5" strokeLinecap="round" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
            <ellipse
              key={i}
              cx="15"
              cy="18"
              rx="4"
              ry="9"
              fill="#FFFFFF"
              stroke="#E2E8F0"
              strokeWidth="1"
              transform={`rotate(${angle} 15 18)`}
            />
          ))}
          <circle cx="15" cy="18" r="5.5" fill="#F59E0B" stroke="#D97706" strokeWidth="1.5" />
        </g>

        {/* Tulip 6 - Red */}
        <g transform="translate(530, 42)">
          <path d="M15 75 Q18 45 15 25" stroke="#15803D" strokeWidth="4" strokeLinecap="round" />
          <path d="M15 25 Q5 25 3 10 Q15 2 15 25 Q15 2 27 10 Q25 25 15 25 Z" fill="#EF4444" stroke="#B91C1C" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
};

// Brick Wall SVG for neighborhood alleys
export const BrickWall: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <div className={`w-full ${className} pointer-events-none select-none`}>
      <svg viewBox="0 0 800 200" className="w-full h-full" preserveAspectRatio="none" fill="none">
        <rect width="800" height="200" fill="#E2A176" />
        {/* Brick rows */}
        {[0, 30, 60, 90, 120, 150, 180].map((y, rowIdx) => (
          <g key={y}>
            <line x1="0" y1={y} x2="800" y2={y} stroke="#C27848" strokeWidth="3" />
            {Array.from({ length: 14 }).map((_, colIdx) => {
              const x = colIdx * 60 + (rowIdx % 2 === 0 ? 0 : 30);
              return (
                <g key={colIdx}>
                  <rect
                    x={x + 2}
                    y={y + 3}
                    width={56}
                    height={25}
                    fill={((rowIdx + colIdx) % 3 === 0) ? '#D97706' : ((rowIdx + colIdx) % 2 === 0) ? '#EA580C' : '#DC2626'}
                    opacity="0.75"
                    rx="3"
                  />
                  <line x1={x} y1={y} x2={x} y2={y + 30} stroke="#C27848" strokeWidth="3" />
                </g>
              );
            })}
          </g>
        ))}
      </svg>
    </div>
  );
};

// Yellow Neighborhood Car SVG (from storybook page 3)
export const NeighborhoodCar: React.FC<{ className?: string; size?: number }> = ({
  className = '',
  size = 360,
}) => {
  return (
    <div className={`inline-block ${className} select-none`} style={{ width: size, height: size * 0.5 }}>
      <svg viewBox="0 0 360 180" className="w-full h-full drop-shadow-md" fill="none">
        {/* Car Body */}
        <path
          d="M20 125 L40 70 Q60 50 110 50 L250 50 Q290 50 315 80 L345 95 Q355 105 355 125 L355 140 Q355 145 345 145 L310 145 Q310 115 270 115 Q230 115 230 145 L130 145 Q130 115 90 115 Q50 115 50 145 L25 145 Q15 145 15 135 Z"
          fill="#F59E0B"
          stroke="#B45309"
          strokeWidth="3.5"
          strokeLinejoin="round"
        />

        {/* Windows */}
        <path
          d="M60 70 L110 60 L170 60 L170 95 L50 95 Z"
          fill="#BAE6FD"
          stroke="#38BDF8"
          strokeWidth="2.5"
          rx="4"
        />
        <path
          d="M185 60 L245 60 Q270 60 285 80 L295 95 L185 95 Z"
          fill="#BAE6FD"
          stroke="#38BDF8"
          strokeWidth="2.5"
          rx="4"
        />

        {/* Headlight */}
        <path d="M335 105 L355 110 L355 125 L335 122 Z" fill="#FEF08A" stroke="#EAB308" strokeWidth="2" />
        
        {/* Door Handle */}
        <rect x="135" y="102" width="22" height="6" rx="3" fill="#D97706" stroke="#92400E" strokeWidth="1.5" />
        <rect x="210" y="102" width="22" height="6" rx="3" fill="#D97706" stroke="#92400E" strokeWidth="1.5" />

        {/* Wheels */}
        {/* Front Wheel */}
        <g>
          <circle cx="270" cy="145" r="26" fill="#374151" stroke="#111827" strokeWidth="4" />
          <circle cx="270" cy="145" r="15" fill="#9CA3AF" stroke="#4B5563" strokeWidth="3" />
          <circle cx="270" cy="145" r="6" fill="#D1D5DB" />
        </g>

        {/* Rear Wheel */}
        <g>
          <circle cx="90" cy="145" r="26" fill="#374151" stroke="#111827" strokeWidth="4" />
          <circle cx="90" cy="145" r="15" fill="#9CA3AF" stroke="#4B5563" strokeWidth="3" />
          <circle cx="90" cy="145" r="6" fill="#D1D5DB" />
        </g>
      </svg>
    </div>
  );
};

// Daycare Building SVG (from storybook page 1 & 4)
export const DaycareBuilding: React.FC<{ className?: string; size?: number }> = ({
  className = '',
  size = 280,
}) => {
  return (
    <div className={`inline-block ${className} select-none`} style={{ width: size, height: size * 0.85 }}>
      <svg viewBox="0 0 280 240" className="w-full h-full drop-shadow-sm" fill="none">
        {/* Main Walls */}
        <rect x="30" y="90" width="220" height="140" fill="#FEF3C7" stroke="#D97706" strokeWidth="3.5" rx="6" />

        {/* Roof (Orange tile triangular roof) */}
        <polygon points="140,25 15,95 265,95" fill="#F97316" stroke="#C2410C" strokeWidth="3.5" strokeLinejoin="round" />

        {/* Clock Tower Center */}
        <rect x="110" y="35" width="60" height="55" fill="#FDE68A" stroke="#D97706" strokeWidth="3" rx="4" />
        <circle cx="140" cy="62" r="18" fill="#FFFFFF" stroke="#3B82F6" strokeWidth="3" />
        <line x1="140" y1="62" x2="140" y2="52" stroke="#1E3A8A" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="140" y1="62" x2="148" y2="62" stroke="#1E3A8A" strokeWidth="2.5" strokeLinecap="round" />

        {/* DAYCARE Sign Board */}
        <rect x="90" y="105" width="100" height="26" rx="6" fill="#3B82F6" stroke="#1D4ED8" strokeWidth="2" />
        <text x="140" y="123" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="bold" fontFamily="sans-serif">
          어린이집
        </text>

        {/* Windows & Doors with Stars and Circles */}
        <rect x="50" y="145" width="40" height="40" rx="6" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2.5" />
        <line x1="70" y1="145" x2="70" y2="185" stroke="#0284C7" strokeWidth="2" />
        <line x1="50" y1="165" x2="90" y2="165" stroke="#0284C7" strokeWidth="2" />

        <rect x="190" y="145" width="40" height="40" rx="6" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2.5" />
        <line x1="210" y1="145" x2="210" y2="185" stroke="#0284C7" strokeWidth="2" />
        <line x1="190" y1="165" x2="230" y2="165" stroke="#0284C7" strokeWidth="2" />

        {/* Main Arch Door */}
        <path d="M120 230 L120 165 Q140 145 160 165 L160 230 Z" fill="#F43F5E" stroke="#BE123C" strokeWidth="3" />
        <circle cx="152" cy="190" r="3.5" fill="#FDE047" />
      </svg>
    </div>
  );
};

// Playground Slide & Swings SVG (from page 7 & 8)
export const PlaygroundSet: React.FC<{ className?: string; size?: number }> = ({
  className = '',
  size = 320,
}) => {
  return (
    <div className={`inline-block ${className} select-none`} style={{ width: size, height: size * 0.7 }}>
      <svg viewBox="0 0 320 220" className="w-full h-full drop-shadow-sm" fill="none">
        {/* Swings frame */}
        <g transform="translate(10, 30)">
          <line x1="20" y1="160" x2="60" y2="20" stroke="#94A3B8" strokeWidth="4" strokeLinecap="round" />
          <line x1="100" y1="160" x2="60" y2="20" stroke="#94A3B8" strokeWidth="4" strokeLinecap="round" />
          <line x1="60" y1="20" x2="160" y2="20" stroke="#64748B" strokeWidth="5" strokeLinecap="round" />
          <line x1="160" y1="20" x2="200" y2="160" stroke="#94A3B8" strokeWidth="4" strokeLinecap="round" />

          {/* Swing 1 */}
          <line x1="85" y1="20" x2="85" y2="115" stroke="#CBD5E1" strokeWidth="2.5" />
          <line x1="105" y1="20" x2="105" y2="115" stroke="#CBD5E1" strokeWidth="2.5" />
          <rect x="80" y="115" width="30" height="7" rx="3" fill="#F59E0B" stroke="#B45309" strokeWidth="1.5" />

          {/* Swing 2 */}
          <line x1="130" y1="20" x2="130" y2="115" stroke="#CBD5E1" strokeWidth="2.5" />
          <line x1="150" y1="20" x2="150" y2="115" stroke="#CBD5E1" strokeWidth="2.5" />
          <rect x="125" y="115" width="30" height="7" rx="3" fill="#10B981" stroke="#047857" strokeWidth="1.5" />
        </g>

        {/* Slide (Red & Yellow) */}
        <g transform="translate(180, 20)">
          {/* Ladder */}
          <line x1="30" y1="170" x2="30" y2="40" stroke="#3B82F6" strokeWidth="4" strokeLinecap="round" />
          <line x1="50" y1="170" x2="50" y2="40" stroke="#3B82F6" strokeWidth="4" strokeLinecap="round" />
          {[70, 100, 130, 160].map(y => (
            <line key={y} x1="30" y1={y} x2="50" y2={y} stroke="#60A5FA" strokeWidth="3" />
          ))}

          {/* Platform */}
          <rect x="25" y="35" width="35" height="10" rx="3" fill="#F59E0B" stroke="#B45309" strokeWidth="2" />

          {/* Slide Chute */}
          <path
            d="M55 45 Q90 60 115 120 Q125 150 145 165 L125 170 Q105 155 95 125 Q75 75 55 55 Z"
            fill="#EF4444"
            stroke="#B91C1C"
            strokeWidth="3"
            strokeLinejoin="round"
          />
        </g>
      </svg>
    </div>
  );
};

// Big Tree with Branch SVG
export const NeighborhoodTree: React.FC<{ className?: string; size?: number }> = ({
  className = '',
  size = 320,
}) => {
  return (
    <div className={`inline-block ${className} select-none`} style={{ width: size, height: size * 1.1 }}>
      <svg viewBox="0 0 300 330" className="w-full h-full drop-shadow-sm overflow-visible" fill="none">
        {/* Trunk and Main Branches */}
        <path
          d="M130 330 Q145 220 120 160 Q80 140 30 125 L40 110 Q95 125 135 145 Q155 100 130 50 L160 50 Q175 110 180 150 Q230 120 275 135 L265 150 Q215 135 170 170 Q160 230 175 330 Z"
          fill="#854D0E"
          stroke="#582900"
          strokeWidth="3"
        />

        {/* Leaf Tufts */}
        <circle cx="90" cy="80" r="60" fill="#22C55E" opacity="0.9" />
        <circle cx="150" cy="50" r="70" fill="#16A34A" />
        <circle cx="210" cy="80" r="65" fill="#4ADE80" opacity="0.9" />
        <circle cx="60" cy="110" r="45" fill="#15803D" />
        <circle cx="240" cy="120" r="50" fill="#22C55E" />

        {/* Warm Highlight Leafs */}
        <circle cx="130" cy="40" r="35" fill="#86EFAC" opacity="0.6" />
        <circle cx="180" cy="60" r="40" fill="#86EFAC" opacity="0.5" />
      </svg>
    </div>
  );
};

// Happy Children Group SVG (from page 9)
export const HappyKidsGroup: React.FC<{ className?: string; size?: number }> = ({
  className = '',
  size = 280,
}) => {
  return (
    <div className={`inline-block ${className} select-none`} style={{ width: size, height: size * 0.65 }}>
      <svg viewBox="0 0 300 190" className="w-full h-full drop-shadow-sm" fill="none">
        {/* Kid 1 (Boy running left) */}
        <g transform="translate(40, 30)">
          {/* Head & Hair */}
          <circle cx="40" cy="35" r="22" fill="#FDE68A" />
          <path d="M20 30 Q40 10 60 30 Q50 15 30 15 Z" fill="#92400E" />
          {/* Eyes & Smile */}
          <circle cx="34" cy="35" r="3" fill="#1F2937" />
          <circle cx="46" cy="35" r="3" fill="#1F2937" />
          <path d="M36 44 Q40 49 44 44" stroke="#DC2626" strokeWidth="2" strokeLinecap="round" fill="none" />
          <ellipse cx="28" cy="39" rx="4" ry="3" fill="#FDA4AF" />
          <ellipse cx="52" cy="39" rx="4" ry="3" fill="#FDA4AF" />
          {/* Shirt */}
          <path d="M25 55 L55 55 L60 90 L20 90 Z" fill="#3B82F6" rx="4" />
          {/* Running legs */}
          <line x1="30" y1="90" x2="15" y2="120" stroke="#1E3A8A" strokeWidth="6" strokeLinecap="round" />
          <line x1="50" y1="90" x2="65" y2="115" stroke="#1E3A8A" strokeWidth="6" strokeLinecap="round" />
        </g>

        {/* Kid 2 (Girl in center waving) */}
        <g transform="translate(120, 20)">
          {/* Hair Pigtails */}
          <circle cx="15" cy="30" r="10" fill="#78350F" />
          <circle cx="65" cy="30" r="10" fill="#78350F" />
          <circle cx="40" cy="35" r="22" fill="#FDE68A" />
          <path d="M18 28 Q40 12 62 28 Z" fill="#78350F" />
          {/* Eyes & Smile */}
          <circle cx="34" cy="35" r="3" fill="#1F2937" />
          <circle cx="46" cy="35" r="3" fill="#1F2937" />
          <path d="M35 44 Q40 50 45 44" stroke="#DC2626" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          <ellipse cx="28" cy="39" rx="4" ry="3" fill="#FDA4AF" />
          <ellipse cx="52" cy="39" rx="4" ry="3" fill="#FDA4AF" />
          {/* Dress */}
          <path d="M22 55 L58 55 L68 95 L12 95 Z" fill="#F43F5E" />
          {/* Legs */}
          <line x1="32" y1="95" x2="30" y2="125" stroke="#FDE68A" strokeWidth="5" strokeLinecap="round" />
          <line x1="48" y1="95" x2="52" y2="125" stroke="#FDE68A" strokeWidth="5" strokeLinecap="round" />
          <ellipse cx="28" cy="126" rx="6" ry="4" fill="#EF4444" />
          <ellipse cx="54" cy="126" rx="6" ry="4" fill="#EF4444" />
        </g>

        {/* Kid 3 (Boy in striped shirt) */}
        <g transform="translate(200, 35)">
          <circle cx="40" cy="35" r="22" fill="#FDE68A" />
          <path d="M20 30 Q40 12 60 28 Z" fill="#451A03" />
          <circle cx="34" cy="35" r="3" fill="#1F2937" />
          <circle cx="46" cy="35" r="3" fill="#1F2937" />
          <path d="M36 44 Q40 48 44 44" stroke="#DC2626" strokeWidth="2" strokeLinecap="round" fill="none" />
          <ellipse cx="28" cy="39" rx="4" ry="3" fill="#FDA4AF" />
          <ellipse cx="52" cy="39" rx="4" ry="3" fill="#FDA4AF" />
          {/* Green Shirt */}
          <path d="M25 55 L55 55 L58 88 L22 88 Z" fill="#10B981" />
          <line x1="32" y1="88" x2="25" y2="115" stroke="#065F46" strokeWidth="6" strokeLinecap="round" />
          <line x1="48" y1="88" x2="55" y2="115" stroke="#065F46" strokeWidth="6" strokeLinecap="round" />
        </g>
      </svg>
    </div>
  );
};
