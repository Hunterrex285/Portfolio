export type ResearchEntry = {
  slug: string;
  title: string;
  description: string;
  categories: readonly string[];
  status: string;
  domain: string;
  dataset: string;
  techniques: readonly string[];
};

export const research: ResearchEntry = {
  slug: "relationship-aware-retrieval",
  title: "Relationship-Aware Multimodal Evidence Retrieval for Longitudinal Medical Question Answering using Large Language Models",
  description: "Investigating relationship-aware retrieval and iterative query expansion to improve evidence retrieval from longitudinal electronic health records using large language models.",
  categories: ["LLMs", "RAG", "Information Retrieval", "Multimodal AI"],
  status: "Research manuscript",
  domain: "Longitudinal medical question answering",
  dataset: "Longitudinal electronic health records. Dataset name pending.",
  techniques: ["Relationship-aware retrieval", "Iterative query expansion"],
};
