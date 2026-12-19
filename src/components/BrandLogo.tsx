import Link from "next/link";
import { COMPANY_CONFIG } from "@/config/company";

interface BrandLogoProps {
  variant?: "dark" | "light";
}

export function BrandLogo({ variant = "dark" }: BrandLogoProps) {
  const isLight = variant === "light";

  return (
    <Link
      href="/"
      className="inline-flex items-center gap-3 group focus-visible:rounded-sm"
      aria-label={`${COMPANY_CONFIG.brand.displayName} — Home`}
    >
      <svg
        width="38"
        height="38"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0 transition-transform duration-200 group-hover:scale-[1.03]"
      >
        <rect
          width="40"
          height="40"
          rx="8"
          fill={isLight ? "#FFFFFF" : "#151515"}
        />
        <path d="M0 8C0 3.58172 3.58172 0 8 0H14L0 14V8Z" fill="#E30613" />
        <path
          d="M18.5 13H12.5C11.1193 13 10 14.1193 10 15.5V17.5C10 18.8807 11.1193 20 12.5 20H16.5C17.8807 20 19 21.1193 19 22.5V24.5C19 25.8807 17.8807 27 16.5 27H10"
          stroke={isLight ? "#151515" : "#FFFFFF"}
          strokeWidth="2.6"
          strokeLinecap="square"
        />
        <path
          d="M21.5 13H30.5M26 13V27"
          stroke="#E30613"
          strokeWidth="2.6"
          strokeLinecap="square"
        />
      </svg>

      <div className="flex flex-col">
        <span
          className={`font-display text-base font-bold tracking-tight leading-tight ${
            isLight ? "text-white" : "text-[#151515]"
          }`}
        >
          {COMPANY_CONFIG.brand.displayName}
        </span>
        <span
          className={`text-[10.5px] font-semibold tracking-wider uppercase leading-tight mt-0.5 ${
            isLight ? "text-neutral-400" : "text-[#E30613]"
          }`}
        >
          {COMPANY_CONFIG.brand.tagline}
        </span>
      </div>
    </Link>
  );
}
