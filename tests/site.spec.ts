import { expect, test } from "@playwright/test";

import { composeMailto } from "../src/lib/compose-mailto";

const pages = [
  "/",
  "/work",
  "/work/novem",
  "/work/coliving-platform",
  "/work/call-center-crm",
  "/work/sk-trading-billing",
  "/work/sk-trading-web",
  "/work/taj-metals",
  "/work/logxivia",
  "/resume",
];

for (const path of pages) {
  test(`${path} loads with one heading, no errors and no sideways scroll`, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text());
    });

    const res = await page.goto(path);
    expect(res?.status()).toBe(200);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page).toHaveTitle(/Hamza Khan/);

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);
    expect(errors).toEqual([]);
  });
}

test("in-page links point at sections that exist", async ({ page }) => {
  await page.goto("/");
  const hashes = await page
    .locator('a[href^="/#"]')
    .evaluateAll((links) => [...new Set(links.map((a) => a.getAttribute("href")!.slice(2)))]);
  expect(hashes.length).toBeGreaterThan(0);
  for (const id of hashes) await expect(page.locator(`[id="${id}"]`)).toHaveCount(1);
});

test("every case study linked from the home page exists", async ({ page, request }) => {
  await page.goto("/");
  const hrefs = await page
    .locator('a[href^="/work/"]')
    .evaluateAll((links) => [...new Set(links.map((a) => a.getAttribute("href")!))]);
  for (const href of hrefs) expect((await request.get(href)).status(), href).toBe(200);
});

test("old site addresses redirect to the new pages", async ({ request }) => {
  for (const [from, to] of [
    ["/resume.html", "/resume"],
    ["/work/novem.html", "/work/novem"],
    ["/index.html", "/"],
  ]) {
    const res = await request.get(from, { maxRedirects: 0 });
    expect(res.status(), from).toBe(308);
    expect(res.headers()["location"], from).toBe(to);
  }
});

test("unknown pages return 404 with a way back", async ({ page }) => {
  const res = await page.goto("/no-such-page");
  expect(res?.status()).toBe(404);
  await expect(page.getByRole("link", { name: "Go to the home page" })).toBeVisible();
});

test("security headers are sent", async ({ request }) => {
  const headers = (await request.get("/")).headers();
  expect(headers["content-security-policy"]).toContain("frame-ancestors 'none'");
  expect(headers["x-content-type-options"]).toBe("nosniff");
  expect(headers["referrer-policy"]).toBe("strict-origin-when-cross-origin");
});

test("the theme toggle switches to dark and remembers it", async ({ page }) => {
  await page.goto("/");
  const html = page.locator("html");
  const toggle = page.getByRole("button", { name: /Switch to (dark|light) theme/ }).filter({ visible: true }).first();
  const startDark = await html.evaluate((el) => el.classList.contains("dark"));
  await toggle.click();
  await expect(html).toHaveClass(startDark ? /^(?!.*\bdark\b)/ : /\bdark\b/);
  await page.reload();
  expect(await html.evaluate((el) => el.classList.contains("dark"))).toBe(!startDark);
});

test("the message form builds the email from its fields", () => {
  const href = composeMailto("me@example.com", {
    topic: "A full-time role",
    name: " Asha ",
    company: "Acme",
    message: "We have a Django role.",
  });
  const url = new URL(href);
  expect(url.protocol).toBe("mailto:");
  expect(url.searchParams.get("subject")).toBe("A full-time role, Acme");
  expect(url.searchParams.get("body")).toBe("We have a Django role.\n\nAsha\nAcme");
});

test("the message form asks for the required fields", async ({ page }) => {
  await page.goto("/");
  const form = page.locator("#contact form");
  await form.getByRole("button", { name: "Write the email" }).click();
  expect(await form.evaluate((f: HTMLFormElement) => f.checkValidity())).toBe(false);
  await expect(page).toHaveURL(/\/$/);
});
