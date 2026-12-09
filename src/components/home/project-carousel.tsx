"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";

const edgeTolerance = 1;
const trackId = "project-catalogue";

export function ProjectCarousel({ heading, children }: { heading: ReactNode; children: ReactNode }) {
  const trackRef = useRef<HTMLUListElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ start: true, end: true });

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    function updateEdges() {
      if (!track) return;

      const range = track.scrollWidth - track.clientWidth;
      const start = track.scrollLeft <= edgeTolerance;
      const end = range - track.scrollLeft <= edgeTolerance;
      const progress = range > 0 ? Math.max(0, Math.min(1, track.scrollLeft / range)) : 1;
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${progress})`;
      setEdges((previous) => (
        previous.start === start && previous.end === end ? previous : { start, end }
      ));
    }

    const observer = new ResizeObserver(updateEdges);
    observer.observe(track);
    track.addEventListener("scroll", updateEdges, { passive: true });
    updateEdges();

    return () => {
      observer.disconnect();
      track.removeEventListener("scroll", updateEdges);
    };
  }, []);

  function scrollToCard(direction: "previous" | "next") {
    const track = trackRef.current;
    if (!track) return;

    const limit = track.scrollWidth - track.clientWidth;
    const positions = Array.from(track.children, (card) =>
      Math.min((card as HTMLElement).offsetLeft, limit),
    );
    const left = direction === "next"
      ? positions.find((position) => position > track.scrollLeft + edgeTolerance) ?? limit
      : positions.findLast((position) => position < track.scrollLeft - edgeTolerance) ?? 0;

    track.scrollTo({ left });
  }

  const controlClassName =
    "grid size-11 place-items-center border border-background bg-transparent text-background enabled:hover:bg-background enabled:hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-40";

  return (
    <>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        {heading}
        <div className="flex gap-2" role="group" aria-label="Project catalogue controls">
          <button
            type="button"
            aria-label="Previous projects"
            aria-controls={trackId}
            disabled={edges.start}
            onClick={() => scrollToCard("previous")}
            className={controlClassName}
          >
            <ArrowLeft size={18} aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label="Next projects"
            aria-controls={trackId}
            disabled={edges.end}
            onClick={() => scrollToCard("next")}
            className={controlClassName}
          >
            <ArrowRight size={18} aria-hidden="true" />
          </button>
        </div>
      </div>
      <ul
        id={trackId}
        ref={trackRef}
        aria-label="Selected projects"
        className="relative grid auto-cols-[87%] grid-flow-col gap-4 overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden snap-x snap-mandatory motion-safe:scroll-smooth sm:auto-cols-[58%] lg:auto-cols-[39%]"
      >
        {children}
      </ul>
      <div aria-hidden="true" className="mt-4 h-px bg-background/20">
        <div ref={progressRef} className="h-full origin-left bg-primary" style={{ transform: "scaleX(0)" }} />
      </div>
    </>
  );
}
