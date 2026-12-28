
from backend.mathematics.relations import Relation


# Relasi rating: (user_id, shop_id, rating)
rating_relations: set[tuple[str, str, int]] = set()


def submit_rating(user_id: str, shop_id: str, rating: int) -> str:
    """Menambahkan atau memperbarui rating pengguna."""

    if not 1 <= rating <= 5:
        raise ValueError("Rating must be between 1 and 5.")

    global rating_relations

    existing = {
        item for item in rating_relations
        if item[0] == user_id and item[1] == shop_id
    }

    if existing:
        rating_relations -= existing
        result = "updated"
    else:
        result = "created"

    rating_relations.add((user_id, shop_id, rating))

    return result


def get_user_rating(user_id: str, shop_id: str) -> int | None:
    """Mengambil rating pengguna untuk kedai tertentu."""

    for current_user, current_shop, rating in rating_relations:
        if current_user == user_id and current_shop == shop_id:
            return rating

    return None


def get_shop_ratings(shop_id: str) -> list[int]:
    """Mengambil seluruh rating untuk sebuah kedai."""

    return [
        rating
        for _, current_shop, rating in rating_relations
        if current_shop == shop_id
    ]


def get_average_rating(shop_id: str) -> float | None:
    """Menghitung rata-rata rating sebuah kedai."""

    ratings = get_shop_ratings(shop_id)

    if not ratings:
        return None

    return round(sum(ratings) / len(ratings), 2)


def clear_ratings() -> None:
    """Membersihkan data rating untuk kebutuhan pengujian."""

    rating_relations.clear()
