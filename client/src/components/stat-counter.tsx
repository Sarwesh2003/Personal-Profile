"use client";

import { useInView, useMotionValue, useSpring, motion } from "framer-motion";
import { useRef, useEffect, useState } from "react";

interface StatCounterProps {
  end: number;
  start?: number;
  duration?: number;
  suffix?: string;
  prefix?: string;
  decimals?: number;
  className?: string;
  onComplete?: () => void;
}

/**
 * Animated number counter using framer-motion spring.
 * Counts from start to end on mount (deterministic, works in jsdom/tests).
 */
export function StatCounter({
  end,
  start = 0,
  duration = 1.5,
  suffix = "",
  prefix = "",
  decimals = 0,
  className = "",
  onComplete,
}: StatCounterProps) {
  // Use local state for display value to avoid non-finite issues
  const [displayValue, setDisplayValue] = useState(start);
  const count = useMotionValue(start);
  const springy = useSpring(count, { stiffness: 100, damping: 15, restDelta: 0.1 });

  // Sync spring value to local state with clamping
  useEffect(() => {
    const unsubscribe = springy.on("change", (latest) => {
      // Clamp and ensure finite
      const clamped = Math.min(Math.max(latest, start), end);
      if (Number.isFinite(clamped)) {
        setDisplayValue(clamped);
      }
    });
    return unsubscribe;
  }, [springy, start, end]);

  // Animate from start to end on mount. We intentionally do not gate this behind
  // IntersectionObserver (useInView) so the counter is deterministic and works
  // in test environments (jsdom) where IntersectionObserver is unavailable.
  useEffect(() => {
    count.set(end);
    // Trigger onComplete when the animation reaches the end value
    const checkComplete = setInterval(() => {
      if (Math.abs(count.get() - end) < 0.5) {
        clearInterval(checkComplete);
        onComplete?.();
      }
    }, 50);
    return () => clearInterval(checkComplete);
  }, [count, end, onComplete]);

  // Format the display value
  const formatted = `${prefix}${displayValue.toFixed(decimals)}${suffix}`;

  return (
    <motion.span
      style={{ display: "inline-block" }}
      className={className}
      aria-live="polite"
    >
      {formatted}
    </motion.span>
  );
}

/**
 * Reusable hook for counting up on scroll
 */
export function useCountUp(end: number, start = 0) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const count = useMotionValue(start);
  const springy = useSpring(count, { stiffness: 100, damping: 15, restDelta: 0.1 });

  useEffect(() => {
    if (isInView) count.set(end);
  }, [isInView, count, end]);

  return { ref, count: springy };
}