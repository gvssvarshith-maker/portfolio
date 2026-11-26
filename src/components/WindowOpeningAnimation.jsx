import React, { useState, useEffect, useRef } from 'react';
import { Terminal, Shield, Cpu, Sparkles, Check, Lock, Unlock } from 'lucide-react';

const CHARACTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+-=[]{}|;:,.<>?';

export default function WindowOpeningAnimation({ onComplete }) {
  const [phase, setPhase] = useState('hacking'); // 'hacking' -> 'decrypting' -> 'granted' -> 'breaching' -> 'done'
  const [decryptedName, setDecryptedName] = useState('*****************');
  const [commandIndex, setCommandIndex] = useState(0);
  const canvasRef = useRef(null);

  const fullName = "VARSHIT GOPISETTY";

  const hackerCommands = [
    { text: "INITIALIZING COSMIC TELEMETRY PROTOCOL...", status: "[OK]" },
    { text: "SYNCHRONIZING NEURAL CONSTELLATION NODES...", status: "[LINKED]" },
    { text: "MOUNTING GROQ & LLAMA 3.1 INFERENCE ENGINE...", status: "[ACTIVE]" },
    { text: "RESOLVING ARCHITECT IDENTITY SIGNATURE...", status: "[LOCKED]" },
  ];

  // 1. Cosmic Starlight Stream Canvas (Matching Portfolio Background)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const starCount = 85;
    const stars = [];

    for (let i = 0; i < starCount; i++) {
      stars.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 1.5 + 0.6,
        alpha: Math.random() * 0.7 + 0.2,
        twinkleSpeed: Math.random() * 0.04 + 0.01
      });
    }

    let time = 0;
    let animationFrame;

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      time += 1;

      // Draw subtle starry background matching portfolio
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        const currentAlpha = Math.max(0.1, Math.min(0.9, s.alpha + Math.sin(time * s.twinkleSpeed) * 0.3));

        ctx.beginPath();
        ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${currentAlpha})`;
        ctx.fill();

        // Subtle connect lines
        for (let j = i + 1; j < stars.length; j++) {
          const s2 = stars[j];
          const dx = s.x - s2.x;
          const dy = s.y - s2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 100) {
            ctx.beginPath();
            ctx.moveTo(s.x, s.y);
            ctx.lineTo(s2.x, s2.y);
            ctx.strokeStyle = `rgba(255, 255, 255, ${(1 - dist / 100) * 0.06})`;
            ctx.lineWidth = 0.6;
            ctx.stroke();
          }
        }
      }

      animationFrame = requestAnimationFrame(render);
    };

    render();

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationFrame);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  // 2. Command sequence timing
  useEffect(() => {
    const c1 = setTimeout(() => setCommandIndex(1), 280);
    const c2 = setTimeout(() => setCommandIndex(2), 600);
    const c3 = setTimeout(() => setCommandIndex(3), 900);

    // Phase: Decrypt Name
    const dTimer = setTimeout(() => {
      setPhase('decrypting');
      startNameDecryption();
    }, 1050);

    // Phase: Access Granted
    const gTimer = setTimeout(() => {
      setPhase('granted');
    }, 1800);

    // Phase: Smooth Cosmic Aperture Opening
    const bTimer = setTimeout(() => {
      setPhase('breaching');
    }, 2200);

    // Complete & Reveal
    const fTimer = setTimeout(() => {
      setPhase('done');
      if (onComplete) onComplete();
    }, 2750);

    const handleKeyDown = (e) => {
      if (e.key === 'Escape' || e.key === ' ') {
        skip();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      clearTimeout(c1);
      clearTimeout(c2);
      clearTimeout(c3);
      clearTimeout(dTimer);
      clearTimeout(gTimer);
      clearTimeout(bTimer);
      clearTimeout(fTimer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  // 3. Name Scramble & Decrypt Animation in pure silver/white
  const startNameDecryption = () => {
    let iteration = 0;
    const interval = setInterval(() => {
      setDecryptedName(() =>
        fullName
          .split('')
          .map((char, index) => {
            if (char === ' ') return ' ';
            if (index < iteration) return fullName[index];
            return CHARACTERS[Math.floor(Math.random() * CHARACTERS.length)];
          })
          .join('')
      );

      if (iteration >= fullName.length) {
        clearInterval(interval);
      }
      iteration += 1 / 2;
    }, 35);
  };

  const skip = () => {
    setPhase('breaching');
    setTimeout(() => {
      setPhase('done');
      if (onComplete) onComplete();
    }, 180);
  };

  if (phase === 'done') return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden pointer-events-auto bg-[#070709]">
      {/* Background Cosmic Starfield Matching Portfolio */}
      <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none opacity-60 z-0" />

      {/* Shutter Curtains for Aperture Split */}
      <div
        className={`absolute top-0 bottom-0 left-0 w-1/2 bg-[#070709] z-10 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          phase === 'breaching' ? '-translate-x-full' : 'translate-x-0'
        } border-r border-neutral-800/80`}
      />
      <div
        className={`absolute top-0 bottom-0 right-0 w-1/2 bg-[#070709] z-10 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          phase === 'breaching' ? 'translate-x-full' : 'translate-x-0'
        } border-l border-neutral-800/80`}
      />

      {/* Floating Minimalist Obsidian Terminal Window */}
      <div className="absolute inset-0 flex items-center justify-center p-4 z-20 pointer-events-none">
        <div
          className={`w-full max-w-xl rounded-2xl border border-neutral-700/80 bg-[#0c0d12]/95 shadow-[0_0_100px_rgba(0,0,0,0.95)] overflow-hidden transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] backdrop-blur-2xl ${
            phase === 'breaching'
              ? 'scale-125 opacity-0 blur-lg -translate-y-6'
              : 'scale-100 opacity-100 blur-0 translate-y-0'
          }`}
        >
          {/* Terminal Titlebar */}
          <div className="px-4 py-3 bg-neutral-950/90 border-b border-neutral-800 flex items-center justify-between font-mono text-xs">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-neutral-600 inline-block" />
              <span className="w-2.5 h-2.5 rounded-full bg-neutral-600 inline-block" />
              <span className="w-2.5 h-2.5 rounded-full bg-neutral-200 inline-block animate-ping" />
            </div>

            <div className="flex items-center gap-2 text-neutral-200 font-bold tracking-wider">
              <Terminal className="w-3.5 h-3.5 text-neutral-400" />
              <span>varshit.os // neural_boot_protocol</span>
            </div>

            <span className="text-[10px] text-neutral-400 font-mono">
              [SYSTEM_ACTIVE]
            </span>
          </div>

          {/* Terminal Console Body */}
          <div className="p-6 font-mono text-xs space-y-4">
            
            {/* Header Telemetry */}
            <div className="flex items-center justify-between text-[10px] text-neutral-400 border-b border-neutral-800/80 pb-2">
              <span>SECURITY_AUTHENTICATION // INITIATED</span>
              <span className="flex items-center gap-1.5 text-neutral-300">
                {phase === 'granted' ? <Unlock className="w-3 h-3 text-white" /> : <Lock className="w-3 h-3 text-neutral-400" />}
                {phase === 'granted' ? 'ACCESS GRANTED' : 'CIPHER LOCKED'}
              </span>
            </div>

            {/* Infiltration Command Logs */}
            <div className="space-y-1.5 text-[11px]">
              {hackerCommands.slice(0, commandIndex + 1).map((cmd, idx) => (
                <div key={idx} className="flex items-center justify-between text-neutral-300">
                  <div className="flex items-center gap-2">
                    <span className="text-neutral-500">&gt;</span>
                    <span className={idx === commandIndex ? 'text-white font-semibold' : 'text-neutral-400'}>
                      {cmd.text}
                    </span>
                  </div>
                  <span className="text-neutral-300 font-mono text-[10px] ml-2 shrink-0 border border-neutral-800 px-1.5 py-0.5 rounded bg-neutral-900">
                    {cmd.status}
                  </span>
                </div>
              ))}
            </div>

            {/* ============================================================== */}
            {/* NAME DECRYPTION BANNER (MATCHING MINIMALIST COSMIC BACKGROUND) */}
            {/* ============================================================== */}
            <div className="my-4 p-5 rounded-xl border border-neutral-700 bg-neutral-950/80 shadow-[0_0_35px_rgba(255,255,255,0.06)] text-center relative overflow-hidden">
              <div className="text-[9px] font-mono text-neutral-500 uppercase tracking-widest mb-1">
                // ARCHITECT_IDENTITY_CONFIRMED
              </div>

              <div className="text-2xl sm:text-3xl font-black font-mono tracking-widest text-white drop-shadow-[0_0_20px_rgba(255,255,255,0.4)]">
                {decryptedName}
              </div>

              <div className="mt-2 text-[10px] font-mono text-neutral-400 uppercase tracking-widest flex items-center justify-center gap-2">
                <span className="text-neutral-200 font-bold">B.TECH CSE (AIML)</span>
                <span>&bull;</span>
                <span className="text-amber-400 font-bold">AWS CERTIFIED CLOUD PRACTITIONER</span>
              </div>
            </div>

            {/* Live Status Bar */}
            <div className="flex items-center justify-between text-[11px] pt-2 text-neutral-400 border-t border-neutral-800/80">
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-neutral-300 font-semibold">
                  {phase === 'granted' ? 'UNPACKING WORKSPACE & PORTFOLIO...' : 'DECRYPTING SIGNATURE HASH...'}
                </span>
              </div>
              <span className="text-[10px] text-neutral-500 font-mono">
                {phase === 'breaching' ? '100%' : '92.6%'}
              </span>
            </div>

          </div>
        </div>

        {/* Skip Prompt */}
        <button
          onClick={skip}
          className="pointer-events-auto absolute bottom-8 px-3.5 py-1.5 rounded-full border border-neutral-800 bg-neutral-950/80 backdrop-blur-md text-[10px] font-mono text-neutral-400 hover:text-white hover:border-neutral-600 transition-colors"
        >
          Press [ESC] or Click anywhere to skip
        </button>
      </div>
    </div>
  );
}
