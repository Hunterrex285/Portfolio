export type Project = {
  slug: string;
  identifier: string;
  artworkLabel: string;
  artworkSrc?: string;
  platform?: string;
  name: string;
  category: string;
  description: string;
  technologies: readonly string[];
  status?: string;
};

export const projects: readonly Project[] = [
  {
    slug: "medbay",
    identifier: "PRJ-01",
    artworkLabel: "MB",
    artworkSrc: "/images/projects/medbay.webp",
    platform: "Mobile",
    name: "MedBay",
    category: "Mobile / Applied AI",
    description: "A conversational personal health management system.",
    technologies: ["Flutter", "FastAPI"],
    status: "In development",
  },
  {
    slug: "evently",
    identifier: "PRJ-02",
    artworkLabel: "EV",
    artworkSrc: "/images/projects/evently.webp",
    platform: "Mobile",
    name: "Evently",
    category: "Mobile Engineering",
    description: "A campus community and events platform for college students.",
    technologies: ["Flutter", "Firebase"],
  },
  {
    slug: "answer-sensei",
    identifier: "PRJ-03",
    artworkLabel: "AS",
    artworkSrc: "/images/projects/answer-sensei.webp",
    name: "Answer Sensei",
    category: "Multimodal AI",
    description: "A multimodal assessment extraction system that maps questions to handwritten answers.",
    technologies: ["React", "FastAPI", "Gemini"],
  },
];
