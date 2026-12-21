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
    const ctx = canvas.getContext("2d", { alpha: true });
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
      // Lightweight 60 FPS particle budget (210 desktop, 85 mobile)
      const count = isMobile ? 85 : 210;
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
          const depth = depthLayer === 0 ? 0.5 : depthLayer === 1 ? 0.8 : 1.05;
          list.push({
            homeX: hx,
            homeY: hy,
            x: hx,
            y: hy,
            vx: 0,
            vy: 0,
            size: 1.4 + (list.length % 3) * 0.7,
            depth,
            isRed: list.length % 4 === 0,
          });
        }
      }
      particles = list;
    };

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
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
        mouse.speed = Math.min(32, Math.hypot(dx, dy));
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
        trail.length < 18
      ) {
        trail.push({
          x: nx + (Math.random() - 0.5) * 6,
          y: ny + (Math.random() - 0.5) * 6,
          alpha: 0.38,
          size: 1.6 + Math.random() * 1.4,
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

      if (mouse.x > -1000 && mouse.y > -1000) {
        const glow = ctx.createRadialGradient(
          mouse.x,
          mouse.y,
          0,
          mouse.x,
          mouse.y,
          210
        );
        glow.addColorStop(0, "rgba(255, 214, 217, 0.36)");
        glow.addColorStop(0.55, "rgba(227, 6, 19, 0.04)");
        glow.addColorStop(1, "rgba(255, 255, 255, 0)");
        ctx.fillStyle = glow;
        ctx.fillRect(0, 0, width, height);
      }

      for (let i = trail.length - 1; i >= 0; i--) {
        const t = trail[i];
        t.alpha *= 0.9;
        ctx.fillStyle = t.isRed
          ? `rgba(255, 53, 69, ${t.alpha})`
          : `rgba(21, 21, 21, ${t.alpha * 0.5})`;
        ctx.beginPath();
        ctx.arc(t.x, t.y, t.size, 0, Math.PI * 2);
        ctx.fill();
        if (t.alpha < 0.025) trail.splice(i, 1);
      }

      const interactionRadius = 150;
      const velocityBoost = 1 + mouse.speed * 0.075;
      ctx.lineCap = "round";

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const flowAngle =
          Math.sin(p.homeX * 0.0045 + time * 0.7) * 1.35 +
          Math.cos(p.homeY * 0.0045 - time * 0.55) * 1.35;

        if (animate) {
          const parallaxX = -mouse.normX * 14 * p.depth;
          const parallaxY = -mouse.normY * 10 * p.depth;
          const targetX =
            p.homeX + Math.cos(flowAngle) * 9 * p.depth + parallaxX;
          const targetY =
            p.homeY + Math.sin(flowAngle) * 9 * p.depth + parallaxY;

          p.vx += (targetX - p.x) * 0.032;
          p.vy += (targetY - p.y) * 0.032;

          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < interactionRadius * interactionRadius && distSq > 1) {
            const dist = Math.sqrt(distSq);
            const strength =
              ((interactionRadius - dist) / interactionRadius) *
              2.1 *
              velocityBoost *
              p.depth;
            p.vx += (dx / dist) * strength;
            p.vy += (dy / dist) * strength;
          }

          p.vx *= 0.85;
          p.vy *= 0.85;
          p.x += p.vx;
          p.y += p.vy;
        }

        const speed = Math.hypot(p.vx, p.vy);
        const angle = speed > 0.4 ? Math.atan2(p.vy, p.vx) : flowAngle;
        const dashLen = 4 + Math.min(7, speed * 1.4);

        ctx.strokeStyle = p.isRed
          ? `rgba(255, 53, 69, ${0.42 + p.depth * 0.35})`
          : `rgba(21, 21, 21, ${0.15 + p.depth * 0.18})`;
        ctx.lineWidth = p.size * 0.85;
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
    window.addEventListener("mousemove", onMouseMove, { passive: true });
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
