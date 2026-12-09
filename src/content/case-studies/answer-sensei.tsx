import { Figure } from "@/components/case-study/figure";
import { EngineeringCallout } from "@/components/case-study/technical-content";
import type { CaseStudySection } from "./types";

export const answerSensei = [
  {
    id: "extraction",
    title: "Question-to-answer extraction.",
    topic: "Context",
    content: (
      <>
        <p>Answer Sensei maps assessment questions to handwritten answers. The association preserves the question context for each extracted answer. Pipeline stages are pending confirmation.</p>
        <Figure id="FIG_01" caption="Product visual pending" neutral>
          <p className="border border-foreground/25 p-4 text-center font-mono text-xs leading-relaxed uppercase">Temporary visual placeholder</p>
        </Figure>
      </>
    ),
  },
  {
    id: "evaluation",
    title: "Evaluation questions.",
    topic: "Evaluation",
    content: (
      <EngineeringCallout label="Evaluation question" title="Extraction and association errors" tone="tradeoff">
        <p>How often is an answer extracted correctly but associated with the wrong question? Measuring these errors separately would help locate where the pipeline loses information.</p>
      </EngineeringCallout>
    ),
  },
] satisfies readonly CaseStudySection[];
