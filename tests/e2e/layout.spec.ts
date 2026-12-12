import { expect, test } from "@playwright/test";

test("header shows nav and CV link", async ({ page }) => {
  await page.goto("/");
  const header = page.getByRole("banner");
  await expect(header.getByRole("link", { name: "Work", exact: true })).toHaveAttribute(
    "href",
    "/#experience",
  );
  await expect(header.getByRole("link", { name: "Projects", exact: true })).toHaveAttribute(
    "href",
    "/#projects",
  );
  await expect(header.getByRole("link", { name: "About", exact: true })).toHaveAttribute(
    "href",
    "/#about",
  );
  await expect(header.getByRole("link", { name: "CV", exact: true })).toHaveAttribute(
    "href",
    "/cv.pdf",
  );
});

test("skip link moves focus to main", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  await expect(page.locator(":focus")).toHaveText("Skip to content");
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#main$/);
});

test("theme toggle switches to dark and persists", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/");
  await page.getByRole("button", { name: "Switch to dark theme" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
});

test("no light flash in dark preference", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  const bg = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
  expect(bg).toBe("rgb(28, 26, 23)");
});

test("section links stay visible on a phone", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/");
  const header = page.getByRole("banner");
  for (const name of ["Work", "Projects", "About"]) {
    await expect(header.getByRole("link", { name, exact: true })).toBeVisible();
  }
});

test("CV links download under a descriptive file name", async ({ page }) => {
  await page.goto("/");
  await expect(
    page.getByRole("banner").getByRole("link", { name: "CV", exact: true }),
  ).toHaveAttribute("download", "Ivan-Pesic-CV.pdf");
  await expect(page.locator("#contact").getByRole("link", { name: "CV (PDF)" })).toHaveAttribute(
    "download",
    "Ivan-Pesic-CV.pdf",
  );
});
