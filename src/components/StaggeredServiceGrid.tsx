"use client";

import { useState, type MouseEvent } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { HOME_SERVICE_CARDS } from "@/config/services";
import { ServiceIcon } from "@/components/ServiceIcon";

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.07,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

function ServiceCardItem({
  card,
  index,
}: {
  card: (typeof HOME_SERVICE_CARDS)[number];
  index: number;
}) {
  const [coords, setCoords] = useState({ x: 150, y: 120 });
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [hovered, setHovered] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  function handleMouseMove(e: MouseEvent<HTMLAnchorElement>) {
    if (shouldReduceMotion) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(pointer: coarse)").matches
    ) {
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setCoords({ x, y });
    // Spec: Card Tilt 3-6 degrees
    setTilt({
      rx: (0.5 - y / rect.height) * 5.5,
      ry: (x / rect.width - 0.5) * 5.5,
    });
  }

  function handleMouseLeave() {
    setHovered(false);
    setTilt({ rx: 0, ry: 0 });
  }

  return (
    <motion.div variants={shouldReduceMotion ? undefined : cardVariants}>
      <Link
        href={`/services/${card.slug}`}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={handleMouseLeave}
        style={{
          transform: hovered
            ? `perspective(950px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateY(-5px)`
            : "perspective(950px) rotateX(0deg) rotateY(0deg) translateY(0px)",
          transition:
            "transform 260ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 260ms ease",
        }}
        className="group relative block h-full rounded-2xl p-[1.5px] bg-neutral-200/90 shadow-[0_4px_24px_rgba(21,21,21,0.03)] hover:shadow-[0_20px_44px_rgba(227,6,19,0.09)] overflow-hidden"
      >
        {/* Progressive border illumination near cursor */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: hovered ? 1 : 0,
            background: `radial-gradient(240px circle at ${coords.x}px ${coords.y}px, #E30613, rgba(255, 53, 69, 0.2) 55%, transparent 80%)`,
          }}
        />

        <div className="relative z-10 flex flex-col justify-between h-full rounded-[14.5px] bg-white p-7 sm:p-8 overflow-hidden">
          {/* Soft red spotlight following cursor inside card */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-opacity duration-300"
            style={{
              opacity: hovered ? 1 : 0,
              background: `radial-gradient(240px circle at ${coords.x}px ${coords.y}px, rgba(255, 214, 217, 0.36), transparent 72%)`,
            }}
          />

          <div className="relative z-10">
            <div className="flex items-center justify-between">
              <motion.div
                animate={
                  hovered && !shouldReduceMotion
                    ? { y: -3, rotate: -4, scale: 1.08 }
                    : { y: 0, rotate: 0, scale: 1 }
                }
                transition={{ type: "spring", stiffness: 150, damping: 16 }}
                className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-[#E30613]/20 bg-[#FFF1F2] text-[#E30613] transition-colors duration-250 group-hover:bg-[#E30613] group-hover:text-white group-hover:border-[#E30613]"
              >
                <ServiceIcon name={card.iconName} className="h-5 w-5" />
              </motion.div>

              <span className="font-display text-xs font-bold text-neutral-300 group-hover:text-[#E30613] transition-colors">
                0{index + 1}
              </span>
            </div>

            <h3 className="mt-6 font-display text-xl font-bold tracking-tight text-[#151515] group-hover:text-[#E30613] transition-colors">
              {card.title}
            </h3>

            <p className="mt-2.5 text-[15.5px] leading-relaxed text-[#626262]">
              {card.description}
            </p>
          </div>

          <div className="relative z-10 mt-7 pt-4 border-t border-neutral-100 inline-flex items-center gap-1.5 text-sm font-semibold text-[#151515] group-hover:text-[#E30613] transition-colors">
            <span>Learn More</span>
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

export function StaggeredServiceGrid() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      variants={shouldReduceMotion ? undefined : containerVariants}
      initial={shouldReduceMotion ? undefined : "hidden"}
      whileInView={shouldReduceMotion ? undefined : "visible"}
      viewport={{ once: true, amount: 0.08 }}
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
    >
      {HOME_SERVICE_CARDS.map((card, idx) => (
        <ServiceCardItem key={card.title} card={card} index={idx} />
      ))}
    </motion.div>
  );
}
