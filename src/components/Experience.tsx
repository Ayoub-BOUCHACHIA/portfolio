"use client";

import { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
} from "framer-motion";
import {
  Calendar,
  ChevronDown,
  Download,
  Globe,
  GraduationCap,
  MapPin,
} from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { Magnetic, SpotlightCard } from "@/components/SpotlightCard";
import { TechLogo } from "@/components/TechIcons";

export function Experience() {
  const { experiences, education, languages, profile } = portfolioData;
  const timelineRef = useRef<HTMLDivElement>(null);

  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({
    "sully-group": true,
    gymglish: true,
  });

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 82%"],
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 28,
    restDelta: 0.001,
  });

  const toggleExpanded = (id: string) => {
    setExpandedIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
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
        </motion.div>

        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left 8 Columns: Scroll-Linked Gradient Timeline */}
          <div ref={timelineRef} className="relative lg:col-span-8">
            <div
              aria-hidden="true"
              className="absolute top-2 bottom-2 left-[11px] w-[2px] rounded-full bg-white/10 sm:left-[15px]"
            />

            <motion.div
              aria-hidden="true"
              style={{ scaleY }}
              className="absolute top-2 bottom-2 left-[11px] w-[2px] origin-top rounded-full bg-gradient-to-b from-[#22D3EE] via-cyan-300 to-[#D4A373] shadow-[0_0_14px_rgba(34,211,238,0.55)] sm:left-[15px]"
            />

            <ol className="space-y-6 pl-9 sm:pl-12">
              {experiences.map((item, idx) => {
                const isExpanded = Boolean(expandedIds[item.id]);

                return (
                  <motion.li
                    key={item.id}
                    initial={{ opacity: 0, y: 22 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      type: "spring",
                      stiffness: 230,
                      damping: 26,
                      delay: idx * 0.05,
                    }}
                    className="relative"
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute top-6 -left-[33px] flex h-4 w-4 items-center justify-center rounded-full border sm:-left-[41px] ${
                        item.current
                          ? "border-[#22D3EE] bg-[#070B12] shadow-[0_0_14px_rgba(34,211,238,0.7)]"
                          : "border-[#D4A373]/45 bg-[#070B12]"
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          item.current ? "bg-[#22D3EE]" : "bg-[#D4A373]"
                        }`}
                      />
                    </span>

                    <SpotlightCard
                      spotlightColor={
                        item.current
                          ? "rgba(34, 211, 238, 0.13)"
                          : "rgba(212, 163, 115, 0.11)"
                      }
                      className="p-5 sm:p-6"
                    >
                      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="text-lg font-bold tracking-tight text-white">
                              {item.role}
                            </h3>
                            {item.current ? (
                              <span className="rounded-full border border-emerald-400/35 bg-emerald-500/12 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-emerald-300">
                                CURRENT
                              </span>
                            ) : null}
                          </div>

                          <p className="mt-1 text-sm font-medium text-[#22D3EE]">
                            {item.company}
                            <span className="mx-2 text-slate-500">/</span>
                            <span className="font-normal text-slate-300/85">
                              {item.employmentType}
                            </span>
                          </p>
                        </div>

                        <div className="flex flex-col gap-1 font-mono text-xs text-slate-300 sm:items-end">
                          <span className="inline-flex items-center gap-1.5 text-slate-200">
                            <Calendar
                              className="h-3.5 w-3.5 text-[#D4A373]"
                              aria-hidden="true"
                            />
                            <span>{item.period}</span>
                          </span>
                          <span className="inline-flex items-center gap-1.5 text-slate-300/80">
                            <MapPin
                              className="h-3.5 w-3.5 text-[#D4A373]/80"
                              aria-hidden="true"
                            />
                            <span>{item.location}</span>
                          </span>
                        </div>
                      </div>

                      <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                        <span className="rounded-md border border-[#D4A373]/25 bg-[#D4A373]/10 px-2.5 py-0.5 font-mono text-[11px] text-[#F3D5B5]">
                          {item.impactBadge}
                        </span>

                        <button
                          type="button"
                          onClick={() => toggleExpanded(item.id)}
                          aria-expanded={isExpanded}
                          className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-[#070B12]/70 px-3 py-1 font-mono text-[11px] text-slate-200 transition-colors hover:border-[#22D3EE]/40 hover:text-white"
                        >
                          <span>
                            {isExpanded
                              ? "Hide outcomes"
                              : `Inspect outcomes (${item.highlights.length})`}
                          </span>
                          <motion.span
                            animate={{ rotate: isExpanded ? 180 : 0 }}
                            transition={{ duration: 0.2 }}
                            className="inline-flex"
                          >
                            <ChevronDown
                              className="h-3.5 w-3.5"
                              aria-hidden="true"
                            />
                          </motion.span>
                        </button>
                      </div>

                      <p className="mt-3 text-sm leading-relaxed text-slate-200/90">
                        {item.summary}
                      </p>

                      <AnimatePresence initial={false}>
                        {isExpanded ? (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{
                              type: "spring",
                              stiffness: 280,
                              damping: 28,
                            }}
                            className="overflow-hidden"
                          >
                            <ul className="mt-4 space-y-2 border-t border-white/10 pt-4">
                              {item.highlights.map((bullet) => (
                                <li
                                  key={bullet}
                                  className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-200/90 sm:text-sm"
                                >
                                  <span
                                    aria-hidden="true"
                                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#22D3EE]"
                                  />
                                  <span>{bullet}</span>
                                </li>
                              ))}
                            </ul>
                          </motion.div>
                        ) : null}
                      </AnimatePresence>

                      <ul
                        aria-label={`Technologies at ${item.company}`}
                        className="mt-5 flex flex-wrap gap-1.5 border-t border-white/10 pt-4"
                      >
                        {item.techStack.map((tech) => (
                          <li key={tech.name}>
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#070B12]/80 px-2.5 py-1 font-mono text-[11px] text-slate-200">
                              <TechLogo
                                icon={tech.icon}
                                className="h-3.5 w-3.5"
                              />
                              <span>{tech.name}</span>
                            </span>
                          </li>
                        ))}
                      </ul>
                    </SpotlightCard>
                  </motion.li>
                );
              })}
            </ol>
          </div>

          {/* Right 4 Columns: Education, Languages & Glowing Resume Card */}
          <aside className="space-y-6 lg:col-span-4">
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ type: "spring", stiffness: 240, damping: 26 }}
            >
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
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                type: "spring",
                stiffness: 240,
                damping: 26,
                delay: 0.08,
              }}
            >
              <SpotlightCard
                spotlightColor="rgba(34, 211, 238, 0.12)"
                className="p-6"
              >
                <div className="flex items-center gap-2.5 border-b border-white/10 pb-4">
                  <Globe
                    className="h-4 w-4 text-[#22D3EE]"
                    aria-hidden="true"
                  />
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
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                type: "spring",
                stiffness: 240,
                damping: 26,
                delay: 0.14,
              }}
            >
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
                    <Download className="h-4 w-4 text-[#22D3EE]" aria-hidden="true" />
                    <span>Download Full CV (PDF)</span>
                  </a>
                </Magnetic>
              </SpotlightCard>
            </motion.div>
          </aside>
        </div>
      </div>
    </section>
  );
}
