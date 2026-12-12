import type { SkillGroup } from "./types";

export const skills: SkillGroup[] = [
  {
    label: "Frontend",
    items: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "Angular", "Vue"],
  },
  {
    label: "Backend & data",
    items: [
      "Node.js",
      "Express",
      "Supabase",
      "PostgreSQL",
      "MySQL",
      "MongoDB",
      "Python",
      "PHP",
      "Java",
    ],
  },
  { label: "Tools", items: ["Git", "Docker", "Claude Code", "Vitest", "Playwright"] },
];
