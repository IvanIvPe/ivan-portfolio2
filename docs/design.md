# ivanpesic.net — portfolio redesign

Date: 2026-12-11 · Status: approved

## 1. Intent

Ivan is looking for his next **full-stack (or AI engineering) role from January 2027**: remote,
hybrid, or on-site in Serbia, in Serbia or abroad. The site exists to get him interviews.

Two readers:

- **A recruiter** who spends 30 seconds. They must learn who Ivan is, what he does, that he has
  real client experience, when he is available, and how to reach him or download his CV.
- **A technical interviewer** who opens the GitHub repo. The repo itself is a work sample: clean
  Next.js / TypeScript code, readable structure, sensible commit history.

The current site (`ivan-portfolio`, live on ivanpesic.net) has two problems: it looks like a
generic AI-generated template (dark background, orange accent, "Available for collaboration" badge,
"4+ / 15+ / 10+" counters, typing hero), and it pitches freelance collaboration instead of a job,
leading with student projects while the real work experience is missing.

## 2. Goals, non-goals, anti-goals

**Goals**

- Lead with real experience at Boopro Technology (client work for US and EU companies).
- Show FullSeat as the main personal full-stack project.
- Make availability (January 2027, remote/hybrid/on-site Serbia) and contact obvious above the fold.
- A design that reads as human-made: an editorial, printed-CV feel.
- Fast, accessible, works well on a phone.
- A repo a hiring engineer would be happy to read.

**Non-goals (v1)**

- Blog, CMS, contact form, analytics, Serbian translation, project pages for anything except FullSeat.

**Anti-goals: the site fails if**

- It looks AI-generated: dark + neon, purple/blue gradients, glass cards, icon-card grids,
  "Hi, I'm", typing or rotating headlines, inflated counters, heavy scroll animations.
- It overstates anything. The job title on the site is **Frontend Developer** (as on LinkedIn);
  full-stack is shown through personal projects, not claimed as a title.
- It exposes client details: no client names, screenshots, or links for Boopro projects.
- Any commit or file credits an AI tool. Commits are authored by Ivan's GitHub identity only.

## 3. Approaches considered

| Approach                            | Trade-off                                                                                                                        | Decision            |
| ----------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- | ------------------- |
| **Next.js + TypeScript + Tailwind** | Same stack Ivan uses at work and is hiring for; the repo doubles as a code sample. Slightly heavier than needed for a text site. | **Chosen** by Ivan. |
| Astro + MDX                         | Lightest and fastest for a text site; Ivan knows it. Does not show React/Next skills.                                            | Rejected.           |
| Plain HTML/CSS                      | Shows nothing of what he sells; harder to maintain.                                                                              | Rejected.           |

## 4. Content

Source: Ivan's LinkedIn profile (read 2026-12-11) and his GitHub. All copy in English.

### 4.1 Intro (above the fold)

- Name: Ivan Pešić.
- One-line positioning, from his LinkedIn About: full-stack engineer who builds web apps and brings
  AI into real products.
- Current role: Frontend Developer at Boopro Technology, Niš, Serbia.
- Availability line: open to a full-stack or AI engineering role from January 2027; remote, hybrid,
  or on-site in Serbia.
- Links: email (ivan@ivanpesic.net), GitHub (IvanIvPe), LinkedIn (pesicivan), CV (PDF).

### 4.2 Experience

1. **Boopro Technology**, Serbia, on-site. One entry, two steps:
   - Frontend Developer, full-time, Apr 2026 – present.
   - Frontend Developer intern, Nov 2025 – Apr 2026; moved to full-time after 6 months.
   - Bullets (from LinkedIn): built the complete frontend of a fleet maintenance system with one
     other frontend developer; built the load cost and tour cost calculators for a logistics TMS;
     integrated APIs; delivered features and bug fixes on client codebases.
   - Stack: React, Next.js, TypeScript.
2. **Freelance Web Developer**, remote, Apr 2025 – Oct 2025. Built and launched client websites,
   gathered requirements directly from clients, iterated on feedback.
3. **Independent Game Developer**, remote, May 2024 – Apr 2025. Mobile mini games and Roblox games;
   handled design, UI, logic, and testing alone.

### 4.3 Client work at Boopro (description + role only)

No client names, no screenshots, no links.

