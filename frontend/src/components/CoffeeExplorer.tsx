"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Search, X } from "lucide-react";

const coffees = [
  {
    id: "gayo",
    name: "Gayo Arabica",
    origin: "Indonesia",
    region: "Aceh, Sumatra",
    variety: "Arabica",
    process: "Washed",
    roast: "Medium",
    flavors: ["Chocolate", "Earthy", "Spice"],
    description: "Kopi dari dataran tinggi Gayo yang dikenal dengan karakter body yang kuat dan rasa yang kompleks.",
    image: "https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=1000&q=85",
  },
  {
    id: "kintamani",
    name: "Kintamani",
    origin: "Indonesia",
    region: "Bali",
    variety: "Arabica",
    process: "Washed",
    roast: "Light",
    flavors: ["Citrus", "Floral", "Sweet"],
    description: "Kopi dataran tinggi Bali yang sering memiliki karakter citrus segar dan rasa yang bersih.",
    image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=1000&q=85",
  },
  {
    id: "toraja",
    name: "Toraja",
    origin: "Indonesia",
    region: "Sulawesi",
    variety: "Arabica",
    process: "Wet Hulled",
    roast: "Medium",
    flavors: ["Spice", "Chocolate", "Earthy"],
    description: "Kopi Sulawesi dengan karakter rasa yang dalam. Pengolahan wet hulled umum ditemukan di wilayah ini.",
    image: "https://images.unsplash.com/photo-1559525839-b184a4d698c7?w=1000&q=85",
  },
  {
    id: "yirgacheffe",
    name: "Yirgacheffe",
    origin: "Ethiopia",
    region: "Yirgacheffe",
    variety: "Arabica",
    process: "Washed",
    roast: "Light",
    flavors: ["Floral", "Citrus", "Tea-like"],
    description: "Kopi Ethiopia yang sering diasosiasikan dengan aroma bunga, citrus, dan karakter menyerupai teh.",
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1000&q=85",
  },
  {
    id: "sidamo",
    name: "Sidamo",
    origin: "Ethiopia",
    region: "Sidama",
    variety: "Arabica",
    process: "Natural",
    roast: "Light",
    flavors: ["Berry", "Floral", "Sweet"],
    description: "Kopi dari Ethiopia dengan profil rasa yang beragam. Proses natural dapat menghasilkan karakter buah yang menonjol.",
    image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=1000&q=85",
  },
  {
    id: "huila",
    name: "Huila",
    origin: "Colombia",
    region: "Huila",
    variety: "Arabica",
    process: "Washed",
    roast: "Medium",
    flavors: ["Caramel", "Citrus", "Red Fruit"],
    description: "Kopi Kolombia yang sering dikenal karena keseimbangan rasa, keasaman cerah, dan rasa manis.",
    image: "https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=1000&q=85",
  },
  {
    id: "cerrado",
    name: "Cerrado",
    origin: "Brazil",
    region: "Minas Gerais",
    variety: "Arabica",
    process: "Natural",
    roast: "Medium",
    flavors: ["Nutty", "Chocolate", "Caramel"],
    description: "Kopi Brasil yang sering memiliki body cukup penuh dengan nuansa kacang dan cokelat.",
    image: "https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=1000&q=85",
  },
  {
    id: "geisha",
    name: "Panama Geisha",
    origin: "Panama",
    region: "Boquete",
    variety: "Geisha",
    process: "Washed",
    roast: "Light",
    flavors: ["Jasmine", "Bergamot", "Peach"],
    description: "Varietas Geisha terkenal dengan kompleksitas aroma floral dan karakter rasa yang elegan.",
    image: "https://images.unsplash.com/photo-1511920170033-f8396924c348?w=1000&q=85",
  },
];

const filterOptions = {
  origin: ["All origins", "Indonesia", "Ethiopia", "Colombia", "Brazil", "Panama"],
  variety: ["All varieties", "Arabica", "Robusta", "Geisha"],
  process: ["All processes", "Washed", "Natural", "Wet Hulled", "Honey", "Anaerobic"],
  roast: ["All roasts", "Light", "Medium", "Medium-Dark", "Dark"],
};

