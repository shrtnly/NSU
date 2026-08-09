import React from 'react';

export const NvuLogo = ({ className = "w-9 h-9", showText = false, textClassName = "text-white" }) => {
  return (
    <div className="inline-flex items-center gap-3 group">
      {/* SVG LOGO EMBLEM */}
      <div className={`relative flex items-center justify-center shrink-0 ${className} group-hover:scale-105 transition-transform duration-200`}>
        <svg
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full"
        >
          <defs>
            {/* Background Gradient */}
            <linearGradient id="nvuBgGrad" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#2563EB" />
              <stop offset="50%" stopColor="#3B82F6" />
              <stop offset="100%" stopColor="#1D4ED8" />
            </linearGradient>

            {/* Parking P Accent Gradient */}
            <linearGradient id="nvuAccentGrad" x1="16" y1="12" x2="48" y2="52" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#60A5FA" />
              <stop offset="100%" stopColor="#34D399" />
            </linearGradient>

            {/* Inner Ring Glow */}
            <linearGradient id="nvuRingGrad" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.05" />
            </linearGradient>
          </defs>

          {/* Outer Rounded Container */}
          <rect
            x="2"
            y="2"
            width="60"
            height="60"
            rx="16"
            fill="url(#nvuBgGrad)"
          />

          {/* Glass Inner Border */}
          <rect
            x="3"
            y="3"
            width="58"
            height="58"
            rx="15"
            stroke="url(#nvuRingGrad)"
            strokeWidth="1.5"
            fill="none"
          />

          {/* North Star / Compass Icon in Top Right */}
          <path
            d="M45 15L46.5 19.5L51 21L46.5 22.5L45 27L43.5 22.5L39 21L43.5 19.5L45 15Z"
            fill="#93C5FD"
            fillOpacity="0.9"
          />

          {/* Geometric Interlocking 'N' and Parking 'P' */}
          {/* Left Vertical Pillar of 'N' */}
          <rect x="15" y="17" width="6" height="30" rx="3" fill="white" />

          {/* Diagonal Stroke of 'N' */}
          <path
            d="M18 17L33 44C33.5 45 35 45 35.5 44L36 43V17H30V35L20.5 18C19.8 16.8 18.5 16.5 18 17Z"
            fill="white"
            fillOpacity="0.92"
          />

          {/* Right Pillar of 'N' integrated into Parking 'P' Stem */}
          <rect x="30" y="17" width="6" height="30" rx="3" fill="white" />

          {/* Parking 'P' Loop in Accent Emerald/Sky Gradient */}
          <path
            d="M33 17H43C47.4183 17 51 20.5817 51 25C51 29.4183 47.4183 33 43 33H33V17Z"
            fill="url(#nvuAccentGrad)"
          />

          {/* 'P' Inner Cutout */}
          <path
            d="M36 22H42.5C44.1569 22 45.5 23.3431 45.5 25C45.5 26.6569 44.1569 28 42.5 28H36V22Z"
            fill="#1E293B"
          />
        </svg>
      </div>

      {/* OPTIONAL BRANDING TEXT */}
      {showText && (
        <div className="flex flex-col">
          <span className={`font-black text-sm tracking-tight leading-tight ${textClassName}`}>
            North Valley University
          </span>
          <span className="text-[10px] font-bold text-blue-400 tracking-wide uppercase">
            Campus Parking Systems
          </span>
        </div>
      )}
    </div>
  );
};
