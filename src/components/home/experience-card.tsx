import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { Experience } from "@/content/experience";

export function ExperienceCard({ experience }: { experience: Experience }) {
  const { company, artworkSrc, role, dates, contributions, technologies, slug } = experience;

  return (
    <article className="grid gap-6 py-7 sm:py-9 lg:grid-cols-12 lg:gap-10">
      <div className="relative aspect-4/3 overflow-hidden border border-border lg:col-span-4 lg:self-start">
        <Image
          src={artworkSrc}
          alt=""
          fill
          sizes="(min-width: 1440px) 420px, (min-width: 1024px) 33vw, 100vw"
          className="object-cover"
        />
      </div>
      <div className="min-w-0 lg:col-span-8">
        <h3 className="text-2xl leading-tight font-medium sm:text-3xl">{company}</h3>
        <div className="mt-3 flex flex-wrap justify-between gap-x-6 gap-y-1 font-mono text-sm">
          <p>{role}</p>
          <p>{dates}</p>
        </div>
        <ul className="mt-5 list-disc space-y-2 pl-5 leading-relaxed">
          {contributions.map((contribution) => <li key={contribution}>{contribution}</li>)}
        </ul>
        <ul aria-label="Technologies" className="mt-5 flex flex-wrap gap-2 font-mono text-xs">
          {technologies.map((technology) => (
            <li key={technology} className="border border-border px-2 py-1">{technology}</li>
          ))}
        </ul>
        <Link
          href={`/experience/${slug}`}
          aria-label={`View case study for ${company}`}
          className="mt-4 inline-flex min-h-11 items-center gap-2 font-mono text-sm underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4"
        >
          View case study <ArrowUpRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
