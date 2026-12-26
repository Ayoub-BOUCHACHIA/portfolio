import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { TechStack } from "@/components/TechStack";
import { Projects } from "@/components/Projects";
import { Experience } from "@/components/Experience";
import { Education } from "@/components/Education";
import { Footer } from "@/components/Footer";
import { ZelligeDivider } from "@/components/ZelligeDivider";
import { ScrollProgressBar } from "@/components/motion/ScrollChoreography";

export default function HomePage() {
  return (
    <div className="relative flex min-h-screen flex-col bg-[#070B12] text-slate-100">
      <ScrollProgressBar />
      <Navbar />
      <main id="main-content" className="flex-1">
        <Hero />
        <ZelligeDivider />
        <TechStack />
        <ZelligeDivider />
        <Projects />
        <ZelligeDivider />
        <Experience />
        <ZelligeDivider />
        <Education />
      </main>
      <ZelligeDivider />
      <Footer />
    </div>
  );
}
