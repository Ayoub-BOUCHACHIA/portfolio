"use client";

import { useRef, useState, type ReactNode } from "react";
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { Activity, Radio } from "lucide-react";
import type { PipelineNodeData } from "@/data/portfolio";
import { SpotlightCard } from "@/components/SpotlightCard";
import { TechLogo } from "@/components/TechIcons";
import {
  SPRING_SCROLL,
  useMotionPreferences,
} from "@/components/motion/useMotionPreferences";

interface StarCenter {
  cx: number;
  cy: number;
  dxA: number;
  dyA: number;
  rotA: number;
  dxB: number;
  dyB: number;
  rotB: number;
}

// 4 cardinal coordinates inside viewBox 0 0 470 292 matching the 4 architecture nodes
const STAR_CENTERS: StarCenter[] = [
  { cx: 104, cy: 72, dxA: -54, dyA: -36, rotA: -38, dxB: 42, dyB: -44, rotB: 82 },
  { cx: 366, cy: 72, dxA: 52, dyA: -34, rotA: 42, dxB: -48, dyB: -40, rotB: -76 },
  { cx: 104, cy: 218, dxA: -48, dyA: 42, rotA: 34, dxB: 44, dyB: 36, rotB: -84 },
  { cx: 366, cy: 218, dxA: 54, dyA: 38, rotA: -44, dxB: -42, dyB: 44, rotB: 78 },
];

const DAG_EDGES = [
  {
    id: "edge-0-1",
    from: 0,
    to: 1,
    d: "M 134 72 C 205 72, 265 72, 336 72",
    color: "#22D3EE",
    range: [0.34, 0.58] as [number, number],
    dur: "2.2s",
    delay: "0s",
  },
  {
    id: "edge-1-2",
    from: 1,
    to: 2,
    d: "M 366 102 C 366 156, 104 134, 104 188",
    color: "#D4A373",
    range: [0.46, 0.7] as [number, number],
    dur: "2.7s",
    delay: "0.45s",
  },
  {
    id: "edge-2-3",
    from: 2,
    to: 3,
    d: "M 134 218 C 205 218, 265 218, 336 218",
    color: "#22D3EE",
    range: [0.58, 0.8] as [number, number],
    dur: "2.2s",
    delay: "0.9s",
  },
];

const NODE_LAYOUT = [
  { left: "4%", top: "9%", width: "36.5%" },
  { left: "59.5%", top: "9%", width: "36.5%" },
  { left: "4%", top: "58.5%", width: "36.5%" },
  { left: "59.5%", top: "58.5%", width: "36.5%" },
];

const accentRingMap: Record<PipelineNodeData["accent"], string> = {
  cyan: "border-[#22D3EE]/55 shadow-[0_0_24px_rgba(34,211,238,0.22)]",
  indigo: "border-[#D4A373]/55 shadow-[0_0_24px_rgba(212,163,115,0.2)]",
  emerald: "border-[#34D399]/55 shadow-[0_0_24px_rgba(52,211,153,0.2)]",
};

const accentPillMap: Record<PipelineNodeData["accent"], string> = {
  cyan: "border-[#22D3EE]/35 bg-[#22D3EE]/12 text-cyan-200",
  indigo: "border-[#D4A373]/35 bg-[#D4A373]/12 text-[#F3D5B5]",
  emerald: "border-[#34D399]/35 bg-[#34D399]/12 text-emerald-200",
};

