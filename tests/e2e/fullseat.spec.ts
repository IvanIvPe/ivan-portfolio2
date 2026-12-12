import { expect, test } from "@playwright/test";

test("case study renders", async ({ page }) => {
  await page.goto("/projects/fullseat");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("FullSeat");
  await expect(page.getByText("Code available on request.")).toBeVisible();
  await expect(page.getByRole("link", { name: /Back to projects/ })).toHaveAttribute(
    "href",
    "/#projects",
  );
});

test("no repo link while the repository is private", async ({ page }) => {
  await page.goto("/projects/fullseat");
  await expect(page.locator('a[href*="github.com/IvanIvPe/fullseat"]')).toHaveCount(0);
});

test("every screenshot has alt text", async ({ page }) => {
  await page.goto("/projects/fullseat");
  const alts = await page
    .locator("main img")
    .evaluateAll((imgs) => imgs.map((img) => img.getAttribute("alt") ?? ""));
  for (const alt of alts) expect(alt.trim()).not.toBe("");
});