| Project                     | What it is                                                                                                         | Ivan's role                                                        |
| --------------------------- | ------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------ |
| Fleet maintenance platform  | Truck/trailer maintenance for a US trucking company: PM scheduling, DOT inspections, work orders, parts and costs. | Built the complete frontend with one other developer, all modules. |
| Transport management system | TMS for a European logistics company.                                                                              | Built load cost and tour cost calculators; features and fixes.     |
| Online booking platform     | Bilingual (SR/EN) platform to find and book salons, restaurants, services by location; business sign-up flow.      | Frontend, shared with the team.                                    |
| Software company website    | Agency site: services, industries, case studies, consultation booking.                                             | Frontend, shared with the team.                                    |
| Coworking space website     | Membership plans, workspaces, community events.                                                                    | Frontend, shared with the team.                                    |

All: React / Next.js / TypeScript.

### 4.4 Personal projects

**Featured: FullSeat** (own page, `/projects/fullseat`)

- Driver recruiting ATS/CRM for CDL driver recruiters. Next.js (App Router) + Supabase.
- Engineering points worth telling: multi-tenant Postgres where every business table has `org_id`
  and row-level security, with database tests proving one organization cannot read another's rows;
  schema changes only through migrations with generated TypeScript types; passwordless sign-in with
  a 6-digit email code (optional Google sign-in); service-role key confined to cron/webhooks;
  timestamps in UTC shown in the user's timezone; Vitest unit tests.
- Screenshots: 2–3, taken from a local run with the seeded demo data (fictional clients, jobs,
  drivers).
- The GitHub repo is **private**. The page says "Code available on request" until Ivan makes it
  public; then it gets a repo link.

**Selected (short entries with GitHub links)**

- Car Store + Rasa chatbot: Angular/TypeScript app with a custom Python (Rasa) chatbot in the
  frontend. Shows AI.
- Watch Shop: Vue frontend + separate TypeScript/Node.js backend. Shows full-stack.
- SpaceX Explorer: Next.js app on the public SpaceX API.

**Also built** (one compact list, link to GitHub profile): clothing store (Angular + Tailwind),
plant management system (PHP), pet store (Python), two Android contact apps (SQL vs NoSQL), chess
game, React practice apps.

### 4.5 How I work with AI

Short paragraph, from LinkedIn: uses AI coding agents (Claude Code) daily; five Anthropic
certifications including agent skills and subagents. Supports the AI/forward-deployed direction
without being the headline.

### 4.6 Certifications, education, languages

- Anthropic (Jul 2026): Claude 101, Claude Code 101, Claude Code in Action, Introduction to agent
  skills, Introduction to subagents.
- Red Hat (Jan 2024): RH124, RH134, DO180 OpenShift Administration I (certificates of attendance).
- IBM (Nov 2022): Certified Solution Designer, Rational Software Architect.
- BSc Software and Information Engineering, Singidunum University, 2021–2025.
- High school: Elektrotehnička škola "Nikola Tesla" Niš, Mechatronics, Robotics and Automation,
  2017–2021.
- Languages: Serbian (native), English (full professional), French (elementary).

### 4.7 Skills

Grouped plainly, no logos or progress bars:
Frontend: React, Next.js, TypeScript, JavaScript, Tailwind CSS, Angular, Vue.
Backend & data: Node.js, Express, Supabase/PostgreSQL, MySQL, MongoDB, Python, PHP, Java.
Tools: Git, Docker, Claude Code, Vitest, Playwright.

### 4.8 Contact

Email, GitHub, LinkedIn, CV. Location: Niš, Serbia (CET). No form.

## 5. Design

Direction: **"a well-set document"**, like a printed CV or a magazine article, not a startup landing page.

- **Colour (light):** paper `#F5F2EB` background, ink near-black `#1A1A17` text, muted text
  `#5E5B53`, hairline rules `#D9D4C7`. One accent, ink green `#2D5A3D`, used only for links and small
  details.
- **Colour (dark, "night paper"):** warm dark grey-brown background (around `#1C1A17`), paper-tone
  text, a lighter green accent that passes contrast. Follows the system setting, with a toggle.
- **Type:** headings in _Newsreader_ (serif); body in _IBM Plex Sans_; dates, stack tags and labels
  in _IBM Plex Mono_. Self-hosted through `next/font`.
- **Layout:** one narrow reading column (around 680px text) with a left margin column for dates
  and labels, like a CV. Sections separated by thin rules and small uppercase mono labels. On
  mobile the margin column folds above each entry.
