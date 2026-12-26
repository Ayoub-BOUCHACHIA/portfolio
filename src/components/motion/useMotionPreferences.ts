"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";

export const SPRING_CRISP = {
  type: "spring" as const,
  stiffness: 360,
  damping: 28,
};

export const SPRING_LAYOUT = {
  type: "spring" as const,
  stiffness: 300,
  damping: 28,
};

export const SPRING_SCROLL = {
  stiffness: 260,
  damping: 28,
  restDelta: 0.001,
};

export function useMotionPreferences() {
  const prefersReduced = useReducedMotion();
  const [hydrated, setHydrated] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setHydrated(true);
    const media = window.matchMedia("(max-width: 767px)");
    const update = () => setIsMobile(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  return {
    shouldReduceMotion: hydrated ? Boolean(prefersReduced) : false,
    isMobile: hydrated ? isMobile : false,
  };
}
