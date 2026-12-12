import { describe, expect, it } from "vitest";

import { certifications } from "./credentials";
import { clientWork } from "./client-work";
import { experience } from "./experience";
import { projects } from "./projects";

describe("experience", () => {
  it("lists entries newest first", () => {
    expect(experience.map((e) => e.id)).toEqual(["boopro", "freelance", "game-dev"]);
  });

  it("records the Boopro internship and full-time role", () => {
    const boopro = experience[0];
    expect(boopro?.roles).toEqual([
      { title: "Frontend Developer", employment: "Full-time", start: "2026-04", end: null },
      { title: "Frontend Developer", employment: "Internship", start: "2025-11", end: "2026-04" },
    ]);
  });

  it("never claims a full-stack job title", () => {
    for (const entry of experience) {
      for (const role of entry.roles) {
        expect(role.title.toLowerCase()).not.toContain("full-stack");
      }
    }
  });
});

describe("client work", () => {
  it("has five projects", () => {
    expect(clientWork).toHaveLength(5);
  });

  it("contains no links, images or company names", () => {
    const serialized = JSON.stringify(clientWork);
    for (const banned of ["http", "Boopro", ".png", ".jpg"]) {
      expect(serialized).not.toContain(banned);
    }
  });
});

describe("projects", () => {
  it("features FullSeat only, with a case study and no repo link", () => {
    const featured = projects.filter((p) => p.tier === "featured");
    expect(featured).toHaveLength(1);
    expect(featured[0]).toMatchObject({
      slug: "fullseat",
      repoUrl: null,
      caseStudyHref: "/projects/fullseat",
    });
  });

  it("links every other project to Ivan's GitHub", () => {
    for (const p of projects.filter((p) => p.tier !== "featured")) {
      expect(p.repoUrl).toMatch(/^https:\/\/github\.com\/IvanIvPe\//);
    }
  });
});

describe("certifications", () => {
  it("lists all nine", () => {
    expect(certifications).toHaveLength(9);
  });
});
