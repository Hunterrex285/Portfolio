import { existsSync } from "node:fs";
import { join } from "node:path";

type ProfileLink = {
  label: "GitHub" | "LinkedIn";
  href: string;
};

export const profile = {
  headline: "An engineer, a curious mind, and a creative at heart.",
  bio: [
    "I'm a computer science undergraduate at AKGEC with professional experience in mobile development, backend systems and applied AI.",
    "I enjoy understanding technology beyond its abstractions, experimenting with new ideas and building software that makes complex things simpler to use.",
    "Outside engineering, I enjoy photography, filmmaking, travelling, sports and music.",
  ],
  education: "B.Tech Computer Science and Engineering, Ajay Kumar Garg Engineering College, 2023–2027.",
  interests: "Photography, filmmaking, travel, sports and music.",
  achievements: [
    "GATE 2026 qualified.",
    "Photography and Media Club member.",
    "Top 10 in Dev Quest, Prometeo 2025.",
    "Top 3 in UXpert, Prometeo 2025.",
  ],
  email: "saumyalbaranwal@gmail.com",
};

export const profileLinks: readonly ProfileLink[] = [
  { label: "GitHub", href: "https://github.com/Hunterrex285" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/saumyal-baranwal-65b074226/" },
];

export function getResumeHref() {
  return existsSync(join(process.cwd(), "public", "resume.pdf")) ? "/resume.pdf" : undefined;
}
