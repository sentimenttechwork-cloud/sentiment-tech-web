"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Code2,
  Cpu,
  Database,
  Globe,
  GitBranch,
  Layers,
  Server,
  ShieldCheck,
} from "lucide-react";

interface OrbitNode {
  name: string;
  category: string;
  role: string;
  ring: "inner" | "outer";
  angleDeg: number;
  icon: typeof Code2;
}

const ORBIT_NODES: OrbitNode[] = [
  {
    name: "Next.js",
    category: "Frontend & Web",
    role: "Full-stack React, SSR & static optimization",
    ring: "inner",
    angleDeg: 0,
    icon: Globe,
  },
  {
    name: "TypeScript",
    category: "Language",
    role: "Static type safety across frontend and backend",
    ring: "inner",
    angleDeg: 120,
    icon: Code2,
  },
  {
    name: "Node.js",
    category: "Backend",
    role: "Scalable APIs and web backend services",
    ring: "inner",
    angleDeg: 240,
    icon: Server,
  },
  {
    name: "Python",
    category: "Automation",
    role: "Process automation, scripting, and data workflows",
    ring: "outer",
    angleDeg: 35,
    icon: Cpu,
  },
  {
    name: "PostgreSQL",
    category: "Data & Storage",
    role: "ACID-compliant relational data management",
    ring: "outer",
    angleDeg: 107,
    icon: Database,
  },
  {
    name: "React",
    category: "UI Engineering",
    role: "Component-based UI architecture",
    ring: "outer",
    angleDeg: 179,
    icon: Layers,
  },
  {
    name: "Automated QA",
    category: "Quality Assurance",
    role: "Unit, integration, and end-to-end checks",
    ring: "outer",
    angleDeg: 251,
    icon: ShieldCheck,
  },
  {
    name: "CI/CD & Git",
    category: "Operations",
    role: "Auditable code history and deployment pipelines",
    ring: "outer",
    angleDeg: 323,
    icon: GitBranch,
  },
];

