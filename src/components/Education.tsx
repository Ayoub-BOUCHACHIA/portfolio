import Image from "next/image";
import { Globe, GraduationCap, MapPin } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { SpotlightCard } from "@/components/SpotlightCard";

export function Education() {
  const { education, languages } = portfolioData;

  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="relative scroll-mt-28 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div>
          <p className="font-mono text-xs font-medium tracking-widest uppercase">
            <span className="text-[#D4A373]">04 //</span>{" "}
            <span className="text-[#22D3EE]">Academic Foundation</span>
          </p>
          <h2
            id="education-heading"
            className="mt-2 text-3xl font-bold tracking-tighter text-white sm:text-4xl"
          >
            Academic Degrees &amp; Languages
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300/85 sm:text-base">
            Graduate specialization in Artificial Intelligence, Data Science,
            and Intelligent Computer Systems across Paris and Algiers.
          </p>
        </div>

        {/* 2x2 Zellige Glass Matrix for the 4 University Degrees */}
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2">
          {education.map((edu, idx) => {
            const isLatest = idx === 0;

            return (
              <SpotlightCard
                key={`${edu.degree}-${edu.year}`}
                spotlightColor={
                  isLatest
                    ? "rgba(34, 211, 238, 0.13)"
                    : "rgba(212, 163, 115, 0.12)"
                }
                className="p-6"
              >
                <article className="flex h-full flex-col justify-between gap-5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex h-14 items-center justify-center rounded-xl border border-white/10 bg-[#070B12]/85 px-3.5 py-2 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08)] transition-colors duration-300 group-hover:border-[#22D3EE]/30 sm:h-[60px] sm:px-4">
                      <Image
                        src={edu.logo.src}
                        alt={edu.logo.alt}
                        width={edu.logo.width}
                        height={edu.logo.height}
                        unoptimized={edu.logo.src.endsWith(".svg")}
                        style={{ width: "auto" }}
                        className="h-9 object-contain sm:h-10"
                      />
                    </div>

                    <div className="flex flex-col items-end gap-1.5">
                      <span className="inline-flex items-center gap-2 rounded-full border border-[#D4A373]/30 bg-[#D4A373]/10 px-3 py-1 font-mono text-xs font-semibold text-[#F3D5B5]">
                        <GraduationCap
                          className="h-3.5 w-3.5 text-[#D4A373]"
                          aria-hidden="true"
                        />
                        <span>{edu.year}</span>
                      </span>

                      <span className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-300/85">
                        <MapPin
                          className="h-3.5 w-3.5 text-[#D4A373]/80"
                          aria-hidden="true"
                        />
                        <span>{edu.location}</span>
                      </span>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-bold tracking-tight text-white sm:text-xl">
                      {edu.degree}
                    </h3>
                    <p className="mt-1.5 font-mono text-xs font-medium text-[#22D3EE]">
                      {edu.institution}
                    </p>
                  </div>
                </article>
              </SpotlightCard>
            );
          })}
        </div>

        {/* Integrated Spoken Languages Strip */}
        <SpotlightCard
          spotlightColor="rgba(34, 211, 238, 0.11)"
          className="mt-6 p-5 sm:px-6"
        >
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#22D3EE]/30 bg-[#22D3EE]/10 text-[#22D3EE]">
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

            <ul className="flex flex-wrap items-center gap-2.5">
              {languages.map((lang) => (
                <li
                  key={lang.language}
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#070B12]/80 px-3.5 py-1.5 text-xs"
                >
                  <span className="font-semibold text-white">
                    {lang.language}
                  </span>
                  <span className="text-slate-500">&middot;</span>
                  <span className="font-mono text-[11px] text-slate-300">
                    {lang.proficiency}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </SpotlightCard>
      </div>
    </section>
  );
}
