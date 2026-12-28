
import unittest

from backend.mathematics.relations import (
    add_relation,
    remove_relation,
    get_user_favorites,
    is_related,
)


class TestRelations(unittest.TestCase):

    def setUp(self):
        self.relation = {
            ("UserA", "KedaiX"),
            ("UserA", "KedaiY"),
            ("UserB", "KedaiZ"),
        }

    def test_add_relation(self):
        result = add_relation(
            self.relation, "UserC", "KedaiY"
        )
        self.assertIn(("UserC", "KedaiY"), result)

    def test_remove_relation(self):
        result = remove_relation(
            self.relation, "UserA", "KedaiX"
        )
        self.assertNotIn(("UserA", "KedaiX"), result)

    def test_get_user_favorites(self):
        result = get_user_favorites(self.relation, "UserA")
        expected = {"KedaiX", "KedaiY"}
        self.assertEqual(result, expected)

    def test_is_related(self):
        self.assertTrue(
            is_related(self.relation, "UserA", "KedaiX")
        )
        self.assertFalse(
            is_related(self.relation, "UserC", "KedaiX")
        )


if __name__ == "__main__":
    unittest.main()
