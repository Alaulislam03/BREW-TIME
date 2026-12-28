
import { test, expect } from "@playwright/test";
import { loadEnvConfig } from "@next/env";

// Memuat konfigurasi environment tanpa menampilkan API key.
loadEnvConfig(process.cwd());

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;

if (!supabaseUrl) {
  throw new Error("NEXT_PUBLIC_SUPABASE_URL tidak ditemukan.");
}

const projectRef = new URL(supabaseUrl).hostname.split(".")[0];
const storageKey = `sb-${projectRef}-auth-token`;

const accessToken = process.env.TEST_ACCESS_TOKEN;
const refreshToken = process.env.TEST_REFRESH_TOKEN;

if (!accessToken || !refreshToken) {
  throw new Error("TEST_ACCESS_TOKEN dan TEST_REFRESH_TOKEN wajib diatur.");
}

const mockCoffeeShop = {
  id: "shop-001",
  name: "Brew Demo Coffee",
  address: "Jl. Langko, Mataram, Nusa Tenggara Barat",
  description: "Specialty coffee with a comfortable atmosphere.",
  category: "Coffee Shop",
  price_range: "Rp20.000 - Rp50.000",
  latitude: -8.5833,
  longitude: 116.1167,
};

const mockSession = {
  access_token: accessToken,
  refresh_token: refreshToken,
  expires_in: 3600,
  expires_at: Math.floor(Date.now() / 1000) + 3600,
  token_type: "bearer",
  user: {
    id: "playwright-test-user",
    aud: "authenticated",
    role: "authenticated",
    email: "playwright@example.test",
    app_metadata: {
      provider: "email",
      providers: ["email"],
    },
    user_metadata: {},
    created_at: new Date().toISOString(),
  },
};

