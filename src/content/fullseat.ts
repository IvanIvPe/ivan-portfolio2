export interface CaseStudyScreenshot {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
}

export const fullseatCaseStudy = {
  title: "FullSeat",
  summary:
    "A recruiting app (ATS/CRM) for recruiters who hire CDL truck drivers for carriers in the US.",
  problem:
    "Driver recruiters juggle carriers, open jobs and hundreds of drivers in spreadsheets and phone notes. Every job has its own requirements (CDL class, experience, equipment, hiring area), and the work is a long chain of follow-up calls. FullSeat puts that in one place and tells the recruiter who to call today.",
  whatIBuilt: [
    "Clients, jobs and drivers, each with a list, a detail page and a create flow.",
    "A pipeline that moves each driver through hiring stages for a job, with the stage history kept automatically.",
    "Driver-to-job matching against each job's requirements.",
    "A Today screen with the follow-ups due, message templates, and an activity log per driver.",
    "Passwordless sign-in with a 6-digit email code, optional Google sign-in, and an organization created automatically on sign-up.",
  ],
  engineering: [
    {
      heading: "Tenant isolation in the database",
      body: "Every business table carries an org_id with row-level security policies, and anonymous access is revoked. Each table has a database test proving that a user in one organization cannot read another organization's rows, so isolation is checked on every change instead of by eye.",
    },
    {
      heading: "Schema through migrations only",
      body: "The schema lives in versioned SQL migrations, and TypeScript types are generated from the local database. A reset rebuilds the whole database with seeded demo data in seconds.",
    },
    {
      heading: "Matching as small, pure rules",
      body: "SQL narrows candidates with coarse filters first (status, CDL class, hiring area), which also avoids the API's 1,000-row cap. Small TypeScript rules then evaluate the rest, each with its own unit tests, so a new requirement does not touch existing code.",
    },
    {
      heading: "Follow-ups as calendar days",
      body: "A follow-up is stored as a date, not a timestamp, and “today” is computed in the user's timezone. Recruiters think in days, and this removes a whole class of midnight and timezone bugs.",
    },
    {
      heading: "History from a trigger",
      body: "Pipeline stage history is written by a database trigger, so reports stay correct no matter which screen or job made the change.",
    },
  ],
  stack: [
    "Next.js (App Router)",
    "TypeScript",
    "Supabase",
    "PostgreSQL",
    "Row-level security",
    "Vitest",
    "pgTAP",
  ],
  screenshots: [] as CaseStudyScreenshot[],
  codeNote: "Code available on request.",
} as const;
