import { expect, test } from "@playwright/test";

test("home page renders the name", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Ivan Pešić");
  await expect(page).toHaveTitle(/Ivan Pešić/);
});
