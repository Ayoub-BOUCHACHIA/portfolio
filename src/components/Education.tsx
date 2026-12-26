import Image from "next/image";
import { Globe, GraduationCap, MapPin } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { SpotlightCard } from "@/components/SpotlightCard";
import {
  ScrollDepthCard,
  ScrollSectionHeader,
} from "@/components/motion/ScrollChoreography";

export function Education() {
  const { education, languages } = portfolioData;

  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="relative scroll-mt-28 py-14 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <ScrollSectionHeader
          indexLabel="04 //"
          eyebrow="Academic Foundation"
          headingId="education-heading"
          title="Academic Degrees & Languages"
          description="Graduate specialization in Artificial Intelligence, Data Science, and Intelligent Computer Systems across Paris and Algiers."
        />

        {/* 2x2 Zellige Glass Matrix for the 4 University Degrees */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:mt-12 sm:gap-5 md:grid-cols-2">
          {education.map((edu, idx) => {
            const isLatest = idx === 0;

            return (
              <ScrollDepthCard
                key={`${edu.degree}-${edu.year}`}
                index={idx}
                className="h-full"
              >
                <SpotlightCard
                  spotlightColor={
                    isLatest
                      ? "rgba(34, 211, 238, 0.13)"
                      : "rgba(212, 163, 115, 0.12)"
                  }
                  className="h-full p-4 min-[400px]:p-5 sm:p-6"
                >
                <article className="flex h-full flex-col justify-between gap-4 sm:gap-5">
                  <div className="flex items-start justify-between gap-2.5 sm:gap-3">
                    <div className="flex h-12 max-w-[138px] items-center justify-center rounded-xl border border-white/10 bg-[#070B12]/85 px-3 py-1.5 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08)] transition-colors duration-300 group-hover:border-[#22D3EE]/30 sm:h-[60px] sm:max-w-none sm:px-4 sm:py-2">
                      <Image
                        src={edu.logo.src}
                        alt={edu.logo.alt}
                        width={edu.logo.width}
                        height={edu.logo.height}
                        unoptimized={edu.logo.src.endsWith(".svg")}
                        style={{ width: "auto" }}
                        className="h-7 max-w-[114px] object-contain sm:h-10 sm:max-w-none"
                      />
                    </div>

                    <div className="flex shrink-0 flex-col items-end gap-1.5">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4A373]/30 bg-[#D4A373]/10 px-2.5 py-1 font-mono text-[11px] font-semibold text-[#F3D5B5] sm:gap-2 sm:px-3 sm:text-xs">
                        <GraduationCap
                          className="h-3.5 w-3.5 text-[#D4A373]"
                          aria-hidden="true"
                        />
                        <span>{edu.year}</span>
                      </span>

                      <span className="inline-flex items-center gap-1 font-mono text-[11px] text-slate-300/85 sm:gap-1.5 sm:text-xs">
                        <MapPin
                          className="h-3 w-3 shrink-0 text-[#D4A373]/80 sm:h-3.5 sm:w-3.5"
                          aria-hidden="true"
                        />
                        <span>{edu.location}</span>
                      </span>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-base leading-snug font-bold tracking-tight text-white sm:text-xl">
                      {edu.degree}
                    </h3>
                    <p className="mt-1.5 font-mono text-xs font-medium text-[#22D3EE]">
                      {edu.institution}
                    </p>
                  </div>
                </article>
                </SpotlightCard>
              </ScrollDepthCard>
            );
          })}
        </div>

        {/* Integrated Spoken Languages Strip */}
        <ScrollDepthCard index={1} className="mt-4 sm:mt-6">
          <SpotlightCard
            spotlightColor="rgba(34, 211, 238, 0.11)"
            className="p-4 min-[400px]:p-5 sm:px-6"
          >
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#22D3EE]/30 bg-[#22D3EE]/10 text-[#22D3EE]">
                <Globe className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-mono text-xs font-semibold tracking-widest text-white uppercase">
                  Spoken Languages
                </h3>
                <p className="text-xs text-slate-300/80">
                  Daily engineering &amp; stakeholder communication
                </p>
              </div>
            </div>

            <ul className="grid grid-cols-1 gap-2 sm:flex sm:flex-wrap sm:items-center sm:gap-2.5">
              {languages.map((lang) => (
                <li
                  key={lang.language}
                  className="flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-[#070B12]/80 px-3.5 py-2 text-xs sm:inline-flex sm:justify-start sm:rounded-full sm:py-1.5"
                >
                  <span className="font-semibold text-white">
                    {lang.language}
                  </span>
                  <span className="hidden text-slate-500 sm:inline">&middot;</span>
                  <span className="font-mono text-[11px] text-slate-300">
                    {lang.proficiency}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          </SpotlightCard>
        </ScrollDepthCard>
      </div>
    </section>
  );
}
