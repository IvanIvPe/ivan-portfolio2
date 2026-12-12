import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { TagList } from "@/components/ui/Tag";
import { TextLink } from "@/components/ui/TextLink";
import { fullseatCaseStudy as cs } from "@/content/fullseat";
import { sharedOpenGraph, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "FullSeat case study",
  description: cs.summary,
  alternates: { canonical: "/projects/fullseat" },
  openGraph: {
    ...sharedOpenGraph,
    url: "/projects/fullseat",
    title: "FullSeat case study",
    description: cs.summary,
    images: ["/opengraph-image"],
  },
  twitter: { card: "summary_large_image", images: ["/opengraph-image"] },
};

function Block({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-x-10 gap-y-3 border-t border-rule py-10 md:grid-cols-[10rem_1fr]">
      <h2 className="font-mono text-xs font-medium tracking-[0.14em] text-muted uppercase md:pt-1">
        {label}
      </h2>
      <div className="max-w-[680px] min-w-0">{children}</div>
    </section>
  );
}

export default function FullSeatPage() {
  return (
    <article className="mx-auto max-w-[880px] px-5 pb-16">
      <div className="pt-12 pb-12 md:pt-16">
        <p className="text-sm">
          <Link href="/#projects" className="text-muted hover:text-ink">
            <span aria-hidden="true">← </span>Back to projects
          </Link>
        </p>
        <p className="mt-10 font-mono text-xs tracking-[0.14em] text-muted uppercase">
          Case study · Personal project · 2026
        </p>
        <h1 className="mt-3 font-serif text-5xl font-medium md:text-6xl">{cs.title}</h1>
        <p className="mt-6 max-w-[680px] font-serif text-2xl leading-snug">{cs.summary}</p>
        <TagList items={cs.stack} />
      </div>

      <Block label="The problem">
        <p className="leading-relaxed">{cs.problem}</p>
      </Block>

      <Block label="What I built">
        <ul className="list-[square] space-y-2 pl-5 leading-relaxed marker:text-rule">
          {cs.whatIBuilt.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </Block>

      {cs.screenshots.length > 0 ? (
        <Block label="Screens">
          <div className="space-y-10">
            {cs.screenshots.map((shot) => (
              <figure key={shot.src}>
                <Image
                  src={shot.src}
                  alt={shot.alt}
                  width={shot.width}
                  height={shot.height}
                  sizes="(min-width: 880px) 680px, 100vw"
                  className="border border-rule"
                />
                <figcaption className="mt-2 font-mono text-xs text-muted">
                  {shot.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </Block>
      ) : null}

      <Block label="Engineering">
        <div className="space-y-7">
          {cs.engineering.map((item) => (
            <div key={item.heading}>
              <h3 className="font-serif text-xl font-medium">{item.heading}</h3>
              <p className="mt-2 leading-relaxed">{item.body}</p>
            </div>
          ))}
        </div>
      </Block>

      <Block label="Code">
        <p className="leading-relaxed">
          {cs.codeNote} The repository is private for now.{" "}
          <TextLink href={`mailto:${site.email}?subject=FullSeat%20code`}>
            Ask me for access
          </TextLink>
          .
        </p>
      </Block>
    </article>
  );
}
