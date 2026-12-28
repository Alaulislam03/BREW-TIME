
"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { ArrowLeft, Coffee } from "lucide-react";

const CoffeeMapView = dynamic(
  () => import("@/components/CoffeeMapView"),
  {
    ssr: false,
    loading: () => (
      <p className="map-loading">Preparing your coffee map...</p>
    ),
  }
);

export default function CoffeeMapPage() {
  return (
    <main className="map-page">
      <header className="map-page-header">
        <Link href="/" className="map-back-link">
          <ArrowLeft size={17} />
          Back to home
        </Link>

        <Link href="/" className="brand map-brand">
          <span className="brand-icon">
            <Coffee size={21} />
          </span>
          <span>
            BREW<span className="brand-light">TIME.</span>
            <small>YOUR COFFEE COMPANION</small>
          </span>
        </Link>
      </header>

      <div className="container map-page-content">
        <CoffeeMapView />
      </div>
    </main>
  );
}
