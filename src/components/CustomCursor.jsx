import React, { useEffect, useState, useRef } from 'react';
import { useTheme } from '../context/ThemeContext';

export default function CustomCursor() {
  const { isDark } = useTheme();
  const [visible, setVisible] = useState(false);
  const [isPointer, setIsPointer] = useState(false);
  const [isClicking, setIsClicking] = useState(false);

  const cursorDotRef = useRef(null);
  const cursorRingRef = useRef(null);
  const mousePos = useRef({ x: -100, y: -100 });
  const ringPos = useRef({ x: -100, y: -100 });
  const animFrameId = useRef(null);

  useEffect(() => {
    // Only activate for non-touch fine pointers (desktops/laptops)
    if (window.matchMedia('(pointer: coarse)').matches) {
      return;
    }

    const onMouseMove = (e) => {
      mousePos.current = { x: e.clientX, y: e.clientY };
      if (!visible) setVisible(true);

      // Check if target is clickable
      const target = e.target;
      if (
        target &&
        (target.closest('a') ||
          target.closest('button') ||
          target.closest('input') ||
          target.closest('textarea') ||
          target.closest('select') ||
          target.closest('[role="button"]') ||
          target.closest('.interactive-target'))
      ) {
        setIsPointer(true);
      } else {
        setIsPointer(false);
      }
    };

    const onMouseDown = () => setIsClicking(true);
    const onMouseUp = () => setIsClicking(false);
    const onMouseLeave = () => setVisible(false);
    const onMouseEnter = () => setVisible(true);

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);
    document.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('mouseenter', onMouseEnter);

    // Smooth linear interpolation loop for ring trailer
    const loop = () => {
      // Lerp ring towards mouse position
      ringPos.current.x += (mousePos.current.x - ringPos.current.x) * 0.18;
      ringPos.current.y += (mousePos.current.y - ringPos.current.y) * 0.18;

      if (cursorDotRef.current) {
        cursorDotRef.current.style.transform = `translate3d(${mousePos.current.x}px, ${mousePos.current.y}px, 0)`;
      }

      if (cursorRingRef.current) {
        cursorRingRef.current.style.transform = `translate3d(${ringPos.current.x}px, ${ringPos.current.y}px, 0)`;
      }

      animFrameId.current = requestAnimationFrame(loop);
    };

    loop();

    return () => {
      cancelAnimationFrame(animFrameId.current);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseenter', onMouseEnter);
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
      {/* Outer Cosmic Aura Ring */}
      <div
        ref={cursorRingRef}
        style={{ top: -20, left: -20 }}
        className={`fixed w-10 h-10 rounded-full border transition-[width,height,opacity,border-color,background-color] duration-200 ease-out will-change-transform flex items-center justify-center ${
          isPointer
            ? 'w-14 h-14 -top-7 -left-7 border-white/80 dark:border-white/80 light:border-neutral-900 bg-white/10 dark:bg-white/10 light:bg-neutral-900/10 backdrop-blur-[1px] shadow-[0_0_20px_rgba(255,255,255,0.3)]'
            : isDark
            ? 'border-white/30 bg-transparent'
            : 'border-neutral-900/30 bg-transparent'
        } ${isClicking ? 'scale-75 opacity-90' : 'scale-100 opacity-60'}`}
      >
        {isPointer && (
          <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping opacity-75" />
        )}
      </div>

      {/* Center Stardust Core Dot */}
      <div
        ref={cursorDotRef}
        style={{ top: -3, left: -3 }}
        className={`fixed w-1.5 h-1.5 rounded-full will-change-transform transition-[transform,background-color] duration-75 ${
          isDark ? 'bg-white shadow-[0_0_8px_#ffffff]' : 'bg-neutral-900 shadow-[0_0_6px_rgba(0,0,0,0.5)]'
        } ${isClicking ? 'scale-150' : 'scale-100'}`}
      />
    </div>
  );
}