- **Motion:** almost none. Link underline on hover, focus styles; respects `prefers-reduced-motion`.
- **Images:** no portrait in v1 (builder's call); the intro layout leaves room to add a small
  one later. FullSeat page has framed screenshots, taken from the local copy at
  `/home/ivan/Documents/Projects/fullseat` with seeded demo data.

Home page sketch:

```
Ivan Pešić                              Work  Projects  About  CV ↓
──────────────────────────────────────────────────────────────────
Full-stack engineer building web apps
and putting AI into real products.

Frontend Developer at Boopro Technology, Niš. Available for a new
role from January 2027: remote, hybrid or on-site in Serbia.
ivan@ivanpesic.net · GitHub · LinkedIn · CV (PDF)
──────────────────────────────────────────────────────────────────
EXPERIENCE
Apr 2026 –      Boopro Technology
present         Frontend Developer (intern from Nov 2025)
                …
──────────────────────────────────────────────────────────────────
CLIENT WORK · SELECTED PROJECTS · AI · CERTIFICATIONS · EDUCATION · CONTACT
```

## 6. Technical decisions

- **Stack:** Next.js 16 (App Router), React 19, TypeScript (strict), Tailwind CSS v4, pnpm, Node 22+.
- **Rendering:** fully static (every route prerendered at build time). No server runtime needed.
- **Content:** typed TypeScript data modules in `src/content/`, separate from components, so
  updating the CV means editing data, not markup.
- **Routes:** `/`, `/projects/fullseat`, `/cv.pdf` (static file), custom 404.
- **SEO:** per-page metadata, Open Graph image (generated, matches the design), `sitemap.xml`,
  `robots.txt`, JSON-LD `Person`.
- **Accessibility:** semantic landmarks, skip link, visible focus, WCAG AA contrast in both themes.
- **Quality gates:** ESLint, Prettier, `tsc --noEmit`, Playwright smoke tests plus axe
  accessibility checks. Lighthouse target 95+ in all categories on mobile.

### 6.1 Project structure

```
src/
  app/                    routes only: layout, page, projects/fullseat, not-found,
                          opengraph-image, sitemap, robots
  components/
    layout/               Header, Footer, ThemeToggle, SkipLink
    sections/             Intro, Experience, ClientWork, Projects, AiWork, Credentials, Contact
    ui/                   small primitives: Section, Entry, Tag, ExternalLink
  content/                profile, experience, client-work, projects, credentials (typed data)
  lib/                    site config, date formatting
  styles/globals.css      design tokens (colours, type scale, spacing) as CSS variables
public/                   cv.pdf, images/fullseat/*
tests/                    Playwright e2e + a11y
docs/                     this design, implementation plan
.github/                  CI workflow, pull request template
```

## 7. Repository and delivery

- Repo: `github.com/IvanIvPe/ivan-portfolio2` (public).
- Commits authored as Ivan's GitHub identity (`37301725+IvanIvPe@users.noreply.github.com`),
  no AI co-author lines, no AI tool mentions in commits, PRs, or docs.
- Conventional Commits (`feat:`, `fix:`, `chore:`, `docs:`, `test:`…), small and focused.
- Branches:
  - `main`: production. Changes arrive only through a PR from `development` that Ivan approves.
  - `development`: integration and testing, deployed as a Vercel preview.
  - `feat/*`, `fix/*`, `chore/*`: one per piece of work, merged into `development` via PR.
- The builder may push to, open, and merge its own PRs into `development` and work branches
  without asking. Anything into `main` waits for Ivan's explicit OK each time.
- Pushes use Ivan's local GitHub login (`IvanIvPe`); the repo-local git config already sets his
  noreply identity. Any tool default that adds AI co-author lines or "generated with" footers is
  overridden from the first commit.
- CI (GitHub Actions) on every PR: lint, format check, typecheck, build, Playwright tests.
- Hosting: a new Vercel project linked to this repo (Ivan connects it). Production deploys from
  `main`, previews from `development` and PRs. ivanpesic.net moves from the old project only when
  Ivan says so. The old repo and site stay untouched.

## 8. Open questions

- Does Ivan have a current CV PDF, or should one be produced from this content? (The CV link is in
  the header, intro and contact, so the site cannot ship without it.)
- Permission for the first commit on `main` (the repo is empty and needs one before anything can
  be pushed) and for enabling branch protection on `main`.

## 9. Left to the builder

Exact copy wording within the facts above, type scale and spacing values, component boundaries
inside the structure above, test cases, and how FullSeat screenshots are captured.
