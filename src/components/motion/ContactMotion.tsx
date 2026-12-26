"use client";

import { useRef, useState, type ReactNode } from "react";
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { Check, Copy } from "lucide-react";
import { Magnetic } from "@/components/SpotlightCard";
import {
  SPRING_CRISP,
  SPRING_LAYOUT,
  SPRING_SCROLL,
  useMotionPreferences,
} from "@/components/motion/useMotionPreferences";

export function ContactZelligeStar() {
  const ref = useRef<HTMLDivElement>(null);
  const { shouldReduceMotion } = useMotionPreferences();

  // Completes the 8-pointed Zellige star geometry as the user arrives at the bottom of the page
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 95%", "end 99%"],
  });

  const smooth = useSpring(scrollYProgress, SPRING_SCROLL);

  const brassPathLength = useTransform(smooth, [0, 0.72], [0.1, 1]);
  const cyanPathLength = useTransform(smooth, [0.15, 0.88], [0.1, 1]);
  const innerRosetteLength = useTransform(smooth, [0.38, 0.96], [0, 1]);
  const coreScale = useTransform(smooth, [0.68, 1], [0.4, 1]);
  const coreOpacity = useTransform(smooth, [0.68, 1], [0.15, 1]);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="relative flex items-center gap-3"
    >
      <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl border border-[#D4A373]/25 bg-[#070B12]/85 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)]">
        <svg viewBox="0 0 64 64" className="h-10 w-10" fill="none">
          {/* Base faint guide */}
          <rect
            x="16"
            y="16"
            width="32"
            height="32"
            rx="2"
            stroke="rgba(212,163,115,0.14)"
            strokeWidth="1.2"
          />
          <rect
            x="16"
            y="16"
            width="32"
            height="32"
            rx="2"
            transform="rotate(45 32 32)"
            stroke="rgba(34,211,238,0.14)"
            strokeWidth="1.2"
          />

          {/* Scroll-completed Brass Square */}
          <motion.path
            d="M 16 16 H 48 V 48 H 16 Z"
            stroke="#D4A373"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{
              pathLength: shouldReduceMotion ? 1 : brassPathLength,
            }}
          />

          {/* Scroll-completed Rotated Turquoise Square (forming the 8-pointed Rub el Hizb) */}
          <g transform="rotate(45 32 32)">
            <motion.path
              d="M 16 16 H 48 V 48 H 16 Z"
              stroke="#22D3EE"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{
                pathLength: shouldReduceMotion ? 1 : cyanPathLength,
              }}
            />
          </g>

          {/* Inner 8-pointed Zellige rosette */}
          <motion.path
            d="M 32 20 L 35.5 28.5 L 44 32 L 35.5 35.5 L 32 44 L 28.5 35.5 L 20 32 L 28.5 28.5 Z"
            stroke="#F3D5B5"
            strokeWidth="1.2"
            strokeLinejoin="round"
            style={{
              pathLength: shouldReduceMotion ? 1 : innerRosetteLength,
            }}
          />

          {/* Emerald Seal Core lighting up on completion */}
          <motion.circle
            cx="32"
            cy="32"
            r="3.2"
            fill="#34D399"
            style={
              shouldReduceMotion
                ? { scale: 1, opacity: 1 }
                : {
                    scale: coreScale,
                    opacity: coreOpacity,
                    transformOrigin: "32px 32px",
                  }
            }
          />
        </svg>
      </div>
    </div>
  );
}

function DesktopContactStage({
  children,
  shouldReduceMotion,
}: {
  children: ReactNode;
  shouldReduceMotion: boolean;
}) {
  const stageRef = useRef<HTMLDivElement>(null);

  // Bottom-safe scroll window so 1.0 is guaranteed even on ultra-tall 1440p/4K viewports
  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start 96%", "end 100%"],
  });

  const smooth = useSpring(scrollYProgress, SPRING_SCROLL);
  const y = useTransform(smooth, [0, 1], [36, 0]);
  const scale = useTransform(smooth, [0, 1], [0.96, 1]);
  const opacity = useTransform(smooth, [0, 0.85], [0.18, 1]);
  const rotateX = useTransform(smooth, [0, 1], [4, 0]);

  return (
    <div ref={stageRef} className="relative">
      <motion.div
        style={
          shouldReduceMotion
            ? undefined
            : {
                y,
                scale,
                opacity,
                rotateX,
                transformPerspective: 1200,
              }
        }
        className="origin-bottom will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}

export function ContactStageReveal({ children }: { children: ReactNode }) {
  const { shouldReduceMotion, isMobile } = useMotionPreferences();

  if (isMobile && !shouldReduceMotion) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 18, scale: 0.985 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={SPRING_LAYOUT}
        className="relative"
      >
        {children}
      </motion.div>
    );
  }

  return (
    <DesktopContactStage shouldReduceMotion={shouldReduceMotion}>
      {children}
    </DesktopContactStage>
  );
}

export function CopyEmailControl({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);
  const { shouldReduceMotion } = useMotionPreferences();

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = email;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <div className="rounded-2xl border border-white/10 bg-[#070B12]/85 p-3.5 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)]">
      <p className="font-mono text-[10px] tracking-wider text-[#D4A373] uppercase">
        Direct Endpoint
      </p>
      <div className="mt-2.5 flex flex-col gap-2.5 sm:mt-2 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
        <span className="truncate font-mono text-xs font-medium text-white sm:text-sm">
          {email}
        </span>

        <Magnetic strength={0.2} className="w-full sm:w-auto">
          <button
            type="button"
            onClick={handleCopyEmail}
            className={`inline-flex h-9 w-full min-w-[126px] items-center justify-center gap-1.5 rounded-full border px-3.5 font-mono text-xs font-medium transition-colors sm:w-auto ${
              copied
                ? "border-[#34D399]/50 bg-[#34D399]/15 text-emerald-200"
                : "border-white/15 bg-[#0A111F] text-slate-200 hover:border-[#22D3EE]/50 hover:text-white"
            }`}
          >
            <AnimatePresence mode="wait" initial={false}>
              {copied ? (
                <motion.span
                  key="copied"
                  initial={
                    shouldReduceMotion ? false : { opacity: 0, scale: 0.75, y: 3 }
                  }
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={
                    shouldReduceMotion
                      ? undefined
                      : { opacity: 0, scale: 0.75, y: -3 }
                  }
                  transition={shouldReduceMotion ? { duration: 0 } : SPRING_CRISP}
                  className="inline-flex items-center gap-1.5"
                >
                  <Check
                    className="h-3.5 w-3.5 text-[#34D399]"
                    aria-hidden="true"
                  />
                  <span>Copied</span>
                </motion.span>
              ) : (
                <motion.span
                  key="copy"
                  initial={
                    shouldReduceMotion ? false : { opacity: 0, scale: 0.75, y: 3 }
                  }
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={
                    shouldReduceMotion
                      ? undefined
                      : { opacity: 0, scale: 0.75, y: -3 }
                  }
                  transition={shouldReduceMotion ? { duration: 0 } : SPRING_CRISP}
                  className="inline-flex items-center gap-1.5"
                >
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Copy Email</span>
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </Magnetic>
      </div>
      <span className="sr-only" aria-live="polite">
        {copied ? "Email copied to clipboard" : ""}
      </span>
    </div>
  );
}
