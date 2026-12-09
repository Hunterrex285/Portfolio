import type { ReactNode } from "react";
import { Figure } from "./figure";

export function ContentSection({ id, title, eyebrow, children }: {
  id: string; title: string; eyebrow?: string; children: ReactNode;
}) {
  return (
    <section id={id} tabIndex={-1} aria-labelledby={`${id}-heading`} className="border-t border-foreground/25 pt-6 first:border-t-0 first:pt-0 focus-visible:outline-2 focus-visible:outline-offset-4">
      {eyebrow && <p className="mb-3 font-mono text-xs uppercase tracking-wide">{eyebrow}</p>}
      <h2 id={`${id}-heading`} className="font-display text-[clamp(2rem,3vw,2.5rem)] leading-[1.1] tracking-tight [overflow-wrap:anywhere]">{title}</h2>
      <div className="mt-6 space-y-6 text-base leading-[1.7] sm:space-y-8 sm:text-lg">{children}</div>
    </section>
  );
}

export function ArchitectureDiagram({ id, caption, children }: {
  id: string; caption: string; children: ReactNode;
}) {
  return (
    <Figure id={id} caption={caption}>
      <div className="border border-foreground/25 bg-[linear-gradient(to_right,color-mix(in_srgb,var(--foreground)_8%,transparent)_1px,transparent_1px),linear-gradient(to_bottom,color-mix(in_srgb,var(--foreground)_8%,transparent)_1px,transparent_1px)] bg-size-[16px_16px] p-4 sm:p-6 [&_img]:max-w-full [&_svg]:max-w-full">
        {children}
      </div>
    </Figure>
  );
}

export function TechnicalTable({ caption, columns, rows }: {
  caption?: string; columns: readonly string[]; rows: readonly (readonly string[])[];
}) {
  return (
    <div tabIndex={0} role="region" aria-label={caption ?? "Technical table"} className="overflow-x-auto focus-visible:outline-2 focus-visible:outline-offset-2">
      <table className="w-full border-collapse text-left text-sm">
        {caption && <caption className="pb-3 text-left font-mono text-xs uppercase">{caption}</caption>}
        <thead className="border-y border-foreground/35 font-mono">
          <tr>{columns.map((column) => <th key={column} scope="col" className="px-3 py-3 font-normal">{column}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map(([label, ...values]) => (
            <tr key={label} className="border-b border-foreground/25">
              <th scope="row" className="px-3 py-3 align-top font-medium">{label}</th>
              {values.map((value, index) => <td key={index} className="px-3 py-3 align-top">{value}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function EngineeringCallout({ label, title, tone = "decision", children }: {
  label: string; title: string; tone?: "decision" | "tradeoff"; children: ReactNode;
}) {
  return (
    <aside className={`border-l-2 pl-4 sm:pl-6 ${tone === "tradeoff" ? "border-secondary" : "border-primary"}`}>
      <p className="mb-2 font-mono text-xs uppercase tracking-wide">{label}</p>
      <h3 className="mb-2 text-2xl leading-tight font-medium">{title}</h3>
      <div>{children}</div>
    </aside>
  );
}
