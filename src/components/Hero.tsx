import { ArrowRight, Mail, MapPin } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { Magnetic } from "@/components/SpotlightCard";
import { HeroZelligeDag } from "@/components/motion/HeroZelligeDag";

export function Hero() {
  const { profile, heroPipeline } = portfolioData;

  const leftColumn = (
    <div>
      <div className="flex flex-wrap items-center gap-2.5">
        {profile.isAvailable ? (
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#0A111F]/80 px-3.5 py-1 font-mono text-xs text-slate-200 backdrop-blur-sm shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08)]">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#34D399] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#34D399]" />
            </span>
            <span>{profile.availability}</span>
          </span>
        ) : null}
      </div>

      <h1
        id="hero-display-heading"
        className="mt-6 text-4xl font-bold tracking-tighter text-white sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08]"
      >
        <span className="block">{profile.headlineTop}</span>
        <span className="mt-1.5 block bg-gradient-to-r from-[#22D3EE] via-cyan-200 to-[#E6C39E] bg-clip-text text-transparent">
          {profile.headlineGradient}
        </span>
      </h1>

      <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-200/90 sm:text-lg">
        {profile.valueProposition}
      </p>

      <div className="mt-8 flex flex-wrap items-center gap-3.5">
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
      </div>

      <div className="mt-9 border-t border-white/10 pt-6">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#D4A373]/25 bg-[#D4A373]/[0.07] px-3 py-1 font-mono text-xs text-slate-200">
          <MapPin className="h-3.5 w-3.5 text-[#D4A373]" aria-hidden="true" />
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
      </div>
    </div>
  );

  return (
    <section
      id="about"
      aria-labelledby="hero-display-heading"
      className="relative scroll-mt-28"
    >
      {/* Subtle Algerian Zellige Geometric SVG Tessellation Masked Radially into #070B12 */}
      <div
        aria-hidden="true"
        className="bg-zellige-hero pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_82%_72%_at_50%_22%,#000_36%,transparent_95%)]"
      />

      {/* Ambient Slow Ceramic Turquoise & Warm Brass Glow */}
      <div
        aria-hidden="true"
        className="animate-aurora pointer-events-none absolute top-0 left-1/2 h-[480px] w-[880px] -translate-x-1/2 rounded-full bg-gradient-to-r from-[#22D3EE]/12 via-[#1E3A8A]/20 to-[#D4A373]/10 blur-[115px]"
      />

      <HeroZelligeDag leftColumn={leftColumn} nodes={heroPipeline} />
    </section>
  );
}
