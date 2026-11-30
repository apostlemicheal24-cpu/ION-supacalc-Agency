import React from 'react';

interface LogoProps {
  className?: string;
  variant?: 'full' | 'mark' | 'horizontal';
  theme?: 'light' | 'dark';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showTagline?: boolean;
}

export const Logo: React.FC<LogoProps> = ({
  className = '',
  variant = 'horizontal',
  theme = 'light',
  size = 'md',
  showTagline = false,
}) => {
  const isDark = theme === 'dark';

  const sizeClasses = {
    sm: 'h-8',
    md: 'h-10',
    lg: 'h-14',
    xl: 'h-20',
  }[size];

  // Exact Brand Emblem from official template:
  // - 3 modern structural skyscrapers (grey, royal blue, deep navy)
  // - Arched cable-stayed viaduct bridge with vertical truss cables
  // - Dynamic sweeping vibrant orange foundation swoop beneath
  const OfficialEmblem = () => (
    <svg
      viewBox="0 0 140 110"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full drop-shadow-xs"
      aria-hidden="true"
    >
      {/* 1. Left building (slate grey) */}
      <polygon points="26,45 42,38 42,75 26,75" fill="#4A5568" />
      {/* Left building windows */}
      <rect x="29" y="47" width="3" height="4" fill="#FFFFFF" opacity="0.9" />
      <rect x="35" y="45" width="3" height="4" fill="#FFFFFF" opacity="0.9" />
      <rect x="29" y="55" width="3" height="4" fill="#FFFFFF" opacity="0.9" />
      <rect x="35" y="53" width="3" height="4" fill="#FFFFFF" opacity="0.9" />
      <rect x="29" y="63" width="3" height="4" fill="#FFFFFF" opacity="0.9" />
      <rect x="35" y="61" width="3" height="4" fill="#FFFFFF" opacity="0.9" />

      {/* 2. Middle Tallest Skyscraper (Royal Engineering Blue) */}
      <polygon points="46,14 74,6 74,75 46,75" fill="#0072CE" />
      {/* Middle building windows */}
      <rect x="50" y="18" width="4" height="5" fill="#FFFFFF" />
      <rect x="57" y="16" width="4" height="5" fill="#FFFFFF" />
      <rect x="64" y="14" width="4" height="5" fill="#FFFFFF" />

      <rect x="50" y="27" width="4" height="5" fill="#FFFFFF" />
      <rect x="57" y="25" width="4" height="5" fill="#FFFFFF" />
      <rect x="64" y="23" width="4" height="5" fill="#FFFFFF" />

      <rect x="50" y="36" width="4" height="5" fill="#FFFFFF" />
      <rect x="57" y="34" width="4" height="5" fill="#FFFFFF" />
      <rect x="64" y="32" width="4" height="5" fill="#FFFFFF" />

      <rect x="50" y="45" width="4" height="5" fill="#FFFFFF" />
      <rect x="57" y="43" width="4" height="5" fill="#FFFFFF" />
      <rect x="64" y="41" width="4" height="5" fill="#FFFFFF" />

      <rect x="50" y="54" width="4" height="5" fill="#FFFFFF" />
      <rect x="57" y="52" width="4" height="5" fill="#FFFFFF" />
      <rect x="64" y="50" width="4" height="5" fill="#FFFFFF" />

      {/* 3. Right Building (Deep Navy / Dark Charcoal) */}
      <polygon points="76,34 94,28 94,75 76,75" fill="#0B1E36" />
      <rect x="79" y="36" width="3.5" height="4" fill="#FFFFFF" opacity="0.85" />
      <rect x="86" y="34" width="3.5" height="4" fill="#FFFFFF" opacity="0.85" />
      <rect x="79" y="44" width="3.5" height="4" fill="#FFFFFF" opacity="0.85" />
      <rect x="86" y="42" width="3.5" height="4" fill="#FFFFFF" opacity="0.85" />
      <rect x="79" y="52" width="3.5" height="4" fill="#FFFFFF" opacity="0.85" />
      <rect x="86" y="50" width="3.5" height="4" fill="#FFFFFF" opacity="0.85" />

      {/* 4. Arched Bridge Structure (Deep Navy Arc + Roadway) */}
      <path
        d="M6,80 C32,54 88,54 114,80 C96,65 52,65 6,80 Z"
        fill="#0B1E36"
      />
      {/* Lower bridge arch border */}
      <path
        d="M12,81 C38,62 82,62 108,81"
        stroke="#0B1E36"
        strokeWidth="4"
        fill="none"
      />
      {/* Bridge roadway deck */}
      <path
        d="M4,83 C35,69 85,69 116,83 L114,88 C85,73 35,73 6,88 Z"
        fill="#0B1E36"
      />
      {/* Roadway white dividing segments */}
      <path
        d="M20,83.5 L28,80.5 M38,77 L48,74.5 M60,73.5 L70,73.5 M82,75 L92,78 M100,81 L108,84"
        stroke="#FFFFFF"
        strokeWidth="1.5"
        strokeLinecap="round"
      />

      {/* Vertical Bridge Suspension Cables (White) */}
      <line x1="32" y1="71" x2="32" y2="78" stroke="#FFFFFF" strokeWidth="1.5" />
      <line x1="42" y1="66" x2="42" y2="76" stroke="#FFFFFF" strokeWidth="1.5" />
      <line x1="52" y1="63" x2="52" y2="74" stroke="#FFFFFF" strokeWidth="1.5" />
      <line x1="60" y1="62" x2="60" y2="74" stroke="#FFFFFF" strokeWidth="1.5" />
      <line x1="68" y1="63" x2="68" y2="74" stroke="#FFFFFF" strokeWidth="1.5" />
      <line x1="78" y1="66" x2="78" y2="76" stroke="#FFFFFF" strokeWidth="1.5" />
      <line x1="88" y1="71" x2="88" y2="79" stroke="#FFFFFF" strokeWidth="1.5" />

      {/* 5. Sweeping Orange Dynamic Swath (Foundation Base) */}
      <path
        d="M34,92 C48,90 74,88 94,93 C82,100 50,102 34,92 Z"
        fill="#F36F21"
      />
      <polygon points="34,92 50,90 86,96 72,102" fill="#F36F21" />
    </svg>
  );

  if (variant === 'mark') {
    return (
      <div className={`aspect-[14/11] ${sizeClasses} ${className}`}>
        <OfficialEmblem />
      </div>
    );
  }

  return (
    <div className={`flex items-center gap-1.5 sm:gap-3 ${className}`}>
      {/* Official Emblem Mark */}
      <div className={`aspect-[14/11] shrink-0 ${sizeClasses}`}>
        <OfficialEmblem />
      </div>

      {/* Wordmark Exact Match */}
      <div className="flex flex-col justify-center leading-tight min-w-0">
        <div className="flex items-baseline tracking-tight font-extrabold text-sm sm:text-xl md:text-2xl whitespace-nowrap">
          <span
            className={
              isDark ? 'text-white' : 'text-[#0B1E36]'
            }
          >
            ION&nbsp;
          </span>
          <span className="text-[#0072CE]">
            Supa
          </span>
          <span className="text-[#F36F21]">
            Calc
          </span>
        </div>

        {/* Company Subtitle with Hyphens */}
        <div
          className={`text-[7px] sm:text-[9.5px] md:text-[10.5px] font-bold tracking-wider uppercase flex items-center gap-0.5 sm:gap-1 mt-0.5 whitespace-nowrap ${
            isDark ? 'text-slate-300' : 'text-[#0B1E36]'
          }`}
        >
          <span className="hidden sm:inline text-slate-400">—</span>
          <span>STRUCTURES &amp; CONSTRUCTION LTD</span>
          <span className="hidden sm:inline text-slate-400">—</span>
        </div>

        {/* Optional Tagline */}
        {showTagline && (
          <div className="text-[10px] md:text-[11px] italic font-medium mt-0.5 tracking-tight">
            <span className={isDark ? 'text-slate-300' : 'text-slate-600'}>
              Engineering{' '}
            </span>
            <span className="text-[#0072CE] font-bold">Strength</span>
            <span className={isDark ? 'text-slate-300' : 'text-slate-600'}>
              .{' '}Building{' '}
            </span>
            <span className="text-[#F36F21] font-bold">Confidence</span>
            <span className={isDark ? 'text-slate-300' : 'text-slate-600'}>.</span>
          </div>
        )}
      </div>
    </div>
  );
};
