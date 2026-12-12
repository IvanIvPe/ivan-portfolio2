import { expect, test } from "@playwright/test";

import { profile } from "../../src/content/profile";

for (const path of ["/", "/projects/fullseat"]) {
  test(`no horizontal scroll at 375px on ${path}`, async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto(path);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);
  });
}

test("content renders without JavaScript", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto("/");
  for (const text of [profile.headline, "Boopro Technology", "FullSeat", "Singidunum University"]) {
    await expect(page.getByText(text).first()).toBeVisible();
  }
  await context.close();
});

test("anchor target is not hidden under the sticky header", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("banner").getByRole("link", { name: "Projects", exact: true }).click();
  await expect(page).toHaveURL(/#projects$/);
  await page.waitForTimeout(300);
  const box = await page.locator("#projects h2").boundingBox();
  expect(box?.y ?? 0).toBeGreaterThanOrEqual(64);
});

test("reduced motion disables link transitions", async ({ browser }) => {
  const context = await browser.newContext({ reducedMotion: "reduce" });
  const page = await context.newPage();
  await page.goto("/");
  const duration = await page
    .getByRole("banner")
    .getByRole("link", { name: "Work", exact: true })
    .evaluate((el) => getComputedStyle(el).transitionDuration);
  expect(duration).toBe("0s");
  await context.close();
});
