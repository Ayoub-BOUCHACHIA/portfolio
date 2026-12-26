import { ArrowRight, Mail, MapPin } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { Magnetic } from "@/components/SpotlightCard";
import { HeroZelligeDag } from "@/components/motion/HeroZelligeDag";

export function Hero() {
  const { profile, heroPipeline } = portfolioData;

  const leftColumn = (
    <div>
      <h1
        id="hero-display-heading"
        className="text-3xl leading-[1.12] font-bold tracking-tighter text-white min-[400px]:text-4xl sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08]"
      >
        <span className="block">{profile.headlineTop}</span>
        <span className="mt-1.5 block bg-gradient-to-r from-[#22D3EE] via-cyan-200 to-[#E6C39E] bg-clip-text text-transparent">
          {profile.headlineGradient}
        </span>
      </h1>

      <p className="mt-5 max-w-xl text-sm leading-relaxed text-slate-200/90 sm:mt-6 sm:text-lg">
        {profile.valueProposition}
      </p>

      <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
        <Magnetic strength={0.18} className="w-full sm:w-auto">
          <a
            href="#projects"
            className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#22D3EE] px-6 py-3 text-sm font-semibold text-slate-950 shadow-[0_0_28px_rgba(34,211,238,0.28)] transition-all hover:bg-cyan-300 hover:shadow-[0_0_36px_rgba(34,211,238,0.45)] sm:w-auto"
          >
            <span>View Architectures</span>
            <ArrowRight
              className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </a>
        </Magnetic>

        <Magnetic strength={0.18} className="w-full sm:w-auto">
          <a
            href="#contact"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/10 bg-[#0A111F]/75 px-6 py-3 text-sm font-medium text-slate-200 backdrop-blur-sm shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08)] transition-colors hover:border-[#22D3EE]/40 hover:bg-[#0A111F] hover:text-white sm:w-auto"
          >
            <Mail className="h-4 w-4 text-[#22D3EE]" aria-hidden="true" />
            <span>Contact Me</span>
          </a>
        </Magnetic>
      </div>

      <div className="mt-8 border-t border-white/10 pt-5 sm:mt-9 sm:pt-6">
        <div className="inline-flex max-w-full items-center gap-2 rounded-2xl border border-[#D4A373]/25 bg-[#D4A373]/[0.07] px-3 py-1.5 font-mono text-[11px] leading-snug text-slate-200 sm:rounded-full sm:py-1 sm:text-xs">
          <MapPin
            className="h-3.5 w-3.5 shrink-0 text-[#D4A373]"
            aria-hidden="true"
          />
          <span>{profile.location}</span>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-2 min-[390px]:grid-cols-3 sm:gap-3">
          {profile.heroMetrics.map((metric) => (
            <div
              key={metric.label}
              className="flex items-center justify-between rounded-xl border border-white/10 bg-[#0A111F]/60 px-3 py-2.5 backdrop-blur-sm shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)] min-[390px]:block min-[390px]:px-2.5 sm:px-3"
            >
              <p className="font-mono text-xs font-semibold text-white sm:text-sm">
                {metric.value}
              </p>
              <p className="text-[11px] leading-tight text-slate-300/80 min-[390px]:mt-0.5">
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
      {/* Decorative background layer clipped to the section width so the 880px glow never widens the page on phones */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        {/* Subtle Algerian Zellige Geometric SVG Tessellation Masked Radially into #070B12 */}
        <div className="bg-zellige-hero absolute inset-0 [mask-image:radial-gradient(ellipse_82%_72%_at_50%_22%,#000_36%,transparent_95%)]" />

        {/* Ambient Slow Ceramic Turquoise & Warm Brass Glow */}
        <div className="animate-aurora absolute top-0 left-1/2 h-[480px] w-[880px] max-w-none -translate-x-1/2 rounded-full bg-gradient-to-r from-[#22D3EE]/12 via-[#1E3A8A]/20 to-[#D4A373]/10 blur-[115px]" />
      </div>

      <HeroZelligeDag leftColumn={leftColumn} nodes={heroPipeline} />
    </section>
  );
}
