import type { ReactNode } from "react";

type EntryProps = {
  aside: ReactNode;
  title: ReactNode;
  children?: ReactNode;
};

export function Entry({ aside, title, children }: EntryProps) {
  return (
    <article className="grid gap-x-10 gap-y-2 md:grid-cols-[10rem_1fr]">
      <div className="font-mono text-xs leading-6 text-muted md:pt-0.5">{aside}</div>
      <div className="min-w-0">
        <h3 className="font-serif text-2xl leading-tight font-medium text-ink">{title}</h3>
        {children}
      </div>
    </article>
  );
}
