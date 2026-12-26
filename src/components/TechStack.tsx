"use client";

import { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import {
  type StackFilterCategory,
  type TechBadgeItem,
  portfolioData,
} from "@/data/portfolio";
import { SpotlightCard } from "@/components/SpotlightCard";
import { TechLogo } from "@/components/TechIcons";
import {
  ScrollDepthCard,
  ScrollSectionHeader,
} from "@/components/motion/ScrollChoreography";
import {
  SPRING_CRISP,
  SPRING_LAYOUT,
  SPRING_SCROLL,
  useMotionPreferences,
} from "@/components/motion/useMotionPreferences";

type FilterTab = "All" | StackFilterCategory;

const FILTER_TABS: FilterTab[] = [
  "All",
  "Ingestion & ETL",
  "BI & Viz",
  "Cloud / K8s",
];

function MarqueeTrack({
  items,
  direction,
}: {
  items: TechBadgeItem[];
  direction: "left" | "right";
}) {
  const duplicated = [...items, ...items];

  return (
    <div className="relative flex overflow-hidden py-1.5">
      <div
        className={`flex w-max shrink-0 gap-3 pr-3 ${
          direction === "left" ? "animate-marquee-left" : "animate-marquee-right"
        }`}
      >
        {duplicated.map((item, idx) => (
          <div
            key={`${item.name}-${idx}`}
            className="group/chip flex items-center gap-2.5 rounded-full border border-white/10 bg-[#0A111F]/70 px-4 py-2 backdrop-blur-sm shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)] transition-all duration-300 hover:border-[#22D3EE]/40 hover:bg-[#0A111F]"
          >
            <span className="grayscale opacity-80 transition-all duration-300 group-hover/chip:scale-110 group-hover/chip:opacity-100 group-hover/chip:grayscale-0">
              <TechLogo icon={item.icon} className="h-4 w-4" />
            </span>
            <span className="whitespace-nowrap font-mono text-xs font-medium text-slate-200 transition-colors group-hover/chip:text-white">
              {item.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function TechStack() {
  const { marqueeRowOne, marqueeRowTwo, bentoStack } = portfolioData;
  const { shouldReduceMotion, isMobile } = useMotionPreferences();
  const [activeTab, setActiveTab] = useState<FilterTab>("All");
  const marqueeRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress: marqueeScroll } = useScroll({
    target: marqueeRef,
    offset: ["start end", "end start"],
  });
  const smoothMarquee = useSpring(marqueeScroll, SPRING_SCROLL);
  // Keep horizontal shifts <= 0 so the left edge never exposes a blank gap
  const rowOneShift = useTransform(smoothMarquee, [0, 1], [0, -56]);
  const rowTwoShift = useTransform(smoothMarquee, [0, 1], [-56, 0]);
  const enableMarqueeParallax = !shouldReduceMotion && !isMobile;

  const visibleGroups =
    activeTab === "All"
      ? bentoStack
      : bentoStack.filter((group) => group.category === activeTab);

  const filterControls = (
    <div
      role="group"
      aria-label="Filter technology matrix"
      className="no-scrollbar flex w-full max-w-full shrink-0 flex-nowrap items-center justify-between gap-1 overflow-x-auto rounded-2xl border border-white/10 bg-[#0A111F]/75 p-1 backdrop-blur-sm sm:w-auto sm:justify-start"
    >
      {FILTER_TABS.map((tab) => {
        const isActive = activeTab === tab;
        return (
          <button
            key={tab}
            type="button"
            onClick={() => setActiveTab(tab)}
            aria-pressed={isActive}
            className={`relative shrink-0 whitespace-nowrap rounded-xl px-2.5 py-1.5 font-mono text-[11px] font-medium transition-colors sm:px-3 sm:text-xs ${
              isActive ? "text-white" : "text-slate-300/80 hover:text-white"
            }`}
          >
            {isActive ? (
              <motion.span
                layoutId="activeStackFilter"
                transition={
                  shouldReduceMotion ? { duration: 0 } : SPRING_CRISP
                }
                className="absolute inset-0 rounded-xl border border-[#22D3EE]/40 bg-gradient-to-r from-[#22D3EE]/20 to-[#D4A373]/15 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.12)]"
              />
            ) : null}
            <span className="relative z-10">{tab}</span>
          </button>
        );
      })}
    </div>
  );

  return (
    <section
      id="stack"
      aria-labelledby="stack-heading"
      className="relative scroll-mt-28 py-14 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <ScrollSectionHeader
          indexLabel="01 //"
          eyebrow="Technical Ecosystem"
          headingId="stack-heading"
          title="Production Stack & Infrastructure Matrix"
          description="Engineered around cloud-native ingestion, self-service Apache Superset analytics, containerized Kubernetes operations, and automated Python data services."
          rightSlot={filterControls}
        />

        {/* Dual-Row Infinite SVG Logo Ticker (Counter-Parallax on Desktop, Pure CSS GPU on Mobile) */}
        <div
          ref={marqueeRef}
          className="marquee-group relative mt-8 space-y-2 overflow-hidden sm:mt-10 [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]"
        >
          <motion.div
            style={enableMarqueeParallax ? { x: rowOneShift } : undefined}
            className="will-change-transform"
          >
            <MarqueeTrack items={marqueeRowOne} direction="left" />
          </motion.div>
          <motion.div
            style={enableMarqueeParallax ? { x: rowTwoShift } : undefined}
            className="will-change-transform"
          >
            <MarqueeTrack items={marqueeRowTwo} direction="right" />
          </motion.div>
        </div>

        {/* Asymmetric Filterable Bento Matrix with Scroll Depth Reveal + Spatial Reflow */}
        <motion.div
          layout={!shouldReduceMotion}
          transition={SPRING_LAYOUT}
          className="mt-8 grid grid-cols-1 gap-4 sm:mt-10 sm:gap-5 lg:grid-cols-12"
        >
          <AnimatePresence mode="popLayout" initial={false}>
            {visibleGroups.map((group, idx) => {
              const spanClass =
                activeTab !== "All"
                  ? visibleGroups.length === 1
                    ? "lg:col-span-12"
                    : "lg:col-span-6"
                  : group.span === "wide"
                    ? "lg:col-span-7"
                    : "lg:col-span-5";

              return (
                <motion.div
                  key={group.id}
                  layout={!shouldReduceMotion}
                  initial={
                    shouldReduceMotion
                      ? { opacity: 1 }
                      : { opacity: 0, scale: 0.96 }
                  }
                  animate={{ opacity: 1, scale: 1 }}
                  exit={
                    shouldReduceMotion
                      ? { opacity: 0 }
                      : { opacity: 0, scale: 0.96 }
                  }
                  transition={
                    shouldReduceMotion ? { duration: 0.12 } : SPRING_LAYOUT
                  }
                  className={spanClass}
                >
                  <ScrollDepthCard index={idx} className="h-full">
                    <SpotlightCard
                      spotlightColor={group.spotlight}
                      className="h-full p-5 sm:p-6"
                    >
                    <div className="flex h-full flex-col justify-between">
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-mono text-[11px] font-semibold tracking-widest text-[#D4A373] uppercase">
                            {group.eyebrow}
                          </span>
                          <span className="rounded-full border border-white/10 bg-[#070B12]/70 px-2.5 py-0.5 font-mono text-[11px] text-slate-200">
                            {group.highlightMetric}
                          </span>
                        </div>

                        <h3 className="mt-3 text-xl font-bold tracking-tight text-white">
                          {group.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-slate-300/85">
                          {group.description}
                        </p>
                      </div>

                      <div className="mt-6 grid grid-cols-1 gap-2.5 border-t border-white/10 pt-5 sm:grid-cols-2">
                        {group.tools.map((tool) => (
                          <div
                            key={tool.name}
                            className="group/tool flex items-center gap-2.5 rounded-xl border border-white/[0.08] bg-[#070B12]/75 px-3 py-2.5 transition-all duration-300 hover:border-[#22D3EE]/35 hover:bg-[#0A111F]/90"
                          >
                            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] transition-transform duration-200 group-hover/tool:scale-105">
                              <TechLogo icon={tool.icon} className="h-4 w-4" />
                            </span>
                            <div className="min-w-0 flex-1">
                              <div className="flex items-center gap-1.5">
                                <p className="font-mono text-xs leading-snug font-semibold text-white">
                                  {tool.name}
                                </p>
                                {tool.primary ? (
                                  <span
                                    className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#22D3EE]"
                                    aria-hidden="true"
                                  />
                                ) : null}
                              </div>
                              <p className="text-[11px] leading-snug text-slate-300/85">
                                {tool.role}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                    </SpotlightCard>
                  </ScrollDepthCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
