"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  type StackFilterCategory,
  type TechBadgeItem,
  portfolioData,
} from "@/data/portfolio";
import { SpotlightCard } from "@/components/SpotlightCard";
import { TechLogo } from "@/components/TechIcons";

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
  const [activeTab, setActiveTab] = useState<FilterTab>("All");

  const visibleGroups =
    activeTab === "All"
      ? bentoStack
      : bentoStack.filter((group) => group.category === activeTab);

  return (
    <section
      id="stack"
      aria-labelledby="stack-heading"
      className="relative scroll-mt-28 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading + Non-Wrapping Single-Line Filter Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ type: "spring", stiffness: 240, damping: 26 }}
          className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div className="min-w-0">
            <p className="font-mono text-xs font-medium tracking-widest uppercase">
              <span className="text-[#D4A373]">01 //</span>{" "}
              <span className="text-[#22D3EE]">Technical Ecosystem</span>
            </p>
            <h2
              id="stack-heading"
              className="mt-2 text-3xl font-bold tracking-tighter text-white sm:text-4xl"
            >
              Production Stack &amp; Infrastructure Matrix
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-300/85 sm:text-base">
              Engineered around cloud-native ingestion, self-service Apache
              Superset analytics, containerized Kubernetes operations, and
              automated Python data services.
            </p>
          </div>

          {/* Single-Line Filter Tabs (whitespace-nowrap + compact padding) */}
          <div
            role="group"
            aria-label="Filter technology matrix"
            className="no-scrollbar flex max-w-full shrink-0 flex-nowrap items-center gap-1 overflow-x-auto rounded-2xl border border-white/10 bg-[#0A111F]/75 p-1 backdrop-blur-sm"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  aria-pressed={isActive}
                  className={`relative shrink-0 whitespace-nowrap rounded-xl px-3 py-1.5 font-mono text-xs font-medium transition-colors ${
                    isActive
                      ? "text-white"
                      : "text-slate-300/80 hover:text-white"
                  }`}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="activeStackFilter"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                      className="absolute inset-0 rounded-xl border border-[#22D3EE]/40 bg-gradient-to-r from-[#22D3EE]/20 to-[#D4A373]/15 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.12)]"
                    />
                  ) : null}
                  <span className="relative z-10">{tab}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Dual-Row Infinite SVG Logo Ticker (Pause on Hover) */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            type: "spring",
            stiffness: 230,
            damping: 26,
            delay: 0.08,
          }}
          className="marquee-group mt-10 space-y-2 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]"
        >
          <MarqueeTrack items={marqueeRowOne} direction="left" />
          <MarqueeTrack items={marqueeRowTwo} direction="right" />
        </motion.div>

        {/* Asymmetric Filterable Bento Matrix (7-col / 5-col Spans, Zero Truncation) */}
        <motion.div
          layout
          className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-12"
        >
          <AnimatePresence mode="popLayout">
            {visibleGroups.map((group) => {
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
                  layout
                  initial={{ opacity: 0, scale: 0.97, y: 16 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: -10 }}
                  transition={{
                    type: "spring",
                    stiffness: 300,
                    damping: 28,
                  }}
                  className={spanClass}
                >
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

                      {/* Tactile Tool Tiles with Real Vector SVGs & Full Non-Truncated Labels */}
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
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
