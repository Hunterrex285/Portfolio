import { Figure } from "@/components/case-study/figure";
import { RetrievalArtwork } from "@/components/graphics/retrieval-artwork";
import { EngineeringCallout } from "@/components/case-study/technical-content";
import { research } from "@/content/research";
import type { CaseStudy } from "./types";

export const researchStudy: CaseStudy = {
  group: "research",
  slug: research.slug,
  title: research.title,
  category: research.status,
  summary: research.description,
  specifications: [
    { label: "Research domain", value: research.domain },
    { label: "Dataset", value: research.dataset },
    { label: "Research techniques", value: research.techniques.join(" · ") },
  ],
  sections: [
    {
      id: "research-question",
      title: "Research question.",
      topic: "Context",
      content: (
        <>
          <p>Can relationship-aware retrieval and iterative query expansion improve evidence retrieval for medical questions that draw on records spanning multiple encounters?</p>
          <Figure id="FIG_01" caption="Conceptual retrieval illustration" neutral>
            <div role="img" aria-label="Conceptual evidence retrieval schematic" className="mx-auto max-w-[400px] [&_svg]:border-0 [&_svg]:bg-transparent">
              <RetrievalArtwork />
            </div>
          </Figure>
        </>
      ),
    },
    {
      id: "methodology",
      title: "Proposed methodology.",
      topic: "Approach",
      content: <p>The manuscript investigates relationships across longitudinal records and iterative query expansion as approaches to finding relevant evidence. The experimental protocol is pending confirmation.</p>,
    },
    {
      id: "results-and-limitations",
      title: "Results and limitations.",
      topic: "Evaluation",
      content: (
        <>
          <p>Evaluation data, baselines, and quantitative results are pending confirmation.</p>
          <EngineeringCallout label="Open evaluation question" title="Relevance after query expansion" tone="tradeoff">
            <p>Does expanding the query retrieve more relevant evidence, and how much unrelated material does it introduce?</p>
          </EngineeringCallout>
        </>
      ),
    },
  ],
};
