import React from 'react';

export default function MistyMountainVisual({ className = "" }) {
  return (
    <div className={`relative w-full max-w-[500px] aspect-square flex items-center justify-center select-none ${className}`}>
      <svg
        viewBox="0 0 600 600"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full object-contain"
      >
        <defs>
          {/* Subtle Circular Backdrop Disc */}
          <linearGradient id="discGrad" x1="150" y1="50" x2="450" y2="450" gradientUnits="userSpaceOnUse">
            <stop stopColor="#e2e8f0" stopOpacity="0.85" />
            <stop offset="0.5" stopColor="#cbd5e1" stopOpacity="0.65" />
            <stop offset="1" stopColor="#94a3b8" stopOpacity="0.3" />
          </linearGradient>

          {/* Distant Fog Mist */}
          <linearGradient id="mistFogGrad" x1="300" y1="200" x2="300" y2="580" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#ffffff" stopOpacity="0" />
            <stop offset="0.6" stopColor="#ffffff" stopOpacity="0.75" />
            <stop offset="1" stopColor="#ffffff" stopOpacity="1" />
          </linearGradient>

          {/* Far Mountain Gradient */}
          <linearGradient id="farMountain" x1="300" y1="150" x2="300" y2="500" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#64748b" />
            <stop offset="0.5" stopColor="#94a3b8" />
            <stop offset="1" stopColor="#cbd5e1" />
          </linearGradient>

          {/* Mid Mountain Gradient */}
          <linearGradient id="midMountain" x1="300" y1="180" x2="300" y2="520" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#334155" />
            <stop offset="0.6" stopColor="#475569" />
            <stop offset="1" stopColor="#94a3b8" />
          </linearGradient>

          {/* Foreground Dark Mountain Gradient */}
          <linearGradient id="foreMountain" x1="300" y1="220" x2="300" y2="560" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#0f172a" />
            <stop offset="0.5" stopColor="#1e293b" />
            <stop offset="1" stopColor="#475569" />
          </linearGradient>
        </defs>

        {/* 1. Backdrop Halo Circle (Identical to Design #3) */}
        <circle cx="360" cy="270" r="190" fill="url(#discGrad)" />

        {/* 2. Layer 1: Distant Misty Ridge */}
        <path
          d="M120 460 L210 320 L270 380 L350 260 L410 330 L490 280 L560 460 Z"
          fill="url(#farMountain)"
          opacity="0.6"
        />

        {/* 3. Layer 2: Midground Sharp Jagged Peaks */}
        <path
          d="M80 500 L170 350 L220 390 L310 240 L370 310 L430 230 L510 340 L590 500 Z"
          fill="url(#midMountain)"
          opacity="0.85"
        />

        {/* Midground Shading / Facets */}
        <path
          d="M310 240 L260 360 L220 390 L170 350 L210 500 L310 500 Z"
          fill="#1e293b"
          opacity="0.25"
        />
        <path
          d="M430 230 L470 320 L510 340 L450 500 L410 500 Z"
          fill="#0f172a"
          opacity="0.3"
        />

        {/* 4. Layer 3: Foreground Main Crisp Alpine Peaks */}
        <path
          d="M50 560 L140 380 L190 430 L270 290 L320 340 L390 250 L460 320 L530 270 L600 480 L600 560 L50 560 Z"
          fill="url(#foreMountain)"
        />

        {/* Main Ridge Shading / Snow Contrast facets */}
        <path
          d="M270 290 L230 390 L190 430 L140 380 L200 560 L320 560 L270 290 Z"
          fill="#090d16"
          opacity="0.45"
        />
        <path
          d="M390 250 L350 330 L320 340 L270 290 L340 560 L420 560 L390 250 Z"
          fill="#f8fafc"
          opacity="0.2"
        />
        <path
          d="M530 270 L490 340 L460 320 L390 250 L440 560 L570 560 L530 270 Z"
          fill="#020617"
          opacity="0.5"
        />

        {/* 5. Lower Fog & Mist Blend Layer (Fades mountain seamlessly into page background) */}
        <rect x="0" y="320" width="600" height="280" fill="url(#mistFogGrad)" />
      </svg>
    </div>
  );
}