export function TechnologyOrbit() {
  const [isPaused, setIsPaused] = useState(false);
  const [hoveredNode, setHoveredNode] = useState<OrbitNode | null>(
    ORBIT_NODES[0]
  );

  const innerNodes = ORBIT_NODES.filter((n) => n.ring === "inner");
  const outerNodes = ORBIT_NODES.filter((n) => n.ring === "outer");

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
      {/* Orbital Visualization */}
      <div
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        className="lg:col-span-7 relative flex items-center justify-center min-h-[360px] sm:min-h-[430px] select-none"
      >
        {/* Ambient radial core glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute h-72 w-72 rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(227, 27, 35, 0.18) 0%, rgba(24, 29, 41, 0) 70%)",
          }}
        />

        {/* Center Core Hub */}
        <div className="relative z-20 flex flex-col items-center justify-center h-24 w-24 rounded-full bg-[#11151F] border-2 border-[#E31B23] shadow-[0_0_32px_rgba(227,27,35,0.35)] text-white">
          <span className="font-display text-lg font-extrabold tracking-tight">
            ST
          </span>
          <span className="text-[9px] uppercase tracking-widest text-slate-300">
            Tech Core
          </span>
        </div>

        {/* Inner Ring */}
        <div
          className="absolute h-[200px] w-[200px] sm:h-[220px] sm:w-[220px] rounded-full border border-[#3B475E]"
          style={{
            animation: "orbit-spin 20s linear infinite",
            animationPlayState: isPaused ? "paused" : "running",
          }}
        >
          {innerNodes.map((node) => {
            const Icon = node.icon;
            const isSelected = hoveredNode?.name === node.name;
            return (
              <div
                key={node.name}
                style={{
                  transform: `rotate(${node.angleDeg}deg) translate(105px) rotate(-${node.angleDeg}deg)`,
                }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
              >
                <div
                  style={{
                    animation: "orbit-counter-spin 20s linear infinite",
                    animationPlayState: isPaused ? "paused" : "running",
                  }}
                >
                  <button
                    type="button"
                    onMouseEnter={() => setHoveredNode(node)}
                    onFocus={() => setHoveredNode(node)}
                    onClick={() => setHoveredNode(node)}
                    aria-label={`${node.name}: ${node.role}`}
                    className={`flex items-center gap-1.5 rounded-sm border px-3 py-1.5 text-xs font-semibold shadow-md transition-colors ${
                      isSelected
                        ? "bg-[#E31B23] border-[#E31B23] text-white"
                        : "bg-[#202636] border-[#3B475E] text-slate-100 hover:border-[#E31B23]"
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{node.name}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Outer Ring */}
        <div
          className="absolute h-[310px] w-[310px] sm:h-[360px] sm:w-[360px] rounded-full border border-dashed border-[#3B475E]"
          style={{
            animation: "orbit-spin-reverse 28s linear infinite",
            animationPlayState: isPaused ? "paused" : "running",
          }}
        >
          {outerNodes.map((node) => {
            const Icon = node.icon;
            const isSelected = hoveredNode?.name === node.name;
            return (
              <div
                key={node.name}
                style={{
                  transform: `rotate(${node.angleDeg}deg) translate(155px) rotate(-${node.angleDeg}deg)`,
                }}
                className="sm:hidden absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
              >
                <div
                  style={{
                    animation:
                      "orbit-counter-spin-reverse 28s linear infinite",
                    animationPlayState: isPaused ? "paused" : "running",
                  }}
                >
                  <button
                    type="button"
                    onClick={() => setHoveredNode(node)}
                    className={`flex items-center gap-1 rounded-sm border px-2 py-1 text-[11px] font-semibold ${
                      isSelected
                        ? "bg-[#E31B23] border-[#E31B23] text-white"
                        : "bg-[#202636] border-[#3B475E] text-slate-100"
                    }`}
                  >
                    <Icon className="h-3 w-3 shrink-0" aria-hidden="true" />
                    <span>{node.name}</span>
                  </button>
                </div>
              </div>
            );
          })}

          {outerNodes.map((node) => {
            const Icon = node.icon;
            const isSelected = hoveredNode?.name === node.name;
            return (
              <div
                key={`${node.name}-lg`}
                style={{
                  transform: `rotate(${node.angleDeg}deg) translate(180px) rotate(-${node.angleDeg}deg)`,
                }}
                className="hidden sm:block absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
              >
                <div
                  style={{
                    animation:
                      "orbit-counter-spin-reverse 28s linear infinite",
                    animationPlayState: isPaused ? "paused" : "running",
                  }}
                >
                  <button
                    type="button"
                    onMouseEnter={() => setHoveredNode(node)}
                    onFocus={() => setHoveredNode(node)}
                    onClick={() => setHoveredNode(node)}
                    aria-label={`${node.name}: ${node.role}`}
                    className={`flex items-center gap-1.5 rounded-sm border px-3 py-1.5 text-xs font-semibold shadow-md transition-colors ${
                      isSelected
                        ? "bg-[#E31B23] border-[#E31B23] text-white"
                        : "bg-[#202636] border-[#3B475E] text-slate-100 hover:border-[#E31B23]"
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{node.name}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Interactive Tooltip / Inspector Panel */}
      <div className="lg:col-span-5 space-y-4">
        <div className="border border-[#2D3648] bg-[#11151F] rounded-sm p-6 sm:p-7 shadow-lg">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-4">
            <span className="font-semibold uppercase tracking-wider text-slate-300">
              Stack Inspector
            </span>
            <span
              className={`inline-flex items-center gap-1.5 text-[11px] font-medium ${
                isPaused ? "text-[#E31B23]" : "text-emerald-400"
              }`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  isPaused ? "bg-[#E31B23]" : "bg-emerald-400 animate-pulse"
                }`}
              />
              {isPaused ? "Orbit Paused" : "Orbit Active"}
            </span>
          </div>

          <AnimatePresence mode="wait">
            {hoveredNode && (
              <motion.div
                key={hoveredNode.name}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="space-y-3"
              >
                <span className="inline-block rounded-sm bg-[#E31B23]/15 border border-[#E31B23]/30 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#E31B23]">
                  {hoveredNode.category}
                </span>
                <h3 className="font-display text-2xl font-bold text-white">
                  {hoveredNode.name}
                </h3>
                <p className="text-sm leading-relaxed text-slate-300">
                  {hoveredNode.role}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Quick select pills */}
        <div className="flex flex-wrap gap-2">
          {ORBIT_NODES.map((node) => (
            <button
              key={node.name}
              type="button"
              onClick={() => setHoveredNode(node)}
              className={`rounded-sm px-2.5 py-1.5 text-xs font-medium border transition-colors ${
                hoveredNode?.name === node.name
                  ? "border-[#E31B23] bg-[#E31B23] text-white"
                  : "border-[#2D3648] bg-[#202636] text-slate-300 hover:text-white hover:border-slate-500"
              }`}
            >
              {node.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
