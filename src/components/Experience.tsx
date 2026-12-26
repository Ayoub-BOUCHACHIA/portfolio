import { Download, Globe, GraduationCap } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { Magnetic, SpotlightCard } from "@/components/SpotlightCard";
import { ExperienceTimeline } from "@/components/motion/ExperienceTimeline";

export function Experience() {
  const { experiences, education, languages, profile } = portfolioData;

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="relative scroll-mt-28 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div>
          <p className="font-mono text-xs font-medium tracking-widest uppercase">
            <span className="text-[#D4A373]">03 //</span>{" "}
            <span className="text-[#22D3EE]">Career Trajectory</span>
          </p>
          <h2
            id="experience-heading"
            className="mt-2 text-3xl font-bold tracking-tighter text-white sm:text-4xl"
          >
            Engineering Experience &amp; Academic Credentials
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300/85 sm:text-base">
            Scroll-linked timeline across enterprise BI infrastructure, Python
            backend engineering, Airflow ETL pipelines, and real-time Kafka
            streaming systems.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left 8 Columns: Scroll-Linked Rail + Milestone Pass Activation */}
          <ExperienceTimeline experiences={experiences} />

          {/* Right 4 Columns: Static SSR Academic Degrees, Languages & CV Dossier */}
          <aside className="space-y-6 lg:col-span-4">
            <SpotlightCard
              spotlightColor="rgba(212, 163, 115, 0.13)"
              className="p-6"
            >
              <div className="flex items-center gap-2.5 border-b border-white/10 pb-4">
                <GraduationCap
                  className="h-4 w-4 text-[#D4A373]"
                  aria-hidden="true"
                />
                <h3 className="font-mono text-xs font-semibold tracking-widest text-slate-200 uppercase">
                  Academic Degrees
                </h3>
              </div>

              <ul className="mt-4 space-y-4">
                {education.map((edu) => (
                  <li
                    key={`${edu.degree}-${edu.year}`}
                    className="border-b border-white/[0.08] pb-4 last:border-b-0 last:pb-0"
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="rounded border border-[#D4A373]/30 bg-[#D4A373]/10 px-2 py-0.5 font-mono text-[11px] font-semibold text-[#F3D5B5]">
                        {edu.year}
                      </span>
                      <span className="font-mono text-[11px] text-slate-300/80">
                        {edu.location}
                      </span>
                    </div>
                    <p className="mt-2 text-sm font-semibold text-white">
                      {edu.degree}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-300/80">
                      {edu.institution}
                    </p>
                  </li>
                ))}
              </ul>
            </SpotlightCard>

            <SpotlightCard
              spotlightColor="rgba(34, 211, 238, 0.12)"
              className="p-6"
            >
              <div className="flex items-center gap-2.5 border-b border-white/10 pb-4">
                <Globe className="h-4 w-4 text-[#22D3EE]" aria-hidden="true" />
                <h3 className="font-mono text-xs font-semibold tracking-widest text-slate-200 uppercase">
                  Spoken Languages
                </h3>
              </div>

              <ul className="mt-4 space-y-3">
                {languages.map((lang) => (
                  <li
                    key={lang.language}
                    className="flex items-center justify-between text-sm"
                  >
                    <span className="font-medium text-slate-200">
                      {lang.language}
                    </span>
                    <span className="rounded-full border border-white/10 bg-[#070B12]/80 px-2.5 py-0.5 font-mono text-[11px] text-slate-200">
                      {lang.proficiency}
                    </span>
                  </li>
                ))}
              </ul>
            </SpotlightCard>

            <SpotlightCard
              spotlightColor="rgba(34, 211, 238, 0.14)"
              className="p-6"
            >
              <p className="font-mono text-xs font-semibold tracking-widest text-[#D4A373] uppercase">
                Print-Ready Dossier
              </p>
              <p className="mt-2 text-sm leading-relaxed text-slate-300/85">
                Download my full English CV detailing production Apache
                Superset, ETL, Python backend, and cloud architecture work.
              </p>
              <Magnetic strength={0.14} className="mt-4 w-full">
                <a
                  href={profile.cvUrl}
                  download="Ayoub_Bouchachia_CV.pdf"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#22D3EE]/40 bg-gradient-to-r from-[#22D3EE]/20 to-[#0A111F] px-4 py-2.5 font-mono text-xs font-medium text-cyan-100 shadow-[0_0_22px_rgba(34,211,238,0.18)] transition-all hover:border-[#22D3EE]/70 hover:text-white"
                >
                  <Download
                    className="h-4 w-4 text-[#22D3EE]"
                    aria-hidden="true"
                  />
                  <span>Download Full CV (PDF)</span>
                </a>
              </Magnetic>
            </SpotlightCard>
          </aside>
        </div>
      </div>
    </section>
  );
}
