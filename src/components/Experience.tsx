import { portfolioData } from "@/data/portfolio";
import { ExperienceTimeline } from "@/components/motion/ExperienceTimeline";
import { ScrollSectionHeader } from "@/components/motion/ScrollChoreography";

export function Experience() {
  const { experiences } = portfolioData;

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="relative scroll-mt-28 py-14 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <ScrollSectionHeader
          indexLabel="03 //"
          eyebrow="Career Trajectory"
          headingId="experience-heading"
          title="Professional Engineering Experience"
          description="Scroll-linked timeline across enterprise BI infrastructure, Python backend engineering, Airflow ETL pipelines, and real-time Kafka streaming systems."
        />

        <div className="mt-10 max-w-4xl sm:mt-14">
          <ExperienceTimeline experiences={experiences} />
        </div>
      </div>
    </section>
  );
}
