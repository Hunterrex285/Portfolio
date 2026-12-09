export type Experience = {
  slug: string;
  company: string;
  artworkLabel: string;
  artworkSrc: string;
  role: string;
  dates: string;
  contributions: readonly string[];
  technologies: readonly string[];
};

export const experiences: readonly Experience[] = [
  {
    slug: "sos42",
    company: "SOS42 — Edventureclub Media Technologies",
    artworkLabel: "SOS42",
    artworkSrc: "/images/experience/sos42.png",
    role: "Flutter Developer Intern",
    dates: "Apr 2026 – Aug 2026",
    contributions: [
      "End-to-end Flutter feature development.",
      "Asynchronous processing and task scheduling.",
      "Structured LLM outputs and retrieval pipelines.",
    ],
    technologies: ["Flutter", "FastAPI", "Celery", "Redis", "Qdrant"],
  },
  {
    slug: "heytheo",
    company: "HeyTheo",
    artworkLabel: "HeyTheo",
    artworkSrc: "/images/experience/heytheo.png",
    role: "Flutter Developer Intern",
    dates: "Nov 2025 – Jan 2026",
    contributions: [
      "Engineered a Markdown-to-PDF export engine supporting complex LLM-generated tables through widget flattening.",
      "Resolved 10+ critical frontend bugs within a Clean Architecture codebase.",
      "Integrated Firebase authentication, email verification and password recovery workflows.",
    ],
    technologies: ["Flutter", "Dart", "Firebase Auth", "Clean Architecture"],
  },
];
