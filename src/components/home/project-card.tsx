import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { ProjectArtwork } from "@/components/graphics/project-artwork";
import type { Project } from "@/content/projects";

const artworkBackdrops: Record<string, string> = {
  medbay: "bg-primary",
  evently: "bg-secondary",
  "answer-sensei": "bg-surface",
};

export function ProjectCard({ project }: { project: Project }) {
  const { slug, identifier, artworkSrc, name, category, description, technologies, status } = project;
  const titleId = `project-${slug}-title`;

  return (
    <Link
      href={`/projects/${slug}`}
      aria-labelledby={titleId}
      className="group flex h-full flex-col border border-border bg-white text-foreground hover:border-foreground focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-foreground motion-safe:transition-colors"
    >
      <div className="flex flex-wrap justify-between gap-2 px-4 py-3 font-mono text-xs">
        <span>{identifier}</span>
        {status && <span>{status}</span>}
      </div>
      <div aria-hidden="true" className={`relative grid aspect-4/3 place-items-center overflow-hidden border-y border-border ${artworkBackdrops[slug] ?? "bg-surface"}`}>
        {artworkSrc ? (
          <Image
            src={artworkSrc}
            alt=""
            fill
            sizes="(min-width: 1440px) 525px, (min-width: 1024px) 39vw, (min-width: 640px) 58vw, 87vw"
            className="object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-[1.02] motion-safe:group-focus-visible:scale-[1.02]"
          />
        ) : (
          <ProjectArtwork slug={slug} />
        )}
      </div>
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <p className="font-mono text-xs">{category}</p>
        <div className="mt-2 flex items-start justify-between gap-2">
          <h3 id={titleId} className="text-2xl leading-tight font-medium">{name}</h3>
          <ArrowUpRight
            size={20}
            aria-hidden="true"
            className="mt-1 shrink-0 border-b-2 border-primary motion-safe:transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
          />
        </div>
        <p className="mt-3 leading-relaxed">{description}</p>
        <ul aria-label="Technologies" className="mt-auto flex flex-wrap gap-2 pt-5 font-mono text-xs">
          {technologies.map((technology) => (
            <li key={technology} className="border border-border px-2 py-1">{technology}</li>
          ))}
        </ul>
      </div>
    </Link>
  );
}
