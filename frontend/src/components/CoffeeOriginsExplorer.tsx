"use client";

import { useEffect, useState } from "react";
import {
  MapContainer,
  TileLayer,
  CircleMarker,
  Popup,
  useMap,
} from "react-leaflet";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  Coffee,
  MapPin,
  Globe2,
} from "lucide-react";
import "leaflet/dist/leaflet.css";

type Origin = {
  id: string;
  country: string;
  region: string;
  coordinates: [number, number];
  description: string;
  varieties: string[];
  process: string[];
  flavors: string[];
  elevation: string;
  image: string;
};

const origins: Origin[] = [
  {
    id: "indonesia",
    country: "Indonesia",
    region: "Gayo, Aceh · Kintamani, Bali · Toraja, Sulawesi",
    coordinates: [-2.5, 117],
    description:
      "An archipelago of diverse coffee landscapes, from volcanic highlands to tropical mountain regions. Indonesian coffee is known for its distinctive processing traditions and rich flavor profiles.",
    varieties: ["Gayo Arabica", "Typica", "S795", "Catimor"],
    process: ["Wet Hulled", "Washed", "Natural"],
    flavors: ["Earthy", "Chocolate", "Spice", "Herbal"],
    elevation: "1,000–1,700 masl",
    image:
      "https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=1000&q=85",
  },
  {
    id: "ethiopia",
    country: "Ethiopia",
    region: "Yirgacheffe · Sidama · Guji",
    coordinates: [8.5, 39.5],
    description:
      "Often celebrated as the birthplace of Arabica coffee, Ethiopia offers remarkable genetic diversity and distinctive regional identities shaped by generations of coffee culture.",
    varieties: ["Heirloom varieties", "74110", "74112"],
    process: ["Washed", "Natural"],
    flavors: ["Jasmine", "Bergamot", "Berry", "Tea-like"],
    elevation: "1,500–2,200 masl",
    image:
      "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=1000&q=85",
  },
  {
    id: "colombia",
    country: "Colombia",
    region: "Huila · Nariño · Antioquia",
    coordinates: [4.5, -74],
    description:
      "Colombia's mountainous terrain and varied microclimates create a wide spectrum of specialty coffees, with strong regional identities and a long-established coffee-growing heritage.",
    varieties: ["Caturra", "Castillo", "Typica", "Colombia"],
    process: ["Washed", "Natural", "Honey"],
    flavors: ["Caramel", "Red Fruit", "Citrus", "Chocolate"],
    elevation: "1,200–2,000 masl",
    image:
      "https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=1000&q=85",
  },
  {
    id: "brazil",
    country: "Brazil",
    region: "Cerrado Mineiro · Sul de Minas · Mogiana",
    coordinates: [-14, -52],
    description:
      "Brazil is a major coffee-producing country with expansive growing regions. Its varied landscapes and processing traditions produce coffees ranging from sweet and nutty to fruity and complex.",
    varieties: ["Mundo Novo", "Catuai", "Bourbon", "Arara"],
    process: ["Natural", "Pulped Natural", "Washed"],
    flavors: ["Chocolate", "Nutty", "Caramel", "Sweet"],
    elevation: "800–1,400 masl",
    image:
      "https://images.unsplash.com/photo-1559525839-b184a4d698c7?w=1000&q=85",
  },
  {
    id: "panama",
    country: "Panama",
    region: "Boquete · Volcán · Renacimiento",
    coordinates: [8.5, -82.5],
    description:
      "Panama's highland coffee regions are internationally recognized for carefully cultivated specialty lots, including the celebrated Geisha variety.",
    varieties: ["Geisha", "Catuai", "Typica"],
    process: ["Washed", "Natural", "Honey"],
    flavors: ["Jasmine", "Bergamot", "Peach", "Floral"],
    elevation: "1,200–1,900 masl",
    image:
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1000&q=85",
  },
];

function MapController({ origin }: { origin: Origin }) {
  const map = useMap();

  useEffect(() => {
    map.flyTo(origin.coordinates, 4, { duration: 1.4 });
  }, [map, origin]);

  return null;
}

