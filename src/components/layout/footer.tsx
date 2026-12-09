import { ArrowUpRight } from "lucide-react";
import { portfolioName } from "@/content/home";
import { getResumeHref, profileLinks } from "@/content/profile";

export function Footer() {
  const year = new Date().getUTCFullYear();
  const resumeHref = getResumeHref();
  const links = [
    ...profileLinks,
    ...(resumeHref ? [{ label: "Résumé", href: resumeHref }] : []),
  ];

  return (
    <footer className="bg-foreground text-background">
      <div className="mx-auto max-w-content px-5 sm:px-8 lg:px-12">
        {links.length > 0 && (
          <nav aria-label="Footer navigation" className="py-4">
            <p className="font-mono text-xs tracking-wide text-surface/85 [body:has(#contact)_&]:text-background">ELSEWHERE</p>
            <ul className="flex flex-wrap gap-x-5">
              {links.map(({ label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    className="inline-flex min-h-11 items-center gap-1.5 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4"
                  >
                    {label} <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}
        <div className="flex flex-wrap justify-between gap-x-6 gap-y-2 border-t border-surface/30 [body:has(#contact)_&]:border-background/20 py-5 font-mono text-xs uppercase text-surface/85 [body:has(#contact)_&]:text-background">
          <p>© {year} {portfolioName}</p>
          <p>Designed &amp; engineered by me</p>
        </div>
      </div>
    </footer>
  );
}
