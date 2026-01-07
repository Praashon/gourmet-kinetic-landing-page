"use client";

import { useScroll, useTransform, MotionValue } from "framer-motion";
import { RefObject } from "react";

interface ScrollProgressOptions {
  target: RefObject<HTMLElement | null>;
  offset?: ["start start" | "start end" | "end start" | "end end", "start start" | "start end" | "end start" | "end end"];
}

interface ScrollProgressReturn {
  scrollYProgress: MotionValue<number>;
  scrollY: MotionValue<number>;
}

export function useScrollProgress({
  target,
  offset = ["start end", "end start"],
}: ScrollProgressOptions): ScrollProgressReturn {
  const { scrollYProgress, scrollY } = useScroll({
    target,
    offset,
  });

  return { scrollYProgress, scrollY };
}

export function useParallax(
  scrollProgress: MotionValue<number>,
  distance: number
): MotionValue<number> {
  return useTransform(scrollProgress, [0, 1], [-distance, distance]);
}
