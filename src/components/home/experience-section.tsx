import { experiences } from "@/content/experience";
import { ExperienceCard } from "./experience-card";

export function ExperienceSection() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="border-y border-border bg-white text-foreground">
      <div className="mx-auto max-w-content px-4 py-10 sm:px-8 sm:py-14 lg:px-12">
        <p className="mb-3 font-mono text-xs">01 / PROFESSIONAL EXPERIENCE</p>
        <h2 id="experience-title" className="font-display text-3xl uppercase sm:text-4xl">Experience.</h2>
        <ul className="mt-5 divide-y divide-border">
          {experiences.map((experience) => (
            <li key={experience.slug}><ExperienceCard experience={experience} /></li>
          ))}
        </ul>
      </div>
    </section>
  );
}
