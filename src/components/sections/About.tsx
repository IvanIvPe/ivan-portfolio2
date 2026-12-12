import { Entry } from "@/components/ui/Entry";
import { Section } from "@/components/ui/Section";
import { certifications, education, languages } from "@/content/credentials";
import { profile } from "@/content/profile";
import { skills } from "@/content/skills";
import type { Certification } from "@/content/types";
import { formatMonth } from "@/lib/dates";

const issuers: Certification["issuer"][] = ["Anthropic", "Red Hat", "IBM"];

export function About() {
  return (
    <Section id="about" label="About">
      <Entry title="Background" aside="Niš, Serbia">
        <p className="mt-3 max-w-[680px] leading-relaxed">{profile.about}</p>
      </Entry>

      <Entry title="How I work with AI" aside="Daily practice">
        <p className="mt-3 max-w-[680px] leading-relaxed">{profile.aiWork}</p>
      </Entry>

      <Entry title="Skills" aside="Tools I use">
        <dl className="mt-4 max-w-[680px] space-y-3">
          {skills.map((group) => (
            <div key={group.label} className="grid gap-1 sm:grid-cols-[9rem_1fr] sm:gap-4">
              <dt className="text-sm font-medium">{group.label}</dt>
              <dd className="font-mono text-sm text-muted">{group.items.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </Entry>

      <Entry title="Certifications" aside="2022 – 2026">
        <ul aria-label="Certifications" className="mt-4 max-w-[680px] space-y-6">
          {issuers.map((issuer) => (
            <li key={issuer}>
              <h4 className="font-mono text-xs font-medium tracking-[0.14em] text-muted uppercase">
                {issuer}
              </h4>
              <ul className="mt-2 space-y-1.5">
                {certifications
                  .filter((c) => c.issuer === issuer)
                  .map((c) => (
                    <li
                      key={c.name}
                      className="flex flex-col sm:flex-row sm:justify-between sm:gap-6"
                    >
                      <span>
                        {c.name}
                        {c.note ? <span className="text-sm text-muted"> · {c.note}</span> : null}
                      </span>
                      <span className="shrink-0 font-mono text-xs text-muted sm:pt-1">
                        {formatMonth(c.issued)}
                      </span>
                    </li>
                  ))}
              </ul>
            </li>
          ))}
        </ul>
      </Entry>

      <Entry title="Education" aside="2017 – 2025">
        <ul className="mt-4 max-w-[680px] space-y-4">
          {education.map((e) => (
            <li key={e.institution}>
              <p className="font-medium">{e.qualification}</p>
              <p className="text-sm text-muted">
                {e.institution} · {e.startYear} – {e.endYear}
              </p>
            </li>
          ))}
        </ul>
      </Entry>

      <Entry title="Languages" aside="Spoken">
        <ul className="mt-4 flex max-w-[680px] flex-wrap gap-x-8 gap-y-2">
          {languages.map((l) => (
            <li key={l.name}>
              {l.name} <span className="text-sm text-muted">· {l.level}</span>
            </li>
          ))}
        </ul>
      </Entry>
    </Section>
  );
}
