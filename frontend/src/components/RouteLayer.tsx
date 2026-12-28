
"use client";

import { useEffect, useState } from "react";
import { Polyline, useMap } from "react-leaflet";
import type { LatLngBoundsExpression } from "leaflet";

type RouteLayerProps = {
  origin: [number, number];
  destination: [number, number];
  onRouteResult: (
    result: { distance: number; duration: number } | null
  ) => void;
  onLoadingChange: (loading: boolean) => void;
  onError: (message: string) => void;
};

type OSRMResponse = {
  code: string;
  routes?: {
    distance: number;
    duration: number;
    geometry: {
      coordinates: [number, number][];
    };
  }[];
};

export default function RouteLayer({
  origin,
  destination,
  onRouteResult,
  onLoadingChange,
  onError,
}: RouteLayerProps) {
  const map = useMap();

  const [routeCoordinates, setRouteCoordinates] = useState<
    [number, number][]
  >([]);

  useEffect(() => {
    let cancelled = false;

    async function fetchRoute() {
      setRouteCoordinates([]);
      onRouteResult(null);
      onError("");
      onLoadingChange(true);

      try {
        const url =
          `https://router.project-osrm.org/route/v1/driving/` +
          `${origin[1]},${origin[0]};${destination[1]},${destination[0]}` +
          `?overview=full&geometries=geojson`;

        const response = await fetch(url);

        if (!response.ok) {
          throw new Error("Gagal mengambil rute perjalanan.");
        }

        const data: OSRMResponse = await response.json();

        if (data.code !== "Ok" || !data.routes?.length) {
          throw new Error("Rute perjalanan tidak ditemukan.");
        }

        if (cancelled) return;

        const route = data.routes[0];

        const coordinates = route.geometry.coordinates.map(
          ([longitude, latitude]) =>
            [latitude, longitude] as [number, number]
        );

        setRouteCoordinates(coordinates);

        onRouteResult({
          distance: route.distance / 1000,
          duration: route.duration / 60,
        });

        const bounds: LatLngBoundsExpression = coordinates;
        map.fitBounds(bounds, { padding: [35, 35] });
      } catch (error) {
        if (!cancelled) {
          console.error("OSRM routing error:", error);
          onError(
            error instanceof Error
              ? error.message
              : "Terjadi kesalahan saat mengambil rute."
          );
        }
      } finally {
        if (!cancelled) {
          onLoadingChange(false);
        }
      }
    }

    fetchRoute();

    return () => {
      cancelled = true;
    };
  }, [
    origin,
    destination,
    map,
    onRouteResult,
    onLoadingChange,
    onError,
  ]);

  if (routeCoordinates.length === 0) {
    return null;
  }

  return (
    <Polyline
      positions={routeCoordinates}
      pathOptions={{
        color: "#3478c7",
        weight: 5,
        opacity: 0.85,
      }}
    />
  );
}