function ZelligeStarPair({
  star,
  progress,
  staticMode,
}: {
  star: StarCenter;
  progress: MotionValue<number>;
  staticMode: boolean;
}) {
  const xA = useTransform(progress, [0, 0.45], [star.dxA, 0]);
  const yA = useTransform(progress, [0, 0.45], [star.dyA, 0]);
  const rA = useTransform(progress, [0, 0.45], [star.rotA, 0]);

  const xB = useTransform(progress, [0, 0.45], [star.dxB, 0]);
  const yB = useTransform(progress, [0, 0.45], [star.dyB, 0]);
  const rB = useTransform(progress, [0, 0.45], [star.rotB, 45]);

  const tileScale = useTransform(progress, [0, 0.45, 0.85], [1.18, 1, 0.92]);
  const tileOpacity = useTransform(
    progress,
    [0, 0.35, 0.65, 0.9],
    [0.75, 1, 0.55, 0.28],
  );
  const coreOpacity = useTransform(progress, [0.32, 0.5, 0.85], [0, 0.95, 0.3]);

  const half = 22;

  if (staticMode) {
    return (
      <g opacity="0.28">
        <rect
          x={star.cx - half}
          y={star.cy - half}
          width={half * 2}
          height={half * 2}
          rx="2"
          stroke="#22D3EE"
          strokeWidth="1.35"
          fill="rgba(34, 211, 238, 0.04)"
        />
        <rect
          x={star.cx - half}
          y={star.cy - half}
          width={half * 2}
          height={half * 2}
          rx="2"
          transform={`rotate(45 ${star.cx} ${star.cy})`}
          stroke="#D4A373"
          strokeWidth="1.35"
          fill="rgba(212, 163, 115, 0.04)"
        />
      </g>
    );
  }

  return (
    <g>
      {/* Turquoise Zellige square fragment */}
      <motion.g
        style={{
          x: xA,
          y: yA,
          rotate: rA,
          scale: tileScale,
          opacity: tileOpacity,
          transformOrigin: `${star.cx}px ${star.cy}px`,
        }}
      >
        <rect
          x={star.cx - half}
          y={star.cy - half}
          width={half * 2}
          height={half * 2}
          rx="2"
          stroke="#22D3EE"
          strokeWidth="1.45"
          fill="rgba(34, 211, 238, 0.05)"
        />
        <polygon
          points={`${star.cx},${star.cy - 10} ${star.cx + 10},${star.cy} ${star.cx},${star.cy + 10} ${star.cx - 10},${star.cy}`}
          stroke="#22D3EE"
          strokeOpacity="0.6"
          strokeWidth="1"
          fill="none"
        />
      </motion.g>

      {/* Brass rotated Zellige square fragment interlocking at 45deg to form Rub el Hizb */}
      <motion.g
        style={{
          x: xB,
          y: yB,
          rotate: rB,
          scale: tileScale,
          opacity: tileOpacity,
          transformOrigin: `${star.cx}px ${star.cy}px`,
        }}
      >
        <rect
          x={star.cx - half}
          y={star.cy - half}
          width={half * 2}
          height={half * 2}
          rx="2"
          stroke="#D4A373"
          strokeWidth="1.45"
          fill="rgba(212, 163, 115, 0.05)"
        />
      </motion.g>

      {/* Interlocked center jewel pulse when the 8-pointed star locks */}
      <motion.circle
        cx={star.cx}
        cy={star.cy}
        r="3.5"
        fill="#34D399"
        style={{ opacity: coreOpacity }}
      />
    </g>
  );
}

function DagEdgePath({
  edge,
  index,
  activeIndex,
  progress,
  staticMode,
}: {
  edge: (typeof DAG_EDGES)[number];
  index: number;
  activeIndex: number;
  progress: MotionValue<number>;
  staticMode: boolean;
}) {
  const pathLength = useTransform(progress, edge.range, [0, 1]);
  const railOpacity = useTransform(
    progress,
    [edge.range[0], edge.range[1]],
    [0, 1],
  );
  const packetOpacity = useTransform(progress, [0.74, 0.92], [0, 1]);

  const isConnected = activeIndex === edge.from || activeIndex === edge.to;
  const gradientId =
    index === 1 ? "url(#packetBrass)" : "url(#packetTurquoise)";

  return (
    <g>
      {/* Drawn geometric connection extending out of the locked Zellige star */}
      <motion.path
        d={edge.d}
        fill="none"
        stroke={edge.color}
        strokeWidth={isConnected ? 2.4 : 1.5}
        strokeLinecap="round"
        style={
          staticMode
            ? { pathLength: 1, opacity: isConnected ? 0.9 : 0.4 }
            : { pathLength, opacity: railOpacity }
        }
      />

      {/* Luminous packets once connections are established */}
      {!staticMode ? (
        <motion.g style={{ opacity: packetOpacity }}>
          <circle r="5.5" fill={gradientId}>
            <animateMotion
              dur={edge.dur}
              begin={edge.delay}
              repeatCount="indefinite"
              path={edge.d}
            />
          </circle>
          <circle r="4" fill={gradientId} opacity="0.75">
            <animateMotion
              dur={edge.dur}
              begin={`${parseFloat(edge.delay) + 1.1}s`}
              repeatCount="indefinite"
              path={edge.d}
            />
          </circle>
        </motion.g>
      ) : null}
    </g>
  );
}

