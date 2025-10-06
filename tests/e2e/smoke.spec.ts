import { expect, test } from "@playwright/test";

test.describe("landing page", () => {
  test("renders without crashing", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1, name: /ShiftSync/i })).toBeVisible();
  });
});
