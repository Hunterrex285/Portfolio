import { MobileNavigation } from "./mobile-navigation";
import { homeSections, portfolioName } from "@/content/home";

export function SiteHeader({ detail = false }: { detail?: boolean }) {
  return (
    <header className={detail ? "bg-background text-foreground" : "bg-white text-foreground"}>
      <div className={detail ? "mx-auto max-w-content px-5 sm:px-8 lg:px-12" : "mx-auto max-w-content px-4 sm:px-8 lg:px-12"}>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:z-10 focus:bg-background focus:px-4 focus:py-2 focus:underline"
        >
          Skip to content
        </a>

        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3 border-b border-border py-4">
          <a href={detail ? "/" : "#top"} className="py-2 font-medium hover:underline">
            {portfolioName}
          </a>
          <nav aria-label={detail ? "Site navigation" : "Homepage navigation"} className="hidden sm:block">
            <ul className="flex flex-wrap gap-x-4 font-mono text-sm sm:gap-x-6">
              {homeSections.map(({ id, title }) => (
                <li key={id}>
                  <a href={`${detail ? "/" : ""}#${id}`} className="block py-3 hover:underline">
                    {title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <MobileNavigation detail={detail} />
        </div>
      </div>
    </header>
  );
}
