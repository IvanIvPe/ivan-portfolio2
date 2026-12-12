import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-rule">
      <div className="mx-auto flex max-w-[880px] flex-col gap-2 px-5 py-8 font-mono text-xs text-muted sm:flex-row sm:justify-between">
        <p>
          © 2026 {site.name} · {site.location}
        </p>
        <p className="flex gap-4">
          <a href={`mailto:${site.email}`} className="hover:text-ink">
            Email
          </a>
          <a href={site.github} className="hover:text-ink" rel="noreferrer" target="_blank">
            GitHub
          </a>
          <a href={site.linkedin} className="hover:text-ink" rel="noreferrer" target="_blank">
            LinkedIn
          </a>
        </p>
      </div>
    </footer>
  );
}