function DagNodeButton({
  node,
  index,
  isSelected,
  onSelect,
  progress,
  staticMode,
}: {
  node: PipelineNodeData;
  index: number;
  isSelected: boolean;
  onSelect: (index: number) => void;
  progress: MotionValue<number>;
  staticMode: boolean;
}) {
  const pos = NODE_LAYOUT[index] ?? NODE_LAYOUT[0];
  const start = 0.54 + index * 0.06;
  const end = Math.min(0.92, start + 0.2);

  const opacity = useTransform(progress, [start, end], [0, 1]);
  const scale = useTransform(progress, [start, end], [0.9, 1]);
  const y = useTransform(progress, [start, end], [10, 0]);

  return (
    <motion.button
      type="button"
      onMouseEnter={() => onSelect(index)}
      onFocus={() => onSelect(index)}
      onClick={() => onSelect(index)}
      aria-pressed={isSelected}
      style={
        staticMode
          ? { left: pos.left, top: pos.top, width: pos.width }
          : {
              left: pos.left,
              top: pos.top,
              width: pos.width,
              opacity,
              scale,
              y,
            }
      }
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
              <TechLogo icon={node.secondaryIcon} className="h-3.5 w-3.5" />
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
}

interface HeroZelligeDagProps {
  leftColumn: ReactNode;
  nodes: PipelineNodeData[];
}

export function HeroZelligeDag({ leftColumn, nodes }: HeroZelligeDagProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const mobileCanvasRef = useRef<HTMLDivElement>(null);
  const { shouldReduceMotion, isMobile } = useMotionPreferences();
  const [activeIndex, setActiveIndex] = useState<number>(1);
  const activeNode = nodes[activeIndex] ?? nodes[0];

  const isPinnedDesktop = !shouldReduceMotion && !isMobile;

  // Desktop pinned scroll (0 -> 1 across the ~150vh hero container)
  const { scrollYProgress: desktopProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  // Mobile natural scroll (no pinning; short smooth assembly as the canvas enters viewport)
  const { scrollYProgress: mobileProgress } = useScroll({
    target: mobileCanvasRef,
    offset: ["start 92%", "center 52%"],
  });

  const activeRawProgress = isMobile ? mobileProgress : desktopProgress;
  const smoothProgress = useSpring(activeRawProgress, SPRING_SCROLL);

  // Phase cue crossfade (0 -> 0.55: Zellige assembly cue; 0.55 -> 1: Live DAG active)
  const cueAssembleOpacity = useTransform(smoothProgress, [0, 0.48, 0.62], [1, 1, 0]);
  const cueActiveOpacity = useTransform(smoothProgress, [0.52, 0.72], [0, 1]);

  // Subtle counter-balanced depth parallax between Hero narrative & DAG stage
  const leftY = useTransform(smoothProgress, [0, 1], [0, -22]);
  const leftScale = useTransform(smoothProgress, [0, 0.75, 1], [1, 1, 0.985]);
  const leftOpacity = useTransform(smoothProgress, [0, 0.78, 1], [1, 1, 0.9]);
  const stageY = useTransform(smoothProgress, [0, 0.55], [16, 0]);
  const stageScale = useTransform(smoothProgress, [0, 0.55], [0.978, 1]);

  return (
    <div
      ref={trackRef}
      className={isPinnedDesktop ? "relative md:h-[152vh]" : "relative"}
    >
      <div
        className={
          isPinnedDesktop
            ? "md:sticky md:top-0 md:flex md:min-h-screen md:items-center md:pt-24 md:pb-12"
            : "pt-28 pb-20 sm:pt-36 sm:pb-24"
        }
      >
        <div className="relative mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
            {/* Left Column: Readable at 0px scroll with subtle scroll-linked depth parallax */}
            <motion.div
              style={
                isPinnedDesktop
                  ? { y: leftY, scale: leftScale, opacity: leftOpacity }
                  : undefined
              }
              className="will-change-transform lg:col-span-6"
            >
              {leftColumn}
            </motion.div>

            {/* Right Column: Reversible Zellige -> 4-Node DAG Stage */}
            <motion.div
              ref={mobileCanvasRef}
              style={
                shouldReduceMotion
                  ? undefined
                  : { y: stageY, scale: stageScale }
              }
              className="relative will-change-transform lg:col-span-6"
            >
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
                        {shouldReduceMotion
                          ? "Select or focus any node to inspect telemetry"
                          : "Scroll to assemble Zellige geometry into pipeline"}
                      </p>
                    </div>
                  </div>

                  {/* Phase Status Pill */}
                  <div className="relative flex h-6 items-center">
                    {!shouldReduceMotion ? (
                      <>
                        <motion.span
                          style={{ opacity: cueAssembleOpacity }}
                          className="inline-flex items-center gap-1.5 rounded-full border border-[#D4A373]/35 bg-[#D4A373]/10 px-2.5 py-0.5 font-mono text-[10px] font-medium text-[#F3D5B5]"
                        >
                          <span className="h-1.5 w-1.5 rounded-full bg-[#D4A373]" />
                          <span>ZELLIGE LATTICE</span>
                        </motion.span>
                        <motion.span
                          style={{ opacity: cueActiveOpacity }}
                          className="absolute right-0 inline-flex items-center gap-1.5 rounded-full border border-[#34D399]/35 bg-[#34D399]/10 px-2.5 py-0.5 font-mono text-[10px] font-medium text-[#34D399]"
                        >
                          <Activity className="h-3 w-3" aria-hidden="true" />
                          <span>DAG ACTIVE</span>
                        </motion.span>
                      </>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#34D399]/35 bg-[#34D399]/10 px-2.5 py-0.5 font-mono text-[10px] font-medium text-[#34D399]">
                        <Activity className="h-3 w-3" aria-hidden="true" />
                        <span>DAG ACTIVE</span>
                      </span>
                    )}
                  </div>
                </div>

                {/* SVG Zellige Morph + 4-Node DAG Stage */}
                <div className="relative mt-4 aspect-[470/292] w-full overflow-hidden rounded-xl border border-white/10 bg-[#070B12]/90">
                  <div
                    aria-hidden="true"
                    className="bg-dag-canvas pointer-events-none absolute inset-0 opacity-85"
                  />

                  <svg
                    viewBox="0 0 470 292"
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

                    {/* 1. Scattered Zellige Tiles -> Interlocked 8-Pointed Stars */}
                    {STAR_CENTERS.map((star, idx) => (
                      <ZelligeStarPair
                        key={`star-${idx}`}
                        star={star}
                        progress={smoothProgress}
                        staticMode={shouldReduceMotion}
                      />
                    ))}

                    {/* 2. Star Edges -> Bezier Pipeline Connections via pathLength */}
                    {DAG_EDGES.map((edge, idx) => (
                      <DagEdgePath
                        key={edge.id}
                        edge={edge}
                        index={idx}
                        activeIndex={activeIndex}
                        progress={smoothProgress}
                        staticMode={shouldReduceMotion}
                      />
                    ))}
                  </svg>

                  {/* 3. Materialized 4 Data Architecture Nodes */}
                  {nodes.map((node, index) => (
                    <DagNodeButton
                      key={node.id}
                      node={node}
                      index={index}
                      isSelected={index === activeIndex}
                      onSelect={setActiveIndex}
                      progress={smoothProgress}
                      staticMode={shouldReduceMotion}
                    />
                  ))}
                </div>

                {/* Live Node Telemetry Inspector */}
                <div className="mt-3.5 min-h-[118px] rounded-xl border border-white/10 bg-[#070B12]/85 p-3.5 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)]">
                  <AnimatePresence mode="wait">
                    {activeNode ? (
                      <motion.div
                        key={activeNode.id}
                        initial={shouldReduceMotion ? false : { opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={shouldReduceMotion ? undefined : { opacity: 0, y: -5 }}
                        transition={{ duration: 0.16 }}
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
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
