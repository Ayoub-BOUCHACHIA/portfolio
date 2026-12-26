"use client";

import { useRef, type ReactNode } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import {
  SPRING_LAYOUT,
  SPRING_SCROLL,
  useMotionPreferences,
} from "@/components/motion/useMotionPreferences";

/**
 * Top-of-viewport 2px turquoise-to-brass scroll telemetry bar.
 * Pure GPU scaleX driven by page scrollYProgress.
 */
export function ScrollProgressBar() {
  const { shouldReduceMotion } = useMotionPreferences();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 280,
    damping: 30,
    restDelta: 0.001,
  });

  if (shouldReduceMotion) {
    return null;
  }

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-gradient-to-r from-[#22D3EE] via-cyan-300 to-[#D4A373] shadow-[0_0_12px_rgba(34,211,238,0.55)]"
    />
  );
}

export interface ScrollSectionHeaderProps {
  indexLabel: string;
  eyebrow: string;
  headingId: string;
  title: ReactNode;
  description: ReactNode;
  rightSlot?: ReactNode;
}

function MobileSectionHeader({
  indexLabel,
  eyebrow,
  headingId,
  title,
  description,
  rightSlot,
}: ScrollSectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={SPRING_LAYOUT}
      className={
        rightSlot
          ? "relative flex flex-col justify-between gap-5 lg:flex-row lg:items-end"
          : "relative"
      }
    >
      <div className="min-w-0">
        <div className="flex items-center gap-2.5">
          <p className="font-mono text-[11px] font-medium tracking-widest uppercase sm:text-xs">
            <span className="text-[#D4A373]">{indexLabel}</span>{" "}
            <span className="text-[#22D3EE]">{eyebrow}</span>
          </p>
          <span
            aria-hidden="true"
            className="h-px w-10 bg-gradient-to-r from-[#22D3EE]/70 to-[#D4A373]/50"
          />
        </div>

        <h2
          id={headingId}
          className="mt-2 text-2xl font-bold tracking-tighter text-white sm:text-4xl"
        >
          {title}
        </h2>

        <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-slate-300/85 sm:text-base">
          {description}
        </p>
      </div>

      {rightSlot ? (
        <div className="w-full shrink-0 sm:w-auto">{rightSlot}</div>
      ) : null}
    </motion.div>
  );
}

function DesktopSectionHeader({
  indexLabel,
  eyebrow,
  headingId,
  title,
  description,
  rightSlot,
  shouldReduceMotion,
}: ScrollSectionHeaderProps & { shouldReduceMotion: boolean }) {
  const headerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: headerRef,
    offset: ["start 92%", "start 64%"],
  });

  const smooth = useSpring(scrollYProgress, SPRING_SCROLL);

  const eyebrowOpacity = useTransform(smooth, [0, 0.55], [0.25, 1]);
  const eyebrowX = useTransform(smooth, [0, 0.55], [-14, 0]);
  const ruleScaleX = useTransform(smooth, [0.08, 0.78], [0, 1]);

  const titleOpacity = useTransform(smooth, [0.08, 0.78], [0.2, 1]);
  const titleY = useTransform(smooth, [0.08, 0.78], [20, 0]);

  const descOpacity = useTransform(smooth, [0.18, 0.95], [0.2, 1]);
  const descY = useTransform(smooth, [0.18, 0.95], [16, 0]);

  const slotOpacity = useTransform(smooth, [0.22, 1], [0.25, 1]);
  const slotY = useTransform(smooth, [0.22, 1], [14, 0]);

  return (
    <div
      ref={headerRef}
      className={
        rightSlot
          ? "relative flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
          : "relative"
      }
    >
      <div className="min-w-0">
        <motion.div
          style={
            shouldReduceMotion
              ? undefined
              : { opacity: eyebrowOpacity, x: eyebrowX }
          }
          className="flex items-center gap-3"
        >
          <p className="font-mono text-xs font-medium tracking-widest uppercase">
            <span className="text-[#D4A373]">{indexLabel}</span>{" "}
            <span className="text-[#22D3EE]">{eyebrow}</span>
          </p>
          <motion.span
            aria-hidden="true"
            style={shouldReduceMotion ? undefined : { scaleX: ruleScaleX }}
            className="h-px w-14 origin-left bg-gradient-to-r from-[#22D3EE]/70 to-[#D4A373]/50 sm:w-20"
          />
        </motion.div>

        <motion.h2
          id={headingId}
          style={
            shouldReduceMotion
              ? undefined
              : { opacity: titleOpacity, y: titleY }
          }
          className="mt-2 text-2xl font-bold tracking-tighter text-white sm:text-4xl"
        >
          {title}
        </motion.h2>

        <motion.p
          style={
            shouldReduceMotion ? undefined : { opacity: descOpacity, y: descY }
          }
          className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300/85 sm:text-base"
        >
          {description}
        </motion.p>
      </div>

      {rightSlot ? (
        <motion.div
          style={
            shouldReduceMotion ? undefined : { opacity: slotOpacity, y: slotY }
          }
          className="shrink-0"
        >
          {rightSlot}
        </motion.div>
      ) : null}
    </div>
  );
}

