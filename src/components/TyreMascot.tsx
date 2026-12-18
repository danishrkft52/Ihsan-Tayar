import React, { useState } from 'react';

export type MascotPose = 'hero' | 'mechanic' | 'cheer' | 'gauge' | 'reading';

interface TyreMascotProps {
  pose?: MascotPose;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  interactive?: boolean;
  label?: string;
}

const SIZE_MAP: Record<NonNullable<TyreMascotProps['size']>, string> = {
  xs: 'w-10 h-10',
  sm: 'w-14 h-14',
  md: 'w-20 h-20',
  lg: 'w-28 h-28',
  xl: 'w-36 h-36 sm:w-44 sm:h-44',
};

export const IhsanLogoMark: React.FC<{ className?: string }> = ({
  className = 'w-9 h-9',
}) => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Dark Sculpted Tyre Sidewall & Tread */}
    <circle cx="32" cy="32" r="28" fill="#0B1024" stroke="#30417D" strokeWidth="2" />
    <circle
      cx="32"
      cy="32"
      r="25"
      stroke="#1D2A59"
      strokeWidth="4"
      strokeDasharray="5.5 3"
    />
    {/* Green Alloy Rim */}
    <circle cx="32" cy="32" r="16.5" fill="#151F42" stroke="#88D613" strokeWidth="3.8" />
    <circle cx="32" cy="32" r="13" stroke="#9BE726" strokeOpacity="0.35" strokeWidth="1" />
    {/* 5 Precision Green Rim Spokes */}
    {[0, 72, 144, 216, 288].map((deg) => (
      <g key={deg} transform={`rotate(${deg} 32 32)`}>
        <path
          d="M30 32L29 17.5H35L34 32Z"
          fill="#88D613"
        />
      </g>
    ))}
    {/* Center Hub Cap & Lug Nuts */}
    <circle cx="32" cy="32" r="5.5" fill="#0B1024" stroke="#88D613" strokeWidth="2" />
    <circle cx="32" cy="32" r="2" fill="#88D613" />
  </svg>
);

