
from typing import TypeAlias

# Graph menggunakan adjacency list.
# Setiap lokasi memiliki daftar tetangga dan jaraknya.
Graph: TypeAlias = dict[str, dict[str, float]]


def add_vertex(graph: Graph, vertex: str) -> Graph:
    """Menambahkan lokasi baru ke dalam graph."""
    if vertex not in graph:
        graph[vertex] = {}
    return graph


def add_edge(
    graph: Graph,
    vertex_a: str,
    vertex_b: str,
    weight: float,
) -> Graph:
    """Menambahkan jalur dua arah dengan bobot jarak."""
    if weight < 0:
        raise ValueError("Weight tidak boleh negatif.")

    add_vertex(graph, vertex_a)
    add_vertex(graph, vertex_b)

    graph[vertex_a][vertex_b] = weight
    graph[vertex_b][vertex_a] = weight

    return graph


def get_neighbors(graph: Graph, vertex: str) -> dict[str, float]:
    """Mengambil seluruh tetangga dari suatu lokasi."""
    return graph.get(vertex, {}).copy()
