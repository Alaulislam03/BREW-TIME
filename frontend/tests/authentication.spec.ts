
import { test, expect } from "@playwright/test";

test.describe("BREW TIME - Authentication", () => {
  test("Halaman login dapat dibuka", async ({ page }) => {
    const response = await page.goto("/auth/login");

    expect(response?.status()).toBe(200);

    await expect(page.locator("#email")).toBeVisible();
    await expect(page.locator("#password")).toBeVisible();
    await expect(
      page.locator('form button[type="submit"]')
    ).toBeVisible();
  });

  test("Login dengan kredensial salah menampilkan error", async ({
    page,
  }) => {
    await page.goto("/auth/login");

    await page.locator("#email").fill(
      "brew-time-invalid-test@example.com"
    );

    await page.locator("#password").fill(
      "WrongPassword123"
    );

    await page.locator('form button[type="submit"]').click();

    await expect(
      page.getByText(/invalid login credentials/i)
    ).toBeVisible({ timeout: 20000 });
  });

  test("Halaman registrasi dapat dibuka", async ({ page }) => {
    const response = await page.goto("/auth/register");

    expect(response?.status()).toBe(200);

    await expect(page.locator("#name")).toBeVisible();
    await expect(page.locator("#email")).toBeVisible();
    await expect(page.locator("#password")).toBeVisible();
    await expect(
      page.locator("#confirmPassword")
    ).toBeVisible();
  });

  test("Registrasi menolak nama kurang dari 2 karakter", async ({
    page,
  }) => {
    await page.goto("/auth/register");

    await page.locator("#name").fill("A");
    await page.locator("#email").fill("test@example.com");
    await page.locator("#password").fill("Password123");
    await page.locator("#confirmPassword").fill("Password123");

    await page.locator('form button[type="submit"]').click();

    await expect(
      page.getByText(
        "Nama harus terdiri dari minimal 2 karakter."
      )
    ).toBeVisible();
  });

  test("Registrasi menolak password kurang dari 6 karakter", async ({
    page,
  }) => {
    await page.goto("/auth/register");

    const password = page.locator("#password");

    await password.fill("12345");

    const isTooShort = await password.evaluate(
      (element: HTMLInputElement) =>
        element.validity.tooShort
    );

    expect(isTooShort).toBe(true);
  });

  test("Registrasi menolak konfirmasi password yang berbeda", async ({
    page,
  }) => {
    await page.goto("/auth/register");

    await page.locator("#name").fill("Test User");
    await page.locator("#email").fill("test@example.com");
    await page.locator("#password").fill("Password123");
    await page.locator("#confirmPassword").fill("Different123");

    await page.locator('form button[type="submit"]').click();

    await expect(
      page.getByText("Konfirmasi password tidak cocok.")
    ).toBeVisible();
  });
});
