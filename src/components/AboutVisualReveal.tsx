"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { Layers, ShieldCheck, Cpu } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export function AboutVisualReveal() {
  const boxRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: boxRef,
    offset: ["start end", "end start"],
  });

  const yShift = useTransform(scrollYProgress, [0, 1], [18, -18]);

  useEffect(() => {
    const el = boxRef.current;
    if (!el) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(el, {
        clipPath: "inset(0 0 16% 0)",
        y: 22,
        opacity: 0,
        duration: 0.75,
        ease: "power3.out",
        immediateRender: false,
        scrollTrigger: {
          trigger: el,
          start: "top 84%",
          once: true,
        },
      });
    });

    return () => mm.revert();
  }, []);

  const pillars = [
    {
      icon: Layers,
      title: "Full-Lifecycle Software Engineering",
      desc: "Discovery, UI/UX prototyping, scalable backend development, QA, and cloud deployment under one accountable team.",
    },
    {
      icon: Cpu,
      title: "Business Process & Workflow Automation",
      desc: "Eliminating repetitive manual work through structured portals, API integrations, and automated reporting.",
    },
    {
      icon: ShieldCheck,
      title: "Long-Term Operational Reliability",
      desc: "Security-conscious architecture paired with responsive ongoing maintenance and technical support.",
    },
  ];

  return (
    <motion.div
      ref={boxRef}
      style={shouldReduceMotion ? undefined : { y: yShift }}
      className="relative rounded-2xl border border-neutral-200 bg-[#F7F8FA] p-6 sm:p-8 shadow-sm overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-16 -right-16 h-48 w-48 rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(217, 4, 41, 0.14) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 space-y-4">
        <div className="flex items-center justify-between border-b border-neutral-200 pb-4">
          <span className="font-display text-sm font-bold text-[#151515]">
            Sentiment Tech Delivery Pillars
          </span>
          <span className="rounded-full bg-[#FFF1F2] px-3 py-1 text-[11px] font-semibold text-[#E30613]">
            Bharuch • India
          </span>
        </div>

        <div className="grid grid-cols-1 gap-3">
          {pillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.title}
                whileHover={shouldReduceMotion ? undefined : { x: 4 }}
                transition={{ type: "spring", stiffness: 360, damping: 24 }}
                className="group flex items-start gap-3.5 rounded-xl border border-neutral-200 bg-white p-4 transition-colors hover:border-[#E30613]/50"
              >
                <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#FFF1F2] text-[#E30613] group-hover:bg-[#E30613] group-hover:text-white transition-colors">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display text-sm font-bold text-[#151515]">
                    {pillar.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#626262]">
                    {pillar.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}
