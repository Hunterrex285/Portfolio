import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { HeroArtwork } from "@/components/graphics/hero-artwork";
import { hero, portfolioName } from "@/content/home";
import styles from "./hero.module.css";

export function Hero() {
  const [firstName, ...surname] = portfolioName.split(" ");

  return (
    <section aria-labelledby="home-title" className="bg-white text-foreground">
      <div
        className="mx-auto max-w-content px-4 sm:px-8 lg:px-12 grid items-center gap-x-6 gap-y-5 pt-8 pb-14 sm:grid-cols-12 sm:grid-rows-[1fr_auto_auto_auto_1fr] sm:gap-y-0 sm:pt-12 sm:pb-20 lg:min-h-[min(48rem,calc(100svh-5rem))] lg:pt-14 lg:pb-24"
      >
        <p className={`justify-self-start border-l-2 border-secondary pl-3 font-mono text-xs uppercase tracking-wider sm:col-span-7 sm:col-start-1 sm:row-start-2 sm:mb-6 sm:text-sm ${styles.intro}`}>
          {hero.role} / {hero.location}
        </p>
        <h1
          id="home-title"
          className={`relative z-10 min-w-0 font-display text-[clamp(2.4rem,10vw,5rem)] leading-[0.94] tracking-[-0.04em] uppercase sm:col-span-7 sm:col-start-1 sm:row-start-3 sm:text-[clamp(3.25rem,7.5vw,8rem)] ${styles.intro}`}
        >
          {firstName}
          <br />
          {surname.join(" ")}<span className="text-primary">.</span>
        </h1>
        <div className={`mx-auto w-full max-w-xl min-w-0 sm:col-span-5 sm:col-start-8 sm:row-span-5 sm:row-start-1 ${styles.intro} ${styles.artwork}`}>
          <HeroArtwork />
        </div>
        <div className={`relative z-10 min-w-0 sm:col-span-7 sm:col-start-1 sm:row-start-4 sm:pt-7 ${styles.intro}`}>
          <p className="text-[clamp(1.35rem,2.6vw,2.15rem)] leading-tight font-medium">
            {hero.tagline}
          </p>
          <p className="mt-3 max-w-md text-base leading-relaxed sm:text-lg">{hero.summary}</p>

          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href="/#projects"
              className="inline-flex min-h-11 items-center gap-3 border border-foreground bg-foreground px-4 font-mono text-sm text-background hover:bg-surface hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground motion-safe:transition-colors"
            >
              Explore Work <ArrowDownRight size={16} aria-hidden="true" />
            </Link>
            <a
              href={hero.resumeUrl}
              className="inline-flex min-h-11 items-center gap-3 border border-foreground px-4 font-mono text-sm hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground motion-safe:transition-colors"
            >
              Résumé <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
