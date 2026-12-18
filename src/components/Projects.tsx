"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, ChevronRight } from "lucide-react";
import { type ProjectItem, portfolioData } from "@/data/portfolio";
import { SpotlightCard } from "@/components/SpotlightCard";
import { GitHubLogoIcon, TechLogo } from "@/components/TechIcons";

function SupersetChartVisual() {
  const [mode, setMode] = useState<"optimized" | "baseline">("optimized");
  const bars =
    mode === "optimized"
      ? [
          { label: "KPI Deck", ms: 210, pct: 26 },
          { label: "SQL Mart", ms: 240, pct: 30 },
          { label: "Custom Viz", ms: 185, pct: 23 },
          { label: "Drilldown", ms: 290, pct: 36 },
        ]
      : [
          { label: "KPI Deck", ms: 1420, pct: 78 },
          { label: "SQL Mart", ms: 1840, pct: 96 },
          { label: "Custom Viz", ms: 1190, pct: 65 },
          { label: "Drilldown", ms: 1650, pct: 88 },
        ];

  return (
    <div className="rounded-xl border border-white/10 bg-[#070B12]/85 p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <TechLogo icon="superset" className="h-4 w-4" />
          <span className="font-mono text-[11px] font-semibold text-slate-200">
            superset.query_profiler (p95 latency)
          </span>
        </div>

        <div className="flex items-center gap-1 rounded-lg border border-white/10 bg-[#0A111F] p-0.5">
          <button
            type="button"
            onClick={() => setMode("optimized")}
            aria-pressed={mode === "optimized"}
            className={`rounded-md px-2 py-0.5 font-mono text-[10px] transition-colors ${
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
            className={`rounded-md px-2 py-0.5 font-mono text-[10px] transition-colors ${
              mode === "baseline"
                ? "bg-[#D4A373]/25 text-[#F3D5B5]"
                : "text-slate-300/80 hover:text-white"
            }`}
          >
            Raw Baseline
          </button>
        </div>
      </div>

      <div className="mt-3.5 space-y-2">
        {bars.map((bar) => (
          <div key={bar.label} className="flex items-center gap-3">
            <span className="w-20 shrink-0 font-mono text-[10px] text-slate-300/85">
              {bar.label}
            </span>
            <div className="h-2 flex-1 overflow-hidden rounded-full bg-white/[0.07]">
              <motion.div
                initial={false}
                animate={{ width: `${bar.pct}%` }}
                transition={{ type: "spring", stiffness: 260, damping: 26 }}
                className={`h-full rounded-full ${
                  mode === "optimized"
                    ? "bg-gradient-to-r from-emerald-400 to-[#22D3EE]"
                    : "bg-gradient-to-r from-[#D4A373]/80 to-amber-500/80"
                }`}
              />
            </div>
            <span className="w-14 text-right font-mono text-[10px] text-slate-200">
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
    <div className="rounded-xl border border-white/10 bg-[#070B12]/85 p-3.5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <TechLogo icon="kubernetes" className="h-4 w-4" />
          <span className="font-mono text-[11px] font-semibold text-slate-200">
            k8s.cluster.health
          </span>
        </div>
        <span className="font-mono text-[10px] text-emerald-300">
          ALL READY
        </span>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-1.5">
        {pods.map((pod, idx) => {
          const active = idx === selectedPod;
          return (
            <button
              key={pod.name}
              type="button"
              onClick={() => setSelectedPod(idx)}
              aria-pressed={active}
              className={`flex items-center justify-between rounded-lg border px-2.5 py-1.5 text-left transition-colors ${
                active
                  ? "border-[#22D3EE]/45 bg-[#22D3EE]/12 text-white"
                  : "border-white/[0.08] bg-[#0A111F]/65 text-slate-200 hover:border-white/20"
              }`}
            >
              <span className="font-mono text-[10px]">{pod.name}</span>
              <span className="ml-1.5 flex items-center gap-1 font-mono text-[9px] text-emerald-300">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                {pod.replicas}
              </span>
            </button>
          );
        })}
      </div>

      {current ? (
        <div className="mt-2.5 flex items-center justify-between rounded-lg border border-white/[0.08] bg-[#0A111F]/65 px-2.5 py-1.5 font-mono text-[10px] text-slate-300">
          <span>pod/{current.name}</span>
          <span className="text-[#E6C39E]">
            CPU {current.cpu} &middot; MEM {current.mem}
          </span>
        </div>
      ) : null}
    </div>
  );
}

function KafkaStreamVisual() {
  const partitions = [
    { id: "topic.telemetry.p0", rate: "14.2k/s", width: "84%" },
    { id: "topic.scraper.p1", rate: "8.6k/s", width: "68%" },
    { id: "topic.normalized.p2", rate: "19.1k/s", width: "92%" },
  ];

  return (
    <div className="rounded-xl border border-white/10 bg-[#070B12]/85 p-3.5">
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

      <div className="mt-3 space-y-2">
        {partitions.map((part, idx) => (
          <div key={part.id} className="space-y-1">
            <div className="flex items-center justify-between font-mono text-[10px]">
              <span className="text-slate-300/85">{part.id}</span>
              <span className="text-[#22D3EE]">{part.rate}</span>
            </div>
            <div className="h-1.5 overflow-hidden rounded-full bg-white/[0.07]">
              <motion.div
                initial={{ opacity: 0.6 }}
                animate={{ opacity: [0.6, 1, 0.6] }}
                transition={{
                  duration: 2.2,
                  repeat: Infinity,
                  delay: idx * 0.35,
                }}
                style={{ width: part.width }}
                className="h-full rounded-full bg-gradient-to-r from-[#22D3EE] to-[#D4A373]"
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
            nifi.flow_controller (Select processor group)
          </span>
        </div>
        <span className="font-mono text-[10px] text-[#22D3EE]">
          BACKPRESSURE OK
        </span>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {project.architectureFlow.map((node, index) => {
          const isSelected = index === selectedStage;
          const isLast = index === project.architectureFlow.length - 1;
          return (
            <div key={node.stage} className="relative flex">
              <button
                type="button"
                onClick={() => setSelectedStage(index)}
                aria-pressed={isSelected}
                className={`w-full rounded-lg border p-2.5 text-left transition-all ${
                  isSelected
                    ? "border-[#22D3EE]/55 bg-[#22D3EE]/14 text-white shadow-[0_0_16px_rgba(34,211,238,0.16)]"
                    : "border-white/[0.08] bg-[#0A111F]/65 text-slate-200 hover:border-white/20"
                }`}
              >
                <span className="block font-mono text-[9px] text-[#D4A373]">
                  STAGE {node.stage}
                </span>
                <span className="mt-0.5 block text-xs font-semibold">
                  {node.label}
                </span>
              </button>
              {!isLast ? (
                <ChevronRight
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1/2 -right-2.5 z-10 hidden h-3.5 w-3.5 -translate-y-1/2 text-slate-500 sm:block"
                />
              ) : null}
            </div>
          );
        })}
      </div>

      {current ? (
        <div className="mt-2.5 flex flex-col justify-between gap-1 rounded-lg border border-white/[0.08] bg-[#0A111F]/65 px-3 py-2 sm:flex-row sm:items-center">
          <span className="text-xs text-slate-200/90">{current.detail}</span>
          <span className="shrink-0 font-mono text-[10px] text-[#22D3EE]">
            {current.tools}
          </span>
        </div>
      ) : null}
    </div>
  );
}

function ProjectMicroVisual({ project }: { project: ProjectItem }) {
  switch (project.visualType) {
    case "superset-chart":
      return <SupersetChartVisual />;
    case "k8s-cluster":
      return <KubernetesPodVisual />;
    case "kafka-stream":
      return <KafkaStreamVisual />;
    case "nifi-flow":
      return <NiFiFlowVisual project={project} />;
  }
}

export function Projects() {
  const { projects } = portfolioData;

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative scroll-mt-28 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ type: "spring", stiffness: 240, damping: 26 }}
        >
          <p className="font-mono text-xs font-medium tracking-widest uppercase">
            <span className="text-[#D4A373]">02 //</span>{" "}
            <span className="text-[#22D3EE]">Featured Architectures</span>
          </p>
          <h2
            id="projects-heading"
            className="mt-2 text-3xl font-bold tracking-tighter text-white sm:text-4xl"
          >
            Bespoke Data &amp; Cloud Systems Built for Production
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300/85 sm:text-base">
            Interactive telemetry previews and pipeline blueprints spanning
            enterprise BI, Kubernetes observability, real-time Kafka streaming,
            and Apache NiFi orchestration.
          </p>
        </motion.div>

        {/* Asymmetric Bento Grid (col-span-2 + col-span-1 + col-span-1 + col-span-2) */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                type: "spring",
                stiffness: 230,
                damping: 26,
                delay: index * 0.06,
              }}
              className={
                project.bentoSpan === "col-span-2"
                  ? "lg:col-span-2"
                  : "lg:col-span-1"
              }
            >
              <SpotlightCard
                spotlightColor="rgba(34, 211, 238, 0.12)"
                className="h-full p-6 sm:p-7"
              >
                <article className="flex h-full flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <span className="font-mono text-[11px] font-semibold tracking-widest text-[#D4A373] uppercase">
                        {project.eyebrow}
                      </span>

                      <div className="flex items-center gap-2">
                        {project.githubUrl ? (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`View ${project.title} on GitHub`}
                            className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#070B12]/75 px-3 py-1 font-mono text-[11px] text-slate-200 transition-colors hover:border-[#22D3EE]/40 hover:text-white"
                          >
                            <GitHubLogoIcon className="h-3.5 w-3.5" />
                            <span>Source</span>
                          </a>
                        ) : null}
                        {project.liveUrl ? (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 rounded-full border border-[#22D3EE]/35 bg-[#22D3EE]/10 px-3 py-1 font-mono text-[11px] text-cyan-200 transition-colors hover:border-[#22D3EE]/60 hover:text-white"
                          >
                            <span>Inspect</span>
                            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                          </a>
                        ) : null}
                      </div>
                    </div>

                    <h3 className="mt-3 text-xl font-bold tracking-tight text-white sm:text-2xl">
                      {project.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-200/90">
                      {project.summary}
                    </p>

                    <div className="mt-5">
                      <ProjectMicroVisual project={project} />
                    </div>

                    <ul className="mt-5 space-y-2">
                      {project.metrics.map((metric) => (
                        <li
                          key={metric}
                          className="flex items-start gap-2 text-xs leading-relaxed text-slate-200/90 sm:text-[13px]"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#22D3EE]"
                            aria-hidden="true"
                          />
                          <span>{metric}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Real SVG Vector Tech Badges */}
                  <ul
                    aria-label={`${project.title} stack`}
                    className="mt-6 flex flex-wrap gap-2 border-t border-white/10 pt-4"
                  >
                    {project.techStack.map((tech) => (
                      <li key={tech.name}>
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#070B12]/80 px-2.5 py-1 font-mono text-[11px] text-slate-200 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)]">
                          <TechLogo icon={tech.icon} className="h-3.5 w-3.5" />
                          <span>{tech.name}</span>
                        </span>
                      </li>
                    ))}
                  </ul>
                </article>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
