
from backend.models.coffee_shop import CoffeeShop


COFFEE_SHOPS: list[CoffeeShop] = [
    CoffeeShop(
        id="shop-001",
        name="Brew Demo Coffee",
        address="Mataram, Nusa Tenggara Barat",
        description="Kedai kopi dengan suasana nyaman untuk belajar dan bekerja.",
        category="Specialty Coffee",
        latitude=-8.5833,
        longitude=116.1167,
        price_range="Rp15.000 - Rp35.000"
    ),
    CoffeeShop(
        id="shop-002",
        name="Morning Cup Demo",
        address="Cakranegara, Mataram",
        description="Tempat menikmati kopi dengan suasana santai.",
        category="Coffee Shop",
        latitude=-8.5838,
        longitude=116.1240,
        price_range="Rp10.000 - Rp30.000"
    ),
    CoffeeShop(
        id="shop-003",
        name="Urban Bean Demo",
        address="Ampenan, Mataram",
        description="Kedai kopi bergaya modern dengan berbagai pilihan minuman.",
        category="Modern Cafe",
        latitude=-8.5670,
        longitude=116.0780,
        price_range="Rp18.000 - Rp40.000"
    )
]
