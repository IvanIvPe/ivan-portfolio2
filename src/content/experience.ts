import type { ExperienceEntry } from "./types";

export const experience: ExperienceEntry[] = [
  {
    id: "boopro",
    organization: "Boopro Technology",
    location: "Serbia",
    workMode: "On-site",
    roles: [
      { title: "Frontend Developer", employment: "Full-time", start: "2026-04", end: null },
      { title: "Frontend Developer", employment: "Internship", start: "2025-11", end: "2026-04" },
    ],
    summary:
      "Frontend development of web platforms for trucking and logistics clients in the US and Europe. Started as an intern and moved to a full-time role after six months.",
    highlights: [
      "Built the complete frontend of a fleet maintenance system for trucks and trailers together with one other frontend developer, sharing work across all modules.",
      "Built the load cost and tour cost calculators for a logistics company's transport management system.",
      "Integrated various APIs into the frontend.",
      "Delivered smaller features and bug fixes on client codebases.",
    ],
    stack: ["React", "Next.js", "TypeScript"],
  },
  {
    id: "freelance",
    organization: "Freelance Web Developer",
    location: "Remote",
    workMode: "Remote",
    roles: [{ title: "Web Developer", employment: "Freelance", start: "2025-04", end: "2025-10" }],
    summary: "Built websites for clients, from the first conversation to launch.",
    highlights: [
      "Built and launched websites for clients.",
      "Worked directly with clients to turn requirements into page structure, design and content.",
      "Delivered changes and updates based on client feedback.",
    ],
    stack: ["HTML", "CSS", "JavaScript"],
  },
  {
    id: "game-dev",
    organization: "Independent Game Developer",
    location: "Remote",
    workMode: "Remote",
    roles: [
      { title: "Game Developer", employment: "Self-employed", start: "2024-05", end: "2025-04" },
    ],
    summary: "Built small games on my own, from first idea to a playable game.",
    highlights: [
      "Built mini games for mobile devices.",
      "Created Roblox games in Roblox Studio.",
      "Handled every part myself: game design, UI, game logic and testing.",
    ],
    stack: ["Roblox Studio", "Mobile games"],
  },
];
