import { TagList } from "@/components/ui/Tag";
import { Entry } from "@/components/ui/Entry";
import { Section } from "@/components/ui/Section";
import { experience } from "@/content/experience";
import { formatRange } from "@/lib/dates";

export function Experience() {
  return (
    <Section id="experience" label="Experience">
      {experience.map((entry) => (
        <Entry
          key={entry.id}
          title={entry.organization}
          aside={
            <ul>
              {entry.roles.map((role) => (
                <li key={role.start}>{formatRange(role.start, role.end)}</li>
              ))}
            </ul>
          }
        >
          <ul className="mt-1 text-sm text-muted">
            {entry.roles.map((role) => (
              <li key={role.start}>
                {role.title} · {role.employment}
              </li>
            ))}
          </ul>
          <p className="mt-4 max-w-[680px] leading-relaxed">{entry.summary}</p>
          <ul className="mt-3 max-w-[680px] list-[square] space-y-1.5 pl-5 leading-relaxed marker:text-rule">
            {entry.highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
          <TagList items={entry.stack} />
        </Entry>
      ))}
    </Section>
  );
}
