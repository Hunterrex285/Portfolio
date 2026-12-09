import { Figure } from "@/components/case-study/figure";
import type { CaseStudySection } from "./types";

export const evently = [
  {
    id: "overview",
    title: "Product overview.",
    topic: "Context",
    content: (
      <>
        <p>Evently is a campus community and events platform for college students, built with Flutter and Firebase.</p>
        <Figure id="FIG_01" caption="Product visual pending" neutral>
          <p className="border border-foreground/25 p-4 text-center font-mono text-xs leading-relaxed uppercase">Temporary visual placeholder</p>
        </Figure>
      </>
    ),
  },
  {
    id: "implementation",
    title: "End-to-end development.",
    topic: "Implementation",
    content: <p>A detailed student workflow, its corresponding Firebase data flow, and implementation outcomes are pending confirmation.</p>,
  },
] satisfies readonly CaseStudySection[];
