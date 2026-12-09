import { ArrowUpRight } from "lucide-react";
import { ConnectionArtwork } from "@/components/graphics/connection-artwork";
import { profile } from "@/content/profile";

export function ContactSection() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="bg-foreground text-background">
      <div className="mx-auto max-w-content px-5 pt-20 pb-8 sm:px-8 lg:px-12 lg:pt-24 lg:pb-12 xl:pt-28">
        <p className="border-b border-primary/45 pb-4 font-mono text-xs tracking-wide text-background">
          <span className="border-l-2 border-secondary pl-3">05 / ESTABLISH CONNECTION</span>
        </p>
        <div className="mt-8 grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="min-w-0 lg:col-span-8">
            <h2
              id="contact-title"
              className="font-display text-[clamp(1.75rem,8.3vw,7rem)] leading-[0.98] uppercase lg:text-[clamp(3.5rem,6.8vw,7rem)]"
            >
              Let&apos;s build
              <br />
              <span className="text-primary">something.</span>
            </h2>
            <p className="mt-6 max-w-md leading-relaxed sm:text-lg">
              Open to engineering opportunities and interesting collaborations.
            </p>
            <a
              href={`mailto:${profile.email}`}
              className="group mt-7 inline-flex min-h-12 items-center gap-2 border border-primary/70 px-4 font-mono text-sm uppercase hover:border-primary hover:bg-primary/20 focus-visible:border-primary focus-visible:bg-primary/20 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-background motion-safe:transition-colors"
            >
              Get in Touch
              <ArrowUpRight
                size={17}
                aria-hidden="true"
                className="shrink-0 motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5 motion-safe:group-focus-visible:translate-x-0.5 motion-safe:group-focus-visible:-translate-y-0.5"
              />
            </a>
          </div>
          <ConnectionArtwork />
        </div>
      </div>
    </section>
  );
}
