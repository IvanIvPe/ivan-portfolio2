import { Entry } from "@/components/ui/Entry";
import { Section } from "@/components/ui/Section";
import { TagList } from "@/components/ui/Tag";
import { clientWork } from "@/content/client-work";

export function ClientWork() {
  return (
    <Section id="client-work" label="Client work">
      <p className="-mt-4 max-w-[680px] text-sm leading-relaxed text-muted">
        Projects for clients in the US and Europe. Client names and screens stay private.
      </p>
      {clientWork.map((project) => (
        <Entry key={project.id} title={project.name} aside="Client project">
          <p className="mt-3 max-w-[680px] leading-relaxed">{project.description}</p>
          <p className="mt-2 max-w-[680px] text-sm leading-relaxed text-muted">
            <span className="font-medium text-ink">My role:</span> {project.role}
          </p>
          <TagList items={project.stack} />
        </Entry>
      ))}
    </Section>
  );
}
