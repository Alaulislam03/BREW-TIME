
from typing import TypeVar

T = TypeVar("T")


def union(set_a: set[T], set_b: set[T]) -> set[T]:
    """Menggabungkan seluruh anggota dari dua himpunan."""
    return set_a | set_b


def intersection(set_a: set[T], set_b: set[T]) -> set[T]:
    """Mengambil anggota yang terdapat pada kedua himpunan."""
    return set_a & set_b


def difference(set_a: set[T], set_b: set[T]) -> set[T]:
    """Mengambil anggota set_a yang tidak terdapat pada set_b."""
    return set_a - set_b
