"use client";

import { useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";

type Entry = { id: string; title: string };

export function TableOfContents({ entries }: { entries: readonly Entry[] }) {
  const [active, setActive] = useState<string | undefined>(entries[0]?.id);

  useEffect(() => {
    const sections = entries.map(({ id }) => document.getElementById(id)).filter((section) => section !== null);
    let frame: number | undefined;

    function update() {
      frame = undefined;
      const threshold = Math.max(32, window.innerHeight * 0.22);
      const atBottom = window.scrollY > 0 &&
        Math.ceil(window.scrollY + window.innerHeight) >= document.documentElement.scrollHeight;
      const current = atBottom
        ? sections.at(-1)
        : sections.findLast((section) => section.getBoundingClientRect().top <= threshold) ?? sections[0];
      setActive(current?.id);
    }

    function schedule() {
      frame ??= window.requestAnimationFrame(update);
    }

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("hashchange", schedule);
    const article = sections[0]?.parentElement;
    const observer = new ResizeObserver(schedule);
    if (article) observer.observe(article);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("hashchange", schedule);
      observer.disconnect();
      if (frame !== undefined) window.cancelAnimationFrame(frame);
    };
  }, [entries]);

  const links = (
    <ol role="list" className="space-y-1 border-l border-foreground/25">
      {entries.map(({ id, title }, index) => (
        <li key={id}>
          <a
            href={`#${id}`}
            aria-current={active === id ? "location" : undefined}
            className="relative -ml-px flex gap-3 border-l-2 border-transparent py-2 pr-1 pl-3 leading-relaxed hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 aria-[current=location]:border-primary aria-[current=location]:underline aria-[current=location]:underline-offset-4"
          >
            <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
            <span>{title}</span>
          </a>
        </li>
      ))}
    </ol>
  );

  return (
    <nav aria-label="Contents" className="col-span-full min-w-0 font-mono text-xs lg:sticky lg:top-6 lg:col-span-1">
      <div className="hidden lg:block">
        <p className="mb-4 uppercase tracking-widest">Contents</p>
        {links}
      </div>
      <details className="group border-y border-foreground/25 lg:hidden">
        <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 uppercase tracking-widest focus-visible:outline-2 [&::-webkit-details-marker]:hidden">
          Contents
          <ChevronDown aria-hidden="true" className="size-4 group-open:rotate-180" />
        </summary>
        <div className="pb-3">{links}</div>
      </details>
    </nav>
  );
}
