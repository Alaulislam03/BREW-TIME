
from backend.services.favorites_db import (
    get_authenticated_client,
    register_external_shop,
)
from backend.models.coffee_shop import CoffeeShop


def submit_rating(
    access_token: str,
    shop: CoffeeShop,
    rating: int
):
    """Menyimpan atau memperbarui rating pengguna."""

    if not 1 <= rating <= 5:
        raise ValueError("Rating must be between 1 and 5.")

    client, user_id = get_authenticated_client(access_token)

    # Daftarkan kedai Geoapify jika belum tersedia.
    register_external_shop(client, shop)

    existing = (
        client.table("ratings")
        .select("id")
        .eq("user_id", user_id)
        .eq("shop_id", shop.id)
        .limit(1)
        .execute()
    )

    result = "updated" if existing.data else "created"

    response = (
        client.table("ratings")
        .upsert(
            {
                "user_id": user_id,
                "shop_id": shop.id,
                "rating": rating
            },
            on_conflict="user_id,shop_id"
        )
        .execute()
    )

    return result, response.data


def get_shop_ratings(shop_id: str) -> list[int]:
    """Mengambil seluruh rating publik sebuah kedai."""

    from backend.config.supabase_client import supabase

    response = (
        supabase.table("ratings")
        .select("rating")
        .eq("shop_id", shop_id)
        .execute()
    )

    return [item["rating"] for item in response.data]


def get_average_rating(shop_id: str) -> float | None:
    """Menghitung rata-rata rating sebuah kedai."""

    ratings = get_shop_ratings(shop_id)

    if not ratings:
        return None

    return round(sum(ratings) / len(ratings), 2)


def get_user_rating(
    access_token: str,
    shop_id: str
) -> int | None:
    """Mengambil rating milik pengguna yang sedang login."""

    client, user_id = get_authenticated_client(access_token)

    response = (
        client.table("ratings")
        .select("rating")
        .eq("user_id", user_id)
        .eq("shop_id", shop_id)
        .limit(1)
        .execute()
    )

    if not response.data:
        return None

    return response.data[0]["rating"]
