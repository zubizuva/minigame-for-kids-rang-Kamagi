import React from 'react';

interface RangiProps {
  pose?: 'sitting' | 'peeking' | 'sneaking' | 'stretching' | 'happy';
  className?: string;
  size?: number;
}

export const RangiCharacter: React.FC<RangiProps> = ({
  pose = 'sitting',
  className = '',
  size = 160,
}) => {
  if (pose === 'peeking') {
    return (
      <div className={`inline-block ${className}`} style={{ width: size, height: size * 0.8 }}>
        <svg viewBox="0 0 160 120" className="w-full h-full drop-shadow-sm select-none" fill="none">
          {/* Peeking Head & Paws */}
          <g>
            {/* Left Ear */}
            <polygon points="40,55 24,15 65,32" fill="#F59E0B" stroke="#B45309" strokeWidth="2.5" strokeLinejoin="round" />
            <polygon points="40,50 30,22 58,35" fill="#FCD34D" />
            <polygon points="42,46 34,26 54,36" fill="#FCA5A5" />

            {/* Right Ear */}
            <polygon points="120,55 136,15 95,32" fill="#F59E0B" stroke="#B45309" strokeWidth="2.5" strokeLinejoin="round" />
            <polygon points="120,50 130,22 102,35" fill="#FCD34D" />
            <polygon points="118,46 126,26 106,36" fill="#FCA5A5" />

            {/* Head */}
            <ellipse cx="80" cy="65" rx="52" ry="44" fill="#FBBF24" stroke="#B45309" strokeWidth="2.5" />
            
            {/* Forehead Stripes */}
            <path d="M80 30 L80 44" stroke="#D97706" strokeWidth="3" strokeLinecap="round" />
            <path d="M70 34 L72 45" stroke="#D97706" strokeWidth="3" strokeLinecap="round" />
            <path d="M90 34 L88 45" stroke="#D97706" strokeWidth="3" strokeLinecap="round" />

            {/* Muzzle (white area) */}
            <ellipse cx="80" cy="76" rx="24" ry="17" fill="#FFFBEB" />

            {/* Eyes */}
            <g className="animate-pulse" style={{ animationDuration: '3s' }}>
              <circle cx="58" cy="62" r="8.5" fill="#1F2937" />
              <circle cx="56" cy="59" r="3.2" fill="#FFFFFF" />
              <circle cx="61" cy="64" r="1.5" fill="#FFFFFF" />

              <circle cx="102" cy="62" r="8.5" fill="#1F2937" />
              <circle cx="100" cy="59" r="3.2" fill="#FFFFFF" />
              <circle cx="105" cy="64" r="1.5" fill="#FFFFFF" />
            </g>

            {/* Pink Cheeks */}
            <ellipse cx="46" cy="72" rx="7" ry="5" fill="#FDA4AF" opacity="0.8" />
            <ellipse cx="114" cy="72" rx="7" ry="5" fill="#FDA4AF" opacity="0.8" />

            {/* Nose & Mouth */}
            <polygon points="80,72 76,68 84,68" fill="#F43F5E" />
            <path d="M76 74 Q80 78 80 74 Q80 78 84 74" stroke="#92400E" strokeWidth="2" strokeLinecap="round" fill="none" />

            {/* Whiskers */}
            <line x1="45" y1="72" x2="20" y2="70" stroke="#78350F" strokeWidth="1.8" strokeLinecap="round" />
            <line x1="44" y1="76" x2="22" y2="80" stroke="#78350F" strokeWidth="1.8" strokeLinecap="round" />
            <line x1="115" y1="72" x2="140" y2="70" stroke="#78350F" strokeWidth="1.8" strokeLinecap="round" />
            <line x1="116" y1="76" x2="138" y2="80" stroke="#78350F" strokeWidth="1.8" strokeLinecap="round" />

            {/* Peeking Front Paws */}
            <ellipse cx="52" cy="105" rx="14" ry="10" fill="#FFFBEB" stroke="#B45309" strokeWidth="2" />
            <line x1="48" y1="102" x2="48" y2="111" stroke="#D97706" strokeWidth="1.5" strokeLinecap="round" />
            <line x1="56" y1="102" x2="56" y2="111" stroke="#D97706" strokeWidth="1.5" strokeLinecap="round" />

            <ellipse cx="108" cy="105" rx="14" ry="10" fill="#FFFBEB" stroke="#B45309" strokeWidth="2" />
            <line x1="104" y1="102" x2="104" y2="111" stroke="#D97706" strokeWidth="1.5" strokeLinecap="round" />
            <line x1="112" y1="102" x2="112" y2="111" stroke="#D97706" strokeWidth="1.5" strokeLinecap="round" />
          </g>
        </svg>
      </div>
    );
  }

  if (pose === 'sneaking') {
    return (
      <div className={`inline-block ${className}`} style={{ width: size * 1.3, height: size * 0.9 }}>
        <svg viewBox="0 0 200 140" className="w-full h-full drop-shadow-sm select-none" fill="none">
          {/* Tail */}
          <path d="M165 75 Q195 40 185 25 Q175 18 168 35" stroke="#F59E0B" strokeWidth="14" strokeLinecap="round" fill="none" />
          <path d="M165 75 Q195 40 185 25 Q175 18 168 35" stroke="#B45309" strokeWidth="2" fill="none" />
          {/* Tail stripes */}
          <path d="M182 32 L174 38" stroke="#D97706" strokeWidth="3" strokeLinecap="round" />
          <path d="M178 50 L170 56" stroke="#D97706" strokeWidth="3" strokeLinecap="round" />

          {/* Back body */}
          <ellipse cx="130" cy="85" rx="42" ry="32" fill="#FBBF24" stroke="#B45309" strokeWidth="2.5" />
          
          {/* Body Stripes */}
          <path d="M115 60 Q122 75 118 90" stroke="#D97706" strokeWidth="4" strokeLinecap="round" />
          <path d="M135 58 Q142 75 138 90" stroke="#D97706" strokeWidth="4" strokeLinecap="round" />
          <path d="M152 62 Q158 75 155 88" stroke="#D97706" strokeWidth="4" strokeLinecap="round" />

          {/* Sneaking Paws (Back Left & Right) */}
          <ellipse cx="155" cy="120" rx="12" ry="8" fill="#FFFBEB" stroke="#B45309" strokeWidth="2" />
          <ellipse cx="125" cy="122" rx="12" ry="8" fill="#FFFBEB" stroke="#B45309" strokeWidth="2" />

          {/* Front Paws stepping stealthily */}
          <ellipse cx="90" cy="122" rx="12" ry="8" fill="#FFFBEB" stroke="#B45309" strokeWidth="2" />
          <ellipse cx="55" cy="120" rx="12" ry="8" fill="#FFFBEB" stroke="#B45309" strokeWidth="2" />

          {/* Ears */}
          <polygon points="50,42 38,12 68,26" fill="#F59E0B" stroke="#B45309" strokeWidth="2.5" strokeLinejoin="round" />
          <polygon points="50,38 43,18 64,28" fill="#FCA5A5" />

          <polygon points="90,42 102,12 72,26" fill="#F59E0B" stroke="#B45309" strokeWidth="2.5" strokeLinejoin="round" />
          <polygon points="90,38 97,18 76,28" fill="#FCA5A5" />

          {/* Head */}
          <ellipse cx="68" cy="58" rx="38" ry="32" fill="#FBBF24" stroke="#B45309" strokeWidth="2.5" />
          
          {/* Head stripes */}
          <path d="M68 32 L68 42" stroke="#D97706" strokeWidth="3" strokeLinecap="round" />
          <path d="M60 36 L62 44" stroke="#D97706" strokeWidth="3" strokeLinecap="round" />
          <path d="M76 36 L74 44" stroke="#D97706" strokeWidth="3" strokeLinecap="round" />

          {/* Muzzle */}
          <ellipse cx="58" cy="68" rx="18" ry="13" fill="#FFFBEB" />

          {/* Eyes looking forward stealthily */}
          <circle cx="50" cy="56" r="6.5" fill="#1F2937" />
          <circle cx="48" cy="54" r="2.5" fill="#FFFFFF" />

          <circle cx="80" cy="56" r="6.5" fill="#1F2937" />
          <circle cx="78" cy="54" r="2.5" fill="#FFFFFF" />

          {/* Cheeks */}
          <ellipse cx="42" cy="65" rx="5" ry="4" fill="#FDA4AF" opacity="0.8" />
          <ellipse cx="88" cy="65" rx="5" ry="4" fill="#FDA4AF" opacity="0.8" />

          {/* Nose & Mouth */}
          <polygon points="56,64 53,61 59,61" fill="#F43F5E" />
          <path d="M53 66 Q56 69 56 66 Q56 69 59 66" stroke="#92400E" strokeWidth="1.8" strokeLinecap="round" fill="none" />

          {/* Whiskers */}
          <line x1="42" y1="65" x2="22" y2="63" stroke="#78350F" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="41" y1="68" x2="24" y2="72" stroke="#78350F" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </div>
    );
  }

  if (pose === 'stretching') {
    return (
      <div className={`inline-block ${className}`} style={{ width: size * 1.4, height: size * 0.85 }}>
        <svg viewBox="0 0 220 130" className="w-full h-full drop-shadow-sm select-none" fill="none">
          {/* Tail curving up */}
          <path d="M180 80 Q215 50 200 20 Q190 10 178 30" stroke="#F59E0B" strokeWidth="13" strokeLinecap="round" fill="none" />
          <path d="M180 80 Q215 50 200 20 Q190 10 178 30" stroke="#B45309" strokeWidth="2" fill="none" />

          {/* Arched Raised Back */}
          <path d="M70 85 Q120 40 180 80 L180 100 Q120 80 60 100 Z" fill="#FBBF24" stroke="#B45309" strokeWidth="2.5" />
          
          {/* Back Stripes */}
          <path d="M110 52 Q120 70 115 85" stroke="#D97706" strokeWidth="4" strokeLinecap="round" />
          <path d="M135 50 Q145 70 140 85" stroke="#D97706" strokeWidth="4" strokeLinecap="round" />
          <path d="M160 55 Q168 72 165 88" stroke="#D97706" strokeWidth="4" strokeLinecap="round" />

          {/* Stretched Front Paws */}
          <path d="M70 85 L25 110" stroke="#FFFBEB" strokeWidth="14" strokeLinecap="round" />
          <path d="M70 85 L25 110" stroke="#B45309" strokeWidth="2" strokeLinecap="round" fill="none" />
          <ellipse cx="22" cy="112" rx="10" ry="7" fill="#FFFBEB" stroke="#B45309" strokeWidth="2" />

          <path d="M85 85 L45 115" stroke="#FFFBEB" strokeWidth="14" strokeLinecap="round" />
          <path d="M85 85 L45 115" stroke="#B45309" strokeWidth="2" strokeLinecap="round" fill="none" />
          <ellipse cx="42" cy="117" rx="10" ry="7" fill="#FFFBEB" stroke="#B45309" strokeWidth="2" />

          {/* Back Paws */}
          <ellipse cx="180" cy="108" rx="14" ry="9" fill="#FFFBEB" stroke="#B45309" strokeWidth="2" />

          {/* Lowered Head in Stretch */}
          <g transform="translate(45, 60)">
            {/* Ears */}
            <polygon points="15,10 0,-15 30,-5" fill="#F59E0B" stroke="#B45309" strokeWidth="2" />
            <polygon points="15,8 5,-10 25,-4" fill="#FCA5A5" />

            <polygon points="45,10 60,-15 30,-5" fill="#F59E0B" stroke="#B45309" strokeWidth="2" />
            <polygon points="45,8 55,-10 35,-4" fill="#FCA5A5" />

            <ellipse cx="30" cy="22" rx="26" ry="22" fill="#FBBF24" stroke="#B45309" strokeWidth="2.5" />
            <ellipse cx="30" cy="28" rx="13" ry="9" fill="#FFFBEB" />

            {/* Happy closed stretching eyes ^ ^ */}
            <path d="M18 20 Q23 14 28 20" stroke="#1F2937" strokeWidth="2.5" strokeLinecap="round" fill="none" />
            <path d="M32 20 Q37 14 42 20" stroke="#1F2937" strokeWidth="2.5" strokeLinecap="round" fill="none" />

            <ellipse cx="12" cy="26" rx="4" ry="3" fill="#FDA4AF" />
            <ellipse cx="48" cy="26" rx="4" ry="3" fill="#FDA4AF" />

            <polygon points="30,26 27,24 33,24" fill="#F43F5E" />
            <path d="M28 28 Q30 30 30 28 Q30 30 32 28" stroke="#92400E" strokeWidth="1.5" strokeLinecap="round" fill="none" />
          </g>
        </svg>
      </div>
    );
  }

  // Standard Sitting / Happy pose
  return (
    <div className={`inline-block ${className}`} style={{ width: size, height: size * 1.1 }}>
      <svg viewBox="0 0 160 176" className="w-full h-full drop-shadow-md select-none" fill="none">
        {/* Curled Tail */}
        <path d="M125 125 Q165 110 155 80 Q145 60 135 75" stroke="#F59E0B" strokeWidth="14" strokeLinecap="round" fill="none" />
        <path d="M125 125 Q165 110 155 80 Q145 60 135 75" stroke="#B45309" strokeWidth="2.5" fill="none" />
        {/* Tail stripes */}
        <path d="M152 82 L144 86" stroke="#D97706" strokeWidth="3" strokeLinecap="round" />
        <path d="M148 98 L140 102" stroke="#D97706" strokeWidth="3" strokeLinecap="round" />

        {/* Body */}
        <ellipse cx="80" cy="118" rx="46" ry="40" fill="#FBBF24" stroke="#B45309" strokeWidth="2.5" />
        
        {/* White Chest Patch */}
        <path d="M62 100 Q80 135 98 100 Q80 88 62 100 Z" fill="#FFFBEB" />

        {/* Body side stripes */}
        <path d="M42 108 Q52 118 45 130" stroke="#D97706" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M118 108 Q108 118 115 130" stroke="#D97706" strokeWidth="3.5" strokeLinecap="round" />

        {/* Paws */}
        <ellipse cx="62" cy="154" rx="14" ry="10" fill="#FFFBEB" stroke="#B45309" strokeWidth="2" />
        <line x1="58" y1="150" x2="58" y2="158" stroke="#D97706" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="66" y1="150" x2="66" y2="158" stroke="#D97706" strokeWidth="1.5" strokeLinecap="round" />

        <ellipse cx="98" cy="154" rx="14" ry="10" fill="#FFFBEB" stroke="#B45309" strokeWidth="2" />
        <line x1="94" y1="150" x2="94" y2="158" stroke="#D97706" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="102" y1="150" x2="102" y2="158" stroke="#D97706" strokeWidth="1.5" strokeLinecap="round" />

        {/* Ears */}
        <polygon points="40,55 24,15 65,32" fill="#F59E0B" stroke="#B45309" strokeWidth="2.5" strokeLinejoin="round" />
        <polygon points="40,50 30,22 58,35" fill="#FCD34D" />
        <polygon points="42,46 34,26 54,36" fill="#FCA5A5" />

        <polygon points="120,55 136,15 95,32" fill="#F59E0B" stroke="#B45309" strokeWidth="2.5" strokeLinejoin="round" />
        <polygon points="120,50 130,22 102,35" fill="#FCD34D" />
        <polygon points="118,46 126,26 106,36" fill="#FCA5A5" />

        {/* Head */}
        <ellipse cx="80" cy="62" rx="50" ry="42" fill="#FBBF24" stroke="#B45309" strokeWidth="2.5" />
        
        {/* Forehead Stripes */}
        <path d="M80 28 L80 42" stroke="#D97706" strokeWidth="3" strokeLinecap="round" />
        <path d="M70 32 L72 43" stroke="#D97706" strokeWidth="3" strokeLinecap="round" />
        <path d="M90 32 L88 43" stroke="#D97706" strokeWidth="3" strokeLinecap="round" />

        {/* Muzzle */}
        <ellipse cx="80" cy="74" rx="22" ry="15" fill="#FFFBEB" />

        {/* Eyes */}
        {pose === 'happy' ? (
          <g>
            <path d="M50 62 Q58 54 66 62" stroke="#1F2937" strokeWidth="3.5" strokeLinecap="round" fill="none" />
            <path d="M94 62 Q102 54 110 62" stroke="#1F2937" strokeWidth="3.5" strokeLinecap="round" fill="none" />
          </g>
        ) : (
          <g className="animate-pulse" style={{ animationDuration: '3.5s' }}>
            <circle cx="58" cy="60" r="8.5" fill="#1F2937" />
            <circle cx="56" cy="57" r="3.2" fill="#FFFFFF" />
            <circle cx="61" cy="62" r="1.5" fill="#FFFFFF" />

            <circle cx="102" cy="60" r="8.5" fill="#1F2937" />
            <circle cx="100" cy="57" r="3.2" fill="#FFFFFF" />
            <circle cx="105" cy="62" r="1.5" fill="#FFFFFF" />
          </g>
        )}

        {/* Pink Cheeks */}
        <ellipse cx="46" cy="70" rx="7" ry="5" fill="#FDA4AF" opacity="0.85" />
        <ellipse cx="114" cy="70" rx="7" ry="5" fill="#FDA4AF" opacity="0.85" />

        {/* Nose & Mouth */}
        <polygon points="80,70 76,66 84,66" fill="#F43F5E" />
        <path d="M76 72 Q80 76 80 72 Q80 76 84 72" stroke="#92400E" strokeWidth="2" strokeLinecap="round" fill="none" />

        {/* Whiskers */}
        <line x1="45" y1="70" x2="20" y2="68" stroke="#78350F" strokeWidth="1.8" strokeLinecap="round" />
        <line x1="44" y1="74" x2="22" y2="78" stroke="#78350F" strokeWidth="1.8" strokeLinecap="round" />
        <line x1="115" y1="70" x2="140" y2="68" stroke="#78350F" strokeWidth="1.8" strokeLinecap="round" />
        <line x1="116" y1="74" x2="138" y2="78" stroke="#78350F" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    </div>
  );
};
