import type { Certification, Education, Language } from "./types";

const attendance = "Certificate of attendance";

export const certifications: Certification[] = [
  { name: "Introduction to subagents", issuer: "Anthropic", issued: "2026-07" },
  { name: "Introduction to agent skills", issuer: "Anthropic", issued: "2026-07" },
  { name: "Claude Code in Action", issuer: "Anthropic", issued: "2026-07" },
  { name: "Claude Code 101", issuer: "Anthropic", issued: "2026-07" },
  { name: "Claude 101", issuer: "Anthropic", issued: "2026-07" },
  {
    name: "OpenShift Administration I: Operating a Production Cluster (DO180)",
    issuer: "Red Hat",
    issued: "2024-01",
    note: attendance,
  },
  {
    name: "System Administration II (RH134)",
    issuer: "Red Hat",
    issued: "2024-01",
    note: attendance,
  },
  {
    name: "System Administration I (RH124)",
    issuer: "Red Hat",
    issued: "2024-01",
    note: attendance,
  },
  {
    name: "Certified Solution Designer, Rational Software Architect",
    issuer: "IBM",
    issued: "2022-11",
  },
];

export const education: Education[] = [
  {
    institution: "Singidunum University",
    qualification: "BSc Software and Information Engineering",
    startYear: 2021,
    endYear: 2025,
  },
  {
    institution: "Elektrotehnička škola „Nikola Tesla“ Niš",
    qualification: "High school diploma, Mechatronics, Robotics and Automation",
    startYear: 2017,
    endYear: 2021,
  },
];

export const languages: Language[] = [
  { name: "Serbian", level: "Native" },
  { name: "English", level: "Full professional" },
  { name: "French", level: "Elementary" },
];
