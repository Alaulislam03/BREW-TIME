
import unittest

from backend.services.ratings import (
    submit_rating,
    get_user_rating,
    get_shop_ratings,
    get_average_rating,
    clear_ratings
)


class TestRatings(unittest.TestCase):

    def setUp(self):
        clear_ratings()

    def test_submit_rating(self):
        result = submit_rating("user-001", "shop-001", 5)

        self.assertEqual(result, "created")
        self.assertEqual(
            get_user_rating("user-001", "shop-001"),
            5
        )

    def test_update_rating(self):
        submit_rating("user-001", "shop-001", 3)

        result = submit_rating("user-001", "shop-001", 5)

        self.assertEqual(result, "updated")
        self.assertEqual(
            get_user_rating("user-001", "shop-001"),
            5
        )

    def test_invalid_rating(self):
        with self.assertRaises(ValueError):
            submit_rating("user-001", "shop-001", 6)

    def test_get_shop_ratings(self):
        submit_rating("user-001", "shop-001", 5)
        submit_rating("user-002", "shop-001", 3)

        results = get_shop_ratings("shop-001")

        self.assertEqual(sorted(results), [3, 5])

    def test_average_rating(self):
        submit_rating("user-001", "shop-001", 5)
        submit_rating("user-002", "shop-001", 3)

        result = get_average_rating("shop-001")

        self.assertEqual(result, 4.0)

    def test_average_rating_without_data(self):
        result = get_average_rating("shop-001")

        self.assertIsNone(result)


if __name__ == "__main__":
    unittest.main()
