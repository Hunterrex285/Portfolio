import { experiences } from "@/content/experience";
import { projects } from "@/content/projects";
import { answerSensei } from "./answer-sensei";
import { evently } from "./evently";
import { heytheo } from "./heytheo";
import { medbay } from "./medbay";
import { researchStudy } from "./relationship-aware-retrieval";
import { sos42 } from "./sos42";
import type { CaseStudy, CaseStudyGroup, CaseStudySection } from "./types";

const projectArticles: Record<string, readonly CaseStudySection[]> = {
  medbay,
  evently,
  "answer-sensei": answerSensei,
};

type ExperienceArticle = Pick<CaseStudy, "summary" | "sections">
  & Partial<Pick<CaseStudy, "title" | "identifier" | "category" | "company">>
  & { technologyStack?: string };

const experienceArticles: Record<string, ExperienceArticle> = {
  sos42,
  heytheo,
};

const projectStudies = projects.map((project): CaseStudy => {
  const sections = projectArticles[project.slug];
  if (!sections) throw new Error(`Missing project case study for ${project.slug}`);

  return {
    group: "projects",
    slug: project.slug,
    title: project.name,
    identifier: project.identifier,
    category: project.category,
    summary: project.description,
    specifications: [
      { label: "Project type", value: project.category },
      { label: "Platform", value: project.platform ?? "Pending confirmation" },
      { label: "Technology stack", value: project.technologies.join(" · ") },
    ],
    sections,
  };
});

const experienceStudies = experiences.map((entry): CaseStudy => {
  const article = experienceArticles[entry.slug];
  if (!article) throw new Error(`Missing experience case study for ${entry.slug}`);
  const { technologyStack, ...detail } = article;

  return {
    title: entry.artworkLabel,
    category: `Professional experience / ${entry.company}`,
    ...detail,
    group: "experience",
    slug: entry.slug,
    specifications: [
      { label: "Role", value: entry.role },
      { label: "Duration", value: entry.dates },
      { label: "Technology stack", value: technologyStack ?? entry.technologies.join(" · ") },
    ],
  };
});

const studies = [...experienceStudies, ...projectStudies, researchStudy];

export function studyParams(group: CaseStudyGroup) {
  return studies.filter((study) => study.group === group).map(({ slug }) => ({ slug }));
}

export function findStudy(group: CaseStudyGroup, slug: string) {
  return studies.find((study) => study.group === group && study.slug === slug);
}
