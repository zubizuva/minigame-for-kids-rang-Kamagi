import React from 'react';

interface KkamakiProps {
  pose?: 'perched' | 'flapping' | 'flying' | 'happy';
  className?: string;
  size?: number;
}

export const KkamakiCharacter: React.FC<KkamakiProps> = ({
  pose = 'perched',
  className = '',
  size = 140,
}) => {
  if (pose === 'flapping' || pose === 'flying') {
    return (
      <div className={`inline-block ${className}`} style={{ width: size * 1.5, height: size * 1.1 }}>
        <svg viewBox="0 0 200 150" className="w-full h-full drop-shadow-md select-none" fill="none">
          {/* Left Spread Wing */}
          <g>
            <path
              d="M80 80 Q30 30 10 40 Q25 65 40 85 Q55 100 80 95"
              fill="#1F2937"
              stroke="#111827"
              strokeWidth="2.5"
            />
            {/* Wing Feather ridges */}
            <path d="M15 45 Q35 70 50 88" stroke="#374151" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M28 58 Q45 80 60 92" stroke="#374151" strokeWidth="2.5" strokeLinecap="round" />
          </g>

          {/* Right Spread Wing */}
          <g>
            <path
              d="M120 80 Q170 30 190 40 Q175 65 160 85 Q145 100 120 95"
              fill="#1F2937"
              stroke="#111827"
              strokeWidth="2.5"
            />
            {/* Wing Feather ridges */}
            <path d="M185 45 Q165 70 150 88" stroke="#374151" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M172 58 Q155 80 140 92" stroke="#374151" strokeWidth="2.5" strokeLinecap="round" />
          </g>

          {/* Tail Feathers */}
          <path d="M90 115 L82 142 L100 136 L118 142 L110 115 Z" fill="#111827" stroke="#1F2937" strokeWidth="2" />

          {/* Body */}
          <ellipse cx="100" cy="85" rx="36" ry="34" fill="#1F2937" stroke="#111827" strokeWidth="2.5" />
          <ellipse cx="100" cy="88" rx="26" ry="24" fill="#374151" />

          {/* Head */}
          <circle cx="100" cy="50" r="32" fill="#1F2937" stroke="#111827" strokeWidth="2.5" />
          
          {/* Beak */}
          <polygon points="100,55 90,66 110,66" fill="#4B5563" stroke="#1F2937" strokeWidth="2" />
          <polygon points="100,72 88,65 112,65" fill="#374151" />

          {/* Eyes */}
          <g className="animate-pulse" style={{ animationDuration: '3s' }}>
            <circle cx="85" cy="46" r="7" fill="#FFFFFF" />
            <circle cx="85" cy="46" r="4.5" fill="#111827" />
            <circle cx="83.5" cy="44.5" r="1.8" fill="#FFFFFF" />

            <circle cx="115" cy="46" r="7" fill="#FFFFFF" />
            <circle cx="115" cy="46" r="4.5" fill="#111827" />
            <circle cx="113.5" cy="44.5" r="1.8" fill="#FFFFFF" />
          </g>

          {/* Cheeks */}
          <circle cx="76" cy="54" r="5" fill="#FDA4AF" opacity="0.8" />
          <circle cx="124" cy="54" r="5" fill="#FDA4AF" opacity="0.8" />

          {/* Feet */}
          <path d="M90 118 L88 128 M90 128 L84 132 M90 128 L94 132" stroke="#4B5563" strokeWidth="3" strokeLinecap="round" />
          <path d="M110 118 L112 128 M110 128 L106 132 M110 128 L116 132" stroke="#4B5563" strokeWidth="3" strokeLinecap="round" />
        </svg>
      </div>
    );
  }

  // Perched pose (Round, cute, attentive like in picture book)
  return (
    <div className={`inline-block ${className}`} style={{ width: size, height: size * 1.15 }}>
      <svg viewBox="0 0 140 160" className="w-full h-full drop-shadow-md select-none" fill="none">
        {/* Tail sticking out behind */}
        <path d="M55 125 L30 152 L46 142 L58 135 Z" fill="#111827" stroke="#1F2937" strokeWidth="1.5" />

        {/* Body */}
        <ellipse cx="70" cy="98" rx="42" ry="38" fill="#1F2937" stroke="#111827" strokeWidth="2.5" />
        
        {/* Fluffy belly tone */}
        <ellipse cx="70" cy="104" rx="30" ry="26" fill="#374151" />

        {/* Folded Wings */}
        <path
          d="M32 90 Q40 125 55 128 Q44 110 38 88 Z"
          fill="#111827"
          stroke="#374151"
          strokeWidth="2"
        />
        <path
          d="M108 90 Q100 125 85 128 Q96 110 102 88 Z"
          fill="#111827"
          stroke="#374151"
          strokeWidth="2"
        />

        {/* Head */}
        <circle cx="70" cy="54" r="36" fill="#1F2937" stroke="#111827" strokeWidth="2.5" />
        
        {/* Beak - Sturdy and cute */}
        <polygon points="70,58 58,72 82,72" fill="#4B5563" stroke="#111827" strokeWidth="2" />
        <line x1="59" y1="71" x2="81" y2="71" stroke="#1F2937" strokeWidth="1.5" />

        {/* Large shiny eyes */}
        {pose === 'happy' ? (
          <g>
            <path d="M48 50 Q55 42 62 50" stroke="#F9FAFB" strokeWidth="3" strokeLinecap="round" fill="none" />
            <path d="M78 50 Q85 42 92 50" stroke="#F9FAFB" strokeWidth="3" strokeLinecap="round" fill="none" />
          </g>
        ) : (
          <g className="animate-pulse" style={{ animationDuration: '3.2s' }}>
            {/* Left eye */}
            <circle cx="54" cy="48" r="8" fill="#FFFFFF" stroke="#111827" strokeWidth="1.5" />
            <circle cx="54" cy="48" r="5" fill="#111827" />
            <circle cx="52" cy="46" r="2" fill="#FFFFFF" />
            <circle cx="55.5" cy="50" r="1" fill="#FFFFFF" />

            {/* Right eye */}
            <circle cx="86" cy="48" r="8" fill="#FFFFFF" stroke="#111827" strokeWidth="1.5" />
            <circle cx="86" cy="48" r="5" fill="#111827" />
            <circle cx="84" cy="46" r="2" fill="#FFFFFF" />
            <circle cx="87.5" cy="50" r="1" fill="#FFFFFF" />
          </g>
        )}

        {/* Blushing pink cheeks */}
        <ellipse cx="44" cy="58" rx="6" ry="4.5" fill="#FDA4AF" opacity="0.85" />
        <ellipse cx="96" cy="58" rx="6" ry="4.5" fill="#FDA4AF" opacity="0.85" />

        {/* Feet perched */}
        <g>
          {/* Left foot */}
          <path d="M56 134 L56 144 M52 144 L60 144" stroke="#4B5563" strokeWidth="3.5" strokeLinecap="round" />
          {/* Right foot */}
          <path d="M84 134 L84 144 M80 144 L88 144" stroke="#4B5563" strokeWidth="3.5" strokeLinecap="round" />
        </g>
      </svg>
    </div>
  );
};
