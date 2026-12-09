import type { CaseStudySection } from "./types";

export const heytheo = {
  identifier: "EXP_002",
  category: "Professional experience",
  title: "HeyTheo.",
  summary: "Contributed to mobile feature development, document generation, authentication workflows and application architecture within an AI-powered conversational application.",
  technologyStack: "Flutter, Dart, Firebase Auth, Provider, GoRouter",
  sections: [
    {
      id: "overview",
      title: "Overview",
      content: (
        <p>During my internship at HeyTheo, I worked on developing and improving core features of a conversational AI application, focusing on document generation, authentication, maintainable architecture and application reliability.</p>
      ),
    },
    {
      id: "feature-development",
      title: "Feature Development",
      content: (
        <>
          <div className="space-y-4">
            <h3 className="text-2xl leading-tight font-medium">Chat-to-PDF Export</h3>
            <ul className="list-disc space-y-2 pl-5">
              <li>Developed functionality enabling users to export chat conversations as PDF documents.</li>
              <li>Engineered a Markdown-to-PDF rendering mechanism using widget flattening to support complex LLM-generated content, including tables.</li>
              <li>Addressed document layout and rendering challenges to improve export reliability.</li>
            </ul>
          </div>
          <div className="space-y-4">
            <h3 className="text-2xl leading-tight font-medium">Authentication Workflows</h3>
            <ul className="list-disc space-y-2 pl-5">
              <li>Implemented email verification and password reset workflows using Firebase Authentication.</li>
            </ul>
          </div>
        </>
      ),
    },
    {
      id: "application-architecture",
      title: "Application Architecture",
      content: (
        <ul className="list-disc space-y-2 pl-5">
          <li>Structured features following Clean Architecture principles to maintain separation of concerns.</li>
          <li>Used Provider for state management and reactive UI updates.</li>
          <li>Integrated GoRouter for application routing and navigation.</li>
        </ul>
      ),
    },
    {
      id: "application-reliability",
      title: "Application Reliability",
      content: (
        <ul className="list-disc space-y-2 pl-5">
          <li>Identified and resolved 10+ frontend bugs.</li>
          <li>Contributed to improving existing features, application stability and code maintainability.</li>
        </ul>
      ),
    },
  ] satisfies readonly CaseStudySection[],
};
