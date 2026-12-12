import { expect, test } from "@playwright/test";

import { profile } from "../../src/content/profile";

test("intro shows positioning, availability and contacts", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByText(profile.headline)).toBeVisible();
  await expect(page.getByText(profile.currentRole)).toBeVisible();
  await expect(page.getByText(profile.availability)).toBeVisible();
  const main = page.getByRole("main");
  await expect(main.getByRole("link", { name: "ivan@ivanpesic.net" }).first()).toHaveAttribute(
    "href",
    "mailto:ivan@ivanpesic.net",
  );
  await expect(main.getByRole("link", { name: "GitHub", exact: true }).first()).toBeVisible();
  await expect(main.getByRole("link", { name: "LinkedIn", exact: true }).first()).toBeVisible();
  await expect(main.getByRole("link", { name: "CV (PDF)" }).first()).toHaveAttribute(
    "href",
    "/cv.pdf",
  );
});

test("experience lists Boopro first with current range", async ({ page }) => {
  await page.goto("/");
  const section = page.locator("#experience");
  await expect(section.getByRole("heading", { level: 3 })).toHaveText([
    "Boopro Technology",
    "Freelance Web Developer",
    "Independent Game Developer",
  ]);
  const boopro = section.locator("article").first();
  await expect(boopro).toContainText("Apr 2026 – present");
  await expect(boopro).toContainText("Nov 2025 – Apr 2026");
});

test("banned phrases are absent", async ({ page }) => {
  await page.goto("/");
  const text = await page.locator("body").innerText();
  for (const banned of [
    "Hi, I'm",
    "Hi, I’m",
    "Available for collaboration",
    "Full-Stack Developer",
  ]) {
    expect(text).not.toContain(banned);
  }
});

test("client work has five entries and no links or images", async ({ page }) => {
  await page.goto("/");
  const section = page.locator("#client-work");
  await expect(section.locator("article")).toHaveCount(5);
  await expect(section.locator("a")).toHaveCount(0);
  await expect(section.locator("img")).toHaveCount(0);
});

test("FullSeat is featured with case study link and no repo link", async ({ page }) => {
  await page.goto("/");
  const fullseat = page.locator("#projects article", { hasText: "FullSeat" });
  await expect(fullseat.getByRole("link", { name: "Read the case study" })).toHaveAttribute(
    "href",
    "/projects/fullseat",
  );
  await expect(fullseat.locator('a[href*="github.com"]')).toHaveCount(0);
});

test("selected projects link to GitHub", async ({ page }) => {
  await page.goto("/");
  for (const name of ["Car Store", "Watch Shop", "SpaceX Explorer"]) {
    const article = page.locator("#projects article", { hasText: name });
    await expect(article.locator('a[href^="https://github.com/IvanIvPe/"]')).toHaveCount(1);
  }
});

test("other projects render as a compact list", async ({ page }) => {
  await page.goto("/");
  const list = page.getByRole("list", { name: "Other projects" });
  await expect(list.getByRole("listitem")).toHaveCount(6);
  await expect(
    page.locator("#projects").getByRole("link", { name: /All projects on GitHub/ }),
  ).toHaveAttribute("href", "https://github.com/IvanIvPe");
});

test("about lists nine certifications grouped by issuer", async ({ page }) => {
  await page.goto("/");
  const about = page.locator("#about");
  for (const issuer of ["Anthropic", "Red Hat", "IBM"]) {
    await expect(about.getByRole("heading", { name: issuer, exact: true })).toBeVisible();
  }
  await expect(about.getByRole("list", { name: "Certifications" }).locator("li li")).toHaveCount(9);
});

test("education and languages present", async ({ page }) => {
  await page.goto("/");
  const about = page.locator("#about");
  for (const text of [
    "Singidunum University",
    "BSc Software and Information Engineering",
    "Serbian",
    "English",
    "French",
  ]) {
    await expect(about).toContainText(text);
  }
});

test("contact gives email, GitHub, LinkedIn, CV and location", async ({ page }) => {
  await page.goto("/");
  const contact = page.locator("#contact");
  await expect(contact.getByRole("link", { name: "ivan@ivanpesic.net" })).toHaveAttribute(
    "href",
    "mailto:ivan@ivanpesic.net",
  );
  await expect(contact.getByRole("link", { name: "GitHub", exact: true })).toBeVisible();
  await expect(contact.getByRole("link", { name: "LinkedIn", exact: true })).toBeVisible();
  await expect(contact.getByRole("link", { name: "CV (PDF)" })).toHaveAttribute("href", "/cv.pdf");
  await expect(contact).toContainText("Niš, Serbia");
});

test("sections appear in order", async ({ page }) => {
  await page.goto("/");
  const ids = await page.locator("main section[id]").evaluateAll((els) => els.map((e) => e.id));
  expect(ids).toEqual(["experience", "client-work", "projects", "about", "contact"]);
});
