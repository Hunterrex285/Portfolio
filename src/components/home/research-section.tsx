import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { ResearchPoster } from "@/components/graphics/research-poster";
import { research } from "@/content/research";

export function ResearchSection() {
  return (
    <section id="research" aria-labelledby="research-title" className="group/research bg-white text-foreground">
      <div className="mx-auto max-w-content px-4 sm:px-8 lg:px-12 py-10 sm:py-14">
        <p className="mb-3 font-mono text-xs">03 / ACADEMIC EXPLORATION</p>
        <h2 id="research-title" className="font-display text-3xl uppercase sm:text-4xl">Research.</h2>

        <div className="mt-8 grid items-center gap-8 border-t border-foreground/15 pt-6 lg:grid-cols-12 lg:gap-10">
          <div className="min-w-0 lg:col-span-7">
            <p className="border-l-2 border-secondary pl-3 font-mono text-xs">{research.status}</p>
            <h3 className="mt-3 max-w-3xl text-[clamp(1.5rem,3vw,2.5rem)] leading-tight font-medium">
              {research.title}
            </h3>
            <p className="mt-4 max-w-xl leading-relaxed">{research.description}</p>
            <ul aria-label="Research categories" className="mt-5 flex flex-wrap gap-2 font-mono text-xs">
              {research.categories.map((category) => (
                <li key={category} className="border border-border px-2 py-1">{category}</li>
              ))}
            </ul>
            <Link
              href={`/research/${research.slug}`}
              className="mt-4 inline-flex min-h-11 items-center gap-2 font-mono text-sm underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4"
            >
              Explore Research <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>

          <figure className="min-w-0 max-w-xl lg:col-span-5">
            <ResearchPoster />
            <figcaption className="mt-2 border-b border-foreground/20 pb-3 font-mono text-xs">Conceptual retrieval schematic</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
