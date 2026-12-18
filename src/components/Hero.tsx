"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Activity, ArrowRight, Mail, MapPin, Radio } from "lucide-react";
import { type PipelineNodeData, portfolioData } from "@/data/portfolio";
import { Magnetic, SpotlightCard } from "@/components/SpotlightCard";
import { TechLogo } from "@/components/TechIcons";

const BEZIER_PATHS = [
  {
    id: "edge-0-1",
    from: 0,
    to: 1,
    d: "M 188 68 C 232 68, 240 68, 282 68",
    color: "#22D3EE",
    dur: "2.1s",
    delay: "0s",
  },
  {
    id: "edge-1-2",
    from: 1,
    to: 2,
    d: "M 366 112 C 366 156, 104 128, 104 174",
    color: "#D4A373",
    dur: "2.7s",
    delay: "0.45s",
  },
  {
    id: "edge-2-3",
    from: 2,
    to: 3,
    d: "M 188 216 C 232 216, 240 216, 282 216",
    color: "#22D3EE",
    dur: "2.2s",
    delay: "0.9s",
  },
];

const NODE_POSITIONS = [
  { left: "4.5%", top: "9%", width: "37%" },
  { left: "58.5%", top: "9%", width: "37%" },
  { left: "4.5%", top: "58%", width: "37%" },
  { left: "58.5%", top: "58%", width: "37%" },
];

const accentRingMap: Record<PipelineNodeData["accent"], string> = {
  cyan: "border-[#22D3EE]/55 shadow-[0_0_24px_rgba(34,211,238,0.22)]",
  indigo: "border-[#D4A373]/50 shadow-[0_0_24px_rgba(212,163,115,0.18)]",
  emerald: "border-emerald-400/50 shadow-[0_0_24px_rgba(16,185,129,0.2)]",
};

const accentPillMap: Record<PipelineNodeData["accent"], string> = {
  cyan: "border-[#22D3EE]/35 bg-[#22D3EE]/12 text-cyan-200",
  indigo: "border-[#D4A373]/35 bg-[#D4A373]/12 text-[#F3D5B5]",
  emerald: "border-emerald-400/35 bg-emerald-500/12 text-emerald-200",
};

