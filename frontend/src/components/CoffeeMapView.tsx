"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  MapContainer,
  TileLayer,
  CircleMarker,
  Popup,
  useMap,
} from "react-leaflet";
import {
  LocateFixed,
  MapPin,
  Coffee,
  ArrowUpRight,
  Search,
  SlidersHorizontal,
  X,
  Navigation,
  Route,
  Clock3,
  RefreshCw,
} from "lucide-react";

import { supabase } from "@/lib/supabase";
import RouteLayer from "./RouteLayer";
import CoffeeShopDetails from "./CoffeeShopDetails";

type CoffeeShop = {
  id: string;
  name: string;
  address: string;
  description: string;
  category: string;
  latitude: number;
  longitude: number;
  price_range: string;
};

type CoffeeShopWithDistance = CoffeeShop & {
  distance: number | null;
};

type RouteResult = {
  distance: number;
  duration: number;
};

type RatingSummary = {
  average_rating: number | null;
  total_ratings: number;
};

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://127.0.0.1:8000";
const SEARCH_RADIUS = 30000;

function calculateDistance(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const earthRadius = 6371;
  const toRadians = (degrees: number) => (degrees * Math.PI) / 180;

  const dLat = toRadians(lat2 - lat1);
  const dLon = toRadians(lon2 - lon1);

  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRadians(lat1)) *
      Math.cos(toRadians(lat2)) *
      Math.sin(dLon / 2) ** 2;

  return earthRadius * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function formatDistance(distance: number): string {
  if (distance < 1) {
    return `${Math.round(distance * 1000)} m`;
  }

  return `${distance.toFixed(2)} km`;
}

function formatDuration(minutes: number): string {
  const totalMinutes = Math.max(1, Math.round(minutes));

  if (totalMinutes < 60) {
    return `${totalMinutes} menit`;
  }

  const hours = Math.floor(totalMinutes / 60);
  const remainingMinutes = totalMinutes % 60;

  return remainingMinutes > 0
    ? `${hours} jam ${remainingMinutes} menit`
    : `${hours} jam`;
}

function MapController({
  position,
  selectedShop,
}: {
  position: [number, number] | null;
  selectedShop: CoffeeShop | null;
}) {
  const map = useMap();

  useEffect(() => {
    if (selectedShop) {
      map.flyTo(
        [selectedShop.latitude, selectedShop.longitude],
        16
      );
    } else if (position) {
      map.flyTo(position, 15);
    }
  }, [position, selectedShop, map]);

  return null;
}

