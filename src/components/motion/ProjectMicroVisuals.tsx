"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ChevronRight } from "lucide-react";
import type { ProjectItem } from "@/data/portfolio";
import { TechLogo } from "@/components/TechIcons";
import { SPRING_LAYOUT } from "@/components/motion/useMotionPreferences";

function SupersetChartVisual({ reduced }: { reduced: boolean }) {
  const [mode, setMode] = useState<"optimized" | "baseline">("optimized");
  const bars =
    mode === "optimized"
      ? [
          { label: "KPI Deck", ms: 210, scale: 0.26 },
          { label: "SQL Mart", ms: 240, scale: 0.3 },
          { label: "Custom Viz", ms: 185, scale: 0.23 },
          { label: "Drilldown", ms: 290, scale: 0.36 },
        ]
      : [
          { label: "KPI Deck", ms: 1420, scale: 0.78 },
          { label: "SQL Mart", ms: 1840, scale: 0.96 },
          { label: "Custom Viz", ms: 1190, scale: 0.65 },
          { label: "Drilldown", ms: 1650, scale: 0.88 },
        ];

  return (
    <div className="rounded-xl border border-white/10 bg-[#070B12]/85 p-3.5 sm:p-4">
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex items-center gap-2">
          <TechLogo icon="superset" className="h-4 w-4 shrink-0" />
          <span className="font-mono text-[10px] font-semibold text-slate-200 sm:text-[11px]">
            superset.query_profiler (p95)
          </span>
        </div>

        <div className="flex w-full items-center gap-1 rounded-lg border border-white/10 bg-[#0A111F] p-0.5 sm:w-auto">
          <button
            type="button"
            onClick={() => setMode("optimized")}
            aria-pressed={mode === "optimized"}
            className={`flex-1 rounded-md px-2 py-1 text-center font-mono text-[10px] transition-colors sm:flex-none sm:py-0.5 ${
              mode === "optimized"
                ? "bg-[#22D3EE]/20 text-[#22D3EE]"
                : "text-slate-300/80 hover:text-white"
            }`}
          >
            Tuned SQL + Plugin
          </button>
          <button
            type="button"
            onClick={() => setMode("baseline")}
            aria-pressed={mode === "baseline"}
            className={`flex-1 rounded-md px-2 py-1 text-center font-mono text-[10px] transition-colors sm:flex-none sm:py-0.5 ${
              mode === "baseline"
                ? "bg-[#D4A373]/25 text-[#F3D5B5]"
                : "text-slate-300/80 hover:text-white"
            }`}
          >
            Raw Baseline
          </button>
        </div>
      </div>

      {/* GPU scaleX bars instead of layout-triggering width animations */}
      <div className="mt-3.5 space-y-2.5">
        {bars.map((bar) => (
          <div key={bar.label} className="flex items-center gap-2.5 sm:gap-3">
            <span className="w-16 shrink-0 font-mono text-[10px] text-slate-300/85 sm:w-20">
              {bar.label}
            </span>
            <div className="h-2 flex-1 overflow-hidden rounded-full bg-white/[0.07]">
              <motion.div
                initial={false}
                animate={{ scaleX: bar.scale }}
                transition={reduced ? { duration: 0 } : SPRING_LAYOUT}
                className={`h-full w-full origin-left rounded-full ${
                  mode === "optimized"
                    ? "bg-gradient-to-r from-[#34D399] to-[#22D3EE]"
                    : "bg-gradient-to-r from-[#D4A373]/85 to-amber-500/85"
                }`}
              />
            </div>
            <span className="w-12 text-right font-mono text-[10px] text-slate-200 sm:w-14">
              {bar.ms}ms
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function KubernetesPodVisual() {
  const pods = [
    { name: "superset-web", replicas: "3/3", cpu: "180m", mem: "512Mi" },
    { name: "prometheus-0", replicas: "1/1", cpu: "120m", mem: "640Mi" },
    { name: "grafana-ui", replicas: "2/2", cpu: "85m", mem: "256Mi" },
    { name: "pg-exporter", replicas: "2/2", cpu: "40m", mem: "96Mi" },
  ];
  const [selectedPod, setSelectedPod] = useState(0);
  const current = pods[selectedPod] ?? pods[0];

  return (
    <div className="rounded-xl border border-white/10 bg-[#070B12]/85 p-3.5 sm:p-4">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <TechLogo icon="kubernetes" className="h-4 w-4 shrink-0" />
          <span className="font-mono text-[10px] font-semibold text-slate-200 sm:text-[11px]">
            k8s.cluster.health
          </span>
        </div>
        <span className="font-mono text-[10px] text-[#34D399]">ALL READY</span>
      </div>

      <div className="mt-3 grid grid-cols-1 gap-2 min-[420px]:grid-cols-2">
        {pods.map((pod, idx) => {
          const active = idx === selectedPod;
          return (
            <button
              key={pod.name}
              type="button"
              onClick={() => setSelectedPod(idx)}
              aria-pressed={active}
              className={`flex items-center justify-between rounded-lg border px-2.5 py-2 text-left transition-colors ${
                active
                  ? "border-[#22D3EE]/45 bg-[#22D3EE]/12 text-white"
                  : "border-white/[0.08] bg-[#0A111F]/65 text-slate-200 hover:border-white/20"
              }`}
            >
              <span className="truncate font-mono text-[10px]">{pod.name}</span>
              <span className="ml-1.5 flex shrink-0 items-center gap-1 font-mono text-[9px] text-[#34D399]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#34D399]" />
                {pod.replicas}
              </span>
            </button>
          );
        })}
      </div>

      {current ? (
        <div className="mt-3 flex flex-wrap items-center justify-between gap-1.5 rounded-lg border border-white/[0.08] bg-[#0A111F]/65 px-3 py-2 font-mono text-[10px] text-slate-300">
          <span>pod/{current.name}</span>
          <span className="text-[#E6C39E]">
            CPU {current.cpu} &middot; MEM {current.mem}
          </span>
        </div>
      ) : null}
    </div>
  );
}

function KafkaStreamVisual({ reduced }: { reduced: boolean }) {
  const partitions = [
    { id: "topic.telemetry.p0", rate: "14.2k/s", scale: 0.84 },
    { id: "topic.scraper.p1", rate: "8.6k/s", scale: 0.68 },
    { id: "topic.normalized.p2", rate: "19.1k/s", scale: 0.92 },
  ];

  return (
    <div className="rounded-xl border border-white/10 bg-[#070B12]/85 p-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <TechLogo icon="kafka" className="h-4 w-4" />
          <span className="font-mono text-[11px] font-semibold text-slate-200">
            kafka.consumer_groups
          </span>
        </div>
        <span className="rounded border border-[#22D3EE]/30 bg-[#22D3EE]/10 px-1.5 py-0.5 font-mono text-[9px] text-[#22D3EE]">
          LAG 0ms
        </span>
      </div>

      <div className="mt-3.5 space-y-2.5">
        {partitions.map((part, idx) => (
          <div key={part.id} className="space-y-1">
            <div className="flex items-center justify-between font-mono text-[10px]">
              <span className="text-slate-300/85">{part.id}</span>
              <span className="text-[#22D3EE]">{part.rate}</span>
            </div>
            <div className="h-1.5 overflow-hidden rounded-full bg-white/[0.07]">
              <motion.div
                initial={false}
                animate={
                  reduced
                    ? { opacity: 0.9, scaleX: part.scale }
                    : { opacity: [0.6, 1, 0.6], scaleX: part.scale }
                }
                transition={
                  reduced
                    ? { duration: 0 }
                    : {
                        opacity: {
                          duration: 2.2,
                          repeat: Infinity,
                          delay: idx * 0.35,
                        },
                      }
                }
                className="h-full w-full origin-left rounded-full bg-gradient-to-r from-[#22D3EE] to-[#D4A373]"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function NiFiFlowVisual({ project }: { project: ProjectItem }) {
  const [selectedStage, setSelectedStage] = useState(1);
  const current =
    project.architectureFlow[selectedStage] ?? project.architectureFlow[0];

  return (
    <div className="rounded-xl border border-white/10 bg-[#070B12]/85 p-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <TechLogo icon="nifi" className="h-4 w-4" />
          <span className="font-mono text-[11px] font-semibold text-slate-200">
            nifi.flow_controller
          </span>
        </div>
        <span className="font-mono text-[10px] text-[#22D3EE]">
          BACKPRESSURE OK
        </span>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2">
        {project.architectureFlow.map((node, index) => {
          const isSelected = index === selectedStage;
          return (
            <button
              key={node.stage}
              type="button"
              onClick={() => setSelectedStage(index)}
              aria-pressed={isSelected}
              className={`flex items-center justify-between rounded-lg border p-2.5 text-left transition-all ${
                isSelected
                  ? "border-[#22D3EE]/55 bg-[#22D3EE]/14 text-white shadow-[0_0_16px_rgba(34,211,238,0.16)]"
                  : "border-white/[0.08] bg-[#0A111F]/65 text-slate-200 hover:border-white/20"
              }`}
            >
              <div>
                <span className="block font-mono text-[9px] text-[#D4A373]">
                  STAGE {node.stage}
                </span>
                <span className="mt-0.5 block text-xs font-semibold">
                  {node.label}
                </span>
              </div>
              <ChevronRight
                aria-hidden="true"
                className="h-3.5 w-3.5 shrink-0 text-slate-500"
              />
            </button>
          );
        })}
      </div>

      {current ? (
        <div className="mt-3 rounded-lg border border-white/[0.08] bg-[#0A111F]/65 px-3 py-2">
          <p className="font-mono text-[10px] text-[#22D3EE]">{current.tools}</p>
          <p className="mt-0.5 text-xs text-slate-200/90">{current.detail}</p>
        </div>
      ) : null}
    </div>
  );
}

export function ProjectMicroVisual({ project }: { project: ProjectItem }) {
  const shouldReduceMotion = Boolean(useReducedMotion());

  switch (project.visualType) {
    case "superset-chart":
      return <SupersetChartVisual reduced={shouldReduceMotion} />;
    case "k8s-cluster":
      return <KubernetesPodVisual />;
    case "kafka-stream":
      return <KafkaStreamVisual reduced={shouldReduceMotion} />;
    case "nifi-flow":
      return <NiFiFlowVisual project={project} />;
  }
}
