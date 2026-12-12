import { Section } from "@/components/ui/Section";
import { site } from "@/lib/site";

import { ContactLine } from "./ContactLine";

export function Contact() {
  return (
    <Section id="contact" label="Contact">
      <div className="max-w-[680px]">
        <p className="font-serif text-3xl leading-snug md:text-4xl">
          Hiring for a full-stack or AI engineering role? I would like to hear about it.
        </p>
        <p className="mt-4 text-muted">
          Email is the fastest way to reach me. Based in {site.location} (CET).
        </p>
        <div className="mt-8">
          <ContactLine />
        </div>
      </div>
    </Section>
  );
}