export default function CoffeeOriginsExplorer() {
  const [selectedId, setSelectedId] = useState("indonesia");
  const reduceMotion = useReducedMotion();

  const selected =
    origins.find((origin) => origin.id === selectedId) ?? origins[0];

  return (
    <main className="origins-page">
      <header className="origins-header">
        <Link href="/" className="origins-brand">
          <span className="origins-brand-icon"><Coffee size={20} /></span>
          <span>BREW<span>TIME.</span></span>
        </Link>

        <Link href="/" className="origins-back">
          <ArrowLeft size={16} /> Back to home
        </Link>
      </header>

      <section className="origins-hero">
        <div className="origins-hero-image" />
        <div className="origins-hero-content">
          <span className="origins-eyebrow">A JOURNEY THROUGH COFFEE CULTURE</span>
          <h1>
            Every coffee
            <br /> has a <em>place.</em>
          </h1>
          <p>
            Discover the landscapes, people, and traditions
            behind the world's most remarkable coffee origins.
          </p>
          <a href="#origin-map" className="origins-hero-link">
            Explore the origins <ArrowUpRight size={17} />
          </a>
        </div>
        <span className="origins-hero-index">01 — THE ORIGIN COLLECTION</span>
      </section>

      <section className="origins-intro">
        <span className="origins-eyebrow">FROM FARM TO CUP</span>
        <h2>
          Explore coffee
          <br /> around the <em>world.</em>
        </h2>
        <p>
          Each growing region has its own climate, soil, varieties,
          and traditions. Select a country to discover its coffee story.
        </p>
      </section>

      <section className="origins-explorer" id="origin-map">
        <div className="origins-section-heading">
          <div>
            <span className="origins-eyebrow">THE INTERACTIVE ATLAS</span>
            <h2>Choose an origin.</h2>
          </div>
          <span className="origins-country-count">
            <Globe2 size={15} /> 05 ORIGINS
          </span>
        </div>

        <div className="origins-country-tabs">
          {origins.map((origin, index) => (
            <button
              key={origin.id}
              type="button"
              className={selectedId === origin.id ? "active" : ""}
              onClick={() => setSelectedId(origin.id)}
            >
              <span>0{index + 1}</span>
              {origin.country}
            </button>
          ))}
        </div>

        <div className="origins-map-layout">
          <div className="origins-map-frame">
            <MapContainer
              center={[12, 5]}
              zoom={2}
              minZoom={2}
              maxZoom={7}
              scrollWheelZoom={false}
              worldCopyJump
              className="origins-map"
            >
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              <MapController origin={selected} />

              {origins.map((origin) => (
                <CircleMarker
                  key={origin.id}
                  center={origin.coordinates}
                  radius={selectedId === origin.id ? 11 : 7}
                  pathOptions={{
                    color: "#fffdf8",
                    weight: 2,
                    fillColor: selectedId === origin.id ? "#b87945" : "#62402d",
                    fillOpacity: 1,
                  }}
                  eventHandlers={{
                    click: () => setSelectedId(origin.id),
                  }}
                >
                  <Popup>{origin.country}</Popup>
                </CircleMarker>
              ))}
            </MapContainer>
            <div className="origins-map-caption">
              <MapPin size={14} />
              SELECT A MARKER OR COUNTRY TO EXPLORE
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.article
              key={selected.id}
              className="origins-detail"
              initial={reduceMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
            >
              <div
                className="origins-detail-image"
                style={{ backgroundImage: `url("${selected.image}")` }}
              >
                <span>COFFEE ORIGIN / {selected.country.toUpperCase()}</span>
              </div>

              <div className="origins-detail-content">
                <span className="origins-eyebrow">DISCOVER THE REGION</span>
                <h3>{selected.country}</h3>
                <p className="origins-region">{selected.region}</p>
                <p className="origins-description">{selected.description}</p>

                <div className="origins-detail-facts">
                  <div>
                    <span>GROWING ALTITUDE</span>
                    <strong>{selected.elevation}</strong>
                  </div>
                  <div>
                    <span>PROCESSING</span>
                    <strong>{selected.process.join(" · ")}</strong>
                  </div>
                </div>

                <div className="origins-tags-section">
                  <span>COMMON VARIETIES</span>
                  <div className="origins-tags">
                    {selected.varieties.map((item) => (
                      <span key={item}>{item}</span>
                    ))}
                  </div>
                </div>

                <div className="origins-tags-section">
                  <span>COMMON FLAVOR NOTES</span>
                  <div className="origins-tags">
                    {selected.flavors.map((item) => (
                      <span key={item}>{item}</span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.article>
          </AnimatePresence>
        </div>
      </section>

      <footer className="origins-footer">
        <Link href="/">BREW<span>TIME.</span></Link>
        <p>GOOD COFFEE BEGINS WITH A STORY.</p>
      </footer>
    </main>
  );
}
