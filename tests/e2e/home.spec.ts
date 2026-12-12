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
