import React, { useEffect, useRef, useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { playPulse } from '../services/soundFx';
import { Sparkles, Cpu, Radio, Zap } from 'lucide-react';

export default function CosmicCoreVisual() {
  const { isDark } = useTheme();
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);
  const [pulseCount, setPulseCount] = useState(0);

  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;

    const size = 320;
    canvas.width = size;
    canvas.height = size;
    const center = size / 2;

    // 3D Orbital particle system
    const particleCount = 48;
    const particles = [];

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        radius: Math.random() * 45 + 55, // orbital distance from center
        angle: (i / particleCount) * Math.PI * 2,
        speed: (Math.random() * 0.015 + 0.01) * (i % 2 === 0 ? 1 : -1),
        tiltX: (Math.random() - 0.5) * 1.2,
        tiltY: (Math.random() - 0.5) * 1.2,
        size: Math.random() * 1.8 + 0.8,
        alpha: Math.random() * 0.6 + 0.4,
        color: i % 3 === 0 ? '#38bdf8' : i % 3 === 1 ? '#a855f7' : '#ffffff'
      });
    }

    let time = 0;

    const render = () => {
      ctx.clearRect(0, 0, size, size);
      time += 1;

      // Smooth mouse lerp
      mouseRef.current.x += (mouseRef.current.targetX - mouseRef.current.x) * 0.08;
      mouseRef.current.y += (mouseRef.current.targetY - mouseRef.current.y) * 0.08;

      const tiltAngleX = mouseRef.current.y * 0.35;
      const tiltAngleY = mouseRef.current.x * 0.35;

      // 1. Central Ambient Gravitational Glow
      const corePulse = Math.sin(time * 0.04) * 0.15 + 0.85;
      const coreGrad = ctx.createRadialGradient(
        center, center, 0,
        center, center, 75 * corePulse
      );

      if (isDark) {
        coreGrad.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
        coreGrad.addColorStop(0.2, 'rgba(56, 189, 248, 0.7)');
        coreGrad.addColorStop(0.55, 'rgba(168, 85, 247, 0.25)');
        coreGrad.addColorStop(1, 'transparent');
      } else {
        coreGrad.addColorStop(0, 'rgba(15, 23, 42, 0.9)');
        coreGrad.addColorStop(0.25, 'rgba(56, 189, 248, 0.6)');
        coreGrad.addColorStop(0.6, 'rgba(14, 165, 233, 0.2)');
        coreGrad.addColorStop(1, 'transparent');
      }

      ctx.fillStyle = coreGrad;
      ctx.beginPath();
      ctx.arc(center, center, 80 * corePulse, 0, Math.PI * 2);
      ctx.fill();

      // 2. Rotating Gimbal Rings in 3D projection
      const draw3DRing = (radius, rotX, rotY, rotZ, strokeStyle, lineWidth, dash = []) => {
        ctx.save();
        ctx.translate(center, center);
        ctx.beginPath();
        ctx.setLineDash(dash);

        const segments = 60;
        for (let j = 0; j <= segments; j++) {
          const theta = (j / segments) * Math.PI * 2;
          // 3D coordinate on circle
          let x = Math.cos(theta) * radius;
          let y = Math.sin(theta) * radius;
          let z = 0;

          // Apply rotations
          // Rotate Z
          const x1 = x * Math.cos(rotZ) - y * Math.sin(rotZ);
          const y1 = x * Math.sin(rotZ) + y * Math.cos(rotZ);
          // Rotate X
          const y2 = y1 * Math.cos(rotX) - z * Math.sin(rotX);
          const z2 = y1 * Math.sin(rotX) + z * Math.cos(rotX);
          // Rotate Y
          const x3 = x1 * Math.cos(rotY) + z2 * Math.sin(rotY);

          // Perspective projection
          const fov = 300;
          const scale = fov / (fov + z2);
          const projX = x3 * scale;
          const projY = y2 * scale;

          if (j === 0) {
            ctx.moveTo(projX, projY);
          } else {
            ctx.lineTo(projX, projY);
          }
        }

        ctx.strokeStyle = strokeStyle;
        ctx.lineWidth = lineWidth;
        ctx.stroke();
        ctx.restore();
      };

      const speedMultiplier = isHovered ? 1.8 : 1.0;

      // Outer Ring 1 (Cyan Acclivity)
      draw3DRing(
        110,
        tiltAngleX + Math.PI / 3.5,
        tiltAngleY + time * 0.012 * speedMultiplier,
        time * 0.008 * speedMultiplier,
        isDark ? 'rgba(56, 189, 248, 0.45)' : 'rgba(14, 165, 233, 0.5)',
        1.2,
        [4, 6]
      );

      // Middle Ring 2 (Violet Equatorial)
      draw3DRing(
        88,
        tiltAngleX + Math.sin(time * 0.01) * 0.4 + Math.PI / 4,
        tiltAngleY + time * -0.015 * speedMultiplier,
        time * 0.012 * speedMultiplier,
        isDark ? 'rgba(168, 85, 247, 0.55)' : 'rgba(147, 51, 234, 0.5)',
        1.5
      );

      // Inner Fast Ring 3 (Bright Starlight Horizon)
      draw3DRing(
        68,
        tiltAngleX + Math.PI / 2.2,
        tiltAngleY + time * 0.02 * speedMultiplier,
        time * -0.018 * speedMultiplier,
        isDark ? 'rgba(255, 255, 255, 0.75)' : 'rgba(30, 41, 59, 0.8)',
        1.0,
        [8, 4]
      );

      // 3. Render Orbiting Particles with 3D Depth
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.angle += p.speed * speedMultiplier;

        const x0 = Math.cos(p.angle) * p.radius;
        const y0 = Math.sin(p.angle) * p.radius;

        // Apply 3D tilt
        const xProj = center + x0 * Math.cos(tiltAngleY + p.tiltY) - y0 * Math.sin(tiltAngleY);
        const yProj = center + x0 * Math.sin(tiltAngleX + p.tiltX) + y0 * Math.cos(tiltAngleX);

        ctx.beginPath();
        ctx.arc(xProj, yProj, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha;
        ctx.fill();
        ctx.globalAlpha = 1.0;
      }

      // 4. Center Singularity Spark
      ctx.beginPath();
      ctx.arc(center, center, 4.5 * corePulse, 0, Math.PI * 2);
      ctx.fillStyle = isDark ? '#ffffff' : '#0f172a';
      ctx.shadowColor = '#38bdf8';
      ctx.shadowBlur = 12;
      ctx.fill();
      ctx.shadowBlur = 0;

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
    };
  }, [isDark, isHovered]);

  const handleMouseMove = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    mouseRef.current.targetX = x;
    mouseRef.current.targetY = y;
  };

  const handleMouseLeave = () => {
    mouseRef.current.targetX = 0;
    mouseRef.current.targetY = 0;
    setIsHovered(false);
  };

  const handleClick = () => {
    playPulse();
    setPulseCount(prev => prev + 1);
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      onClick={handleClick}
      className="relative flex flex-col items-center justify-center cursor-pointer select-none group"
      title="Cosmic AI Singularity Core &bull; Click to trigger quantum pulse"
    >
      {/* Visual Canvas Container */}
      <div className="relative w-64 h-64 sm:w-72 sm:h-72 flex items-center justify-center">
        {/* Ambient Pulsing Halo Background */}
        <div className={`absolute inset-4 rounded-full blur-3xl transition-opacity duration-500 pointer-events-none ${
          isHovered ? 'opacity-80 scale-110' : 'opacity-40 scale-100'
        } ${isDark ? 'bg-gradient-to-tr from-cyan-500/20 via-violet-500/20 to-sky-400/20' : 'bg-gradient-to-tr from-sky-400/20 to-indigo-400/20'}`} />

        {/* 3D Singularity Canvas */}
        <canvas
          ref={canvasRef}
          className="relative z-10 w-full h-full transform transition-transform duration-300 group-hover:scale-105"
        />

        {/* Interactive Click Ripple Ring */}
        {pulseCount > 0 && (
          <span
            key={pulseCount}
            className="absolute inset-4 rounded-full border border-cyan-400 animate-ping opacity-60 pointer-events-none"
          />
        )}
      </div>

      {/* Futuristic Telemetry HUD Label */}
      <div className="mt-[-8px] relative z-20 flex items-center gap-2 px-3 py-1 rounded-full border border-neutral-800/80 dark:border-neutral-800/80 light:border-neutral-300 bg-neutral-900/80 dark:bg-neutral-900/90 light:bg-white/90 backdrop-blur-md text-[10px] font-mono text-neutral-400 shadow-sm transition-all group-hover:border-cyan-400/60">
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500" />
        </span>
        <span className="uppercase text-neutral-200 dark:text-neutral-200 light:text-neutral-900 font-semibold">
          AI SINGULARITY CORE
        </span>
        <span className="text-neutral-500">&bull;</span>
        <span className="text-cyan-400 font-bold">128 TFLOPS</span>
      </div>
    </div>
  );
}
