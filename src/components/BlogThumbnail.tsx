import React from 'react';
import { BlogPost } from '../data/blogs';
import { Language } from '../data/translations';

interface BlogThumbnailProps {
  post: BlogPost;
  lang: Language;
  className?: string;
}

const PHOTO_BACKGROUNDS: Record<number, string> = {
  1: '/src/assets/images/hero_roadside_rescue_1797573217554.jpg',
  5: '/src/assets/images/service_battery_jump_1797573218061.jpg',
  6: '/src/assets/images/blog_wet_tyre_grip_1797573217868.jpg',
  16: '/src/assets/images/service_tyre_change_1797573215863.jpg',
};

const THUMBNAIL_METRICS: Record<number, { code: string; labelMs: string; labelEn: string }> = {
  1: { code: 'HAZARD 01', labelMs: 'Lebuh Raya', labelEn: 'Highway Safety' },
  2: { code: '32 PSI', labelMs: 'Tekanan Tepat', labelEn: 'Optimal PSI' },
  3: { code: 'DOT 2425', labelMs: 'Tarikh Kilang', labelEn: 'Manufacture Date' },
  4: { code: 'PATCH 6MM', labelMs: 'Cacing vs Cendawan', labelEn: 'Plug vs Mushroom' },
  5: { code: '12.6V DC', labelMs: 'Ujian Bateri', labelEn: 'Battery Health' },
  6: { code: 'WET GRIP', labelMs: 'Hujan Lebat', labelEn: 'Monsoon Control' },
  7: { code: '1.6MM TWI', labelMs: 'Baki Bunga', labelEn: 'Tread Depth' },
  8: { code: '60 PSI', labelMs: 'Tayar Ganti', labelEn: 'Spare Tyre' },
  9: { code: 'LEVEL B2', labelMs: 'Parkir Basement', labelEn: 'Basement Rescue' },
  10: { code: '10,000 KM', labelMs: 'Penjajaran Roda', labelEn: 'Wheel Alignment' },
  11: { code: 'RIM CHECK', labelMs: 'Kesan Lubang', labelEn: 'Pothole Impact' },
  12: { code: 'FWD X-ROT', labelMs: 'Tukar Silang', labelEn: 'Tyre Rotation' },
  13: { code: '195/55 R15', labelMs: 'Kod Saiz', labelEn: 'Size Markings' },
  14: { code: '80 KM/H', labelMs: 'Run-Flat RFT', labelEn: 'Run-Flat Limits' },
  15: { code: 'VALVE CORE', labelMs: 'Injap Bocor', labelEn: 'Valve Check' },
  16: { code: 'TORQUE OK', labelMs: 'Tukar Sendiri', labelEn: 'DIY Swap Steps' },
  17: { code: 'N₂ 78%+', labelMs: 'Nitrogen vs Udara', labelEn: 'Nitrogen vs Air' },
  18: { code: '10 ITEMS', labelMs: 'Kit Kecemasan', labelEn: 'Emergency Kit' },
  19: { code: '14.2V ALT', labelMs: 'Alternator', labelEn: 'Charging System' },
  20: { code: 'EFB / AGM', labelMs: 'Start-Stop', labelEn: 'Eco Idle Spec' },
  21: { code: '55°C TAR', labelMs: 'Cuaca Panas', labelEn: 'Tropical Heat' },
  22: { code: 'NIGHT OPS', labelMs: 'Memandu Malam', labelEn: 'Night Express' },
  23: { code: 'NVH CHECK', labelMs: 'Stereng Gegar', labelEn: 'Vibration Fix' },
  24: { code: 'UHP / A-T', labelMs: 'Jenis Tayar', labelEn: 'Tread Selection' },
  25: { code: 'IDLE CARE', labelMs: 'Parkir Lama', labelEn: 'Long Parking' },
  26: { code: '8-POINT', labelMs: 'Balik Kampung', labelEn: 'Pre-Trip Check' },
  27: { code: 'JPJ 1.6MM', labelMs: 'Bahaya Botak', labelEn: 'Bald Tyre Risk' },
  28: { code: 'EV XL', labelMs: 'Tayar EV', labelEn: 'EV Tyre Care' },
  29: { code: 'LOCK NUT', labelMs: 'Nat Roda', labelEn: 'Lug Nut Torque' },
  30: { code: '24/7 PIN', labelMs: 'WhatsApp Segera', labelEn: 'Fast Dispatch' },
};

const BG_THEMES: Record<BlogPost['category'], { from: string; to: string; accent: string }> = {
  emergency: { from: '#121B3D', to: '#1D2D68', accent: '#88D613' },
  'tyre-care': { from: '#101836', to: '#1B2A5E', accent: '#9BE726' },
  'battery-auto': { from: '#131D42', to: '#213370', accent: '#88D613' },
  'driving-safety': { from: '#0E1633', to: '#1C2B5C', accent: '#A3E635' },
};

