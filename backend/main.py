
from fastapi import FastAPI, HTTPException, Query, Header
from fastapi.middleware.cors import CORSMiddleware

from backend.algorithms.dijkstra import dijkstra
from backend.mathematics.graphs import add_edge, add_vertex

from backend.models.auth import (
    RegisterRequest,
    LoginRequest,
    LogoutRequest,
)
from backend.models.coffee_shop import CoffeeShop
from backend.models.rating import RatingCreate
from backend.models.shortest_path import ShortestPathRequest

from backend.services.coffee_shops import (
    get_coffee_shops as fetch_coffee_shops
)
from backend.services.favorites_db import (
    add_favorite,
    remove_favorite,
    get_favorites
)
from backend.services.ratings_db import (
    submit_rating,
    get_user_rating,
    get_shop_ratings,
    get_average_rating
)
from backend.services.auth import (
    register_user,
    login_user,
    logout_user
)


# =========================
# APPLICATION CONFIGURATION
# =========================

app = FastAPI(
    title="BREW TIME API",
    description="Backend API untuk platform BREW TIME",
    version="1.1.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://127.0.0.1:3000",
        "https://localhost:3000",
        "https://127.0.0.1:3000",
        "https://172.0.170.144:3000",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# =========================
# GENERAL
# =========================

@app.get("/")
def home():
    return {
        "message": "Welcome to BREW TIME API!",
        "status": "running"
    }


@app.get("/health")
def health_check():
    return {"status": "healthy"}


# =========================
# AUTHORIZATION HELPER
# =========================

def extract_access_token(authorization: str | None) -> str:
    if not authorization:
        raise HTTPException(
            status_code=401,
            detail="Authorization header is required."
        )

    scheme, separator, token = authorization.partition(" ")

    if (
        scheme.lower() != "bearer"
        or not separator
        or not token.strip()
    ):
        raise HTTPException(
            status_code=401,
            detail="Invalid authorization format. Use Bearer token."
        )

    return token.strip()


# =========================
# DIJKSTRA
# =========================

@app.post("/shortest-path")
def calculate_shortest_path(request: ShortestPathRequest):
    graph = {}

    try:
        for vertex in request.vertices:
            add_vertex(graph, vertex)

        for edge in request.edges:
            add_edge(
                graph,
                edge.source,
                edge.target,
                edge.weight
            )

        path, distance = dijkstra(
            graph,
            request.start,
            request.target
        )

        if not path:
            raise HTTPException(
                status_code=404,
                detail="No path found between the selected vertices."
            )

        return {
            "start": request.start,
            "target": request.target,
            "path": path,
            "distance": distance
        }

    except HTTPException:
        raise

    except ValueError as error:
        raise HTTPException(
            status_code=400,
            detail=str(error)
        ) from error


# =========================
# COFFEE SHOPS - DYNAMIC GEOAPIFY
# =========================

SUPPORTED_RADII = [1000, 5000, 10000, 20000, 30000]


@app.get("/coffee-shops", response_model=list[CoffeeShop])
def get_coffee_shops(
    search: str | None = Query(default=None),
    category: str | None = Query(default=None),
    latitude: float | None = Query(
        default=None,
        ge=-90,
        le=90
    ),
    longitude: float | None = Query(
        default=None,
        ge=-180,
        le=180
    ),
    radius: int = Query(default=30000)
):
    try:
        if (latitude is None) != (longitude is None):
            raise HTTPException(
                status_code=400,
                detail="Latitude and longitude must be provided together."
            )

        if radius not in SUPPORTED_RADII:
            raise HTTPException(
                status_code=400,
                detail=(
                    "Radius must be 1000, 5000, 10000, "
                    "20000, or 30000 meters."
                )
            )

        return fetch_coffee_shops(
            search=search,
            category=category,
            latitude=latitude,
            longitude=longitude,
            radius=radius
        )

    except HTTPException:
        raise

    except ValueError as error:
        raise HTTPException(
            status_code=400,
            detail=str(error)
        ) from error

    except RuntimeError as error:
        raise HTTPException(
            status_code=503,
            detail=str(error)
        ) from error

    except Exception as error:
        raise HTTPException(
            status_code=500,
            detail="Failed to retrieve coffee shops."
        ) from error


# =========================
# FAVORITES - SUPABASE
# =========================

@app.post("/favorites")
def create_favorite(
    shop: CoffeeShop,
    authorization: str | None = Header(default=None)
):
    access_token = extract_access_token(authorization)

    try:
        result = add_favorite(
            access_token,
            shop
        )

        return {
            "message": "Coffee shop added to favorites.",
            "data": result
        }

    except ValueError as error:
        raise HTTPException(
            status_code=401,
            detail=str(error)
        ) from error

    except Exception as error:
        raise HTTPException(
            status_code=400,
            detail=(
                "Failed to add favorite. "
                "Check shop data or duplicate favorite."
            )
        ) from error


@app.get("/favorites")
def list_favorites(
    authorization: str | None = Header(default=None)
):
    access_token = extract_access_token(authorization)

    try:
        return get_favorites(access_token)

    except ValueError as error:
        raise HTTPException(
            status_code=401,
            detail=str(error)
        ) from error

    except Exception as error:
        raise HTTPException(
            status_code=500,
            detail="Failed to retrieve favorites."
        ) from error


@app.delete("/favorites/{shop_id}")
def delete_favorite(
    shop_id: str,
    authorization: str | None = Header(default=None)
):
    access_token = extract_access_token(authorization)

    try:
        result = remove_favorite(
            access_token,
            shop_id
        )

        if not result:
            raise HTTPException(
                status_code=404,
                detail="Favorite not found."
            )

        return {
            "message": "Coffee shop removed from favorites.",
            "data": result
        }

    except HTTPException:
        raise

    except ValueError as error:
        raise HTTPException(
            status_code=401,
            detail=str(error)
        ) from error

    except Exception as error:
        raise HTTPException(
            status_code=500,
            detail="Failed to remove favorite."
        ) from error



# =========================
# RATINGS - SUPABASE
# =========================

@app.post("/coffee-shops/{shop_id}/ratings")
def create_rating(
    shop_id: str,
    request: RatingCreate,
    authorization: str | None = Header(default=None)
):
    access_token = extract_access_token(authorization)

    try:
        if request.shop.id != shop_id:
            raise HTTPException(
                status_code=400,
                detail="Shop ID does not match the request."
            )

        result, data = submit_rating(
            access_token,
            request.shop,
            request.rating
        )

        return {
            "message": f"Rating {result} successfully.",
            "data": data[0] if data else None
        }

    except HTTPException:
        raise

    except ValueError as error:
        raise HTTPException(
            status_code=400,
            detail=str(error)
        ) from error

    except Exception as error:
        raise HTTPException(
            status_code=500,
            detail="Failed to save rating."
        ) from error


@app.get("/coffee-shops/{shop_id}/ratings")
def list_ratings(shop_id: str):
    try:
        ratings = get_shop_ratings(shop_id)

        return {
            "shop_id": shop_id,
            "ratings": ratings,
            "total_ratings": len(ratings),
            "average_rating": (
                round(sum(ratings) / len(ratings), 2)
                if ratings else None
            )
        }

    except Exception as error:
        raise HTTPException(
            status_code=500,
            detail="Failed to retrieve ratings."
        ) from error


@app.get("/coffee-shops/{shop_id}/ratings/me")
def read_user_rating(
    shop_id: str,
    authorization: str | None = Header(default=None)
):
    access_token = extract_access_token(authorization)

    try:
        rating = get_user_rating(
            access_token,
            shop_id
        )

        return {
            "shop_id": shop_id,
            "rating": rating
        }

    except ValueError as error:
        raise HTTPException(
            status_code=401,
            detail=str(error)
        ) from error

    except Exception as error:
        raise HTTPException(
            status_code=500,
            detail="Failed to retrieve user rating."
        ) from error


# =========================
# AUTHENTICATION
# =========================

@app.post("/auth/register")
def register(request: RegisterRequest):
    try:
        response = register_user(
            request.email,
            request.password,
            request.display_name
        )

        user = response.user

        return {
            "message": "Registration request successful.",
            "user_id": user.id if user else None,
            "email": user.email if user else request.email
        }

    except Exception as error:
        raise HTTPException(
            status_code=400,
            detail=str(error)
        ) from error


@app.post("/auth/login")
def login(request: LoginRequest):
    try:
        response = login_user(
            request.email,
            request.password
        )

        return {
            "message": "Login successful.",
            "user_id": response.user.id,
            "email": response.user.email,
            "access_token": response.session.access_token,
            "refresh_token": response.session.refresh_token
        }

    except Exception as error:
        raise HTTPException(
            status_code=401,
            detail="Invalid email or password."
        ) from error


@app.post("/auth/logout")
def logout(request: LogoutRequest):
    try:
        logout_user(
            request.access_token,
            request.refresh_token
        )

        return {
            "message": "Logout successful."
        }

    except Exception as error:
        raise HTTPException(
            status_code=401,
            detail="Logout failed. Session may be invalid or expired."
        ) from error
