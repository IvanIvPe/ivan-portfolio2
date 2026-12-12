export const site = {
  name: "Ivan Pešić",
  url: "https://ivanpesic.net",
  email: "ivan@ivanpesic.net",
  github: "https://github.com/IvanIvPe",
  linkedin: "https://www.linkedin.com/in/pesicivan/",
  cvPath: "/cv.pdf",
  location: "Niš, Serbia",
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
