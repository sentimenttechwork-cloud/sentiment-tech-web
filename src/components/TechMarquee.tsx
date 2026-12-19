"use client";

import {
  Code2,
  Cpu,
  Database,
  Cloud,
  Smartphone,
  Layers,
  BarChart3,
  PenTool,
  GitBranch,
  Globe,
} from "lucide-react";

interface TechMarqueeItem {
  name: string;
  tag: string;
  icon: typeof Code2;
}

const TRACK_ONE: TechMarqueeItem[] = [
  { name: "Next.js", tag: "Web Platform", icon: Globe },
  { name: "React.js", tag: "Frontend", icon: Layers },
  { name: "TypeScript", tag: "Language", icon: Code2 },
  { name: "Node.js", tag: "Backend API", icon: Code2 },
  { name: "Python", tag: "AI & Automation", icon: Cpu },
  { name: "PostgreSQL", tag: "Database", icon: Database },
  { name: "AWS", tag: "Cloud", icon: Cloud },
  { name: "Flutter", tag: "Mobile", icon: Smartphone },
];

const TRACK_TWO: TechMarqueeItem[] = [
  { name: "Docker", tag: "Containers", icon: Layers },
  { name: "Kubernetes", tag: "Orchestration", icon: Cloud },
  { name: "OpenAI API", tag: "Generative AI", icon: Cpu },
  { name: "TensorFlow", tag: "Machine Learning", icon: Cpu },
  { name: "Power BI", tag: "Analytics", icon: BarChart3 },
  { name: "Figma", tag: "UI/UX Design", icon: PenTool },
  { name: "GitHub Actions", tag: "CI/CD", icon: GitBranch },
  { name: "Azure", tag: "Enterprise Cloud", icon: Cloud },
];

function MarqueeChip({ item }: { item: TechMarqueeItem }) {
  const Icon = item.icon;
  return (
    <div className="group inline-flex items-center gap-3 rounded-xl border border-neutral-200 bg-white px-4 py-2.5 shadow-2xs transition-all duration-200 hover:border-[#E30613] hover:bg-[#FFF1F2] hover:-translate-y-0.5 shrink-0">
      <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[#FFF1F2] text-[#E30613] group-hover:bg-[#E30613] group-hover:text-white transition-colors">
        <Icon className="h-3.5 w-3.5" aria-hidden="true" />
      </span>
      <div className="flex items-baseline gap-2">
        <span className="font-display text-sm font-bold text-[#151515]">
          {item.name}
        </span>
        <span className="text-[11px] font-medium text-[#737373] group-hover:text-[#A8000C] transition-colors">
          {item.tag}
        </span>
      </div>
    </div>
  );
}

export function TechMarquee() {
  const rowOne = [...TRACK_ONE, ...TRACK_ONE];
  const rowTwo = [...TRACK_TWO, ...TRACK_TWO];

  return (
    <div className="relative overflow-hidden border-y border-neutral-200 bg-[#F7F8FA] py-5 space-y-3">
      {/* Edge fade masks */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 bg-gradient-to-r from-[#F7F8FA] to-transparent z-10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 bg-gradient-to-l from-[#F7F8FA] to-transparent z-10"
      />

      {/* Track 1: Smooth fast flow left */}
      <div className="marquee-track overflow-hidden">
        <div className="flex w-max animate-marquee-fast items-center gap-3.5">
          {rowOne.map((item, idx) => (
            <MarqueeChip key={`t1-${item.name}-${idx}`} item={item} />
          ))}
        </div>
      </div>

      {/* Track 2: Smooth counter-flow right */}
      <div className="marquee-track overflow-hidden">
        <div className="flex w-max animate-marquee-reverse items-center gap-3.5">
          {rowTwo.map((item, idx) => (
            <MarqueeChip key={`t2-${item.name}-${idx}`} item={item} />
          ))}
        </div>
      </div>
    </div>
  );
}
