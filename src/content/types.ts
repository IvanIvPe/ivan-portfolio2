type Month = "01" | "02" | "03" | "04" | "05" | "06" | "07" | "08" | "09" | "10" | "11" | "12";

export type YearMonth = `${number}-${Month}`;

export interface Role {
  title: string;
  employment: "Full-time" | "Internship" | "Freelance" | "Self-employed";
  start: YearMonth;
  end: YearMonth | null;
}

export interface ExperienceEntry {
  id: string;
  organization: string;
  location: string;
  workMode: "On-site" | "Remote" | "Hybrid";
  roles: Role[];
  summary: string;
  highlights: string[];
  stack: string[];
}

/** Client projects carry no url or image on purpose: they are under NDA. */
export interface ClientProject {
  id: string;
  name: string;
  description: string;
  role: string;
  stack: string[];
}

export interface Project {
  slug: string;
  name: string;
  year: number;
  summary: string;
  stack: string[];
  repoUrl: string | null;
  caseStudyHref: string | null;
  tier: "featured" | "selected" | "other";
}

export interface Certification {
  name: string;
  issuer: "Anthropic" | "Red Hat" | "IBM";
  issued: YearMonth;
  note?: string;
}

export interface Education {
  institution: string;
  qualification: string;
  startYear: number;
  endYear: number;
}

export interface Language {
  name: string;
  level: string;
}

export interface SkillGroup {
  label: string;
  items: string[];
}
