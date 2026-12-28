
import { test, expect } from "@playwright/test";

test.describe("BREW TIME - Homepage", () => {
  test("Homepage dapat dibuka dengan sukses", async ({ page }) => {
    const response = await page.goto("/");

    expect(response).not.toBeNull();
    expect(response?.status()).toBe(200);

    await expect(page.locator("body")).toBeVisible();
  });

  test("Homepage menampilkan konten", async ({ page }) => {
    await page.goto("/");

    const bodyText = await page.locator("body").innerText();

    expect(bodyText.trim().length).toBeGreaterThan(0);
  });

  test("Homepage tidak menghasilkan JavaScript error", async ({ page }) => {
    const errors: string[] = [];

    page.on("pageerror", (error) => {
      errors.push(error.message);
    });

    await page.goto("/");
    await page.waitForLoadState("networkidle");

    expect(errors).toEqual([]);
  });
});
