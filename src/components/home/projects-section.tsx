import { projects } from "@/content/projects";
import { ProjectCard } from "./project-card";
import { ProjectCarousel } from "./project-carousel";

export function ProjectsSection() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="bg-foreground text-background">
      <div className="mx-auto max-w-content px-4 sm:px-8 lg:px-12 min-w-0 py-10 sm:py-14">
        <ProjectCarousel heading={
          <div>
            <p className="mb-3 w-fit border-l-2 border-primary py-1 pr-2 pl-2 font-mono text-xs">02 / ENGINEERING PROJECTS</p>
            <h2 id="projects-title" className="font-display text-3xl uppercase sm:text-4xl">Selected work.</h2>
          </div>
        }>
          {projects.map((project) => (
            <li key={project.slug} className="min-w-0 snap-start"><ProjectCard project={project} /></li>
          ))}
        </ProjectCarousel>
      </div>
    </section>
  );
}
