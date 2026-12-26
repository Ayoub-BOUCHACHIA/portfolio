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
import {
  SPRING_SCROLL,
  useMotionPreferences,
} from "@/components/motion/useMotionPreferences";

function StickyStackItem({
  index,
  total,
  deckProgress,
  enableSticky,
  children,
}: {
  index: number;
  total: number;
  deckProgress: MotionValue<number>;
  enableSticky: boolean;
  children: ReactNode;
}) {
  const isLast = index === total - 1;
  const start = index / total;
  const targetScale = 1 - (total - 1 - index) * 0.022;

  const scale = useTransform(
    deckProgress,
    [start, 1],
    [1, isLast ? 1 : targetScale],
  );
  const opacity = useTransform(
    deckProgress,
    [start, 1],
    [1, isLast ? 1 : 0.78],
  );

  if (!enableSticky) {
    return <div className="relative">{children}</div>;
  }

  const stickyTopPx = 96 + index * 22;

  return (
    <div
      style={{ top: `${stickyTopPx}px`, zIndex: 10 + index }}
      className="md:sticky"
    >
      <motion.div
        style={{ scale, opacity }}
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
    offset: ["start 110px", "end 85%"],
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
        >
          {child}
        </StickyStackItem>
      ))}
    </div>
  );
}
