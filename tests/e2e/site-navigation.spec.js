const { test, expect } = require("@playwright/test");

test.describe("Eng4Kor public learning website", () => {
  test("root language selector opens the English edition", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveTitle(/Eng4Kor \| Select Your Language/i);
    await expect(page.getByRole("link", { name: /English Continue in English/ })).toHaveAttribute("href", "/en/");
    await expect(page.getByRole("link", { name: /Korean Continue in Korean/ })).toHaveAttribute("href", "/ko/");
  });

  test("loads the English landing page and primary learning entry point", async ({ page }) => {
    await page.goto("/en/");
    await expect(page).toHaveTitle(/Eng4Kor/i);
    await expect(page.getByRole("heading", { name: /Build practical English skills\. Use them with confidence\./ })).toBeVisible();
    const link = page.locator(".ek-hero__link");
    await expect(link).toBeVisible();
    await expect(link).toHaveAttribute("href", /\/en\/start-here\/roadmap\//);
  });

  test("opens the English learning roadmap and displays its four stages", async ({ page }) => {
    await page.goto("/en/start-here/roadmap/");
    await expect(page).toHaveTitle(/Eng4Kor/i);
    await expect(page.getByRole("heading", { name: "Learning Roadmap", level: 1 })).toBeVisible();
    for (const heading of ["Build a foundation", "Develop comprehension", "Practice communication", "Apply English"]) {
      await expect(page.getByRole("heading", { name: heading, level: 2 })).toBeVisible();
    }
  });

  test("navigates from the English homepage to speaking practice", async ({ page }) => {
    await page.goto("/en/");
    const card = page.locator(".ek-card").filter({ hasText: "Speaking & Conversation" });
    await expect(card).toBeVisible();
    await card.click();
    await expect(page).toHaveURL(/\/en\/skills\/speaking\/$/);
    await expect(page.getByRole("heading", { name: "Speaking & Conversation", level: 1 })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Build conversation skills", level: 2 })).toBeVisible();
  });
});