const flavorCategories = [
  {
    id: "fruity",
    name: "Fruity",
    description: "Karakter buah yang segar, cerah, dan terkadang juicy.",
    notes: ["Citrus", "Berry", "Red Fruit", "Peach", "Bergamot"],
  },
  {
    id: "floral",
    name: "Floral",
    description: "Aroma bunga yang lembut, wangi, dan elegan.",
    notes: ["Floral", "Jasmine"],
  },
  {
    id: "sweet",
    name: "Sweet",
    description: "Kesan manis seperti gula, karamel, dan buah matang.",
    notes: ["Sweet", "Caramel"],
  },
  {
    id: "nutty",
    name: "Nutty",
    description: "Nuansa kacang dengan karakter hangat dan lembut.",
    notes: ["Nutty"],
  },
  {
    id: "chocolate",
    name: "Chocolate",
    description: "Karakter cokelat dengan kesan kaya dan familiar.",
    notes: ["Chocolate"],
  },
  {
    id: "spiced",
    name: "Spiced & Earthy",
    description: "Karakter rempah, tanah, dan nuansa yang lebih dalam.",
    notes: ["Spice", "Earthy"],
  },
  {
    id: "tea",
    name: "Tea-like",
    description: "Karakter ringan dan halus yang mengingatkan pada teh.",
    notes: ["Tea-like"],
  },
] as const;

type FilterKey = keyof typeof filterOptions;

