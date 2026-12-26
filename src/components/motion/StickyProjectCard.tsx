"use client";

import {
  Children,
  useRef,
  type ReactNode,
} from "react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { ScrollDepthCard } from "@/components/motion/ScrollChoreography";
import {
  SPRING_SCROLL,
  useMotionPreferences,
} from "@/components/motion/useMotionPreferences";

function StickyStackItem({
  index,
  total,
  deckProgress,
  enableSticky,
  shouldReduceMotion,
  children,
}: {
  index: number;
  total: number;
  deckProgress: MotionValue<number>;
  enableSticky: boolean;
  shouldReduceMotion: boolean;
  children: ReactNode;
}) {
  const isLast = index === total - 1;
  const safeTotal = Math.max(1, total);

  // Strict monotonic scroll windows: card rises in [enterStart, enterEnd], then recedes in [recedeStart, 1]
  const enterStart = (index / safeTotal) * 0.68;
  const enterEnd = Math.min(0.84, enterStart + 0.17);
  const recedeStart = Math.min(0.92, Math.max(enterEnd + 0.05, ((index + 1) / safeTotal) * 0.74));
  const targetScale = 1 - (safeTotal - 1 - index) * 0.024;
  const targetY = -(safeTotal - 1 - index) * 5;

  const scale = useTransform(
    deckProgress,
    [enterStart, enterEnd, recedeStart, 1],
    [0.945, 1, 1, isLast ? 1 : targetScale],
  );
  const y = useTransform(
    deckProgress,
    [enterStart, enterEnd, recedeStart, 1],
    [38, 0, 0, isLast ? 0 : targetY],
  );
  const opacity = useTransform(
    deckProgress,
    [enterStart, enterEnd, recedeStart, 1],
    [0.2, 1, 1, isLast ? 1 : 0.74],
  );
  const rotateX = useTransform(
    deckProgress,
    [enterStart, enterEnd],
    [4, 0],
  );

  if (!enableSticky) {
    if (shouldReduceMotion) {
      return <div className="relative">{children}</div>;
    }
    return <ScrollDepthCard index={index}>{children}</ScrollDepthCard>;
  }

  const stickyTopPx = 96 + index * 22;

  return (
    <div
      style={{ top: `${stickyTopPx}px`, zIndex: 10 + index }}
      className="md:sticky"
    >
      <motion.div
        style={{
          scale,
          y,
          opacity,
          rotateX,
          transformPerspective: 1200,
        }}
        className="origin-top will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}

export function StickyProjectsDeck({ children }: { children: ReactNode }) {
  const deckRef = useRef<HTMLDivElement>(null);
  const { shouldReduceMotion, isMobile } = useMotionPreferences();
  const items = Children.toArray(children);
  const enableSticky = !shouldReduceMotion && !isMobile;

  // Non-sticky outer deck container provides smooth monotonic scrollYProgress (0 -> 1)
  const { scrollYProgress } = useScroll({
    target: deckRef,
    offset: ["start 90%", "end 82%"],
  });

  const smoothDeckProgress = useSpring(scrollYProgress, SPRING_SCROLL);

  return (
    <div ref={deckRef} className="relative mt-12 space-y-6 md:space-y-12 md:pb-8">
      {items.map((child, index) => (
        <StickyStackItem
          key={index}
          index={index}
          total={items.length}
          deckProgress={smoothDeckProgress}
          enableSticky={enableSticky}
          shouldReduceMotion={shouldReduceMotion}
        >
          {child}
        </StickyStackItem>
      ))}
    </div>
  );
}
