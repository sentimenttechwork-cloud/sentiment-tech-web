"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { HeroIllustration } from "@/components/HeroIllustration";

const Hero3DCanvas = dynamic(() => import("@/components/Hero3DCanvas"), {
  ssr: false,
  loading: () => (
    <div className="h-[380px] sm:h-[450px] lg:h-[520px] w-full flex items-center justify-center">
      <div className="h-8 w-8 rounded-full border-2 border-[#E30613] border-t-transparent animate-spin" />
    </div>
  ),
});

export function Hero3DWrapper() {
  const [hasWebGL, setHasWebGL] = useState<boolean | null>(null);

  useEffect(() => {
    try {
      const canvas = document.createElement("canvas");
      const gl =
        canvas.getContext("webgl2") ||
        canvas.getContext("webgl") ||
        canvas.getContext("experimental-webgl");
      const isLowPowerMobile =
        typeof navigator !== "undefined" &&
        window.innerWidth < 640 &&
        navigator.hardwareConcurrency !== undefined &&
        navigator.hardwareConcurrency <= 2;

      setHasWebGL(Boolean(gl) && !isLowPowerMobile);
    } catch {
      setHasWebGL(false);
    }
  }, []);

  if (hasWebGL === false) {
    return <HeroIllustration />;
  }

  return <Hero3DCanvas />;
}
