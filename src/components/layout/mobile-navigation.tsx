"use client";

import { Menu, X } from "lucide-react";
import { useRef, useState } from "react";
import { homeSections } from "@/content/home";

export function MobileNavigation({ detail = false }: { detail?: boolean }) {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);

  return (
    <div
      className="relative sm:hidden"
      onKeyDown={(event) => {
        if (event.key !== "Escape" || !open) return;
        event.preventDefault();
        setOpen(false);
        triggerRef.current?.focus();
      }}
    >
      <button
        ref={triggerRef}
        type="button"
        aria-label={open ? "Close navigation" : "Open navigation"}
        aria-expanded={open}
        aria-controls="mobile-navigation"
        onClick={() => setOpen(!open)}
        className="grid size-11 place-items-center border border-border focus-visible:outline-2 focus-visible:outline-offset-2"
      >
        {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
      </button>
      <nav
        id="mobile-navigation"
        aria-label={detail ? "Site navigation" : "Homepage navigation"}
        hidden={!open}
        className="absolute top-full right-0 z-20 mt-2 w-48 border border-border bg-background font-mono text-sm"
      >
        <ul>
          {homeSections.map(({ id, title }) => (
            <li key={id}>
              <a
                href={`${detail ? "/" : ""}#${id}`}
                onClick={() => setOpen(false)}
                className="flex min-h-11 items-center px-4 hover:bg-surface focus-visible:outline-2 focus-visible:-outline-offset-2"
              >
                {title}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
