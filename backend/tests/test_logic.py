
import unittest

from backend.mathematics.logic import (
    logical_and,
    logical_or,
    logical_not,
    logical_xor,
    can_submit_rating,
)


class TestLogic(unittest.TestCase):

    def test_logical_and(self):
        self.assertTrue(logical_and(True, True))
        self.assertFalse(logical_and(False, True))

    def test_logical_or(self):
        self.assertTrue(logical_or(True, False))
        self.assertFalse(logical_or(False, False))

    def test_logical_not(self):
        self.assertFalse(logical_not(True))
        self.assertTrue(logical_not(False))

    def test_logical_xor(self):
        self.assertTrue(logical_xor(True, False))
        self.assertFalse(logical_xor(True, True))

    def test_can_submit_rating(self):
        self.assertTrue(can_submit_rating(True, 5))
        self.assertTrue(can_submit_rating(True, 1))
        self.assertFalse(can_submit_rating(False, 5))
        self.assertFalse(can_submit_rating(True, 0))
        self.assertFalse(can_submit_rating(True, 6))


if __name__ == "__main__":
    unittest.main()