export default function CoffeeMapView() {
  const [coffeeShops, setCoffeeShops] = useState<CoffeeShop[]>([]);
  const [position, setPosition] = useState<[number, number] | null>(null);
  const [selectedShopId, setSelectedShopId] = useState<string | null>(null);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All Categories");

  const [locationError, setLocationError] = useState("");
  const [loading, setLoading] = useState(true);
  const [apiError, setApiError] = useState("");
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  const [routeShopId, setRouteShopId] = useState<string | null>(null);
  const [routeResult, setRouteResult] = useState<RouteResult | null>(null);
  const [routeLoading, setRouteLoading] = useState(false);
  const [routeError, setRouteError] = useState("");

  // =========================
  // AUTHENTICATION STATE
  // =========================

  const [accessToken, setAccessToken] = useState<string | null>(null);

  // =========================
  // FAVORITES STATE
  // =========================

  const [favoriteIds, setFavoriteIds] = useState<Set<string>>(new Set());
  const [favoriteLoadingShopId, setFavoriteLoadingShopId] =
    useState<string | null>(null);
  const [favoriteError, setFavoriteError] = useState("");

  // =========================
  // RATINGS STATE
  // =========================

  const [ratingSummary, setRatingSummary] = useState<RatingSummary>({
    average_rating: null,
    total_ratings: 0,
  });

  const [userRating, setUserRating] = useState<number | null>(null);
  const [ratingLoading, setRatingLoading] = useState(false);
  const [ratingSubmitting, setRatingSubmitting] = useState(false);
  const [ratingError, setRatingError] = useState("");

  const requestController = useRef<AbortController | null>(null);

  // =========================
  // LOAD FAVORITES
  // =========================

  const loadFavorites = useCallback(async (token: string) => {
    try {
      const response = await fetch(`${API_URL}/favorites`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        cache: "no-store",
      });

      if (!response.ok) {
        throw new Error("Gagal memuat daftar Favorite.");
      }

      const data: { shop_id: string; created_at: string }[] =
        await response.json();

      setFavoriteIds(new Set(data.map((item) => item.shop_id)));
      setFavoriteError("");
    } catch (error) {
      console.error("Load favorites error:", error);

      setFavoriteError(
        error instanceof Error
          ? error.message
          : "Gagal memuat daftar Favorite."
      );
    }
  }, []);

  // =========================
  // SUPABASE AUTH SESSION
  // =========================

  useEffect(() => {
    let active = true;

    async function initializeSession() {
      const { data, error } = await supabase.auth.getSession();

      if (error) {
        console.error("Supabase session error:", error);
        return;
      }

      if (!active) return;

      const token = data.session?.access_token ?? null;
      setAccessToken(token);

      if (token) {
        void loadFavorites(token);
      } else {
        setFavoriteIds(new Set());
      }
    }

    void initializeSession();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      const token = session?.access_token ?? null;

      setAccessToken(token);
      setFavoriteError("");

      if (token) {
        void loadFavorites(token);
      } else {
        setFavoriteIds(new Set());
      }
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, [loadFavorites]);

  // =========================
  // TOGGLE FAVORITE
  // =========================

  const toggleFavorite = useCallback(
    async (shop: CoffeeShop) => {
      if (!accessToken) {
        setFavoriteError(
          "Silakan login terlebih dahulu untuk menyimpan Favorite."
        );
        return;
      }

      if (favoriteLoadingShopId) return;

      const alreadyFavorite = favoriteIds.has(shop.id);

      setFavoriteLoadingShopId(shop.id);
      setFavoriteError("");

      try {
        const response = await fetch(
          alreadyFavorite
            ? `${API_URL}/favorites/${encodeURIComponent(shop.id)}`
            : `${API_URL}/favorites`,
          {
            method: alreadyFavorite ? "DELETE" : "POST",
            headers: {
              Authorization: `Bearer ${accessToken}`,
              ...(alreadyFavorite
                ? {}
                : { "Content-Type": "application/json" }),
            },
            ...(alreadyFavorite
              ? {}
              : { body: JSON.stringify(shop) }),
          }
        );

        const result = await response.json().catch(() => null);

        if (!response.ok) {
          throw new Error(
            result?.detail ||
              "Favorite gagal diperbarui. Silakan coba lagi."
          );
        }

        setFavoriteIds((previous) => {
          const updated = new Set(previous);

          if (alreadyFavorite) {
            updated.delete(shop.id);
          } else {
            updated.add(shop.id);
          }

          return updated;
        });
      } catch (error) {
        console.error("Favorite error:", error);

        setFavoriteError(
          error instanceof Error
            ? error.message
            : "Favorite gagal diperbarui."
        );
      } finally {
        setFavoriteLoadingShopId(null);
      }
    },
    [accessToken, favoriteIds, favoriteLoadingShopId]
  );

  // =========================
  // LOAD RATINGS
  // =========================

  const loadRatings = useCallback(
    async (shop: CoffeeShop, token: string | null) => {
      setRatingLoading(true);
      setRatingSummary({
        average_rating: null,
        total_ratings: 0,
      });
      setUserRating(null);
      setRatingError("");

      try {
        const response = await fetch(
          `${API_URL}/coffee-shops/${encodeURIComponent(shop.id)}/ratings`,
          {
            cache: "no-store",
          }
        );

        if (!response.ok) {
          throw new Error("Gagal memuat rating kedai kopi.");
        }

        const data = await response.json();

        setRatingSummary({
          average_rating: data.average_rating ?? null,
          total_ratings: data.total_ratings ?? 0,
        });

        if (!token) {
          setUserRating(null);
          return;
        }

        const userResponse = await fetch(
          `${API_URL}/coffee-shops/${encodeURIComponent(shop.id)}/ratings/me`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
            cache: "no-store",
          }
        );

        if (!userResponse.ok) {
          throw new Error("Gagal memuat rating akun kamu.");
        }

        const userData = await userResponse.json();

        setUserRating(userData.rating ?? null);
      } catch (error) {
        console.error("Load ratings error:", error);

        setRatingError(
          error instanceof Error
            ? error.message
            : "Gagal memuat rating."
        );
      } finally {
        setRatingLoading(false);
      }
    },
    []
  );

  // =========================
  // SUBMIT RATING
  // =========================

  const submitRating = useCallback(
    async (shop: CoffeeShop, rating: number) => {
      if (!accessToken) {
        setRatingError(
          "Silakan login terlebih dahulu untuk memberikan rating."
        );
        return;
      }

      if (ratingSubmitting) return;

      if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
        setRatingError("Rating harus berada antara 1 sampai 5.");
        return;
      }

      setRatingSubmitting(true);
      setRatingError("");

      try {
        const response = await fetch(
          `${API_URL}/coffee-shops/${encodeURIComponent(shop.id)}/ratings`,
          {
            method: "POST",
            headers: {
              Authorization: `Bearer ${accessToken}`,
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              shop,
              rating,
            }),
          }
        );

        const result = await response.json().catch(() => null);

        if (!response.ok) {
          throw new Error(
            result?.detail || "Rating gagal disimpan."
          );
        }

        setUserRating(rating);

        await loadRatings(shop, accessToken);
      } catch (error) {
        console.error("Submit rating error:", error);

        setRatingError(
          error instanceof Error
            ? error.message
            : "Rating gagal disimpan."
        );
      } finally {
        setRatingSubmitting(false);
      }
    },
    [accessToken, ratingSubmitting, loadRatings]
  );

  // =========================
  // LOAD COFFEE SHOPS
  // =========================

  const loadCoffeeShops = useCallback(
    async (coordinates?: [number, number]) => {
      requestController.current?.abort();

      const controller = new AbortController();
      requestController.current = controller;

      setLoading(true);
      setApiError("");

      try {
        const url = new URL(`${API_URL}/coffee-shops`);

        if (coordinates) {
          url.searchParams.set("latitude", String(coordinates[0]));
          url.searchParams.set("longitude", String(coordinates[1]));
          url.searchParams.set("radius", String(SEARCH_RADIUS));
        }

        const response = await fetch(url.toString(), {
          signal: controller.signal,
          cache: "no-store",
        });

        if (!response.ok) {
          const errorData = await response.json().catch(() => null);

          throw new Error(
            errorData?.detail || "Gagal mengambil data kedai kopi."
          );
        }

        const data: CoffeeShop[] = await response.json();

        if (!Array.isArray(data)) {
          throw new Error("Format data kedai kopi tidak valid.");
        }

        if (!controller.signal.aborted) {
          setCoffeeShops(data);
          setLastUpdated(new Date());
          setSelectedShopId(null);
          setCategory("All Categories");
        }
      } catch (error) {
        if (error instanceof Error && error.name === "AbortError") {
          return;
        }

        console.error("Coffee shop API error:", error);

        if (!controller.signal.aborted) {
          setApiError(
            error instanceof Error
              ? error.message
              : "Data kedai kopi gagal dimuat."
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    },
    []
  );

  // =========================
  // GPS INITIALIZATION
  // =========================

  useEffect(() => {
    if (!navigator.geolocation) {
      const unsupportedTimer = window.setTimeout(() => {
        setLocationError("Browser tidak mendukung GPS.");
        void loadCoffeeShops();
      }, 0);

      return () => {
        window.clearTimeout(unsupportedTimer);
        requestController.current?.abort();
      };
    }

    const timeout = window.setTimeout(() => {
      setLocationError(
        "Permintaan GPS terlalu lama. Menggunakan data tanpa lokasi."
      );
      void loadCoffeeShops();
    }, 12000);

    navigator.geolocation.getCurrentPosition(
      (result) => {
        window.clearTimeout(timeout);

        const coordinates: [number, number] = [
          result.coords.latitude,
          result.coords.longitude,
        ];

        setPosition(coordinates);
        setLocationError("");
        void loadCoffeeShops(coordinates);
      },
      (error) => {
        window.clearTimeout(timeout);

        if (error.code === error.PERMISSION_DENIED) {
          setLocationError(
            "Izin lokasi ditolak. Aktifkan GPS untuk mencari cafe di sekitar kamu."
          );
        } else {
          setLocationError(
            "Lokasi tidak tersedia. Menggunakan data tanpa GPS."
          );
        }

        void loadCoffeeShops();
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 60000,
      }
    );

    return () => {
      window.clearTimeout(timeout);
      requestController.current?.abort();
    };
  }, [loadCoffeeShops]);

  // =========================
  // FILTER AND DISTANCE
  // =========================

  const categories = useMemo(
    () => [
      "All Categories",
      ...Array.from(
        new Set(coffeeShops.map((shop) => shop.category))
      ),
    ],
    [coffeeShops]
  );

  const shopsWithDistance = useMemo<CoffeeShopWithDistance[]>(() => {
    return coffeeShops.map((shop) => ({
      ...shop,
      distance: position
        ? calculateDistance(
            position[0],
            position[1],
            shop.latitude,
            shop.longitude
          )
        : null,
    }));
  }, [coffeeShops, position]);

  const filteredShops = useMemo(() => {
    const keyword = search.trim().toLowerCase();

    const results = shopsWithDistance.filter((shop) => {
      const matchesSearch =
        shop.name.toLowerCase().includes(keyword) ||
        shop.address.toLowerCase().includes(keyword);

      const matchesCategory =
        category === "All Categories" ||
        shop.category === category;

      return matchesSearch && matchesCategory;
    });

    if (position) {
      results.sort(
        (a, b) => (a.distance ?? Infinity) - (b.distance ?? Infinity)
      );
    }

    return results;
  }, [shopsWithDistance, search, category, position]);

  const selectedShop =
    filteredShops.find((shop) => shop.id === selectedShopId) ?? null;

  const routeShop =
    coffeeShops.find((shop) => shop.id === routeShopId) ?? null;

  // =========================
  // LOAD SELECTED SHOP RATINGS
  // =========================

  useEffect(() => {
    if (!selectedShop) return;

    const ratingTimer = window.setTimeout(() => {
      void loadRatings(selectedShop, accessToken);
    }, 0);

    return () => {
      window.clearTimeout(ratingTimer);
    };
  }, [selectedShop, accessToken, loadRatings]);

  const routeOrigin = useMemo<[number, number] | null>(
    () => (position ? [position[0], position[1]] : null),
    [position]
  );

  const routeDestination = useMemo<[number, number] | null>(
    () =>
      routeShop
        ? [routeShop.latitude, routeShop.longitude]
        : null,
    [routeShop]
  );

  // =========================
  // ROUTE HANDLERS
  // =========================

  const handleRouteResult = useCallback(
    (result: RouteResult | null) => {
      setRouteResult(result);
    },
    []
  );

  const handleRouteLoading = useCallback((value: boolean) => {
    setRouteLoading(value);
  }, []);

  const handleRouteError = useCallback((message: string) => {
    setRouteError(message);
  }, []);

  function clearRoute() {
    setRouteShopId(null);
    setRouteResult(null);
    setRouteLoading(false);
    setRouteError("");
  }

  function locateUser() {
    if (!navigator.geolocation) {
      setLocationError("Browser kamu tidak mendukung GPS.");
      return;
    }

    setLocationError("");
    clearRoute();

    navigator.geolocation.getCurrentPosition(
      (result) => {
        const coordinates: [number, number] = [
          result.coords.latitude,
          result.coords.longitude,
        ];

        setPosition(coordinates);
        setSearch("");
        setSelectedShopId(null);

        void loadCoffeeShops(coordinates);
      },
      () => {
        setLocationError(
          "Lokasi tidak dapat diakses. Periksa izin lokasi browser."
        );
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 60000,
      }
    );
  }

  function refreshCoffeeShops() {
    clearRoute();

    if (position) {
      void loadCoffeeShops(position);
    } else {
      locateUser();
    }
  }

  function selectShop(shop: CoffeeShop) {
    clearRoute();
    setFavoriteError("");
    setRatingError("");
    setSelectedShopId(shop.id);
  }

  function getDirections(shop: CoffeeShop) {
    if (!position) {
      setRouteError(
        "Aktifkan GPS terlebih dahulu dengan tombol My location."
      );
      setRouteShopId(null);
      return;
    }

    setSelectedShopId(shop.id);
    setRouteResult(null);
    setRouteError("");
    setRouteLoading(true);
    setRouteShopId(shop.id);
  }

  function clearFilters() {
    setSearch("");
    setCategory("All Categories");
    setSelectedShopId(null);
    clearRoute();
  }

  // =========================
  // RENDER
  // =========================

  return (
    <section className="coffee-map-wrapper">
      <div className="coffee-map-toolbar">
        <div>
          <span className="eyebrow">EXPLORE NEARBY</span>
          <h2>Find your coffee spot.</h2>
          <p>Explore coffee destinations around your location.</p>
        </div>

        <div className="map-toolbar-actions">
          <button
            type="button"
            className="locate-button"
            onClick={locateUser}
            disabled={loading}
          >
            <LocateFixed size={17} />
            My location
          </button>

          <button
            type="button"
            className="locate-button"
            onClick={refreshCoffeeShops}
            disabled={loading}
            aria-label="Refresh coffee shop data"
          >
            <RefreshCw
              size={16}
              className={loading ? "refresh-spinning" : ""}
            />
            Refresh
          </button>
        </div>
      </div>

      {loading && (
        <p className="map-loading" aria-live="polite">
          Finding coffee destinations near you...
        </p>
      )}

      {apiError && (
        <p className="map-error" role="alert">
          {apiError}
        </p>
      )}

      {locationError && (
        <p className="map-error" role="status">
          {locationError}
        </p>
      )}

      <div className="coffee-map-canvas">
        <MapContainer
          center={[-8.5833, 116.1167]}
          zoom={13}
          scrollWheelZoom={true}
          className="leaflet-map"
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          <MapController
            position={position}
            selectedShop={selectedShop}
          />

          {filteredShops.map((shop) => (
            <CircleMarker
              key={shop.id}
              center={[shop.latitude, shop.longitude]}
              radius={selectedShopId === shop.id ? 13 : 9}
              eventHandlers={{
                click: () => selectShop(shop),
              }}
              pathOptions={{
                color: "#fff8ee",
                fillColor:
                  selectedShopId === shop.id ? "#3478c7" : "#a9683f",
                fillOpacity: 1,
                weight: 3,
              }}
            >
              <Popup>
                <strong>{shop.name}</strong>
                <br />
                {shop.category}
                <br />
                {shop.address}
                <br />
                {shop.price_range}
                <br />
                {shop.distance !== null
                  ? `Distance: ${formatDistance(shop.distance)}`
                  : "Enable GPS to calculate distance"}
                <br />
                {shop.description}
              </Popup>
            </CircleMarker>
          ))}

          {position && (
            <CircleMarker
              center={position}
              radius={9}
              pathOptions={{
                color: "#ffffff",
                fillColor: "#3478c7",
                fillOpacity: 1,
                weight: 3,
              }}
            >
              <Popup>Your current location</Popup>
            </CircleMarker>
          )}

          {routeOrigin && routeDestination && routeShopId && (
            <RouteLayer
              origin={routeOrigin}
              destination={routeDestination}
              onRouteResult={handleRouteResult}
              onLoadingChange={handleRouteLoading}
              onError={handleRouteError}
            />
          )}
        </MapContainer>
      </div>

      <div className="map-legend">
        <span>
          <MapPin size={15} /> Coffee shops
        </span>

        <span className="user-location-legend">
          <span /> Your location
        </span>

        <span>
          <span
            style={{
              display: "inline-block",
              width: 18,
              height: 4,
              background: "#3478c7",
              borderRadius: 4,
              marginRight: 6,
              verticalAlign: "middle",
            }}
          />
          Travel route
        </span>
      </div>

      <p className="map-disclaimer">
        Place information is sourced dynamically from Geoapify and
        OpenStreetMap. Distances are approximate straight-line distances.
        Road routes and travel estimates are provided by OSRM.
      </p>

      {lastUpdated && (
        <p className="map-disclaimer" aria-live="polite">
          Last updated: {lastUpdated.toLocaleTimeString("id-ID")}
        </p>
      )}

      {routeShopId && (
        <div className="selected-shop-panel">
          <div>
            <span className="eyebrow">YOUR DESTINATION</span>
            <h3>{routeShop?.name ?? "Selected coffee shop"}</h3>
            <p>{routeShop?.address}</p>
          </div>

          {routeLoading && (
            <p className="route-loading">
              Finding the best available road route...
            </p>
          )}

          {routeError && (
            <p className="route-error" role="alert">
              {routeError}
            </p>
          )}

          {routeResult && (
            <div className="route-summary">
              <div>
                <Route size={18} />
                <span>
                  <strong>{routeResult.distance.toFixed(2)} km</strong>
                  <small>Road distance</small>
                </span>
              </div>

              <div>
                <Clock3 size={18} />
                <span>
                  <strong>{formatDuration(routeResult.duration)}</strong>
                  <small>Estimated driving time</small>
                </span>
              </div>
            </div>
          )}

          <button
            type="button"
            className="route-clear-button"
            onClick={clearRoute}
          >
            <X size={15} />
            Clear route
          </button>
        </div>
      )}

      <div className="coffee-shop-list-section">
        <div className="coffee-shop-list-heading">
          <div>
            <span className="eyebrow">COFFEE DISCOVERY</span>
            <h3>Discover coffee shops.</h3>
          </div>

          <span className="coffee-shop-count">
            {filteredShops.length} of {coffeeShops.length} places
          </span>
        </div>

        <div className="coffee-shop-filters">
          <div className="coffee-search-box">
            <Search size={17} />

            <input
              type="search"
              placeholder="Search coffee shops..."
              value={search}
              onChange={(event) => {
                setSearch(event.target.value);
                setSelectedShopId(null);
                clearRoute();
              }}
              aria-label="Search coffee shops by name or address"
            />

            {search && (
              <button
                type="button"
                className="clear-search-button"
                aria-label="Clear search"
                onClick={() => {
                  setSearch("");
                  setSelectedShopId(null);
                  clearRoute();
                }}
              >
                <X size={15} />
              </button>
            )}
          </div>

          <div className="coffee-category-filter">
            <SlidersHorizontal size={16} />

            <select
              value={category}
              onChange={(event) => {
                setCategory(event.target.value);
                setSelectedShopId(null);
                clearRoute();
              }}
              aria-label="Filter coffee shop category"
            >
              {categories.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>
        </div>

        {(search || category !== "All Categories") && (
          <button
            type="button"
            className="reset-filter-button"
            onClick={clearFilters}
          >
            <X size={14} />
            Clear filters
          </button>
        )}

        {loading && (
          <p className="map-loading">Loading destinations...</p>
        )}

        {!loading && !apiError && filteredShops.length === 0 && (
          <div className="coffee-empty-state">
            <Coffee size={28} />
            <h4>No coffee shops found.</h4>
            <p>Try another search or category.</p>
            <button type="button" onClick={clearFilters}>
              Clear filters
            </button>
          </div>
        )}

        <div className="coffee-shop-list">
          {filteredShops.map((shop) => (
            <button
              type="button"
              key={shop.id}
              className={`coffee-shop-card ${
                selectedShopId === shop.id ? "selected" : ""
              }`}
              onClick={() => selectShop(shop)}
            >
              <div className="coffee-shop-card-icon">
                <Coffee size={21} />
              </div>

              <div className="coffee-shop-card-content">
                <span className="coffee-shop-category">
                  {shop.category}
                </span>

                <h4>{shop.name}</h4>
                <p>{shop.address}</p>
                <strong>{shop.price_range}</strong>

                <span className="coffee-shop-distance">
                  <Navigation size={12} />
                  {shop.distance !== null
                    ? `${formatDistance(shop.distance)} away`
                    : "Enable GPS for distance"}
                </span>
              </div>

              <ArrowUpRight
                size={18}
                className="coffee-shop-card-arrow"
              />
            </button>
          ))}
        </div>

        <div className="route-instruction">
          <Route size={18} />
          <p>
            Select a coffee shop, then use the button below to
            calculate its road route from your current location.
          </p>
        </div>

        {selectedShop && (
          <>
            <CoffeeShopDetails
              shop={selectedShop}
              distance={selectedShop.distance}
              isFavorite={favoriteIds.has(selectedShop.id)}
              isFavoriteLoading={
                favoriteLoadingShopId === selectedShop.id
              }
              onToggleFavorite={() => {
                void toggleFavorite(selectedShop);
              }}
              onGetDirections={() => getDirections(selectedShop)}
              averageRating={ratingSummary.average_rating}
              totalRatings={ratingSummary.total_ratings}
              userRating={userRating}
              isRatingLoading={ratingLoading || ratingSubmitting}
              onSubmitRating={(rating) => {
                void submitRating(selectedShop, rating);
              }}
            />

            {favoriteError && (
              <p className="map-error" role="alert">
                {favoriteError}
              </p>
            )}

            {ratingError && (
              <p className="map-error" role="alert">
                {ratingError}
              </p>
            )}
          </>
        )}
      </div>
    </section>
  );
}