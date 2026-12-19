"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { MagneticButton } from "@/components/MagneticButton";

interface ConvergeDot {
  homeX: number;
  homeY: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  isRed: boolean;
  phase: number;
}

export function FinalConvergenceCTA() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [ctaHovered, setCtaHovered] = useState(false);
  const hoveredRef = useRef(false);

  useEffect(() => {
    hoveredRef.current = ctaHovered;
  }, [ctaHovered]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );
    let animId = 0;
    let isVisible = true;
    let dots: ConvergeDot[] = [];
    let time = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = parent.clientWidth;
      const h = parent.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = w < 768 ? 70 : 140;
      dots = Array.from({ length: count }, (_, i) => {
        const hx = Math.random() * w;
        const hy = Math.random() * h;
        return {
          homeX: hx,
          homeY: hy,
          x: hx,
          y: hy,
          vx: 0,
          vy: 0,
          size: 1.5 + (i % 3) * 0.8,
          isRed: i % 2 === 0,
          phase: Math.random() * Math.PI * 2,
        };
      });
    };

    const render = () => {
      if (!isVisible) {
        animId = 0;
        return;
      }
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      const cx = w / 2;
      const cy = h / 2;
      ctx.clearRect(0, 0, w, h);

      const animate = !reducedMotionQuery.matches;
      if (animate) time += 0.015;

      for (const d of dots) {
        if (animate) {
          const pull = hoveredRef.current ? 0.24 : 0.06;
          const targetX =
            d.homeX +
            (cx - d.homeX) * pull +
            Math.sin(time + d.phase) * 10;
          const targetY =
            d.homeY +
            (cy - d.homeY) * pull +
            Math.cos(time + d.phase) * 10;

          d.vx += (targetX - d.x) * 0.04;
          d.vy += (targetY - d.y) * 0.04;
          d.vx *= 0.86;
          d.vy *= 0.86;
          d.x += d.vx;
          d.y += d.vy;
        }

        ctx.fillStyle = d.isRed
          ? "rgba(255, 255, 255, 0.35)"
          : "rgba(255, 214, 217, 0.25)";
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.size, 0, Math.PI * 2);
        ctx.fill();
      }

      if (animate) {
        animId = window.requestAnimationFrame(render);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = Boolean(entries[0]?.isIntersecting);
        if (isVisible && !animId && !reducedMotionQuery.matches) {
          animId = window.requestAnimationFrame(render);
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(canvas);

    resize();
    render();
    window.addEventListener("resize", resize);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", resize);
      if (animId) window.cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <section className="relative overflow-hidden bg-[#E30613] text-white py-24 sm:py-28">
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
      />
      <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center space-y-6">
        <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tight leading-[1.12]">
          Have a Project in Mind?
        </h2>
        <p className="text-base sm:text-lg text-white/90 max-w-2xl mx-auto leading-relaxed">
          Let&apos;s discuss your business requirements and explore how
          technology can help you achieve your goals.
        </p>
        <div
          className="pt-3 inline-block"
          onMouseEnter={() => setCtaHovered(true)}
          onMouseLeave={() => setCtaHovered(false)}
        >
          <MagneticButton>
            <Link
              href="/contact"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-4 text-sm sm:text-base font-semibold text-[#E30613] shadow-lg transition-all duration-250 hover:bg-[#151515] hover:text-white active:scale-[0.98]"
            >
              <span>Start a Conversation</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
