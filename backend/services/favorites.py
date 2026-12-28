
from backend.mathematics.relations import (
    add_relation,
    remove_relation,
    get_user_favorites,
    is_related
)


# Relasi pengguna dan kedai kopi favorit
favorite_relations: set[tuple[str, str]] = set()


def add_favorite(user_id: str, shop_id: str) -> bool:
    """Menambahkan kedai kopi ke daftar favorit pengguna."""

    global favorite_relations

    if is_related(favorite_relations, user_id, shop_id):
        return False

    favorite_relations = add_relation(
        favorite_relations,
        user_id,
        shop_id
    )

    return True


def remove_favorite(user_id: str, shop_id: str) -> bool:
    """Menghapus kedai kopi dari daftar favorit pengguna."""

    global favorite_relations

    if not is_related(favorite_relations, user_id, shop_id):
        return False

    favorite_relations = remove_relation(
        favorite_relations,
        user_id,
        shop_id
    )

    return True


def get_favorites(user_id: str) -> set[str]:
    """Mengambil seluruh ID kedai favorit pengguna."""

    return get_user_favorites(favorite_relations, user_id)


def clear_favorites() -> None:
    """Menghapus seluruh data favorit untuk kebutuhan pengujian."""

    favorite_relations.clear()
