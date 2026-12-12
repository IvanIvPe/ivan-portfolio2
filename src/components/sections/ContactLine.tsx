import { TextLink } from "@/components/ui/TextLink";
import { site } from "@/lib/site";

export function ContactLine() {
  return (
    <ul className="flex flex-wrap gap-x-5 gap-y-2 font-mono text-sm [overflow-wrap:anywhere]">
      <li>
        <TextLink href={`mailto:${site.email}`}>{site.email}</TextLink>
      </li>
      <li>
        <TextLink href={site.github} external>
          GitHub
        </TextLink>
      </li>
      <li>
        <TextLink href={site.linkedin} external>
          LinkedIn
        </TextLink>
      </li>
      <li>
        <TextLink href={site.cvPath} download={site.cvFileName}>
          CV (PDF)
        </TextLink>
      </li>
    </ul>
  );
}
