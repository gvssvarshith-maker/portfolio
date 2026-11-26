import React, { useRef, useState } from 'react';
import { playHover } from '../services/soundFx';

export default function SpotlightCard({ 
  children, 
  className = "", 
  enableTilt = true,
  borderBeam = false,
  onClick
}) {
  const cardRef = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    setPosition({ x, y });
    setOpacity(1);

    if (enableTilt) {
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      // Weighted spring-like tilt calculation (max 4.5 degrees for elegant feel)
      const rotateX = ((y - centerY) / centerY) * -4.5;
      const rotateY = ((x - centerX) / centerX) * 4.5;
      setTilt({ x: rotateX, y: rotateY });
    }
  };

  const handleMouseEnter = () => {
    playHover();
    setOpacity(1);
  };

  const handleMouseLeave = () => {
    setOpacity(0);
    if (enableTilt) {
      setTilt({ x: 0, y: 0 });
    }
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      style={{
        transform: enableTilt 
          ? `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)` 
          : undefined,
        transition: opacity === 0 ? 'transform 0.55s cubic-bezier(0.16, 1, 0.3, 1)' : 'transform 0.08s ease-out'
      }}
      className={`group relative rounded-2xl overflow-hidden border transition-all duration-300
        bg-white dark:bg-[#0c0c10]
        border-neutral-200 dark:border-neutral-800/80
        hover:border-neutral-400 dark:hover:border-neutral-500/50
        shadow-[0_8px_24px_-4px_rgba(0,0,0,0.06),inset_0_1px_0_0_rgba(255,255,255,0.9)]
        dark:shadow-[0_8px_30px_-4px_rgba(0,0,0,0.6),inset_0_1px_0_0_rgba(255,255,255,0.12)]
        hover:shadow-xl dark:hover:shadow-black/80
        ${className}`}
    >
      {/* Layer 1: Ambient Radial Spotlight Glow */}
      <div
        className="pointer-events-none absolute -inset-px transition-opacity duration-300 z-10"
        style={{
          opacity,
          background: `radial-gradient(420px circle at ${position.x}px ${position.y}px, rgba(255, 255, 255, 0.08), transparent 60%)`
        }}
      />

      {/* Layer 2: Ultra-fine Hairline Edge Illumination */}
      <div
        className="pointer-events-none absolute inset-0 rounded-2xl z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: `radial-gradient(220px circle at ${position.x}px ${position.y}px, rgba(255, 255, 255, 0.22), transparent 75%)`,
          maskImage: 'linear-gradient(#fff, #fff) padding-box, linear-gradient(#fff, #fff)',
          WebkitMaskImage: 'linear-gradient(#fff, #fff) padding-box, linear-gradient(#fff, #fff)',
          maskComposite: 'exclude',
          WebkitMaskComposite: 'destination-out'
        }}
      />

      {/* Shimmer Border Beam for flagship cards */}
      {borderBeam && (
        <div 
          className="pointer-events-none absolute inset-0 z-0 opacity-40 dark:opacity-60 overflow-hidden"
          style={{
            maskImage: 'linear-gradient(#fff, #fff) padding-box, linear-gradient(#fff, #fff)',
            maskComposite: 'exclude',
            WebkitMaskComposite: 'destination-out'
          }}
        >
          <div className="absolute inset-[-100%] animate-border-beam bg-[conic-gradient(from_0deg,transparent_0_340deg,rgba(255,255,255,0.7)_360deg)]" />
        </div>
      )}

      {/* Card Content with subtle 3D lift */}
      <div className="relative z-20 h-full flex flex-col justify-between">
        {children}
      </div>
    </div>
  );
}
