
import heapq
from math import inf

from backend.mathematics.graphs import Graph


def dijkstra(
    graph: Graph,
    start: str,
    target: str
) -> tuple[list[str], float]:

    if start not in graph:
        raise ValueError(f"Vertex awal '{start}' tidak ditemukan.")

    if target not in graph:
        raise ValueError(f"Vertex tujuan '{target}' tidak ditemukan.")

    distances = {vertex: inf for vertex in graph}
    previous = {}

    distances[start] = 0
    priority_queue = [(0, start)]

    while priority_queue:
        current_distance, current_vertex = heapq.heappop(
            priority_queue
        )

        if current_distance > distances[current_vertex]:
            continue

        if current_vertex == target:
            break

        for neighbor, weight in graph[current_vertex].items():

            if weight < 0:
                raise ValueError("Dijkstra tidak menerima bobot negatif.")

            new_distance = current_distance + weight

            if new_distance < distances[neighbor]:
                distances[neighbor] = new_distance
                previous[neighbor] = current_vertex

                heapq.heappush(
                    priority_queue,
                    (new_distance, neighbor)
                )

    if distances[target] == inf:
        return [], inf

    path = []
    current = target

    while current != start:
        path.append(current)
        current = previous[current]

    path.append(start)
    path.reverse()

    return path, distances[target]
