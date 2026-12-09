import { Figure } from "@/components/case-study/figure";
import { EngineeringCallout } from "@/components/case-study/technical-content";
import type { CaseStudySection } from "./types";

export const medbay = [
  {
    id: "overview",
    title: "Product overview.",
    topic: "Context",
    content: (
      <>
        <p>MedBay explores a conversational interface for personal health management. The project is in development.</p>
        <Figure id="FIG_01" caption="Product visual pending" neutral>
          <p className="border border-foreground/25 p-4 text-center font-mono text-xs leading-relaxed uppercase">Temporary visual placeholder</p>
        </Figure>
      </>
    ),
  },
  {
    id: "system-design",
    title: "System design.",
    topic: "Architecture",
    content: (
      <>
        <p>The implementation details for the Flutter client, FastAPI service, and agent workflow are pending confirmation.</p>
        <EngineeringCallout label="Open design question" title="Where should the client hand off to the API?">
          <p>The case study will document which interactions the client owns and where an agent would need more context or user confirmation.</p>
        </EngineeringCallout>
      </>
    ),
  },
  {
    id: "evaluation",
    title: "Results and learnings.",
    topic: "Evaluation",
    content: <p>Evaluation and outcomes are pending.</p>,
  },
] satisfies readonly CaseStudySection[];
