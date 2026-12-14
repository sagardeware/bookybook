import React from 'react';

/**
 * Die-cut vinyl developer / IT stickers pasted organically around the
 * corners and margins of the vintage cloth notebook cover.
 * Positioned carefully so they frame — never obscure — the Nameplate
 * and Contact Details stickers across both mobile and desktop sizes.
 */
export const DeveloperStickers: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[15] overflow-hidden select-none"
    >
      {/* 1. Classic Steaming Java Cup Vinyl Sticker — Top-Right */}
      <div
        className="absolute top-[22px] right-[18px] sm:top-[30px] sm:right-[28px] rotate-[9deg] origin-center drop-shadow-[0_4px_7px_rgba(8,14,10,0.48)]"
      >
        <svg
          viewBox="0 0 92 98"
          className="h-[62px] w-[58px] sm:h-[84px] sm:w-[78px]"
        >
          {/* Die-cut white vinyl outline */}
          <path
            d="M46 5 C65 5, 81 17, 84 36 C89 40, 89 56, 80 63 C77 80, 65 92, 46 92 C25 92, 12 79, 10 58 C8 34, 22 5, 46 5 Z"
            fill="#faf5e8"
            stroke="#e8dec6"
            strokeWidth="1.2"
          />
          {/* Inner cream badge */}
          <circle cx="46" cy="50" r="34" fill="#f3ebd6" stroke="#d8cab0" strokeWidth="1" />
          {/* Iconic red steam waves */}
          <path
            d="M42 41 C37 35, 48 31, 43 24 C39 19, 46 15, 50 12"
            fill="none"
            stroke="#c93b2b"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <path
            d="M52 40 C48 35, 57 31, 53 25 C50 21, 55 18, 58 16"
            fill="none"
            stroke="#c93b2b"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          {/* Blue coffee cup body */}
          <path
            d="M27 47 H61 C61 60, 55 68, 44 68 C33 68, 27 60, 27 47 Z"
            fill="#1f5c99"
          />
          {/* Cup handle */}
          <path
            d="M60 50 H66 C70 50, 70 60, 64 60 H59"
            fill="none"
            stroke="#1f5c99"
            strokeWidth="3.6"
            strokeLinecap="round"
          />
          {/* Saucer ellipse */}
          <ellipse cx="44" cy="72" rx="22" ry="3.6" fill="#2b6cb0" opacity="0.88" />
          {/* JAVA label */}
          <text
            x="44"
            y="60"
            textAnchor="middle"
            fill="#faf5e8"
            fontSize="10.5"
            fontWeight="700"
            fontFamily="IBM Plex Mono, monospace"
            letterSpacing="0.8"
          >
            JAVA
          </text>
        </svg>
      </div>

      {/* 2. Retro Terminal Window Sticker ("$ sudo !!") — Upper-Left near spine */}
      <div
        className="absolute top-[28px] left-[36px] sm:top-[38px] sm:left-[56px] -rotate-[7deg] origin-center drop-shadow-[0_4px_7px_rgba(8,14,10,0.48)]"
      >
        <svg
          viewBox="0 0 116 64"
          className="h-[42px] w-[76px] sm:h-[54px] sm:w-[98px]"
        >
          {/* Die-cut white vinyl border */}
          <rect
            x="2"
            y="2"
            width="112"
            height="60"
            rx="10"
            fill="#faf5e8"
            stroke="#e5dac2"
            strokeWidth="1"
          />
          {/* Terminal body */}
          <rect x="7" y="7" width="102" height="50" rx="6" fill="#1e242b" />
          {/* Title bar */}
          <rect x="7" y="7" width="102" height="13" rx="6" fill="#2d3540" />
          <rect x="7" y="15" width="102" height="5" fill="#2d3540" />
          <circle cx="16" cy="13.5" r="2.4" fill="#e05d4e" />
          <circle cx="24" cy="13.5" r="2.4" fill="#e5b54b" />
          <circle cx="32" cy="13.5" r="2.4" fill="#52b36a" />
          {/* Prompt lines */}
          <text
            x="14"
            y="35"
            fill="#7ee787"
            fontSize="10.5"
            fontWeight="600"
            fontFamily="IBM Plex Mono, monospace"
          >
            $ sudo !!
          </text>
          <text
            x="14"
            y="49"
            fill="#d2dcf0"
            fontSize="9.2"
            fontFamily="IBM Plex Mono, monospace"
            opacity="0.9"
          >
            &gt; 200 OK _
          </text>
        </svg>
      </div>

      {/* 3. Docker-Inspired Whale & Containers ("WORKS ON MY MACHINE") — Bottom-Left */}
      <div
        className="absolute bottom-[18px] left-[36px] sm:bottom-[26px] sm:left-[56px] -rotate-[6deg] origin-center drop-shadow-[0_4px_8px_rgba(8,14,10,0.5)]"
      >
        <svg
          viewBox="0 0 132 76"
          className="h-[52px] w-[90px] sm:h-[68px] sm:w-[118px]"
        >
          {/* Die-cut white vinyl outline */}
          <rect
            x="2"
            y="2"
            width="128"
            height="72"
            rx="12"
            fill="#faf5e8"
            stroke="#e6dbc4"
            strokeWidth="1"
          />
          {/* Deep navy-teal badge fill */}
          <rect x="7" y="7" width="118" height="62" rx="8" fill="#163b5c" />
          {/* Mini shipping containers */}
          <rect x="33" y="18" width="10" height="8" rx="1" fill="#38bdf8" />
          <rect x="45" y="18" width="10" height="8" rx="1" fill="#38bdf8" />
          <rect x="57" y="18" width="10" height="8" rx="1" fill="#38bdf8" />
          <rect x="45" y="9" width="10" height="8" rx="1" fill="#7dd3fc" />
          <rect x="57" y="9" width="10" height="8" rx="1" fill="#7dd3fc" />
          <rect x="69" y="18" width="10" height="8" rx="1" fill="#38bdf8" />
          {/* Friendly container whale silhouette */}
          <path
            d="M23 29 H87 C92 29, 97 27, 101 23 C103 28, 102 33, 98 36 C103 36, 107 34, 110 32 C108 39, 102 42, 95 42 C91 49, 80 53, 62 53 C38 53, 24 44, 23 29 Z"
            fill="#0ea5e9"
          />
          <circle cx="78" cy="36" r="2" fill="#faf5e8" />
          {/* Classic dev slogan */}
          <text
            x="66"
            y="63"
            textAnchor="middle"
            fill="#f7f1e1"
            fontSize="7.4"
            fontWeight="700"
            fontFamily="IBM Plex Mono, monospace"
            letterSpacing="0.4"
          >
            WORKS ON MY MACHINE
          </text>
        </svg>
      </div>

      {/* 4. Git Branch Die-Cut Hexagon Sticker — Mid-Right edge peeking near stickers */}
      <div
        className="absolute top-[52%] right-[12px] sm:top-[51%] sm:right-[18px] rotate-[11deg] origin-center drop-shadow-[0_3px_6px_rgba(8,14,10,0.45)]"
      >
        <svg
          viewBox="0 0 74 74"
          className="h-[46px] w-[46px] sm:h-[60px] sm:w-[60px]"
        >
          {/* Die-cut white vinyl hex */}
          <polygon
            points="37,3 68,20 68,54 37,71 6,54 6,20"
            fill="#faf5e8"
            stroke="#e4d9c0"
            strokeWidth="1"
          />
          {/* Classic Git coral-orange hex */}
          <polygon
            points="37,8 63,22.5 63,51.5 37,66 11,51.5 11,22.5"
            fill="#d9532f"
          />
          {/* Git branch lines & nodes */}
          <path
            d="M28 21 V52 M28 33 C28 39, 46 37, 46 44 V50"
            fill="none"
            stroke="#faf5e8"
            strokeWidth="3.6"
            strokeLinecap="round"
          />
          <circle cx="28" cy="23" r="4.3" fill="#faf5e8" />
          <circle cx="28" cy="50" r="4.3" fill="#faf5e8" />
          <circle cx="46" cy="48" r="4.3" fill="#faf5e8" />
        </svg>
      </div>

      {/* 5. Round Vintage "COFFEE -> CODE" Stamp Sticker — Mid-Left below top sticker */}
      <div
        className="hidden sm:block absolute bottom-[106px] left-[28px] -rotate-[13deg] origin-center drop-shadow-[0_3px_6px_rgba(8,14,10,0.42)]"
      >
        <svg viewBox="0 0 74 74" className="h-[54px] w-[54px]">
          <circle cx="37" cy="37" r="35" fill="#faf5e8" stroke="#e4d9c0" strokeWidth="1" />
          <circle cx="37" cy="37" r="30" fill="#2c2520" />
          <circle
            cx="37"
            cy="37"
            r="26"
            fill="none"
            stroke="#d4a756"
            strokeWidth="1.2"
            strokeDasharray="3 2"
          />
          <text
            x="37"
            y="33"
            textAnchor="middle"
            fill="#f5e9ce"
            fontSize="8.5"
            fontWeight="700"
            fontFamily="IBM Plex Mono, monospace"
          >
            COFFEE
          </text>
          <text
            x="37"
            y="43"
            textAnchor="middle"
            fill="#d4a756"
            fontSize="9"
            fontWeight="700"
            fontFamily="IBM Plex Mono, monospace"
          >
            ↓
          </text>
          <text
            x="37"
            y="53"
            textAnchor="middle"
            fill="#f5e9ce"
            fontSize="8.5"
            fontWeight="700"
            fontFamily="IBM Plex Mono, monospace"
          >
            {'{ CODE }'}
          </text>
        </svg>
      </div>
    </div>
  );
};
