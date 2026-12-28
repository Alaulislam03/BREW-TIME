
import unittest

from backend.mathematics.sets import (
    union,
    intersection,
    difference,
)


class TestSetOperations(unittest.TestCase):

    def setUp(self):
        self.set_a = {"Kopi Kenangan", "Fore Coffee", "Janji Jiwa"}
        self.set_b = {"Fore Coffee", "Janji Jiwa", "Starbucks"}

    def test_union(self):
        expected = {
            "Kopi Kenangan",
            "Fore Coffee",
            "Janji Jiwa",
            "Starbucks",
        }
        self.assertEqual(union(self.set_a, self.set_b), expected)

    def test_intersection(self):
        expected = {"Fore Coffee", "Janji Jiwa"}
        self.assertEqual(intersection(self.set_a, self.set_b), expected)

    def test_difference(self):
        expected = {"Kopi Kenangan"}
        self.assertEqual(difference(self.set_a, self.set_b), expected)


if __name__ == "__main__":
    unittest.main()
