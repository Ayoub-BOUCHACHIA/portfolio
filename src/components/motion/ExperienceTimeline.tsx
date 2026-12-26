"use client";

import { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { Calendar, ChevronDown, MapPin } from "lucide-react";
import type { ExperienceItem } from "@/data/portfolio";
import { SpotlightCard } from "@/components/SpotlightCard";
import { TechLogo } from "@/components/TechIcons";
import {
  SPRING_CRISP,
  SPRING_LAYOUT,
  SPRING_SCROLL,
  useMotionPreferences,
} from "@/components/motion/useMotionPreferences";

function ExperienceMilestone({
  item,
  index,
  total,
  railProgress,
  isExpanded,
  onToggle,
  reduced,
  isMobile,
}: {
  item: ExperienceItem;
  index: number;
  total: number;
  railProgress: MotionValue<number>;
  isExpanded: boolean;
  onToggle: () => void;
  reduced: boolean;
  isMobile: boolean;
}) {
  // Normalized threshold along the 0..1 rail at which the beam reaches this milestone
  const threshold = total <= 1 ? 0 : (index / (total - 1)) * 0.82;
  const windowStart = Math.max(0, threshold - 0.12);
  const windowEnd = Math.min(1, threshold + 0.1);

  const beaconScale = useTransform(
    railProgress,
    [windowStart, windowEnd],
    [0.75, 1.08],
  );
  const beaconCoreOpacity = useTransform(
    railProgress,
    [windowStart, windowEnd],
    [0.2, 1],
  );
  const haloOpacity = useTransform(
    railProgress,
    [windowStart, windowEnd],
    [0, 0.6],
  );
  const cardOpacity = useTransform(
    railProgress,
    [windowStart, windowEnd],
    [0.22, 1],
  );
  const cardY = useTransform(
    railProgress,
    [windowStart, windowEnd],
    [28, 0],
  );
  const cardX = useTransform(
    railProgress,
    [windowStart, windowEnd],
    [14, 0],
  );
  const cardScale = useTransform(
    railProgress,
    [windowStart, windowEnd],
    [0.965, 1],
  );

  return (
    <li className="relative">
      {/* Outer Glow Halo on the Rail Beacon as Beam Passes */}
      <motion.span
        aria-hidden="true"
        style={reduced ? { opacity: 0.4 } : { opacity: haloOpacity, scale: beaconScale }}
        className={`pointer-events-none absolute top-[18px] -left-[32px] h-7 w-7 rounded-full blur-[6px] sm:-left-[47px] ${
          item.current ? "bg-[#34D399]/50" : "bg-[#22D3EE]/45"
        }`}
      />

      {/* Single Rail Beacon (Exact sub-pixel alignment with left-[9px] mobile / left-[15px] desktop rail) */}
      <motion.span
        aria-hidden="true"
        style={reduced ? undefined : { scale: beaconScale }}
        className={`absolute top-6 -left-[26px] flex h-4 w-4 items-center justify-center rounded-full border bg-[#070B12] sm:-left-[41px] ${
          item.current
            ? "border-[#22D3EE] shadow-[0_0_14px_rgba(34,211,238,0.65)]"
            : "border-[#D4A373]/60"
        }`}
      >
        <motion.span
          style={reduced ? undefined : { opacity: beaconCoreOpacity }}
          className={`h-1.5 w-1.5 rotate-45 ${
            item.current ? "bg-[#34D399]" : "bg-[#22D3EE]"
          }`}
        />
      </motion.span>

      <motion.div
        initial={
          isMobile && !reduced ? { opacity: 0, y: 18 } : false
        }
        whileInView={
          isMobile && !reduced ? { opacity: 1, y: 0 } : undefined
        }
        viewport={
          isMobile && !reduced ? { once: true, amount: 0.08 } : undefined
        }
        transition={
          isMobile && !reduced ? SPRING_LAYOUT : undefined
        }
        style={
          reduced || isMobile
            ? undefined
            : {
                opacity: cardOpacity,
                y: cardY,
                x: cardX,
                scale: cardScale,
              }
        }
        className="origin-left will-change-transform"
      >
        <SpotlightCard
          spotlightColor={
            item.current
              ? "rgba(34, 211, 238, 0.13)"
              : "rgba(212, 163, 115, 0.11)"
          }
          className="p-4 sm:p-6"
        >
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-lg font-bold tracking-tight text-white">
                  {item.role}
                </h3>
                {item.current ? (
                  <span className="rounded-full border border-[#34D399]/35 bg-[#34D399]/12 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#34D399]">
                    CURRENT
                  </span>
                ) : null}
              </div>

              <p className="mt-1 text-sm font-medium text-[#22D3EE]">
                {item.company}
                <span className="mx-2 text-slate-500">/</span>
                <span className="font-normal text-slate-300/85">
                  {item.employmentType}
                </span>
              </p>
            </div>

            <div className="flex flex-col gap-1 font-mono text-xs text-slate-300 sm:items-end">
              <span className="inline-flex items-center gap-1.5 text-slate-200">
                <Calendar
                  className="h-3.5 w-3.5 text-[#D4A373]"
                  aria-hidden="true"
                />
                <span>{item.period}</span>
              </span>
              <span className="inline-flex items-center gap-1.5 text-slate-300/80">
                <MapPin
                  className="h-3.5 w-3.5 text-[#D4A373]/80"
                  aria-hidden="true"
                />
                <span>{item.location}</span>
              </span>
            </div>
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
            <span className="rounded-md border border-[#D4A373]/25 bg-[#D4A373]/10 px-2.5 py-0.5 font-mono text-[11px] text-[#F3D5B5]">
              {item.impactBadge}
            </span>

            <button
              type="button"
              onClick={onToggle}
              aria-expanded={isExpanded}
              aria-controls={`outcomes-${item.id}`}
              className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-[#070B12]/70 px-3 py-1 font-mono text-[11px] text-slate-200 transition-colors hover:border-[#22D3EE]/40 hover:text-white"
            >
              <span>
                {isExpanded
                  ? "Hide outcomes"
                  : `Inspect outcomes (${item.highlights.length})`}
              </span>
              <motion.span
                animate={{ rotate: isExpanded ? 180 : 0 }}
                transition={reduced ? { duration: 0 } : SPRING_CRISP}
                className="inline-flex"
              >
                <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
              </motion.span>
            </button>
          </div>

          <p className="mt-3 text-sm leading-relaxed text-slate-200/90">
            {item.summary}
          </p>

          <AnimatePresence initial={false}>
            {isExpanded ? (
              <motion.div
                id={`outcomes-${item.id}`}
                initial={reduced ? false : { opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduced ? undefined : { opacity: 0, y: -4 }}
                transition={reduced ? { duration: 0 } : { duration: 0.18 }}
              >
                <ul className="mt-4 space-y-2 border-t border-white/10 pt-4">
                  {item.highlights.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-200/90 sm:text-sm"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#22D3EE]"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ) : null}
          </AnimatePresence>

          <ul
            aria-label={`Technologies at ${item.company}`}
            className="mt-5 flex flex-wrap gap-1.5 border-t border-white/10 pt-4"
          >
            {item.techStack.map((tech) => (
              <li key={tech.name}>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#070B12]/80 px-2.5 py-1 font-mono text-[11px] text-slate-200">
                  <TechLogo icon={tech.icon} className="h-3.5 w-3.5" />
                  <span>{tech.name}</span>
                </span>
              </li>
            ))}
          </ul>
        </SpotlightCard>
      </motion.div>
    </li>
  );
}

export function ExperienceTimeline({
  experiences,
}: {
  experiences: ExperienceItem[];
}) {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { shouldReduceMotion, isMobile } = useMotionPreferences();

  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({
    "sully-group": true,
    gymglish: true,
  });

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 85%", "end 78%"],
  });

  const smoothProgress = useSpring(scrollYProgress, SPRING_SCROLL);

  const toggleExpanded = (id: string) => {
    setExpandedIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <div ref={timelineRef} className="relative">
      {/* Base Vertical Rail */}
      <div
        aria-hidden="true"
        className="absolute top-2 bottom-2 left-[9px] w-[2px] rounded-full bg-white/10 sm:left-[15px]"
      />

      {/* Scroll-Linked Turquoise -> Brass Filling Beam (GPU scaleY) */}
      <motion.div
        aria-hidden="true"
        style={shouldReduceMotion ? { scaleY: 1 } : { scaleY: smoothProgress }}
        className="absolute top-2 bottom-2 left-[9px] w-[2px] origin-top rounded-full bg-gradient-to-b from-[#22D3EE] via-cyan-300 to-[#D4A373] shadow-[0_0_14px_rgba(34,211,238,0.55)] sm:left-[15px]"
      />

      <ol className="space-y-5 pl-7 sm:space-y-6 sm:pl-12">
        {experiences.map((item, idx) => (
          <ExperienceMilestone
            key={item.id}
            item={item}
            index={idx}
            total={experiences.length}
            railProgress={smoothProgress}
            isExpanded={Boolean(expandedIds[item.id])}
            onToggle={() => toggleExpanded(item.id)}
            reduced={shouldReduceMotion}
            isMobile={isMobile}
          />
        ))}
      </ol>
    </div>
  );
}
