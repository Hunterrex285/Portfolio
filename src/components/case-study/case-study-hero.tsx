import { ArrowUpRight } from "lucide-react";
import type { CaseStudy, Specification } from "@/content/case-studies/types";

function SpecificationTable({ specifications }: { specifications: readonly Specification[] }) {
  return (
    <table className="w-full border-collapse border border-foreground/35 text-left text-sm">
      <caption className="pb-3 text-left font-mono text-xs uppercase tracking-widest">Specifications</caption>
      <tbody>
        {specifications.map(({ label, value }) => (
          <tr key={label} className="border-b border-foreground/25">
            <th scope="row" className="w-[42%] px-3 py-3 align-top font-mono text-xs leading-relaxed font-normal uppercase xl:px-4">{label}</th>
            <td className="px-3 py-3 align-top leading-relaxed [overflow-wrap:anywhere] xl:px-4">{value}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function CaseStudyHero({ study }: { study: CaseStudy }) {
  return (
    <header className="grid grid-cols-4 items-center gap-x-6 gap-y-8 pt-5 pb-10 md:grid-cols-8 md:pt-6 md:pb-14 lg:grid-cols-12 lg:gap-x-8 lg:pb-16">
      <div className="col-span-full min-w-0 lg:col-span-8">
        <p className="mb-5 font-mono text-xs leading-relaxed tracking-wide uppercase">
          {[study.identifier, study.category].filter(Boolean).join(" / ")}
        </p>
        <h1 className={`font-display leading-[1.02] tracking-tight [overflow-wrap:anywhere] ${study.group === "research"
          ? "max-w-4xl text-[clamp(2rem,4.1vw,4.25rem)]"
          : "text-[clamp(2.75rem,8vw,7rem)] uppercase"}`}>
          {study.title}
        </h1>
        {study.company && <p className="mt-4 text-lg font-medium">{study.company}</p>}
        <p className="mt-5 max-w-prose text-lg leading-relaxed lg:mt-7 lg:text-[1.375rem]">{study.summary}</p>
        {study.links && study.links.length > 0 && (
          <ul className="mt-5 flex flex-wrap gap-x-6 font-mono text-xs uppercase">
            {study.links.map(({ href, label }) => (
              <li key={href}>
                <a href={href} className="inline-flex min-h-11 items-center gap-2 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2">
                  {label} <ArrowUpRight aria-hidden="true" className="size-4" />
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
      <div className="col-span-full min-w-0 md:col-span-5 lg:col-span-4">
        <SpecificationTable specifications={study.specifications} />
      </div>
    </header>
  );
}
