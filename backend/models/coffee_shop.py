
from pydantic import BaseModel, Field


class CoffeeShop(BaseModel):
    id: str
    name: str = "Unnamed Coffee Shop"
    address: str = "Address unavailable"
    description: str = "Coffee shop listed on OpenStreetMap."
    category: str = "Coffee Shop"

    latitude: float = Field(ge=-90, le=90)
    longitude: float = Field(ge=-180, le=180)

    price_range: str = "Not available"
