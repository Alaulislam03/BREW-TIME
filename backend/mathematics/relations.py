
from typing import TypeAlias

# Relasi pengguna dengan kedai kopi
Relation: TypeAlias = set[tuple[str, str]]


def add_relation(
    relation: Relation,
    user_id: str,
    shop_id: str,
) -> Relation:
    """Menambahkan hubungan favorit pengguna dengan kedai kopi."""
    return relation | {(user_id, shop_id)}


def remove_relation(
    relation: Relation,
    user_id: str,
    shop_id: str,
) -> Relation:
    """Menghapus hubungan favorit pengguna dengan kedai kopi."""
    return relation - {(user_id, shop_id)}


def get_user_favorites(
    relation: Relation,
    user_id: str,
) -> set[str]:
    """Mengambil seluruh kedai favorit milik seorang pengguna."""
    return {
        shop_id
        for current_user, shop_id in relation
        if current_user == user_id
    }


def is_related(
    relation: Relation,
    user_id: str,
    shop_id: str,
) -> bool:
    """Memeriksa apakah kedai termasuk favorit pengguna."""
    return (user_id, shop_id) in relation
