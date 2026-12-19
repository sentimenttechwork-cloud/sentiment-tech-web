"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

interface TypingHeadlineProps {
  text: string;
  className?: string;
}

export function TypingHeadline({ text, className = "" }: TypingHeadlineProps) {
  const shouldReduceMotion = useReducedMotion();
  const [visibleCount, setVisibleCount] = useState(
    shouldReduceMotion ? text.length : 0
  );

  useEffect(() => {
    if (shouldReduceMotion) {
      setVisibleCount(text.length);
      return;
    }

    setVisibleCount(0);
    let current = 0;
    const timer = window.setInterval(() => {
      current += 1;
      setVisibleCount(current);
      if (current >= text.length) {
        window.clearInterval(timer);
      }
    }, 24);

    return () => window.clearInterval(timer);
  }, [text, shouldReduceMotion]);

  const displayed = text.slice(0, visibleCount);
  const isDone = visibleCount >= text.length;

  return (
    <h1 className={className} aria-label={text}>
      <span>{displayed}</span>
      {!shouldReduceMotion && (
        <motion.span
          aria-hidden="true"
          animate={{ opacity: isDone ? [1, 0, 1] : 1 }}
          transition={
            isDone
              ? { duration: 1.0, repeat: Infinity, ease: "linear" }
              : { duration: 0 }
          }
          className="inline-block w-[4px] h-[0.82em] ml-1.5 align-middle rounded-full bg-gradient-to-b from-[#E30613] via-[#FF3545] to-[#151515]"
        />
      )}
    </h1>
  );
}
