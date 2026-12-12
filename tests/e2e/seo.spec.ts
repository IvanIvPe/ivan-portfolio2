import { expect, test } from "@playwright/test";

import { profile } from "../../src/content/profile";

test("sitemap lists both routes", async ({ request }) => {
  const body = await (await request.get("/sitemap.xml")).text();
  expect(body).toContain("<loc>https://ivanpesic.net</loc>");
  expect(body).toContain("<loc>https://ivanpesic.net/projects/fullseat</loc>");
});

test("robots allows all and points to sitemap", async ({ request }) => {
  const body = await (await request.get("/robots.txt")).text();
  expect(body).toContain("Allow: /");
  expect(body).toContain("Sitemap: https://ivanpesic.net/sitemap.xml");
});

test("og image is a PNG", async ({ request }) => {
  const res = await request.get("/opengraph-image");
  expect(res.status()).toBe(200);
  expect(res.headers()["content-type"]).toContain("image/png");
});

test("cv is served as pdf", async ({ request }) => {
  const res = await request.get("/cv.pdf");
  expect(res.status()).toBe(200);
  expect(res.headers()["content-type"]).toContain("application/pdf");
});

test("json-ld describes Ivan as a person", async ({ page }) => {
  await page.goto("/");
  const raw = await page.locator('script[type="application/ld+json"]').textContent();
  const data = JSON.parse(raw ?? "{}");
  expect(data).toMatchObject({
    "@type": "Person",
    name: "Ivan Pešić",
    jobTitle: "Frontend Developer",
  });
  expect(data.sameAs).toEqual(
    expect.arrayContaining([
      "https://github.com/IvanIvPe",
      "https://www.linkedin.com/in/pesicivan/",
    ]),
  );
});

test("404 page links home", async ({ page }) => {
  const res = await page.goto("/does-not-exist");
  expect(res?.status()).toBe(404);
  await expect(page.getByRole("main").getByRole("link", { name: /home/i })).toHaveAttribute(
    "href",
    "/",
  );
});

test("home meta description is the headline", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator('meta[name="description"]')).toHaveAttribute(
    "content",
    profile.headline,
  );
});

test("case study has its own canonical URL", async ({ page }) => {
  await page.goto("/projects/fullseat");
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    "href",
    "https://ivanpesic.net/projects/fullseat",
  );
});

test("site icon is declared and served", async ({ page, request }) => {
  await page.goto("/");
  const href = await page.locator('link[rel="icon"]').first().getAttribute("href");
  expect(href).toBeTruthy();
  const res = await request.get(href!);
  expect(res.status()).toBe(200);
});

test("404 page declares no canonical URL", async ({ page }) => {
  await page.goto("/does-not-exist");
  await expect(page.locator('link[rel="canonical"]')).toHaveCount(0);
});

test("case study keeps the shared Open Graph fields", async ({ page }) => {
  await page.goto("/projects/fullseat");
  await expect(page.locator('meta[property="og:site_name"]')).toHaveAttribute(
    "content",
    "Ivan Pešić",
  );
  await expect(page.locator('meta[property="og:type"]')).toHaveAttribute("content", "website");
  await expect(page.locator('meta[property="og:locale"]')).toHaveAttribute("content", "en_US");
});

for (const path of ["/", "/projects/fullseat"]) {
  test(`${path} shares a preview image`, async ({ page }) => {
    await page.goto(path);
    await expect(page.locator('meta[property="og:image"]').first()).toHaveAttribute(
      "content",
      /\/opengraph-image/,
    );
    await expect(page.locator('meta[name="twitter:image"]').first()).toHaveAttribute(
      "content",
      /\/opengraph-image/,
    );
  });
}
