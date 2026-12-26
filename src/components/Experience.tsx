import { portfolioData } from "@/data/portfolio";
import { ExperienceTimeline } from "@/components/motion/ExperienceTimeline";

export function Experience() {
  const { experiences } = portfolioData;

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
            Professional Engineering Experience
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300/85 sm:text-base">
            Scroll-linked timeline across enterprise BI infrastructure, Python
            backend engineering, Airflow ETL pipelines, and real-time Kafka
            streaming systems.
          </p>
        </div>

        <div className="mt-14 max-w-4xl">
          <ExperienceTimeline experiences={experiences} />
        </div>
      </div>
    </section>
  );
}
