"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface ProcessStep {
  readonly step: string;
  readonly title: string;
  readonly description: string;
}

export function ApproachPipeline({
  steps,
}: {
  steps: readonly ProcessStep[];
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const progressLineRef = useRef<HTMLDivElement>(null);
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const container = containerRef.current;
    const progressLine = progressLineRef.current;
    if (!container || !progressLine) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(
        progressLine,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: container,
            start: "top 78%",
            end: "bottom 58%",
            scrub: 0.6,
          },
        }
      );

      const cards = container.querySelectorAll(".process-step-card");
      gsap.from(cards, {
        y: 18,
        opacity: 0,
        duration: 0.5,
        stagger: 0.08,
        ease: "power2.out",
        immediateRender: false,
        scrollTrigger: {
          trigger: container,
          start: "top 82%",
          once: true,
        },
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative">
      {/* Animated Horizontal Connecting Line on Desktop */}
      <div
        aria-hidden="true"
        className="hidden lg:block absolute top-9 left-8 right-8 h-[2px] bg-neutral-200"
      >
        <div
          ref={progressLineRef}
          className="h-full bg-[#E30613] origin-left"
        />
      </div>

      {/* 7-Step Horizontal Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-4 relative z-10">
        {steps.map((item, idx) => {
          const isActive = idx === activeStep;
          return (
            <button
              key={item.step}
              type="button"
              onMouseEnter={() => setActiveStep(idx)}
              onClick={() => setActiveStep(idx)}
              className={`process-step-card text-left rounded-xl border p-5 bg-white transition-all duration-250 flex flex-col justify-between ${
                isActive
                  ? "border-[#E30613] shadow-[0_10px_28px_rgba(217,4,41,0.08)] -translate-y-1"
                  : "border-neutral-200 hover:border-neutral-300"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`inline-flex h-8 w-8 items-center justify-center rounded-lg font-display text-xs font-bold transition-colors ${
                      isActive
                        ? "bg-[#E30613] text-white"
                        : "bg-[#F7F8FA] text-[#151515]"
                    }`}
                  >
                    {item.step}
                  </span>
                  <span
                    className={`h-2 w-2 rounded-full transition-colors ${
                      isActive ? "bg-[#E30613]" : "bg-neutral-300"
                    }`}
                  />
                </div>
                <h3 className="mt-4 font-display text-base font-bold text-[#151515]">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs sm:text-[13px] leading-relaxed text-[#626262]">
                  {item.description}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
