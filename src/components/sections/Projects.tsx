import Link from "next/link";

import { Entry } from "@/components/ui/Entry";
import { Section } from "@/components/ui/Section";
import { TagList } from "@/components/ui/Tag";
import { TextLink } from "@/components/ui/TextLink";
import { projects } from "@/content/projects";
import { site } from "@/lib/site";

const featured = projects.filter((p) => p.tier === "featured");
const selected = projects.filter((p) => p.tier === "selected");
const other = projects.filter((p) => p.tier === "other");
const otherYears = other.map((p) => p.year);
const firstYear = Math.min(...otherYears);
const lastYear = Math.max(...otherYears);
const otherRange = firstYear === lastYear ? `${firstYear}` : `${firstYear} – ${lastYear}`;

export function Projects() {
  return (
    <Section id="projects" label="Selected projects">
      {featured.map((project) => (
        <Entry
          key={project.slug}
          title={<span className="text-3xl">{project.name}</span>}
          aside={
            <>
              <span className="block">{project.year}</span>
              <span className="block">Personal project</span>
            </>
          }
        >
          <p className="mt-3 max-w-[680px] text-lg leading-relaxed">{project.summary}</p>
          <TagList items={project.stack} />
          {project.caseStudyHref ? (
            <p className="mt-5">
              <Link
                href={project.caseStudyHref}
                className="font-medium text-accent underline decoration-1 underline-offset-4 hover:text-ink"
              >
                Read the case study<span aria-hidden="true"> →</span>
              </Link>
            </p>
          ) : null}
        </Entry>
      ))}

      {selected.map((project) => (
        <Entry key={project.slug} title={project.name} aside={project.year}>
          <p className="mt-3 max-w-[680px] leading-relaxed">{project.summary}</p>
          <TagList items={project.stack} />
          {project.repoUrl ? (
            <p className="mt-4 text-sm">
              <TextLink href={project.repoUrl} external>
                Source on GitHub
              </TextLink>
            </p>
          ) : null}
        </Entry>
      ))}

      <Entry title="Also built" aside={otherRange}>
        <ul
          aria-label="Other projects"
          className="mt-4 max-w-[680px] divide-y divide-rule border-y border-rule"
        >
          {other.map((project) => (
            <li
              key={project.slug}
              className="flex flex-col gap-1 py-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
            >
              {project.repoUrl ? (
                <TextLink href={project.repoUrl} external>
                  {project.name}
                </TextLink>
              ) : (
                <span>{project.name}</span>
              )}
              <span className="font-mono text-xs text-muted">{project.stack.join(" · ")}</span>
            </li>
          ))}
        </ul>
        <p className="mt-5 text-sm">
          <TextLink href={site.github} external>
            All projects on GitHub<span aria-hidden="true"> →</span>
          </TextLink>
        </p>
      </Entry>
    </Section>
  );
}