function DataPipelineVisualizer({ nodes }: { nodes: PipelineNodeData[] }) {
  const [activeIndex, setActiveIndex] = useState<number>(1);
  const activeNode = nodes[activeIndex] ?? nodes[0];

  return (
    <SpotlightCard
      spotlightColor="rgba(34, 211, 238, 0.14)"
      className="p-4 sm:p-6"
    >
      {/* Top Canvas Telemetry Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3.5">
        <div className="flex items-center gap-2">
          <span className="flex h-6 w-6 items-center justify-center rounded-md border border-[#22D3EE]/35 bg-[#22D3EE]/10 text-[#22D3EE]">
            <Radio className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
          <div>
            <p className="font-mono text-xs font-semibold text-white">
              live.architecture.dag
            </p>
            <p className="font-mono text-[10px] text-slate-300/80">
              Hover or tap any node to inspect stream telemetry
            </p>
          </div>
        </div>

        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] font-medium text-emerald-300">
          <Activity className="h-3 w-3" aria-hidden="true" />
          <span>FLOWING</span>
        </span>
      </div>

      {/* Interactive SVG Bezier Node Graph Canvas */}
      <div className="relative mt-4 aspect-[460/284] w-full overflow-hidden rounded-xl border border-white/10 bg-[#070B12]/90">
        <div
          aria-hidden="true"
          className="bg-dag-canvas pointer-events-none absolute inset-0 opacity-85"
        />

        {/* SVG Bezier Curves + Animated Luminous Data Packets */}
        <svg
          viewBox="0 0 470 284"
          className="pointer-events-none absolute inset-0 h-full w-full"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="packetTurquoise">
              <stop offset="0%" stopColor="#ecfeff" />
              <stop offset="45%" stopColor="#22d3ee" />
              <stop offset="100%" stopColor="#06b6d4" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="packetBrass">
              <stop offset="0%" stopColor="#fef3c7" />
              <stop offset="45%" stopColor="#d4a373" />
              <stop offset="100%" stopColor="#d4a373" stopOpacity="0" />
            </radialGradient>
          </defs>

          {BEZIER_PATHS.map((edge, idx) => {
            const isConnected =
              activeIndex === edge.from || activeIndex === edge.to;
            const gradientId =
              idx === 1 ? "url(#packetBrass)" : "url(#packetTurquoise)";

            return (
              <g key={edge.id}>
                <path
                  d={edge.d}
                  fill="none"
                  stroke="rgba(255,255,255,0.1)"
                  strokeWidth="2"
                />

                <motion.path
                  d={edge.d}
                  fill="none"
                  stroke={edge.color}
                  strokeWidth={isConnected ? 2.5 : 1.4}
                  strokeDasharray="5 5"
                  initial={false}
                  animate={{
                    strokeOpacity: isConnected ? 0.95 : 0.35,
                  }}
                  transition={{ duration: 0.25 }}
                />

                <circle r="6" fill={gradientId}>
                  <animateMotion
                    dur={edge.dur}
                    begin={edge.delay}
                    repeatCount="indefinite"
                    path={edge.d}
                  />
                </circle>

                <circle r="4.5" fill={gradientId} opacity="0.8">
                  <animateMotion
                    dur={edge.dur}
                    begin={`${parseFloat(edge.delay) + 1.1}s`}
                    repeatCount="indefinite"
                    path={edge.d}
                  />
                </circle>
              </g>
            );
          })}
        </svg>

        {/* Interactive Pipeline Nodes */}
        {nodes.map((node, index) => {
          const pos = NODE_POSITIONS[index] ?? NODE_POSITIONS[0];
          const isSelected = index === activeIndex;

          return (
            <motion.button
              key={node.id}
              type="button"
              onMouseEnter={() => setActiveIndex(index)}
              onFocus={() => setActiveIndex(index)}
              onClick={() => setActiveIndex(index)}
              aria-pressed={isSelected}
              style={{
                left: pos.left,
                top: pos.top,
                width: pos.width,
              }}
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.99 }}
              transition={{ type: "spring", stiffness: 380, damping: 24 }}
              className={`absolute flex flex-col justify-between rounded-xl border bg-[#0A111F]/95 p-2.5 text-left backdrop-blur-sm transition-colors sm:p-3 ${
                isSelected
                  ? accentRingMap[node.accent]
                  : "border-white/10 hover:border-white/25"
              }`}
            >
              <div className="flex items-center justify-between gap-1.5">
                <div className="flex items-center gap-1.5">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-white/10 bg-[#070B12]/80">
                    <TechLogo icon={node.icon} className="h-4 w-4" />
                  </span>
                  {node.secondaryIcon ? (
                    <span className="hidden h-6 w-6 items-center justify-center rounded-md border border-white/[0.08] bg-[#070B12]/60 sm:flex">
                      <TechLogo
                        icon={node.secondaryIcon}
                        className="h-3.5 w-3.5"
                      />
                    </span>
                  ) : null}
                </div>
                <span className="rounded border border-[#D4A373]/30 bg-[#D4A373]/10 px-1.5 py-0.5 font-mono text-[9px] text-[#E6C39E]">
                  0{index + 1}
                </span>
              </div>

              <div className="mt-2">
                <p className="text-xs leading-tight font-semibold tracking-tight text-white sm:text-[13px]">
                  {node.title}
                </p>
                <p className="mt-0.5 font-mono text-[10px] leading-tight text-slate-300/80">
                  {node.subtitle}
                </p>
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Live Node Telemetry Tooltip / Inspector Panel */}
      <div className="mt-3.5 min-h-[118px] rounded-xl border border-white/10 bg-[#070B12]/85 p-3.5 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)]">
        <AnimatePresence mode="wait">
          {activeNode ? (
            <motion.div
              key={activeNode.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18 }}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <TechLogo icon={activeNode.icon} className="h-4 w-4" />
                  <span className="font-mono text-[10px] font-semibold tracking-wider text-[#D4A373] uppercase">
                    {activeNode.step}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  <span
                    className={`rounded-md border px-2 py-0.5 font-mono text-[10px] font-medium ${accentPillMap[activeNode.accent]}`}
                  >
                    {activeNode.throughput}
                  </span>
                  <span className="rounded-md border border-white/10 bg-white/[0.03] px-2 py-0.5 font-mono text-[10px] text-slate-200">
                    {activeNode.latency}
                  </span>
                </div>
              </div>

              <p className="mt-2 text-xs leading-relaxed text-slate-200/90">
                {activeNode.description}
              </p>

              <p className="mt-2 font-mono text-[10px] text-[#22D3EE]">
                Protocol / Stack: {activeNode.protocol}
              </p>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </SpotlightCard>
  );
}

export function Hero() {
  const { profile, heroPipeline } = portfolioData;

  return (
    <section
      id="about"
      aria-labelledby="hero-display-heading"
      className="relative scroll-mt-28 overflow-hidden pt-28 pb-20 sm:pt-36 sm:pb-24"
    >
      {/* Algerian Zellige Geometric SVG Tessellation Masked Radially into Deep Navy */}
      <div
        aria-hidden="true"
        className="bg-zellige-hero pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_82%_72%_at_50%_22%,#000_36%,transparent_95%)]"
      />

      {/* Ambient Slow Ceramic Turquoise & Warm Brass Aurora Glow */}
      <div
        aria-hidden="true"
        className="animate-aurora pointer-events-none absolute -top-36 left-1/2 h-[480px] w-[880px] -translate-x-1/2 rounded-full bg-gradient-to-r from-[#22D3EE]/14 via-[#1E3A8A]/22 to-[#D4A373]/10 blur-[115px]"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Staggered Masked Text Reveal */}
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 24 }}
              className="flex flex-wrap items-center gap-2.5"
            >
              {profile.isAvailable ? (
                <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#0A111F]/80 px-3.5 py-1 font-mono text-xs text-slate-200 backdrop-blur-sm shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08)]">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                  </span>
                  <span>{profile.availability}</span>
                </span>
              ) : null}
            </motion.div>

            <div className="mt-6 overflow-hidden">
              <motion.h1
                id="hero-display-heading"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  type: "spring",
                  stiffness: 240,
                  damping: 26,
                  delay: 0.07,
                }}
                className="text-4xl font-bold tracking-tighter text-white sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08]"
              >
                <span className="block">{profile.headlineTop}</span>
                <span className="mt-1.5 block bg-gradient-to-r from-[#22D3EE] via-cyan-200 to-[#E6C39E] bg-clip-text text-transparent">
                  {profile.headlineGradient}
                </span>
              </motion.h1>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                type: "spring",
                stiffness: 240,
                damping: 26,
                delay: 0.15,
              }}
              className="mt-6 max-w-xl text-base leading-relaxed text-slate-200/90 sm:text-lg"
            >
              {profile.valueProposition}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                type: "spring",
                stiffness: 240,
                damping: 26,
                delay: 0.22,
              }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <Magnetic strength={0.18}>
                <a
                  href="#projects"
                  className="group inline-flex items-center gap-2 rounded-full bg-[#22D3EE] px-6 py-3 text-sm font-semibold text-slate-950 shadow-[0_0_28px_rgba(34,211,238,0.28)] transition-all hover:bg-cyan-300 hover:shadow-[0_0_36px_rgba(34,211,238,0.45)]"
                >
                  <span>View Architectures</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </a>
              </Magnetic>

              <Magnetic strength={0.18}>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#0A111F]/75 px-6 py-3 text-sm font-medium text-slate-200 backdrop-blur-sm shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08)] transition-colors hover:border-[#22D3EE]/40 hover:bg-[#0A111F] hover:text-white"
                >
                  <Mail className="h-4 w-4 text-[#22D3EE]" aria-hidden="true" />
                  <span>Contact Me</span>
                </a>
              </Magnetic>
            </motion.div>

            {/* Brass-Accented Location Badge & Key Telemetry Metrics */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                type: "spring",
                stiffness: 240,
                damping: 26,
                delay: 0.3,
              }}
              className="mt-9 border-t border-white/10 pt-6"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-[#D4A373]/25 bg-[#D4A373]/[0.07] px-3 py-1 font-mono text-xs text-slate-200">
                <MapPin
                  className="h-3.5 w-3.5 text-[#D4A373]"
                  aria-hidden="true"
                />
                <span>{profile.location}</span>
              </div>

              <div className="mt-4 grid grid-cols-3 gap-3">
                {profile.heroMetrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-xl border border-white/10 bg-[#0A111F]/60 px-3 py-2.5 backdrop-blur-sm shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)]"
                  >
                    <p className="font-mono text-xs font-semibold text-white sm:text-sm">
                      {metric.value}
                    </p>
                    <p className="mt-0.5 text-[11px] text-slate-300/80">
                      {metric.label}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right Column: Signature Live Data Pipeline Visualizer */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{
              type: "spring",
              stiffness: 220,
              damping: 26,
              delay: 0.16,
            }}
            className="lg:col-span-6"
          >
            <DataPipelineVisualizer nodes={heroPipeline} />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
