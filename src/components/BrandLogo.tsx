import Image from "next/image";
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
      className={`inline-flex items-center shrink-0 focus-visible:rounded-lg transition-opacity duration-200 hover:opacity-95 ${
        isLight ? "rounded-xl bg-white px-4 py-2.5 shadow-sm" : ""
      }`}
      aria-label={`${COMPANY_CONFIG.brand.displayName} — ${COMPANY_CONFIG.brand.tagline} Home`}
    >
      <Image
        src="/images/sentiment-tech-logo.png"
        alt={`${COMPANY_CONFIG.brand.displayName} — ${COMPANY_CONFIG.brand.tagline}`}
        width={1536}
        height={1024}
        sizes="(max-width: 640px) 140px, 180px"
        quality={85}
        priority={!isLight}
        className={
          isLight
            ? "h-14 w-auto object-contain select-none"
            : "h-[52px] sm:h-[60px] w-auto object-contain select-none"
        }
      />
    </Link>
  );
}
