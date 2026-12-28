
import { test, expect } from "@playwright/test";

const mockCoffeeShops = [
  {
    id: "shop-001",
    name: "Brew Demo Coffee",
    address: "Jl. Langko, Mataram, Nusa Tenggara Barat",
    description: "Specialty coffee with a comfortable atmosphere.",
    category: "Coffee Shop",
    price_range: "Rp20.000 - Rp50.000",
    latitude: -8.5833,
    longitude: 116.1167,
  },
  {
    id: "shop-002",
    name: "Morning Cup Demo",
    address: "Cakranegara, Mataram, Nusa Tenggara Barat",
    description: "A cozy cafe for your morning coffee.",
    category: "Cafe",
    price_range: "Rp15.000 - Rp35.000",
    latitude: -8.585,
    longitude: 116.125,
  },
];

test.describe("BREW TIME - Coffee Map", () => {
  test.beforeEach(async ({ page }) => {
    // Simulasi API Coffee Shop dan Rating.
    // Tidak menggunakan Geoapify atau database asli.
    await page.route("**/coffee-shops**", async (route) => {
      const url = new URL(route.request().url());
      const pathname = url.pathname;

      // Rating publik
      if (/\/coffee-shops\/[^/]+\/ratings$/.test(pathname)) {
        await route.fulfill({
          status: 200,
          contentType: "application/json",
          body: JSON.stringify({
            shop_id: "shop-001",
            ratings: [],
            total_ratings: 0,
            average_rating: null,
          }),
        });
        return;
      }

      // Rating milik pengguna
      if (/\/coffee-shops\/[^/]+\/ratings\/me$/.test(pathname)) {
        await route.fulfill({
          status: 200,
          contentType: "application/json",
          body: JSON.stringify({
            shop_id: "shop-001",
            rating: null,
          }),
        });
        return;
      }

      // Daftar Coffee Shop
      if (pathname.endsWith("/coffee-shops")) {
        await route.fulfill({
          status: 200,
          contentType: "application/json",
          body: JSON.stringify(mockCoffeeShops),
        });
        return;
      }

      await route.continue();
    });
  });

  test("Halaman Coffee Map dapat dibuka", async ({ page }) => {
    const response = await page.goto("/coffee-map");

    expect(response?.status()).toBe(200);

    await expect(
      page.getByText("Find your coffee spot.")
    ).toBeVisible();

    await expect(
      page.getByText("Discover coffee shops.")
    ).toBeVisible();
  });

  test("Daftar kedai kopi berhasil ditampilkan", async ({ page }) => {
    await page.goto("/coffee-map");

    const coffeeShopCards = page.locator(".coffee-shop-card");

    await expect(coffeeShopCards).toHaveCount(2);

    await expect(
      coffeeShopCards.filter({ hasText: "Brew Demo Coffee" })
    ).toBeVisible();

    await expect(
      coffeeShopCards.filter({ hasText: "Morning Cup Demo" })
    ).toBeVisible();
  });

  test("Pencarian berdasarkan nama kedai berhasil", async ({ page }) => {
    await page.goto("/coffee-map");

    const searchInput = page.getByRole("searchbox", {
      name: "Search coffee shops by name or address",
    });

    await searchInput.fill("Morning Cup");

    const coffeeShopCards = page.locator(".coffee-shop-card");

    await expect(coffeeShopCards).toHaveCount(1);

    await expect(coffeeShopCards.first()).toContainText(
      "Morning Cup Demo"
    );
  });

  test("Pencarian berdasarkan alamat berhasil", async ({ page }) => {
    await page.goto("/coffee-map");

    const searchInput = page.getByRole("searchbox", {
      name: "Search coffee shops by name or address",
    });

    await searchInput.fill("Cakranegara");

    const coffeeShopCards = page.locator(".coffee-shop-card");

    await expect(coffeeShopCards).toHaveCount(1);

    await expect(coffeeShopCards.first()).toContainText(
      "Morning Cup Demo"
    );
  });

  test("Filter kategori kedai kopi berhasil", async ({ page }) => {
    await page.goto("/coffee-map");

    const categoryFilter = page.getByRole("combobox", {
      name: "Filter coffee shop category",
    });

    await categoryFilter.selectOption("Cafe");

    const coffeeShopCards = page.locator(".coffee-shop-card");

    await expect(coffeeShopCards).toHaveCount(1);

    await expect(coffeeShopCards.first()).toContainText(
      "Morning Cup Demo"
    );
  });

  test("Pencarian tanpa hasil menampilkan empty state", async ({ page }) => {
    await page.goto("/coffee-map");

    const searchInput = page.getByRole("searchbox", {
      name: "Search coffee shops by name or address",
    });

    await searchInput.fill("Kedai Tidak Ada");

    await expect(
      page.locator(".coffee-shop-card")
    ).toHaveCount(0);

    await expect(
      page.getByText("No coffee shops found.")
    ).toBeVisible();
  });

  test("Detail kedai kopi dapat dibuka", async ({ page }) => {
    await page.goto("/coffee-map");

    const coffeeShopCard = page
      .locator(".coffee-shop-card")
      .filter({ hasText: "Brew Demo Coffee" });

    await coffeeShopCard.click();

    const detailCard = page.locator(".coffee-detail-card");

    await expect(detailCard).toBeVisible();

    await expect(detailCard).toContainText("Brew Demo Coffee");
    await expect(detailCard).toContainText("Jl. Langko");
    await expect(detailCard).toContainText(
      "Specialty coffee with a comfortable atmosphere."
    );
    await expect(detailCard).toContainText("Rp20.000 - Rp50.000");

    await expect(
      detailCard.getByText("No rating")
    ).toBeVisible();

    await expect(
      detailCard.getByRole("button", { name: "Get Directions" })
    ).toBeVisible();
  });
    test("Favorite ditolak jika pengguna belum login", async ({ page }) => {
    await page.goto("/coffee-map");

    const coffeeShopCard = page
      .locator(".coffee-shop-card")
      .filter({ hasText: "Brew Demo Coffee" });

    await coffeeShopCard.click();

    const detailCard = page.locator(".coffee-detail-card");

    await expect(detailCard).toBeVisible();

    await detailCard
      .getByRole("button", { name: /favorite/i })
      .click();

    await expect(
      page.getByRole("alert").filter({
        hasText: "Silakan login terlebih dahulu untuk menyimpan Favorite.",
      })
    ).toBeVisible();
  });

  test("Rating ditolak jika pengguna belum login", async ({ page }) => {
    await page.goto("/coffee-map");

    const coffeeShopCard = page
      .locator(".coffee-shop-card")
      .filter({ hasText: "Brew Demo Coffee" });

    await coffeeShopCard.click();

    const detailCard = page.locator(".coffee-detail-card");

    await expect(detailCard).toBeVisible();

    await detailCard
      .getByRole("button", { name: "Give 5 stars" })
      .click();

    await expect(
      page.getByRole("alert").filter({
        hasText: "Silakan login terlebih dahulu untuk memberikan rating.",
      })
    ).toBeVisible();
  });
});
