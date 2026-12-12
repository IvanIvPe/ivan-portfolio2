export const site = {
  name: "Ivan Pešić",
  url: "https://ivanpesic.net",
  email: "ivan@ivanpesic.net",
  github: "https://github.com/IvanIvPe",
  linkedin: "https://www.linkedin.com/in/pesicivan/",
  cvPath: "/cv.pdf",
  cvFileName: "Ivan-Pesic-CV.pdf",
  location: "Niš, Serbia",
} as const;

/** Open Graph fields every page shares; Next.js replaces (does not merge) a parent's openGraph. */
export const sharedOpenGraph = {
  type: "website",
  siteName: site.name,
  locale: "en_US",
} as const;

export type NavItem = {
  label: "Work" | "Projects" | "About";
  href: "/#experience" | "/#projects" | "/#about";
};

export const navItems: NavItem[] = [
  { label: "Work", href: "/#experience" },
  { label: "Projects", href: "/#projects" },
  { label: "About", href: "/#about" },
];
