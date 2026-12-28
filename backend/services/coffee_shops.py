
import json
import os
import ssl
from urllib.parse import urlencode
from urllib.request import Request, urlopen
from urllib.error import HTTPError, URLError

import certifi
from dotenv import load_dotenv

from backend.config.supabase_client import supabase
from backend.models.coffee_shop import CoffeeShop


BASE_DIR = os.path.dirname(
    os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
)

load_dotenv(os.path.join(BASE_DIR, ".env"))

GEOAPIFY_API_KEY = os.getenv("GEOAPIFY_API_KEY")

GEOAPIFY_URL = "https://api.geoapify.com/v2/places"

SUPPORTED_RADII = [1000, 5000, 10000, 20000, 30000]


def get_coffee_shops(
    search: str | None = None,
    category: str | None = None,
    latitude: float | None = None,
    longitude: float | None = None,
    radius: int = 30000,
) -> list[CoffeeShop]:

    # Tanpa koordinat GPS, gunakan data Supabase.
    if latitude is None or longitude is None:
        query = supabase.table("coffee_shops").select("*")

        if search:
            query = query.ilike("name", f"%{search}%")

        if category:
            query = query.ilike("category", category)

        response = query.execute()

        return [
            CoffeeShop(**shop)
            for shop in response.data
        ]

    # Validasi koordinat.
    if not -90 <= latitude <= 90:
        raise ValueError("Latitude tidak valid.")

    if not -180 <= longitude <= 180:
        raise ValueError("Longitude tidak valid.")

    if radius not in SUPPORTED_RADII:
        raise ValueError(
            "Radius harus 1000, 5000, 10000, 20000, atau 30000 meter."
        )

    if not GEOAPIFY_API_KEY:
        raise RuntimeError(
            "GEOAPIFY_API_KEY belum dikonfigurasi di file .env."
        )

    # Ambil semua tempat dalam kategori cafe.
    params = {
        "categories": "catering.cafe",
        "filter": (
            f"circle:{longitude},{latitude},{radius}"
        ),
        "bias": f"proximity:{longitude},{latitude}",
        "limit": 100,
        "apiKey": GEOAPIFY_API_KEY,
    }

    url = f"{GEOAPIFY_URL}?{urlencode(params)}"

    request = Request(
        url,
        headers={
            "User-Agent": "BREWTIME-CoffeeDiscovery/1.0",
            "Accept": "application/json",
        },
    )

    context = ssl.create_default_context(
        cafile=certifi.where()
    )

    try:
        with urlopen(
            request,
            context=context,
            timeout=45,
        ) as response:
            data = json.loads(
                response.read().decode("utf-8")
            )

    except HTTPError as error:
        detail = error.read().decode(
            "utf-8", errors="replace"
        )

        raise RuntimeError(
            f"Geoapify HTTP {error.code}: {detail[:300]}"
        ) from error

    except (URLError, TimeoutError, OSError) as error:
        raise RuntimeError(
            f"Gagal menghubungi Geoapify: {error}"
        ) from error

    except (json.JSONDecodeError, UnicodeDecodeError) as error:
        raise RuntimeError(
            "Respons Geoapify bukan JSON yang valid."
        ) from error

    if not isinstance(data, dict):
        raise RuntimeError(
            "Format respons Geoapify tidak valid."
        )

    features = data.get("features", [])

    if not isinstance(features, list):
        raise RuntimeError(
            "Data tempat dari Geoapify tidak valid."
        )

    coffee_shops = []
    seen_ids = set()

    for feature in features:
        properties = feature.get("properties", {})

        if not isinstance(properties, dict):
            continue

        place_id = properties.get("place_id")

        if not place_id:
            continue

        shop_id = f"geoapify-{place_id}"

        if shop_id in seen_ids:
            continue

        seen_ids.add(shop_id)

        name = properties.get("name") or "Unnamed Cafe"

        address = (
            properties.get("formatted")
            or properties.get("address_line2")
            or "Address unavailable"
        )

        lat = properties.get("lat")
        lon = properties.get("lon")

        if lat is None or lon is None:
            continue

        categories = properties.get("categories", [])

        shop_category = (
            "Coffee Shop"
            if "catering.cafe.coffee_shop" in categories
            else "Cafe"
        )

        coffee_shops.append(
            CoffeeShop(
                id=shop_id,
                name=name,
                address=address,
                description="Cafe listed on OpenStreetMap.",
                category=shop_category,
                latitude=lat,
                longitude=lon,
                price_range="Not available",
            )
        )

    # Filter nama dan kategori secara lokal.
    if search:
        keyword = search.strip().casefold()

        coffee_shops = [
            shop
            for shop in coffee_shops
            if keyword in shop.name.casefold()
            or keyword in shop.address.casefold()
        ]

    if category:
        coffee_shops = [
            shop
            for shop in coffee_shops
            if shop.category.casefold() == category.casefold()
        ]

    return coffee_shops
