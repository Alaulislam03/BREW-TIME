
from pydantic import BaseModel, Field

from backend.models.coffee_shop import CoffeeShop


class RatingCreate(BaseModel):
    shop: CoffeeShop
    rating: int = Field(ge=1, le=5)


class RatingResponse(BaseModel):
    user_id: str
    shop_id: str
    rating: int = Field(ge=1, le=5)