export const BlogThumbnail: React.FC<BlogThumbnailProps> = ({
  post,
  lang,
  className = '',
}) => {
  const photo = PHOTO_BACKGROUNDS[post.id];
  const meta = THUMBNAIL_METRICS[post.id] || {
    code: `GUIDE #${post.id}`,
    labelMs: 'Ihsan Tayar',
    labelEn: 'Ihsan Tayar',
  };
  const palette = BG_THEMES[post.category];

  return (
    <div
      className={`relative aspect-16/9 w-full overflow-hidden rounded-lg border border-white/10 bg-[#101836] ${className}`}
    >
      {photo ? (
        <>
          <img
            src={photo}
            alt={post.title[lang]}
            loading="lazy"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0D142B]/90 via-[#151F42]/35 to-transparent" />
        </>
      ) : (
        <svg
          viewBox="0 0 320 180"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-full w-full transition-transform duration-300 group-hover:scale-105"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={`grad-${post.id}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={palette.from} />
              <stop offset="100%" stopColor={palette.to} />
            </linearGradient>
          </defs>

          <rect width="320" height="180" fill={`url(#grad-${post.id})`} />

          {/* Subtle Blueprint Grid */}
          <g stroke="#FFFFFF" strokeOpacity="0.06" strokeWidth="1">
            <line x1="0" y1="45" x2="320" y2="45" />
            <line x1="0" y1="90" x2="320" y2="90" />
            <line x1="0" y1="135" x2="320" y2="135" />
            <line x1="80" y1="0" x2="80" y2="180" />
            <line x1="160" y1="0" x2="160" y2="180" />
            <line x1="240" y1="0" x2="240" y2="180" />
          </g>

          {/* Diagonal Speed Stripes */}
          <path
            d="M200 0L240 0L170 180L130 180Z"
            fill={palette.accent}
            fillOpacity="0.07"
          />

          {/* Unique Thematic Vector Illustration per Category + Post ID Offset */}
          {post.category === 'tyre-care' && (
            <g transform={`translate(${185 + ((post.id * 7) % 24)} 90)`}>
              {/* Precision Tyre & Rim Diagram */}
              <circle cx="0" cy="0" r="56" fill="#0B1024" stroke="#30417D" strokeWidth="2.5" />
              <circle
                cx="0"
                cy="0"
                r="49"
                stroke="#1E2C5E"
                strokeWidth="7"
                strokeDasharray="8 5"
              />
              <circle cx="0" cy="0" r="32" fill="#151F42" stroke={palette.accent} strokeWidth="4" />
              {[0, 60, 120, 180, 240, 300].map((deg) => (
                <line
                  key={deg}
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="-30"
                  stroke={palette.accent}
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  transform={`rotate(${deg + post.id * 11})`}
                />
              ))}
              <circle cx="0" cy="0" r="9" fill="#0B1024" stroke={palette.accent} strokeWidth="2.5" />
            </g>
          )}

          {post.category === 'emergency' && (
            <g transform="translate(210 92)">
              {/* Emergency Warning Cone + Beacon + Wheel */}
              <circle cx="15" cy="0" r="46" stroke={palette.accent} strokeOpacity="0.22" strokeWidth="2" strokeDasharray="6 4" />
              <path d="M-20 34L0 -28L20 34H-20Z" fill="#0B1024" stroke={palette.accent} strokeWidth="3" />
              <path d="M-11 8H11L15 20H-15L-11 8Z" fill={palette.accent} />
              <rect x="-28" y="34" width="56" height="8" rx="3" fill="#2A3973" />
              <circle cx="48" cy="-24" r="14" fill="#151F42" stroke={palette.accent} strokeWidth="2.5" />
              <path d="M48 -31V-22M48 -17V-16" stroke={palette.accent} strokeWidth="2.5" strokeLinecap="round" />
            </g>
          )}

          {post.category === 'battery-auto' && (
            <g transform="translate(175 46)">
              {/* Car Battery + Voltage Waveform */}
              <rect x="0" y="14" width="108" height="72" rx="8" fill="#0B1024" stroke="#394B87" strokeWidth="2.5" />
              <rect x="16" y="4" width="20" height="10" rx="2" fill={palette.accent} />
              <rect x="72" y="4" width="20" height="10" rx="2" fill="#E2E8F0" />
              <path d="M26 30V42M20 36H32" stroke={palette.accent} strokeWidth="3" strokeLinecap="round" />
              <path d="M76 36H88" stroke="#E2E8F0" strokeWidth="3" strokeLinecap="round" />
              <path
                d="M18 66L36 66L45 48L57 74L68 56L76 66L92 66"
                stroke={palette.accent}
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>
          )}

          {post.category === 'driving-safety' && (
            <g transform="translate(165 32)">
              {/* Highway Lane + Tyre Grip Wave */}
              <path d="M25 115L65 5H115L145 115H25Z" fill="#0B1024" stroke="#394B87" strokeWidth="2" />
              <line x1="88" y1="15" x2="88" y2="35" stroke={palette.accent} strokeWidth="4" strokeLinecap="round" />
              <line x1="88" y1="48" x2="88" y2="70" stroke={palette.accent} strokeWidth="4" strokeLinecap="round" />
              <line x1="88" y1="84" x2="88" y2="106" stroke={palette.accent} strokeWidth="4" strokeLinecap="round" />
              <circle cx="42" cy="86" r="18" fill="#151F42" stroke={palette.accent} strokeWidth="3" />
              <circle cx="42" cy="86" r="6" fill={palette.accent} />
            </g>
          )}

          {/* Left Spec Badge Card */}
          <rect x="18" y="22" width="118" height="32" rx="6" fill="#0B1024" fillOpacity="0.85" stroke={palette.accent} strokeOpacity="0.45" />
          <text
            x="28"
            y="43"
            fill={palette.accent}
            fontSize="13"
            fontWeight="700"
            fontFamily="JetBrains Mono, monospace"
          >
            {meta.code}
          </text>
        </svg>
      )}

      {/* Clean Bottom Caption Overlay */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between px-3.5 py-2.5 bg-gradient-to-t from-[#0B1024]/90 to-transparent">
        <span className="font-mono-tabular text-[11px] font-bold text-[#88D613]">
          #{String(post.id).padStart(2, '0')} · {meta.code}
        </span>
        <span className="text-[11px] font-medium text-slate-200">
          {lang === 'ms' ? meta.labelMs : meta.labelEn}
        </span>
      </div>
    </div>
  );
};
