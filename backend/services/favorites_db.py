
from supabase import create_client
from supabase_auth.errors import AuthApiError

from backend.config.supabase_client import (
    SUPABASE_URL,
    SUPABASE_KEY
)
from backend.models.coffee_shop import CoffeeShop


def get_authenticated_client(access_token: str):
    """Membuat client dan memverifikasi token pengguna."""

    client = create_client(
        SUPABASE_URL,
        SUPABASE_KEY
    )

    try:
        response = client.auth.get_user(access_token)

    except AuthApiError:
        raise ValueError("Invalid or expired authentication token.")

    if not response.user:
        raise ValueError("Invalid or expired authentication token.")

    client.postgrest.auth(access_token)

    return client, response.user.id


def register_external_shop(client, shop: CoffeeShop):
    """Mendaftarkan kedai Geoapify melalui Supabase RPC."""

    if not shop.id.startswith("geoapify-"):
        return

    client.rpc(
        "register_external_coffee_shop",
        {
            "p_id": shop.id,
            "p_name": shop.name,
            "p_address": shop.address,
            "p_description": shop.description,
            "p_category": shop.category,
            "p_latitude": shop.latitude,
            "p_longitude": shop.longitude,
            "p_price_range": shop.price_range,
        }
    ).execute()


def add_favorite(access_token: str, shop: CoffeeShop):
    """Menyimpan kedai ke daftar favorit pengguna."""

    client, user_id = get_authenticated_client(access_token)

    register_external_shop(client, shop)

    response = (
        client.table("favorites")
        .insert({
            "user_id": user_id,
            "shop_id": shop.id
        })
        .execute()
    )

    return response.data


def remove_favorite(access_token: str, shop_id: str):
    """Menghapus kedai dari daftar favorit pengguna."""

    client, user_id = get_authenticated_client(access_token)

    response = (
        client.table("favorites")
        .delete()
        .eq("user_id", user_id)
        .eq("shop_id", shop_id)
        .execute()
    )

    return response.data


def get_favorites(access_token: str):
    """Mengambil daftar favorit pengguna."""

    client, user_id = get_authenticated_client(access_token)

    response = (
        client.table("favorites")
        .select("shop_id, created_at")
        .eq("user_id", user_id)
        .execute()
    )

    return response.data
