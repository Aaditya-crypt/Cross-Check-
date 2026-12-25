const { test, expect } = require("@playwright/test");

const pages = ["/", "/courses.html", "/fees.html", "/contact.html"];

test("all pages load with a title and main landmark", async ({ page }) => {
  for (const path of pages) {
    await page.goto(path);
    await expect(page).toHaveTitle(/BrightPath Academy/);
    await expect(page.locator("main#main")).toBeVisible();
  }
});

test("navigation links point to existing pages", async ({ page }) => {
  await page.goto("/");
  for (const path of ["courses.html", "fees.html", "contact.html"]) {
    await expect(page.locator(`nav a[href="${path}"]`)).toHaveCount(1);
  }
});

test("fee table remains inside viewport without page-level horizontal overflow", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/fees.html");
  const dimensions = await page.evaluate(() => ({
    viewport: document.documentElement.clientWidth,
    document: document.documentElement.scrollWidth,
    tableContainer: document.querySelector(".table-scroll").getBoundingClientRect().width
  }));
  expect(dimensions.document).toBeLessThanOrEqual(dimensions.viewport);
  expect(dimensions.tableContainer).toBeLessThanOrEqual(dimensions.viewport);
  await expect(page.getByRole("region", { name: "Fee table" })).toBeVisible();
});

test("enquiry form validates required fields and accepts valid data", async ({ page }) => {
  await page.goto("/contact.html");
  await page.getByRole("button", { name: "Send enquiry" }).click();
  await expect(page.locator("#parent-name")).toHaveJSProperty("validity.valid", false);
  await page.locator("#parent-name").fill("Test Parent");
  await page.locator("#email").fill("parent@example.com");
  await page.locator("#phone").fill("9876543210");
  await page.locator("#course").selectOption({ label: "Board Preparation" });
  await page.getByRole("checkbox").check();
  await page.getByRole("button", { name: "Send enquiry" }).click();
  await expect(page.locator("#form-status")).toContainText("Thank you");
});

test("keyboard can reach the skip link and navigation", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  await expect(page.locator(".skip-link")).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(page.locator(".brand")).toBeFocused();
});

test("mobile navigation toggles accessibly", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const toggle = page.getByRole("button", { name: "Menu" });
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
  await toggle.click();
  await expect(toggle).toHaveAttribute("aria-expanded", "true");
  await expect(page.locator("#site-nav")).toHaveClass(/is-open/);
});

test("images and links are not broken", async ({ page }) => {
  for (const path of pages) {
    await page.goto(path);
    const brokenLinks = await page.locator("a").evaluateAll(links =>
      links.filter(link => link.getAttribute("href")?.startsWith("#") &&
        !document.querySelector(link.getAttribute("href"))).length
    );
    expect(brokenLinks).toBe(0);
    const images = await page.locator("img").evaluateAll(imgs =>
      imgs.filter(img => !img.complete || img.naturalWidth === 0).length
    );
    expect(images).toBe(0);
  }
});