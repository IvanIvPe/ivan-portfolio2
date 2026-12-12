import type { ClientProject } from "./types";

const stack = ["React", "Next.js", "TypeScript"];

export const clientWork: ClientProject[] = [
  {
    id: "fleet-maintenance",
    name: "Fleet maintenance platform",
    description:
      "Truck and trailer maintenance for a US trucking company: preventive maintenance scheduling, DOT inspection tracking, work orders, and parts and cost monitoring.",
    role: "Built the complete frontend together with one other developer, across all modules.",
    stack,
  },
  {
    id: "transport-management",
    name: "Transport management system",
    description: "Transport management system for a European logistics company.",
    role: "Built the load cost and tour cost calculators, plus smaller features and fixes.",
    stack,
  },
  {
    id: "online-booking",
    name: "Online booking platform",
    description:
      "Bilingual (Serbian/English) platform where customers find salons, restaurants and other service businesses by location and book appointments, with a separate sign-up flow for businesses.",
    role: "Frontend work, shared with the team.",
    stack,
  },
  {
    id: "agency-website",
    name: "Software company website",
    description:
      "Website for a software development agency: services, industries, case studies and a consultation booking form.",
    role: "Frontend work, shared with the team.",
    stack,
  },
  {
    id: "coworking-website",
    name: "Coworking space website",
    description: "Website presenting membership plans, workspaces and community events.",
    role: "Frontend work, shared with the team.",
    stack,
  },
];
