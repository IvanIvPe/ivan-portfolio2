import type { ReactNode } from "react";

type SectionProps = {
  id: string;
  label: string;
  children: ReactNode;
};

export function Section({ id, label, children }: SectionProps) {
  const labelId = `${id}-label`;
  return (
    <section id={id} aria-labelledby={labelId} className="border-t border-rule py-14">
      <h2
        id={labelId}
        className="mb-10 font-mono text-xs font-medium tracking-[0.14em] text-muted uppercase"
      >
        {label}
      </h2>
      <div className="flex flex-col gap-12">{children}</div>
    </section>
  );
}
