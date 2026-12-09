import { AboutSection } from "@/components/home/about-section";
import { ContactSection } from "@/components/home/contact-section";
import { ExperienceSection } from "@/components/home/experience-section";
import { Hero } from "@/components/home/hero";
import { ProjectsSection } from "@/components/home/projects-section";
import { ResearchSection } from "@/components/home/research-section";
import { SiteHeader } from "@/components/layout/site-header";

export default function HomePage() {
  return (
    <>
      <SiteHeader />

      <main id="main-content" tabIndex={-1}>
        <Hero />
        <ExperienceSection />
        <ProjectsSection />
        <ResearchSection />
        <AboutSection />
        <ContactSection />
      </main>
    </>
  );
}
