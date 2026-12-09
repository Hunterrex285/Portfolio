import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SiteHeader } from "@/components/layout/site-header";
import type { CaseStudy } from "@/content/case-studies/types";
import { CaseStudyHero } from "./case-study-hero";
import { TableOfContents } from "./table-of-contents";
import { ContentSection } from "./technical-content";

export function CaseStudyLayout({ study }: { study: CaseStudy }) {
  const entries = study.sections.map(({ id, title }) => ({ id, title }));

  return (
    <div className="bg-background [--background:var(--color-white)]">
      <SiteHeader detail />
      <main id="main-content" tabIndex={-1} className="mx-auto max-w-content px-5 pb-16 sm:px-8 lg:px-12 lg:pb-24">
        <Link href={`/#${study.group}`} className="mt-3 inline-flex min-h-11 items-center gap-2 font-mono text-xs uppercase underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2">
          <ArrowLeft aria-hidden="true" className="size-4" />
          Back to {study.group}
        </Link>
        <CaseStudyHero study={study} />
        <div className="grid grid-cols-4 items-start gap-x-6 gap-y-8 border-t border-foreground/25 pt-8 md:grid-cols-8 lg:grid-cols-[minmax(13.75rem,16rem)_minmax(0,50rem)] lg:gap-x-12 lg:pt-12">
          <TableOfContents entries={entries} />
          <article aria-label={`${study.title} case study`} className="col-span-full min-w-0 space-y-10 lg:col-span-1 lg:space-y-14">
            {study.sections.map(({ id, title, topic, content }, index) => (
              <ContentSection key={id} id={id} title={title} eyebrow={topic && `${String(index + 1).padStart(2, "0")} / ${topic}`}>
                {content}
              </ContentSection>
            ))}
          </article>
        </div>
      </main>
    </div>
  );
}
