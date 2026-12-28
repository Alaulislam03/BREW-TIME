
import unittest

from backend.services.favorites import (
    add_favorite,
    remove_favorite,
    get_favorites,
    clear_favorites
)


class TestFavorites(unittest.TestCase):

    def setUp(self):
        clear_favorites()

    def test_add_favorite(self):
        result = add_favorite("user-001", "shop-001")

        self.assertTrue(result)
        self.assertIn("shop-001", get_favorites("user-001"))

    def test_prevent_duplicate_favorite(self):
        add_favorite("user-001", "shop-001")

        result = add_favorite("user-001", "shop-001")

        self.assertFalse(result)
        self.assertEqual(len(get_favorites("user-001")), 1)

    def test_remove_favorite(self):
        add_favorite("user-001", "shop-001")

        result = remove_favorite("user-001", "shop-001")

        self.assertTrue(result)
        self.assertNotIn("shop-001", get_favorites("user-001"))

    def test_get_favorites_by_user(self):
        add_favorite("user-001", "shop-001")
        add_favorite("user-001", "shop-002")
        add_favorite("user-002", "shop-003")

        results = get_favorites("user-001")

        self.assertEqual(results, {"shop-001", "shop-002"})


if __name__ == "__main__":
    unittest.main()
