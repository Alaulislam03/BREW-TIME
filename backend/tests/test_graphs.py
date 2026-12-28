
import unittest

from backend.mathematics.graphs import (
    add_vertex,
    add_edge,
    get_neighbors,
)


class TestGraph(unittest.TestCase):

    def setUp(self):
        self.graph = {}

    def test_add_vertex(self):
        add_vertex(self.graph, "Rumah")

        self.assertIn("Rumah", self.graph)
        self.assertEqual(self.graph["Rumah"], {})

    def test_add_edge(self):
        add_edge(self.graph, "Rumah", "KedaiX", 4)

        self.assertEqual(self.graph["Rumah"]["KedaiX"], 4)
        self.assertEqual(self.graph["KedaiX"]["Rumah"], 4)

    def test_get_neighbors(self):
        add_edge(self.graph, "Rumah", "KedaiX", 4)
        add_edge(self.graph, "Rumah", "KedaiY", 6)

        result = get_neighbors(self.graph, "Rumah")

        expected = {
            "KedaiX": 4,
            "KedaiY": 6,
        }

        self.assertEqual(result, expected)

    def test_negative_weight(self):
        with self.assertRaises(ValueError):
            add_edge(self.graph, "Rumah", "KedaiX", -2)


if __name__ == "__main__":
    unittest.main()
