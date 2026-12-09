import Image, { type StaticImageData } from "next/image";
import dailyPlanPracticeTests from "../../../public/images/experience/sos42/daily-plan-practice-tests.jpeg";
import dailyPlanProgressTracker from "../../../public/images/experience/sos42/daily-plan-progress-tracker.jpeg";
import eventHostingRewards from "../../../public/images/experience/sos42/event-hosting-rewards.jpeg";
import eventHostingRules from "../../../public/images/experience/sos42/event-hosting-rules.jpeg";
import { Figure } from "@/components/case-study/figure";
import type { CaseStudySection } from "./types";

type Screenshot = { src: StaticImageData; alt: string };

function ScreenshotPair({ id, caption, screenshots }: {
  id: string;
  caption: string;
  screenshots: readonly [Screenshot, Screenshot];
}) {
  return (
    <Figure id={id} caption={caption}>
      <div className="grid gap-4 sm:grid-cols-2 sm:gap-6">
        {screenshots.map(({ src, alt }) => (
          <div key={src.src} className="grid min-w-0 place-items-center border border-border bg-surface/35 p-3 sm:p-4">
            <Image
              src={src}
              alt={alt}
              sizes="(min-width: 640px) 220px, (min-width: 320px) 255px, calc(100vw - 64px)"
              className="h-auto max-h-[560px] w-auto max-w-full object-contain sm:max-h-[480px]"
            />
          </div>
        ))}
      </div>
    </Figure>
  );
}

export const sos42 = {
  identifier: "EXP_001",
  category: "Professional experience",
  title: "SOS42.",
  company: "Edventureclub Media Technologies",
  summary: "Contributed to production mobile application development, data persistence optimization, asynchronous task infrastructure and structured LLM workflows.",
  technologyStack: "Flutter, FastAPI, SQLite, Celery, Redis, RedBeat, Pydantic",
  sections: [
    {
      id: "overview",
      title: "Overview",
      content: (
        <>
          <p>SOS42 is an AI-powered educational platform designed to help students manage their academic schedules, learning resources and study workflows.</p>
          <p>During my internship, I contributed to both mobile application development and backend engineering, working on production features, application performance, asynchronous task infrastructure and LLM-powered workflows.</p>
        </>
      ),
    },
    {
      id: "mobile-engineering",
      title: "Mobile Engineering",
      content: (
        <>
          <div className="space-y-4">
            <h3 className="text-2xl leading-tight font-medium">Daily Plan &amp; Data Persistence</h3>
            <ul className="list-disc space-y-2 pl-5">
              <li>Extended the Daily Plan feature across the UI, state management and API integration layers.</li>
              <li>Implemented API-based retrieval and local persistence of library data.</li>
              <li>Optimized data storage and rendering workflows to reduce latency and improve application responsiveness.</li>
            </ul>
            <ScreenshotPair
              id="FIG_01"
              caption="Daily Plan Interface"
              screenshots={[
                { src: dailyPlanPracticeTests, alt: "CA Foundation Accounting screen with a Study Plan button and an expanded practice-test list." },
                { src: dailyPlanProgressTracker, alt: "CA Foundation progress tracker showing overall progress, accuracy, and topic-wise performance." },
              ]}
            />
          </div>
          <div className="space-y-4">
            <h3 className="text-2xl leading-tight font-medium">Event Hosting &amp; Payments</h3>
            <ul className="list-disc space-y-2 pl-5">
              <li>Completed the implementation of the event hosting feature within the mobile application.</li>
              <li>Resolved bugs in the in-app purchase and payment infrastructure.</li>
              <li>Contributed to ongoing feature maintenance, debugging and application improvements.</li>
            </ul>
            <ScreenshotPair
              id="FIG_02"
              caption="Event Hosting Workflow"
              screenshots={[
                { src: eventHostingRules, alt: "Bulletin board event with the Rules tab open, a participant count, and a Start action." },
                { src: eventHostingRewards, alt: "Bulletin board event with the Rewards tab open, ranked prizes, and a Sign Up action." },
              ]}
            />
          </div>
          <p className="font-mono text-sm"><strong>Technologies:</strong> Flutter, Dart, Provider, SQLite, Firebase, REST APIs.</p>
        </>
      ),
    },
    {
      id: "backend-ai-engineering",
      title: "Backend & AI Engineering",
      content: (
        <>
          <div className="space-y-4">
            <h3 className="text-2xl leading-tight font-medium">Asynchronous Task Infrastructure</h3>
            <ul className="list-disc space-y-2 pl-5">
              <li>Developed an asynchronous Celery task tracking system using Redis.</li>
              <li>Integrated RedBeat for scheduled background task management.</li>
            </ul>
          </div>
          <div className="space-y-4">
            <h3 className="text-2xl leading-tight font-medium">Structured LLM Processing</h3>
            <ul className="list-disc space-y-2 pl-5">
              <li>Developed custom Pydantic-based input and output parsers for LLM workflows.</li>
              <li>Implemented template-driven parsing mechanisms to support structured and validated LLM responses.</li>
            </ul>
          </div>
          <p className="font-mono text-sm"><strong>Technologies:</strong> Python, FastAPI, Celery, Redis, RedBeat, Pydantic, LLMs.</p>
        </>
      ),
    },
  ] satisfies readonly CaseStudySection[],
};