export default function CoffeeExplorer() {
  const reduceMotion = useReducedMotion();
  const [search, setSearch] = useState("");
  const [filters, setFilters] = useState({
    origin: "All origins",
    variety: "All varieties",
    process: "All processes",
    roast: "All roasts",
  });
  const [selected, setSelected] = useState<string | null>(null);
  const [selectedFlavor, setSelectedFlavor] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const term = search.toLowerCase().trim();

    return coffees.filter((coffee) => {
      const matchesSearch =
        !term ||
        [coffee.name, coffee.origin, coffee.region, coffee.variety, ...coffee.flavors]
          .join(" ")
          .toLowerCase()
          .includes(term);

      return (
        matchesSearch &&
        (filters.origin === "All origins" || coffee.origin === filters.origin) &&
        (filters.variety === "All varieties" || coffee.variety === filters.variety) &&
        (filters.process === "All processes" || coffee.process === filters.process) &&
        (filters.roast === "All roasts" || coffee.roast === filters.roast)
      );
    });
  }, [search, filters]);

  const activeCoffee = coffees.find((coffee) => coffee.id === selected);

  const activeFlavorCategory = flavorCategories.find((category) =>
    category.notes.includes(selectedFlavor as never)
  );

  const matchingCoffees = useMemo(() => {
    if (!selectedFlavor) return [];

    return coffees.filter((coffee) =>
      coffee.flavors.includes(selectedFlavor)
    );
  }, [selectedFlavor]);

  function updateFilter(key: FilterKey, value: string) {
    setFilters((current) => ({ ...current, [key]: value }));
  }

  function resetFilters() {
    setSearch("");
    setFilters({
      origin: "All origins",
      variety: "All varieties",
      process: "All processes",
      roast: "All roasts",
    });
  }

  return (
    <main className="coffee-explorer-page">
      <header className="ce-header">
        <a href="/" className="ce-brand">BREW<span>TIME.</span></a>
        <nav>
          <a href="/">Home</a>
          <a href="/brewing-guide">Brewing Guide</a>
          <a href="/coffee-map">Coffee Map</a>
        </nav>
      </header>

      <section className="ce-hero">
        <div className="ce-hero-image" />
        <div className="ce-hero-content">
          <span className="ce-eyebrow">A JOURNEY THROUGH COFFEE</span>
          <h1>Explore the<br /><em>world of coffee.</em></h1>
          <p>
            Every origin has a story. Every bean has a character.
            Discover the details behind the coffee in your cup.
          </p>
          <a href="#coffee-catalog" className="ce-hero-link">
            Explore the collection <ArrowDown size={16} />
          </a>
        </div>
        <span className="ce-hero-index">01 — DISCOVER</span>
      </section>

      <section className="ce-intro">
        <span className="ce-eyebrow">THE COFFEE COLLECTION</span>
        <h2>Find your kind<br />of <em>coffee.</em></h2>
        <p>
          Explore coffee origins, varieties, processing methods,
          roast levels, and tasting notes. Flavor descriptions are
          common profiles, not guarantees for every harvest or cup.
        </p>
      </section>

      <section className="ce-flavor-section" id="flavor-wheel">
        <div className="ce-flavor-heading">
          <div>
            <span className="ce-eyebrow">DISCOVER YOUR PALATE</span>
            <h2>Explore the <em>flavors.</em></h2>
            <p>
              Every cup tells a different story. Choose a flavor family
              and discover the coffee notes that match your taste.
            </p>
          </div>
          <span className="ce-flavor-index">02 — TASTE & DISCOVER</span>
        </div>

        <div className="ce-wheel-layout">
          <motion.div
            className="ce-wheel"
            initial={reduceMotion ? false : { opacity: 0, scale: 0.78, rotate: -90 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: reduceMotion ? 0 : 1.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="ce-wheel-center">
              <span>BREW</span>
              <strong>FLAVOR</strong>
              <span>WHEEL</span>
            </div>

            {flavorCategories.map((category, index) => (
              <motion.button
                key={category.id}
                className={`ce-wheel-node ce-wheel-node-${index + 1} ${
                  activeFlavorCategory?.id === category.id ? "active" : ""
                }`}
                initial={reduceMotion ? false : { opacity: 0 }}
                animate={{
                  opacity: 1,
                  boxShadow:
                    activeFlavorCategory?.id === category.id
                      ? "0 8px 25px rgba(56,37,28,.28)"
                      : "0 5px 16px rgba(56,37,28,.07)",
                }}
                transition={{
                  duration: reduceMotion ? 0 : 0.35,
                  delay: reduceMotion ? 0 : 0.45 + index * 0.08,
                }}
                whileHover={reduceMotion ? undefined : {
                  boxShadow: "0 10px 25px rgba(184,121,69,.28)",
                }}
                whileTap={reduceMotion ? undefined : { opacity: 0.75 }}
                onClick={() => setSelectedFlavor(category.notes[0])}
                aria-pressed={activeFlavorCategory?.id === category.id}
              >
                <span>{category.name}</span>
              </motion.button>
            ))}
          </motion.div>

          <AnimatePresence mode="wait">
          <motion.div
            key={selectedFlavor ?? "empty"}
            className="ce-flavor-detail"
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -10 }}
            transition={{ duration: reduceMotion ? 0 : 0.3, ease: "easeOut" }}
          >
            <span className="ce-eyebrow">01 / SELECT A FLAVOR FAMILY</span>
            <h3>
              {activeFlavorCategory
                ? activeFlavorCategory.name
                : "Find your flavor."}
            </h3>
            <p>
              {activeFlavorCategory
                ? activeFlavorCategory.description
                : "Select one of the flavor families on the wheel to begin exploring."}
            </p>

            <span className="ce-flavor-label">FLAVOR NOTES</span>
            <div className="ce-note-options">
              {activeFlavorCategory ? (
                activeFlavorCategory.notes.map((note) => (
                  <button
                    key={note}
                    className={selectedFlavor === note ? "active" : ""}
                    onClick={() => setSelectedFlavor(note)}
                    aria-pressed={selectedFlavor === note}
                  >
                    {note}
                  </button>
                ))
              ) : (
                <span className="ce-note-hint">Choose a category first</span>
              )}
            </div>

            <div className="ce-matching">
              <div className="ce-matching-heading">
                <span className="ce-flavor-label">COFFEE MATCHING</span>
                <span>
                  {matchingCoffees.length.toString().padStart(2, "0")} FOUND
                </span>
              </div>

              {selectedFlavor ? (
                matchingCoffees.length > 0 ? (
                  <div className="ce-match-list">
                    {matchingCoffees.map((coffee) => (
                      <button
                        key={coffee.id}
                        className="ce-match-item"
                        onClick={() => setSelected(coffee.id)}
                      >
                        <span>
                          <strong>{coffee.name}</strong>
                          <small>{coffee.origin} · {coffee.region}</small>
                        </span>
                        <ArrowUpRight size={18} />
                      </button>
                    ))}
                  </div>
                ) : (
                  <p className="ce-no-match">
                    No coffee in the current collection has this note yet.
                  </p>
                )
              ) : (
                <p className="ce-no-match">
                  Your matching coffees will appear here.
                </p>
              )}
            </div>

            {selectedFlavor && (
              <button
                className="ce-flavor-reset"
                onClick={() => setSelectedFlavor(null)}
              >
                Clear flavor selection <X size={14} />
              </button>
            )}
          </motion.div>
          </AnimatePresence>
        </div>
      </section>

      <section className="ce-catalog" id="coffee-catalog">
        <div className="ce-catalog-heading">
          <div>
            <span className="ce-eyebrow">DISCOVER & LEARN</span>
            <h2>The collection</h2>
          </div>
          <span className="ce-count">{filtered.length.toString().padStart(2, "0")} COFFEES</span>
        </div>

        <div className="ce-controls">
          <label className="ce-search">
            <Search size={18} />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search coffee, origin, or flavor..."
              aria-label="Search coffee"
            />
            {search && (
              <button onClick={() => setSearch("")} aria-label="Clear search">
                <X size={16} />
              </button>
            )}
          </label>

          <div className="ce-filters">
            {(Object.keys(filterOptions) as FilterKey[]).map((key) => (
              <select
                key={key}
                value={filters[key]}
                onChange={(event) => updateFilter(key, event.target.value)}
                aria-label={`Filter by ${key}`}
              >
                {filterOptions[key].map((option) => (
                  <option key={option} value={option}>{option}</option>
                ))}
              </select>
            ))}
            <button className="ce-reset" onClick={resetFilters}>Reset</button>
          </div>
        </div>

        {filtered.length > 0 ? (
          <motion.div layout className="ce-grid">
            {filtered.map((coffee, index) => (
              <motion.article
                layout
                key={coffee.id}
                initial={reduceMotion ? false : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: reduceMotion ? 0 : index * 0.04 }}
                className="ce-card"
              >
                <button className="ce-card-button" onClick={() => setSelected(coffee.id)}>
                  <div className="ce-card-image" style={{ backgroundImage: `url("${coffee.image}")` }}>
                    <span className="ce-origin">{coffee.origin}</span>
                    <span className="ce-card-arrow"><ArrowUpRight size={19} /></span>
                  </div>
                  <div className="ce-card-info">
                    <span className="ce-region">{coffee.region}</span>
                    <h3>{coffee.name}</h3>
                    <p>{coffee.variety} <span>·</span> {coffee.roast} Roast</p>
                    <div className="ce-flavors">
                      {coffee.flavors.slice(0, 3).map((flavor) => (
                        <span key={flavor}>{flavor}</span>
                      ))}
                    </div>
                    <span className="ce-learn">Discover coffee <ArrowUpRight size={14} /></span>
                  </div>
                </button>
              </motion.article>
            ))}
          </motion.div>
        ) : (
          <div className="ce-empty">
            <h3>No coffee found.</h3>
            <p>Try another keyword or reset your filters.</p>
            <button onClick={resetFilters}>Clear all filters</button>
          </div>
        )}
      </section>

      <AnimatePresence>
        {activeCoffee && (
          <motion.div
            className="ce-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={`${activeCoffee.name} details`}
              className="ce-detail"
              initial={reduceMotion ? false : { opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 15 }}
              onClick={(event) => event.stopPropagation()}
            >
              <button className="ce-close" onClick={() => setSelected(null)} aria-label="Close details">
                <X />
              </button>
              <div className="ce-detail-image" style={{ backgroundImage: `url("${activeCoffee.image}")` }} />
              <div className="ce-detail-content">
                <span className="ce-eyebrow">{activeCoffee.origin} · {activeCoffee.region}</span>
                <h2>{activeCoffee.name}</h2>
                <p>{activeCoffee.description}</p>
                <dl>
                  <div><dt>Variety</dt><dd>{activeCoffee.variety}</dd></div>
                  <div><dt>Processing</dt><dd>{activeCoffee.process}</dd></div>
                  <div><dt>Roast level</dt><dd>{activeCoffee.roast}</dd></div>
                </dl>
                <span className="ce-detail-label">COMMON FLAVOR NOTES</span>
                <div className="ce-flavors ce-detail-flavors">
                  {activeCoffee.flavors.map((flavor) => <span key={flavor}>{flavor}</span>)}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <footer className="ce-footer">
        <a href="/" className="ce-brand">BREW<span>TIME.</span></a>
        <p>Good coffee begins with curiosity.</p>
        <a href="/brewing-guide">Continue to Brewing Guide <ArrowUpRight size={15} /></a>
      </footer>
    </main>
  );
}