/**
 * Desktop: Reversible scroll-scrubbed section header with animated Zellige accent rule.
 * Mobile: Zero-scroll-listener IntersectionObserver spring reveal.
 */
export function ScrollSectionHeader(props: ScrollSectionHeaderProps) {
  const { shouldReduceMotion, isMobile } = useMotionPreferences();

  if (isMobile && !shouldReduceMotion) {
    return <MobileSectionHeader {...props} />;
  }

  return (
    <DesktopSectionHeader
      {...props}
      shouldReduceMotion={shouldReduceMotion}
    />
  );
}

interface ScrollDepthCardProps {
  children: ReactNode;
  index?: number;
  className?: string;
}

function MobileDepthCard({
  children,
  index = 0,
  className = "",
}: ScrollDepthCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18, scale: 0.985 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{
        ...SPRING_LAYOUT,
        delay: Math.min(0.1, (index % 2) * 0.05),
      }}
      className={`relative ${className}`}
    >
      {children}
    </motion.div>
  );
}

function DesktopDepthCard({
  children,
  index = 0,
  className = "",
  shouldReduceMotion,
}: ScrollDepthCardProps & { shouldReduceMotion: boolean }) {
  const cardRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start 95%", "start 68%"],
  });

  const smooth = useSpring(scrollYProgress, SPRING_SCROLL);
  const staggerStart = Math.min(0.22, (index % 3) * 0.08);

  const y = useTransform(smooth, [staggerStart, 1], [30, 0]);
  const scale = useTransform(smooth, [staggerStart, 1], [0.96, 1]);
  const opacity = useTransform(smooth, [staggerStart, 0.9], [0.22, 1]);
  const rotateX = useTransform(smooth, [staggerStart, 1], [4, 0]);

  return (
    <div ref={cardRef} className={`relative ${className}`}>
      <motion.div
        style={
          shouldReduceMotion
            ? undefined
            : {
                y,
                scale,
                opacity,
                rotateX,
                transformPerspective: 1100,
              }
        }
        className="h-full origin-bottom will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}

/**
 * Desktop: Scroll-scrubbed 3D perspective & depth reveal.
 * Mobile: Zero-scroll-listener whileInView spring entrance so touch momentum runs natively.
 */
export function ScrollDepthCard(props: ScrollDepthCardProps) {
  const { shouldReduceMotion, isMobile } = useMotionPreferences();

  if (isMobile && !shouldReduceMotion) {
    return <MobileDepthCard {...props} />;
  }

  return (
    <DesktopDepthCard {...props} shouldReduceMotion={shouldReduceMotion} />
  );
}
