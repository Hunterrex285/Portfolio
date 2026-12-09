import Image from "next/image";
import type { ReactNode } from "react";

type Annotation = { x: number; y: number; label: string };

type FigureProps = {
  id: string;
  caption: string;
  children?: ReactNode;
  image?: { src: string; alt: string; width: number; height: number };
  annotations?: readonly Annotation[];
  neutral?: boolean;
  registrationMarks?: boolean;
};

export function Figure({
  id, caption, children, image, annotations, neutral, registrationMarks,
}: FigureProps) {
  return (
    <figure>
      <div className={`relative ${neutral ? "bg-surface/50" : ""}`}>
        {image ? (
          <Image
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            sizes="(min-width: 1024px) 800px, 100vw"
            className="h-auto w-full"
          />
        ) : children}
        {registrationMarks && (
          <span aria-hidden="true" className="pointer-events-none absolute inset-3 border-x border-foreground/15 before:absolute before:inset-x-0 before:top-0 before:border-t before:border-foreground/15 after:absolute after:inset-x-0 after:bottom-0 after:border-t after:border-foreground/15" />
        )}
        {annotations?.map(({ x, y, label }, index) => (
          <span
            key={label}
            aria-hidden="true"
            style={{ left: `${x}%`, top: `${y}%` }}
            className="absolute grid size-7 -translate-1/2 place-items-center border border-foreground bg-background font-mono text-xs"
          >
            {String(index + 1).padStart(2, "0")}
          </span>
        ))}
      </div>
      <figcaption className="mt-3 font-mono text-xs leading-relaxed">
        <p className="uppercase">{id} / {caption}</p>
        {annotations && annotations.length > 0 && (
          <ol className="mt-3 list-decimal space-y-1 border-t border-border pt-3 pl-6">
            {annotations.map(({ label }) => <li key={label}>{label}</li>)}
          </ol>
        )}
      </figcaption>
    </figure>
  );
}
