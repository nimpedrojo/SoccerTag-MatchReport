import { test, expect } from "@playwright/test";

test.describe.skip("SoccerTag Match Report e2e", () => {
  test("landing renders", async ({ page }) => {
    await page.goto("http://localhost:3000/");
    await expect(page.getByText("SoccerTag Match Report")).toBeVisible();
  });
});
