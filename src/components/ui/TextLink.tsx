import type { ReactNode } from "react";

type TextLinkProps = {
  href: string;
  external?: boolean;
  download?: boolean;
  children: ReactNode;
};

export function TextLink({ href, external = false, download = false, children }: TextLinkProps) {
  return (
    <a
      href={href}
      download={download || undefined}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      className="text-accent underline decoration-1 underline-offset-4 hover:text-ink"
    >
      {children}
    </a>
  );
}
