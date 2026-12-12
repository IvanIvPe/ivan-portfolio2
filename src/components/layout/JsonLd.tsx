import { site } from "@/lib/site";

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: site.url,
  email: `mailto:${site.email}`,
  jobTitle: "Frontend Developer",
  worksFor: { "@type": "Organization", name: "Boopro Technology" },
  address: { "@type": "PostalAddress", addressLocality: "Niš", addressCountry: "RS" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "Singidunum University" },
  sameAs: [site.github, site.linkedin],
};

export function JsonLd() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }}
    />
  );
}
