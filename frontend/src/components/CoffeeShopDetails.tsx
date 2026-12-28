
"use client";

import { useState } from "react";
import {
  Coffee,
  MapPin,
  Heart,
  Star,
  Navigation,
  LoaderCircle,
} from "lucide-react";

type CoffeeShop = {
  id: string;
  name: string;
  address: string;
  description: string;
  category: string;
  price_range: string;
  latitude: number;
  longitude: number;
};

type CoffeeShopDetailsProps = {
  shop: CoffeeShop;
  distance: number | null;
  isFavorite: boolean;
  isFavoriteLoading: boolean;
  onToggleFavorite: () => void;
  onGetDirections: () => void;

  averageRating: number | null;
  totalRatings: number;
  userRating: number | null;
  isRatingLoading: boolean;
  onSubmitRating: (rating: number) => void;
};

export default function CoffeeShopDetails({
  shop,
  distance,
  isFavorite,
  isFavoriteLoading,
  onToggleFavorite,
  onGetDirections,
  averageRating,
  totalRatings,
  userRating,
  isRatingLoading,
  onSubmitRating,
}: CoffeeShopDetailsProps) {
  const [hoverRating, setHoverRating] = useState(0);

  function formatDistance(value: number) {
    if (value < 1) {
      return `${Math.round(value * 1000)} m`;
    }

    return `${value.toFixed(2)} km`;
  }

  return (
    <section className="coffee-detail-card">
      <div className="coffee-detail-header">
        <div className="coffee-detail-icon">
          <Coffee size={25} />
        </div>

        <div className="coffee-detail-heading">
          <span className="eyebrow">
            COFFEE SHOP DETAILS
          </span>

          <h3>{shop.name}</h3>

          <span className="coffee-detail-category">
            {shop.category}
          </span>
        </div>
      </div>

      <div className="coffee-detail-information">
        <div className="coffee-detail-info-item">
          <MapPin size={17} />
          <span>{shop.address}</span>
        </div>

        <div className="coffee-detail-info-item">
          <Coffee size={17} />
          <span>{shop.description}</span>
        </div>
      </div>

      <div className="coffee-detail-price">
        <span>PRICE RANGE</span>
        <strong>{shop.price_range}</strong>
      </div>

      {distance !== null && (
        <div className="coffee-detail-distance">
          <Navigation size={15} />
          <span>
            {formatDistance(distance)} from your location
          </span>
        </div>
      )}

      <div className="coffee-detail-rating">
        <div>
          <span className="eyebrow">CUSTOMER RATING</span>

          <div className="coffee-detail-rating-summary">
            <Star
              size={19}
              fill="currentColor"
              className="text-amber-500"
            />

            <strong>
              {averageRating !== null
                ? averageRating.toFixed(1)
                : "No rating"}
            </strong>

            <span>
              ({totalRatings} reviews)
            </span>
          </div>
        </div>

        <div className="coffee-detail-rating-input">
          <span>
            {userRating
              ? `Your rating: ${userRating}/5`
              : "Rate this coffee shop"}
          </span>

          <div
            className="flex items-center gap-1"
            onMouseLeave={() => setHoverRating(0)}
          >
            {[1, 2, 3, 4, 5].map((value) => (
              <button
                key={value}
                type="button"
                disabled={isRatingLoading}
                onMouseEnter={() => setHoverRating(value)}
                onFocus={() => setHoverRating(value)}
                onBlur={() => setHoverRating(0)}
                onClick={() => onSubmitRating(value)}
                aria-label={`Give ${value} stars`}
                title={`Give ${value} stars`}
              >
                {isRatingLoading && userRating === value ? (
                  <LoaderCircle
                    size={21}
                    className="animate-spin"
                  />
                ) : (
                  <Star
                    size={21}
                    fill={
                      value <= (hoverRating || userRating || 0)
                        ? "currentColor"
                        : "none"
                    }
                    className={
                      value <= (hoverRating || userRating || 0)
                        ? "text-amber-500"
                        : "text-stone-400"
                    }
                  />
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="coffee-detail-actions">
        <button
          type="button"
          className="coffee-detail-action"
          onClick={onToggleFavorite}
          disabled={isFavoriteLoading}
          aria-pressed={isFavorite}
          title={
            isFavorite
              ? "Remove from favorites"
              : "Add to favorites"
          }
        >
          {isFavoriteLoading ? (
            <LoaderCircle size={17} className="animate-spin" />
          ) : (
            <Heart
              size={17}
              fill={isFavorite ? "currentColor" : "none"}
            />
          )}

          {isFavorite
            ? "Favorited"
            : isFavoriteLoading
              ? "Saving..."
              : "Favorite"}
        </button>

        <button
          type="button"
          className="coffee-detail-directions"
          onClick={onGetDirections}
        >
          <Navigation size={17} />
          Get Directions
        </button>
      </div>
    </section>
  );
}
