
import unittest

from backend.data.coffee_shops import COFFEE_SHOPS


class TestCoffeeShops(unittest.TestCase):

    def test_coffee_shops_not_empty(self):
        self.assertGreater(len(COFFEE_SHOPS), 0)

    def test_coffee_shops_have_unique_ids(self):
        ids = [shop.id for shop in COFFEE_SHOPS]
        self.assertEqual(len(ids), len(set(ids)))

    def test_coffee_shop_has_required_fields(self):
        for shop in COFFEE_SHOPS:
            self.assertTrue(shop.id)
            self.assertTrue(shop.name)
            self.assertTrue(shop.address)
            self.assertTrue(shop.category)

    def test_coordinates_are_valid(self):
        for shop in COFFEE_SHOPS:
            self.assertGreaterEqual(shop.latitude, -90)
            self.assertLessEqual(shop.latitude, 90)
            self.assertGreaterEqual(shop.longitude, -180)
            self.assertLessEqual(shop.longitude, 180)

    def test_search_coffee_shop_by_name(self):
        results = [
            shop for shop in COFFEE_SHOPS
            if "brew" in shop.name.lower()
        ]

        self.assertEqual(len(results), 1)
        self.assertEqual(results[0].name, "Brew Demo Coffee")

    def test_filter_coffee_shop_by_category(self):
        results = [
            shop for shop in COFFEE_SHOPS
            if shop.category.lower() == "modern cafe"
        ]

        self.assertEqual(len(results), 1)
        self.assertEqual(results[0].name, "Urban Bean Demo")

    def test_search_and_filter_combination(self):
        results = [
            shop for shop in COFFEE_SHOPS
            if "urban" in shop.name.lower()
            and shop.category.lower() == "modern cafe"
        ]

        self.assertEqual(len(results), 1)
        self.assertEqual(results[0].name, "Urban Bean Demo")


if __name__ == "__main__":
    unittest.main()
