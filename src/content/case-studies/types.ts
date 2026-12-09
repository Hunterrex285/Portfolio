import type { ReactNode } from "react";

export type CaseStudyGroup = "experience" | "projects" | "research";

export type CaseStudyLink = {
  label: string;
  href: `https://${string}`;
};

export type Specification = { label: string; value: string };

export type CaseStudySection = {
  id: string;
  title: string;
  topic?: string;
  content: ReactNode;
};

export type CaseStudy = {
  group: CaseStudyGroup;
  slug: string;
  title: string;
  identifier?: string;
  category: string;
  company?: string;
  summary: string;
  specifications: readonly Specification[];
  links?: readonly CaseStudyLink[];
  sections: readonly CaseStudySection[];
};
