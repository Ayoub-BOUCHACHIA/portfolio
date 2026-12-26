import { Download } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { Magnetic } from "@/components/SpotlightCard";
import { ExperienceTimeline } from "@/components/motion/ExperienceTimeline";

export function Experience() {
  const { experiences, profile } = portfolioData;

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="relative scroll-mt-28 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs font-medium tracking-widest uppercase">
              <span className="text-[#D4A373]">03 //</span>{" "}
              <span className="text-[#22D3EE]">Career Trajectory</span>
            </p>
            <h2
              id="experience-heading"
              className="mt-2 text-3xl font-bold tracking-tighter text-white sm:text-4xl"
            >
              Professional Engineering Experience
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300/85 sm:text-base">
              Scroll-linked timeline across enterprise BI infrastructure, Python
              backend engineering, Airflow ETL pipelines, and real-time Kafka
              streaming systems.
            </p>
          </div>

          <Magnetic strength={0.14} className="shrink-0">
            <a
              href={profile.cvUrl}
              download="Ayoub_Bouchachia_CV.pdf"
              className="inline-flex items-center gap-2 rounded-full border border-[#22D3EE]/35 bg-[#0A111F]/80 px-4 py-2 font-mono text-xs font-medium text-cyan-100 backdrop-blur-sm transition-all hover:border-[#22D3EE]/70 hover:text-white"
            >
              <Download
                className="h-3.5 w-3.5 text-[#22D3EE]"
                aria-hidden="true"
              />
              <span>Download Full CV (PDF)</span>
            </a>
          </Magnetic>
        </div>

        <div className="mt-14 max-w-4xl">
          <ExperienceTimeline experiences={experiences} />
        </div>
      </div>
    </section>
  );
}