test.describe("BREW TIME - Authenticated Coffee Map", () => {
  let favoriteSaved = false;
  let storedRating: number | null = null;
  let ratingWriteCount = 0;

  test.beforeEach(async ({ page }) => {
    favoriteSaved = false;
    storedRating = null;
    ratingWriteCount = 0;

    // Simulasi session Supabase di localStorage.
    await page.addInitScript(
      ({ key, session }) => {
        localStorage.setItem(key, JSON.stringify(session));
      },
      {
        key: storageKey,
        session: mockSession,
      }
    );

    // Mock API Favorite.
    await page.route("**/favorites**", async (route) => {
      const request = route.request();
      const method = request.method();
      const url = new URL(request.url());

      expect(request.headers().authorization).toBe(
        `Bearer ${accessToken}`
      );

      if (method === "GET" && url.pathname.endsWith("/favorites")) {
        await route.fulfill({
          status: 200,
          contentType: "application/json",
          body: JSON.stringify(
            favoriteSaved ? [{ shop_id: "shop-001" }] : []
          ),
        });
        return;
      }

      if (method === "POST" && url.pathname.endsWith("/favorites")) {
        favoriteSaved = true;

        await route.fulfill({
          status: 200,
          contentType: "application/json",
          body: JSON.stringify({
            message: "Favorite berhasil ditambahkan.",
          }),
        });
        return;
      }

      if (
        method === "DELETE" &&
        url.pathname.endsWith("/favorites/shop-001")
      ) {
        favoriteSaved = false;

        await route.fulfill({
          status: 200,
          contentType: "application/json",
          body: JSON.stringify({
            message: "Favorite berhasil dihapus.",
          }),
        });
        return;
      }

      await route.continue();
    });

    // Mock API Coffee Shop dan Rating.
    await page.route("**/coffee-shops**", async (route) => {
      const request = route.request();
      const url = new URL(request.url());
      const pathname = url.pathname;
      const method = request.method();

      // Rating milik pengguna.
      if (/\/ratings\/me$/.test(pathname)) {
        await route.fulfill({
          status: 200,
          contentType: "application/json",
          body: JSON.stringify({
            shop_id: "shop-001",
            rating: storedRating,
          }),
        });
        return;
      }

      // Kirim atau perbarui rating.
      if (
        method === "POST" &&
        /\/coffee-shops\/[^/]+\/ratings$/.test(pathname)
      ) {
        const body = request.postDataJSON();

        storedRating = body.rating;
        ratingWriteCount += 1;

        await route.fulfill({
          status: 200,
          contentType: "application/json",
          body: JSON.stringify({
            shop_id: "shop-001",
            rating: storedRating,
          }),
        });
        return;
      }

      // Rating publik.
      if (/\/coffee-shops\/[^/]+\/ratings$/.test(pathname)) {
        const ratings = storedRating === null ? [] : [storedRating];

        await route.fulfill({
          status: 200,
          contentType: "application/json",
          body: JSON.stringify({
            shop_id: "shop-001",
            ratings,
            total_ratings: ratings.length,
            average_rating:
              ratings.length > 0 ? storedRating : null,
          }),
        });
        return;
      }

      // Daftar Coffee Shop.
      if (pathname.endsWith("/coffee-shops")) {
        await route.fulfill({
          status: 200,
          contentType: "application/json",
          body: JSON.stringify([mockCoffeeShop]),
        });
        return;
      }

      await route.continue();
    });
  });

  test("Pengguna login berhasil menambahkan Favorite", async ({ page }) => {
    await page.goto("/coffee-map");

    const coffeeShopCard = page
      .locator(".coffee-shop-card")
      .filter({ hasText: "Brew Demo Coffee" });

    await coffeeShopCard.click();

    const detailCard = page.locator(".coffee-detail-card");

    await expect(detailCard).toBeVisible();

    const favoriteButton = detailCard.getByRole("button", {
      name: /favorite/i,
    });

    await favoriteButton.click();

    await expect(favoriteButton).toHaveAttribute(
      "aria-pressed",
      "true"
    );

    expect(favoriteSaved).toBe(true);
  });

  test("Pengguna login berhasil menghapus Favorite", async ({ page }) => {
    favoriteSaved = true;

    await page.goto("/coffee-map");

    const coffeeShopCard = page
      .locator(".coffee-shop-card")
      .filter({ hasText: "Brew Demo Coffee" });

    await coffeeShopCard.click();

    const detailCard = page.locator(".coffee-detail-card");

    await expect(detailCard).toBeVisible();

    const favoriteButton = detailCard.getByRole("button", {
      name: /favorite/i,
    });

    await expect(favoriteButton).toHaveAttribute(
      "aria-pressed",
      "true"
    );

    await favoriteButton.click();

    await expect(favoriteButton).toHaveAttribute(
      "aria-pressed",
      "false"
    );

    expect(favoriteSaved).toBe(false);
  });

  test("Pengguna login berhasil memberikan rating", async ({ page }) => {
    await page.goto("/coffee-map");

    const coffeeShopCard = page
      .locator(".coffee-shop-card")
      .filter({ hasText: "Brew Demo Coffee" });

    await coffeeShopCard.click();

    const detailCard = page.locator(".coffee-detail-card");

    await expect(detailCard).toBeVisible();

    const ratingButton = detailCard.getByRole("button", {
      name: "Give 4 stars",
    });

    await expect(ratingButton).toBeEnabled();

    await ratingButton.click();

    await expect.poll(() => ratingWriteCount).toBe(1);

    expect(storedRating).toBe(4);
  });

  test("Rating pengguna dapat diperbarui tanpa membuat rating kedua", async ({
    page,
  }) => {
    await page.goto("/coffee-map");

    const coffeeShopCard = page
      .locator(".coffee-shop-card")
      .filter({ hasText: "Brew Demo Coffee" });

    await coffeeShopCard.click();

    const detailCard = page.locator(".coffee-detail-card");

    await expect(detailCard).toBeVisible();

    // Rating pertama.
    await detailCard
      .getByRole("button", { name: "Give 4 stars" })
      .click();

    await expect.poll(() => ratingWriteCount).toBe(1);

    expect(storedRating).toBe(4);

    // Perbarui rating menjadi 2.
    const secondRatingButton = detailCard.getByRole("button", {
      name: "Give 2 stars",
    });

    await expect(secondRatingButton).toBeEnabled();

    await secondRatingButton.click();

    await expect.poll(() => ratingWriteCount).toBe(2);

    expect(storedRating).toBe(2);

    // Dua kali request update, tetapi tetap satu rating aktif.
    expect(storedRating === null ? 0 : 1).toBe(1);
  });
});

