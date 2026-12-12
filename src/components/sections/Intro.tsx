import { profile } from "@/content/profile";
import { site } from "@/lib/site";

import { ContactLine } from "./ContactLine";

export function Intro() {
  return (
    <div className="pt-16 pb-14 md:pt-24">
      <h1 className="font-mono text-xs font-medium tracking-[0.14em] text-muted uppercase">
        {site.name}
      </h1>
      <p className="mt-6 max-w-[680px] font-serif text-4xl leading-[1.12] text-ink md:text-5xl">
        {profile.headline}
      </p>
      <div className="mt-8 max-w-[680px] space-y-1 text-lg leading-relaxed text-muted">
        <p>{profile.currentRole}</p>
        <p>{profile.availability}</p>
      </div>
      <div className="mt-8">
        <ContactLine />
      </div>
    </div>
  );
}
