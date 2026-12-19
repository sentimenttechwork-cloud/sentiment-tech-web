"use client";

import { useEffect, useRef } from "react";

interface FlowParticle {
  homeX: number;
  homeY: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  depth: number;
  isRed: boolean;
  phase: number;
}

interface TrailDot {
  x: number;
  y: number;
  alpha: number;
  size: number;
  isRed: boolean;
}

export function AnimatedTechGrid() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );
    let animationFrameId = 0;
    let isVisible = true;
    let particles: FlowParticle[] = [];
    const trail: TrailDot[] = [];
    const mouse = {
      x: -9999,
      y: -9999,
      prevX: -9999,
      prevY: -9999,
      speed: 0,
      normX: 0,
      normY: 0,
    };
    let time = 0;

    const initParticles = (width: number, height: number) => {
      const isMobile = width < 768;
      // Spec: 400-1200 on desktop (480 crisp 60fps particles), ~160 on mobile
      const count = isMobile ? 160 : 480;
      const cols = Math.ceil(Math.sqrt((count * width) / Math.max(1, height)));
      const rows = Math.ceil(count / cols);
      const cellW = width / cols;
      const cellH = height / rows;

      const list: FlowParticle[] = [];
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          if (list.length >= count) break;
          const hx = (c + 0.25 + Math.random() * 0.5) * cellW;
          const hy = (r + 0.25 + Math.random() * 0.5) * cellH;
          const depthLayer = list.length % 3;
          const depth = depthLayer === 0 ? 0.45 : depthLayer === 1 ? 0.75 : 1.05;
          list.push({
            homeX: hx,
            homeY: hy,
            x: hx,
            y: hy,
            vx: 0,
            vy: 0,
            size: 1.3 + (list.length % 3) * 0.75,
            depth,
            isRed: list.length % 4 === 0,
            phase: Math.random() * Math.PI * 2,
          });
        }
      }
      particles = list;
    };

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = parent.clientWidth;
      const height = parent.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initParticles(width, height);
    };

    const handlePointerMove = (clientX: number, clientY: number) => {
      const rect = canvas.getBoundingClientRect();
      const nx = clientX - rect.left;
      const ny = clientY - rect.top;

      if (mouse.prevX > -5000) {
        const dx = nx - mouse.prevX;
        const dy = ny - mouse.prevY;
        mouse.speed = Math.min(36, Math.hypot(dx, dy));
      }
      mouse.prevX = nx;
      mouse.prevY = ny;
      mouse.x = nx;
      mouse.y = ny;
      mouse.normX = (nx / Math.max(1, rect.width) - 0.5) * 2;
      mouse.normY = (ny / Math.max(1, rect.height) - 0.5) * 2;

      if (
        !reducedMotionQuery.matches &&
        nx >= 0 &&
        ny >= 0 &&
        nx <= rect.width &&
        ny <= rect.height &&
        trail.length < 28
      ) {
        trail.push({
          x: nx + (Math.random() - 0.5) * 8,
          y: ny + (Math.random() - 0.5) * 8,
          alpha: 0.42,
          size: 1.5 + Math.random() * 1.8,
          isRed: trail.length % 2 === 0,
        });
      }
    };

    const onMouseMove = (e: MouseEvent) =>
      handlePointerMove(e.clientX, e.clientY);

    const onTouchMove = (e: TouchEvent) => {
      if (e.touches[0]) {
        handlePointerMove(e.touches[0].clientX, e.touches[0].clientY);
      }
    };

    const onLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
      mouse.prevX = -9999;
      mouse.prevY = -9999;
      mouse.speed = 0;
    };

    const render = () => {
      if (!isVisible) {
        animationFrameId = 0;
        return;
      }

      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      ctx.clearRect(0, 0, width, height);

      const animate = !reducedMotionQuery.matches;
      if (animate) {
        time += 0.014;
        mouse.speed *= 0.9;
      }

      // Soft red ambient lighting following cursor
      if (mouse.x > -1000 && mouse.y > -1000) {
        const glow = ctx.createRadialGradient(
          mouse.x,
          mouse.y,
          0,
          mouse.x,
          mouse.y,
          240
        );
        glow.addColorStop(0, "rgba(255, 214, 217, 0.42)");
        glow.addColorStop(0.5, "rgba(227, 6, 19, 0.05)");
        glow.addColorStop(1, "rgba(255, 255, 255, 0)");
        ctx.fillStyle = glow;
        ctx.fillRect(0, 0, width, height);
      }

      // Dynamic fading cursor trail
      for (let i = trail.length - 1; i >= 0; i--) {
        const t = trail[i];
        t.alpha *= 0.91;
        ctx.fillStyle = t.isRed
          ? `rgba(255, 53, 69, ${t.alpha})`
          : `rgba(21, 21, 21, ${t.alpha * 0.55})`;
        ctx.beginPath();
        ctx.arc(t.x, t.y, t.size, 0, Math.PI * 2);
        ctx.fill();
        if (t.alpha < 0.02) trail.splice(i, 1);
      }

      // Interactive Flow Field + Velocity-Sensitive Repulsion + Elastic Spring Return
      const interactionRadius = 155;
      const velocityBoost = 1 + mouse.speed * 0.08;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        // Invisible directional flow field angle
        const flowAngle =
          Math.sin(p.homeX * 0.0045 + time * 0.7) * 1.4 +
          Math.cos(p.homeY * 0.0045 - time * 0.55) * 1.4;

        if (animate) {
          // 3D parallax layer shift from cursor + gentle flow drift
          const parallaxX = -mouse.normX * 16 * p.depth;
          const parallaxY = -mouse.normY * 12 * p.depth;
          const targetX =
            p.homeX + Math.cos(flowAngle) * 10 * p.depth + parallaxX;
          const targetY =
            p.homeY + Math.sin(flowAngle) * 10 * p.depth + parallaxY;

          // Elastic spring return (~900-1300ms settling)
          p.vx += (targetX - p.x) * 0.028;
          p.vy += (targetY - p.y) * 0.028;

          // Cursor repulsion proportional to proximity & cursor velocity
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const dist = Math.hypot(dx, dy);
          if (dist < interactionRadius && dist > 0.1) {
            const strength =
              ((interactionRadius - dist) / interactionRadius) *
              2.2 *
              velocityBoost *
              p.depth;
            p.vx += (dx / dist) * strength;
            p.vy += (dy / dist) * strength;
          }

          // Damping for smooth elastic settling
          p.vx *= 0.85;
          p.vy *= 0.85;
          p.x += p.vx;
          p.y += p.vy;
        }

        // Draw short directional vector dash aligned with flow angle & velocity
        const speed = Math.hypot(p.vx, p.vy);
        const angle = speed > 0.4 ? Math.atan2(p.vy, p.vx) : flowAngle;
        const dashLen = 3.5 + Math.min(7, speed * 1.4);

        ctx.strokeStyle = p.isRed
          ? `rgba(255, 53, 69, ${0.42 + p.depth * 0.38})`
          : `rgba(21, 21, 21, ${0.14 + p.depth * 0.2})`;
        ctx.lineWidth = p.size * 0.85;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(
          p.x + Math.cos(angle) * dashLen,
          p.y + Math.sin(angle) * dashLen
        );
        ctx.stroke();
      }

      if (animate) {
        animationFrameId = window.requestAnimationFrame(render);
      }
    };

    // Automatic suspension when scrolled off-screen
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        isVisible = entry.isIntersecting;
        if (isVisible && !animationFrameId && !reducedMotionQuery.matches) {
          animationFrameId = window.requestAnimationFrame(render);
        }
      },
      { threshold: 0.02 }
    );
    observer.observe(canvas);

    resize();
    render();

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("mouseleave", onLeave);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("mouseleave", onLeave);
      if (animationFrameId) window.cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0"
    />
  );
}