export const TyreMascot: React.FC<TyreMascotProps> = ({
  pose = 'hero',
  size = 'md',
  className = '',
  interactive = true,
  label,
}) => {
  const [boosted, setBoosted] = useState(false);

  const handleInteract = () => {
    if (!interactive) return;
    setBoosted(true);
    window.setTimeout(() => setBoosted(false), 600);
  };

  return (
    <div
      onClick={handleInteract}
      role={interactive ? 'button' : undefined}
      tabIndex={interactive ? 0 : undefined}
      onKeyDown={(e) => {
        if (interactive && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault();
          handleInteract();
        }
      }}
      aria-label={label || 'Ihsan Tayar Mascot'}
      className={`relative inline-flex items-center justify-center select-none ${
        interactive
          ? 'cursor-pointer group focus-visible:outline-2 focus-visible:outline-[#88D613] rounded-full'
          : ''
      } ${SIZE_MAP[size]} ${className}`}
    >
      <svg
        viewBox="0 0 160 160"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`w-full h-full drop-shadow-[0_12px_20px_rgba(0,0,0,0.4)] transition-transform duration-300 ease-out ${
          boosted
            ? 'scale-110 -rotate-12'
            : 'animate-mascot-idle group-hover:scale-105'
        }`}
      >
        <defs>
          <radialGradient id="tyreRubber" cx="50%" cy="45%" r="55%">
            <stop offset="0%" stopColor="#263257" />
            <stop offset="70%" stopColor="#121A36" />
            <stop offset="100%" stopColor="#0A0F24" />
          </radialGradient>
          <linearGradient id="rimMetal" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F8FAFC" />
            <stop offset="50%" stopColor="#CBD5E1" />
            <stop offset="100%" stopColor="#64748B" />
          </linearGradient>
          <linearGradient id="limeBeacon" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#B8F542" />
            <stop offset="100%" stopColor="#6FB80B" />
          </linearGradient>
        </defs>

        {/* Ground Shadow */}
        <ellipse cx="80" cy="148" rx="44" ry="7" fill="#060A19" fillOpacity="0.5" />

        {/* Left Arm */}
        <g className={pose === 'hero' || pose === 'cheer' ? 'animate-mascot-wobble' : ''}>
          <path
            d="M27 88C16 84 12 72 17 61"
            stroke="#1B2756"
            strokeWidth="10"
            strokeLinecap="round"
          />
          <circle cx="17" cy="59" r="8" fill="#88D613" stroke="#101836" strokeWidth="2.5" />
          {pose === 'cheer' && (
            <path
              d="M17 44L19.5 49.5L25.5 50L21 54L22.5 60L17 57L11.5 60L13 54L8.5 50L14.5 49.5L17 44Z"
              fill="#9BE726"
            />
          )}
        </g>

        {/* Right Arm + Contextual Tool */}
        <g className={pose === 'mechanic' ? 'animate-mascot-wobble' : ''}>
          <path
            d="M133 88C144 84 148 72 142 61"
            stroke="#1B2756"
            strokeWidth="10"
            strokeLinecap="round"
          />
          <circle cx="142" cy="59" r="8" fill="#88D613" stroke="#101836" strokeWidth="2.5" />
          {pose === 'mechanic' && (
            <g transform="translate(132 34) rotate(22)">
              <rect x="6" y="10" width="6" height="24" rx="2.5" fill="#E2E8F0" />
              <path
                d="M3 7C3 3.5 6 1 9 1C12 1 15 3.5 15 7C15 9.5 13 11 11 12L7 12C5 11 3 9.5 3 7Z"
                fill="#F8FAFC"
              />
              <rect x="7.5" y="1.5" width="3" height="5" fill="#101836" />
            </g>
          )}
          {pose === 'gauge' && (
            <g transform="translate(133 34)">
              <circle cx="10" cy="12" r="9" fill="#101836" stroke="#88D613" strokeWidth="2.5" />
              <path d="M10 12L14 8" stroke="#9BE726" strokeWidth="2" strokeLinecap="round" />
            </g>
          )}
          {pose === 'reading' && (
            <g transform="translate(128 45)">
              <rect
                x="0"
                y="2"
                width="18"
                height="14"
                rx="2"
                fill="#FFFFFF"
                stroke="#1B2756"
                strokeWidth="2"
              />
              <line x1="9" y1="2" x2="9" y2="16" stroke="#94A3B8" strokeWidth="1.5" />
            </g>
          )}
        </g>

        {/* Outer Tyre Tread Block Notches */}
        <g>
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
            <rect
              key={deg}
              x="74"
              y="18"
              width="12"
              height="9"
              rx="2.5"
              fill="#0D142B"
              stroke="#88D613"
              strokeOpacity="0.45"
              strokeWidth="1"
              transform={`rotate(${deg} 80 82)`}
            />
          ))}
        </g>

        {/* Main Tyre Body */}
        <circle
          cx="80"
          cy="82"
          r="56"
          fill="url(#tyreRubber)"
          stroke="#394B87"
          strokeWidth="2.5"
        />

        {/* Subtle Sidewall Groove Ring */}
        <circle
          cx="80"
          cy="82"
          r="46"
          stroke="#88D613"
          strokeOpacity="0.45"
          strokeWidth="1.75"
          strokeDasharray="10 6"
        />

        {/* Alloy Rim Ring */}
        <circle
          cx="80"
          cy="82"
          r="37"
          fill="#101836"
          stroke="url(#rimMetal)"
          strokeWidth="4.5"
        />

        {/* Rim Spokes Background */}
        <g opacity="0.28">
          {[0, 60, 120, 180, 240, 300].map((deg) => (
            <rect
              key={deg}
              x="77.5"
              y="47"
              width="5"
              height="35"
              rx="2"
              fill="#CBD5E1"
              transform={`rotate(${deg} 80 82)`}
            />
          ))}
        </g>

        {/* Face Visor Shield */}
        <circle cx="80" cy="82" r="28" fill="#151F42" stroke="#3B4D8C" strokeWidth="1.5" />

        {/* Navy Cap + Lime Beacon */}
        <g>
          <path
            d="M47 45C54 27 106 27 113 45H47Z"
            fill="#1B2756"
            stroke="#88D613"
            strokeWidth="1.5"
          />
          <path d="M43 45H118C121 45 123 48 119 49H44C41 49 41 45 43 45Z" fill="#27397A" />
          <rect
            x="70"
            y="20"
            width="20"
            height="12"
            rx="6"
            fill="url(#limeBeacon)"
            className="animate-beacon"
          />
          <rect x="67" y="30" width="26" height="4" rx="1.5" fill="#FFFFFF" />
        </g>

        {/* Expressive Animated Eyes */}
        <g className="animate-mascot-blink">
          <rect x="63" y="72" width="11" height="14" rx="5.5" fill="#88D613" />
          <circle cx="69" cy="77" r="2.3" fill="#0B1126" />
          <circle cx="67.5" cy="75.5" r="1" fill="#FFFFFF" />

          <rect x="86" y="72" width="11" height="14" rx="5.5" fill="#88D613" />
          <circle cx="92" cy="77" r="2.3" fill="#0B1126" />
          <circle cx="90.5" cy="75.5" r="1" fill="#FFFFFF" />
        </g>

        {/* Friendly Smile */}
        <path
          d="M68 94C73 100 87 100 92 94"
          stroke="#FFFFFF"
          strokeWidth="3.5"
          strokeLinecap="round"
        />

        {/* High-Vis Lime Safety Collar */}
        <path
          d="M52 128L64 122H96L108 128"
          stroke="#88D613"
          strokeWidth="4"
          strokeLinecap="round"
        />

        {/* Boots */}
        <rect
          x="52"
          y="135"
          width="20"
          height="10"
          rx="5"
          fill="#1B2756"
          stroke="#4F63A6"
          strokeWidth="1.5"
        />
        <rect
          x="88"
          y="135"
          width="20"
          height="10"
          rx="5"
          fill="#1B2756"
          stroke="#4F63A6"
          strokeWidth="1.5"
        />
      </svg>
    </div>
  );
};

