import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { SpotlightCard } from "@/components/SpotlightCard";
import { GitHubLogoIcon, TechLogo } from "@/components/TechIcons";
import { ProjectMicroVisual } from "@/components/motion/ProjectMicroVisuals";
import { StickyProjectsDeck } from "@/components/motion/StickyProjectCard";

export function Projects() {
  const { projects } = portfolioData;

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative scroll-mt-28 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div>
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
        </div>

        {/* Sticky Stacking Project Deck on Desktop; Clean Vertical Stack on Mobile */}
        <StickyProjectsDeck>
          {projects.map((project, index) => (
            <SpotlightCard
              key={project.id}
              spotlightColor="rgba(34, 211, 238, 0.12)"
              className="bg-[#0A111F]/92 p-6 backdrop-blur-md sm:p-8"
            >
                <article className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-8">
                  {/* Left 7 Columns: Narrative, Outcomes & Real SVG Tech Stack */}
                  <div className="flex h-full flex-col justify-between lg:col-span-7">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center gap-2.5">
                          <span className="rounded border border-[#D4A373]/30 bg-[#D4A373]/10 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#F3D5B5]">
                            0{index + 1} / 0{projects.length}
                          </span>
                          <span className="font-mono text-[11px] font-semibold tracking-widest text-[#D4A373] uppercase">
                            {project.eyebrow}
                          </span>
                        </div>

                        <div className="flex items-center gap-2">
                          {project.githubUrl ? (
                            <a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`View ${project.title} on GitHub`}
                              className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#070B12]/80 px-3 py-1 font-mono text-[11px] text-slate-200 transition-colors hover:border-[#22D3EE]/40 hover:text-white"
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
                              <ArrowUpRight
                                className="h-3 w-3"
                                aria-hidden="true"
                              />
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

                      <ul className="mt-4 space-y-2">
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

                    <ul
                      aria-label={`${project.title} stack`}
                      className="mt-5 flex flex-wrap gap-2 border-t border-white/10 pt-4"
                    >
                      {project.techStack.map((tech) => (
                        <li key={tech.name}>
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#070B12]/85 px-2.5 py-1 font-mono text-[11px] text-slate-200 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)]">
                            <TechLogo icon={tech.icon} className="h-3.5 w-3.5" />
                            <span>{tech.name}</span>
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Right 5 Columns: Interactive Domain Micro-Visual */}
                  <div className="lg:col-span-5 lg:self-center">
                    <ProjectMicroVisual project={project} />
                  </div>
                </article>
              </SpotlightCard>
          ))}
        </StickyProjectsDeck>
      </div>
    </section>
  );
}
