import React, { useEffect, useRef } from 'react';
import { useTheme } from '../context/ThemeContext';

export default function InteractiveCanvas() {
  const canvasRef = useRef(null);
  const { isDark } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const isMobile = window.innerWidth < 768;
    const starCount = isMobile ? 70 : 150;
    const stars = [];
    const maxConnectionDistance = 115;
    const mouse = { x: -1000, y: -1000, radius: 155 };

    // Initialize stars with layered depths & twinkle rates
    for (let i = 0; i < starCount; i++) {
      const isLarge = Math.random() < 0.15;
      stars.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.32,
        vy: (Math.random() - 0.5) * 0.32,
        radius: isLarge ? Math.random() * 1.6 + 1.2 : Math.random() * 0.9 + 0.5,
        baseAlpha: Math.random() * 0.5 + 0.3,
        twinkleSpeed: Math.random() * 0.035 + 0.015,
        twinkleOffset: Math.random() * Math.PI * 2,
        isInteractiveNode: i < (isMobile ? 35 : 75)
      });
    }

    // Shooting Stars / Meteors System
    const shootingStars = [];
    let nextShootingStarTime = Date.now() + 1500;

    const spawnShootingStar = () => {
      const startX = Math.random() * (width * 0.8) + width * 0.1;
      const startY = Math.random() * (height * 0.35);
      const angle = (Math.PI / 4) + (Math.random() - 0.5) * 0.25; // ~45 degrees diagonal
      const speed = Math.random() * 10 + 12;
      const length = Math.random() * 110 + 90;

      shootingStars.push({
        x: startX,
        y: startY,
        dx: Math.cos(angle) * speed,
        dy: Math.sin(angle) * speed,
        length,
        life: 0,
        maxLife: Math.random() * 35 + 40,
        opacity: 1,
        width: Math.random() * 1.5 + 1.2
      });

      // Schedule next meteor between 3.5s and 7.5s
      nextShootingStarTime = Date.now() + Math.random() * 4000 + 3500;
    };

    // Gravitational Shockwaves on Click
    const shockwaves = [];
    const handleClick = (e) => {
      shockwaves.push({
        x: e.clientX,
        y: e.clientY,
        radius: 5,
        maxRadius: 180,
        alpha: 0.65,
        speed: 5.5
      });
    };

    const handleMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    const handleMouseLeave = () => {
      mouse.x = -1000;
      mouse.y = -1000;
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('click', handleClick);

    let time = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      time += 1;

      // 1. Draw subtle deep cosmic breathing nebula glows in dark mode
      if (isDark) {
        const pulse1 = Math.sin(time * 0.008) * 0.03 + 0.05;
        const grad1 = ctx.createRadialGradient(width * 0.2, height * 0.3, 0, width * 0.2, height * 0.3, width * 0.45);
        grad1.addColorStop(0, `rgba(56, 189, 248, ${pulse1})`); // subtle sky-blue/cyan
        grad1.addColorStop(1, 'transparent');
        ctx.fillStyle = grad1;
        ctx.fillRect(0, 0, width, height);

        const pulse2 = Math.cos(time * 0.007) * 0.03 + 0.04;
        const grad2 = ctx.createRadialGradient(width * 0.8, height * 0.65, 0, width * 0.8, height * 0.65, width * 0.5);
        grad2.addColorStop(0, `rgba(168, 85, 247, ${pulse2})`); // subtle violet
        grad2.addColorStop(1, 'transparent');
        ctx.fillStyle = grad2;
        ctx.fillRect(0, 0, width, height);
      }

      // 2. Process Shockwaves
      for (let sIdx = shockwaves.length - 1; sIdx >= 0; sIdx--) {
        const sw = shockwaves[sIdx];
        sw.radius += sw.speed;
        sw.alpha *= 0.94;

        ctx.beginPath();
        ctx.arc(sw.x, sw.y, sw.radius, 0, Math.PI * 2);
        ctx.strokeStyle = isDark 
          ? `rgba(255, 255, 255, ${sw.alpha * 0.5})`
          : `rgba(15, 23, 42, ${sw.alpha * 0.3})`;
        ctx.lineWidth = 1.5;
        ctx.stroke();

        // Push nearby stars slightly
        for (let i = 0; i < stars.length; i++) {
          const st = stars[i];
          const dx = st.x - sw.x;
          const dy = st.y - sw.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (Math.abs(dist - sw.radius) < 25 && dist > 0) {
            st.x += (dx / dist) * 1.8;
            st.y += (dy / dist) * 1.8;
          }
        }

        if (sw.radius >= sw.maxRadius || sw.alpha < 0.02) {
          shockwaves.splice(sIdx, 1);
        }
      }

      // 3. Render Stars & Constellations
      const starRgb = isDark ? '255, 255, 255' : '15, 23, 42';

      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];

        s.x += s.vx;
        s.y += s.vy;

        if (s.x < 0) s.x = width;
        if (s.x > width) s.x = 0;
        if (s.y < 0) s.y = height;
        if (s.y > height) s.y = 0;

        // Mouse Gravitational Repulsion
        const dxMouse = mouse.x - s.x;
        const dyMouse = mouse.y - s.y;
        const distMouse = Math.sqrt(dxMouse * dxMouse + dyMouse * dyMouse);
        if (distMouse < mouse.radius) {
          const force = (1 - distMouse / mouse.radius) * 1.25;
          s.x -= (dxMouse / distMouse) * force;
          s.y -= (dyMouse / distMouse) * force;
        }

        const twinkle = Math.sin(time * s.twinkleSpeed + s.twinkleOffset) * 0.32;
        const alpha = Math.max(0.12, Math.min(0.98, s.baseAlpha + twinkle));

        ctx.beginPath();
        ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${starRgb}, ${alpha})`;
        ctx.fill();

        // Large star halo aura
        if (s.radius > 1.8 && isDark) {
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.radius * 2.5, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${starRgb}, ${alpha * 0.18})`;
          ctx.fill();
        }

        // Draw Constellation Links between node stars
        if (s.isInteractiveNode) {
          for (let j = i + 1; j < stars.length; j++) {
            const s2 = stars[j];
            if (!s2.isInteractiveNode) continue;

            const dx = s.x - s2.x;
            const dy = s.y - s2.y;
            const dist = Math.sqrt(dx * dx + dy * dy);

            if (dist < maxConnectionDistance) {
              const lineAlpha = (1 - dist / maxConnectionDistance) * (isDark ? 0.09 : 0.04);
              ctx.beginPath();
              ctx.moveTo(s.x, s.y);
              ctx.lineTo(s2.x, s2.y);
              ctx.strokeStyle = `rgba(${starRgb}, ${lineAlpha})`;
              ctx.lineWidth = 0.75;
              ctx.stroke();
            }
          }
        }

        // Interactive mouse connection beam
        if (distMouse < mouse.radius) {
          const mouseLineAlpha = (1 - distMouse / mouse.radius) * (isDark ? 0.25 : 0.12);
          ctx.beginPath();
          ctx.moveTo(s.x, s.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = `rgba(${starRgb}, ${mouseLineAlpha})`;
          ctx.lineWidth = 0.85;
          ctx.stroke();
        }
      }

      // 4. Render Shooting Stars / Meteors
      if (Date.now() > nextShootingStarTime) {
        spawnShootingStar();
      }

      for (let mIdx = shootingStars.length - 1; mIdx >= 0; mIdx--) {
        const m = shootingStars[mIdx];
        m.life += 1;
        m.x += m.dx;
        m.y += m.dy;

        const progress = m.life / m.maxLife;
        const currentAlpha = Math.sin(progress * Math.PI) * m.opacity;

        const tailX = m.x - (m.dx / Math.sqrt(m.dx * m.dx + m.dy * m.dy)) * m.length;
        const tailY = m.y - (m.dy / Math.sqrt(m.dx * m.dx + m.dy * m.dy)) * m.length;

        const grad = ctx.createLinearGradient(tailX, tailY, m.x, m.y);
        grad.addColorStop(0, 'rgba(255, 255, 255, 0)');
        grad.addColorStop(0.7, `rgba(200, 230, 255, ${currentAlpha * 0.4})`);
        grad.addColorStop(1, `rgba(255, 255, 255, ${currentAlpha})`);

        ctx.beginPath();
        ctx.moveTo(tailX, tailY);
        ctx.lineTo(m.x, m.y);
        ctx.strokeStyle = grad;
        ctx.lineWidth = m.width;
        ctx.lineCap = 'round';
        ctx.stroke();

        // Meteor Head Spark
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.width * 1.5, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${currentAlpha})`;
        ctx.shadowColor = '#67e8f9';
        ctx.shadowBlur = 8;
        ctx.fill();
        ctx.shadowBlur = 0; // reset shadow

        if (m.life >= m.maxLife || m.x > width + 100 || m.y > height + 100) {
          shootingStars.splice(mIdx, 1);
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('click', handleClick);
    };
  }, [isDark]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none w-screen h-screen z-0 opacity-90 transition-opacity duration-300"
    />
  );
}