export const SpinningWheelIcon: React.FC<{ className?: string; fast?: boolean }> = ({
  className = 'w-6 h-6',
  fast = false,
}) => (
  <svg
    viewBox="0 0 48 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`${className} ${fast ? 'animate-tyre-spin-fast' : 'animate-tyre-spin'}`}
    aria-hidden="true"
  >
    <circle cx="24" cy="24" r="20" stroke="currentColor" strokeWidth="6" />
    <circle cx="24" cy="24" r="13" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.5" />
    <circle cx="24" cy="24" r="4.5" fill="currentColor" />
    {[0, 72, 144, 216, 288].map((deg) => (
      <line
        key={deg}
        x1="24"
        y1="24"
        x2="24"
        y2="9"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        transform={`rotate(${deg} 24 24)`}
      />
    ))}
  </svg>
);

export const TyreTreadDivider: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div
    className={`relative w-full overflow-hidden border-y border-white/10 bg-[#111938] py-2.5 ${className}`}
    aria-hidden="true"
  >
    <div className="flex w-[200%] animate-tread-marquee">
      {[0, 1].map((loop) => (
        <div key={loop} className="flex w-1/2 items-center justify-around gap-8 px-4">
          {Array.from({ length: 12 }).map((_, idx) => (
            <div key={idx} className="flex items-center gap-4 opacity-45">
              <svg width="38" height="14" viewBox="0 0 38 14" fill="none">
                <path
                  d="M2 12L10 2H17L9 12H2ZM15 12L23 2H30L22 12H15ZM28 12L36 2H38L30 12H28Z"
                  fill="#88D613"
                />
              </svg>
            </div>
          ))}
        </div>
      ))}
    </div>
  </div>
);
