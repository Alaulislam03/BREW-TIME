
import unittest
from math import inf

from backend.algorithms.dijkstra import dijkstra
from backend.mathematics.graphs import add_edge


class TestDijkstra(unittest.TestCase):

    def setUp(self):
        self.graph = {}

        add_edge(self.graph, "A", "B", 4)
        add_edge(self.graph, "A", "C", 2)
        add_edge(self.graph, "B", "C", 1)
        add_edge(self.graph, "B", "D", 5)
        add_edge(self.graph, "C", "D", 8)

    def test_shortest_path(self):
        path, distance = dijkstra(self.graph, "A", "D")

        self.assertEqual(path, ["A", "C", "B", "D"])
        self.assertEqual(distance, 8)

    def test_same_start_and_target(self):
        path, distance = dijkstra(self.graph, "A", "A")

        self.assertEqual(path, ["A"])
        self.assertEqual(distance, 0)

    def test_unreachable_vertex(self):
        self.graph["E"] = {}

        path, distance = dijkstra(self.graph, "A", "E")

        self.assertEqual(path, [])
        self.assertEqual(distance, inf)

    def test_unknown_start(self):
        with self.assertRaises(ValueError):
            dijkstra(self.graph, "X", "D")

    def test_unknown_target(self):
        with self.assertRaises(ValueError):
            dijkstra(self.graph, "A", "X")

    def test_negative_weight(self):
        invalid_graph = {
            "A": {"B": -2},
            "B": {"A": -2}
        }

        with self.assertRaises(ValueError):
            dijkstra(invalid_graph, "A", "B")


if __name__ == "__main__":
    unittest.main()
