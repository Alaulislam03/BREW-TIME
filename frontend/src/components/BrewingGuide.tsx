"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Coffee,
  Droplets,
  Scale,
  Thermometer,
  Timer,
} from "lucide-react";
import AuthNavigation from "@/components/AuthNavigation";
import Reveal from "@/components/Reveal";

const methods = [
  {
    id: "v60",
    name: "V60",
    category: "POUR OVER",
    subtitle: "Clean, bright & expressive",
    description: "A hand-poured method that highlights the delicate character and clarity of specialty coffee.",
    ratio: 15,
    temperature: "90–94°C",
    time: "2:30–3:30",
    grind: "Medium",
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1400&q=90",
    steps: [
      { title: "Prepare your filter", detail: "Place the paper filter inside your V60 dripper. Rinse it with hot water to remove the paper taste and warm your server.", duration: "30 sec" },
      { title: "Add your coffee", detail: "Add 15 grams of freshly ground coffee. Level the coffee bed gently before pouring.", duration: "15 sec" },
      { title: "Bloom", detail: "Pour 30 grams of water evenly over the coffee. Let the grounds release trapped gas.", duration: "30–40 sec" },
      { title: "First pour", detail: "Pour slowly in circular movements until your scale reaches approximately 120 grams.", duration: "45 sec" },
      { title: "Final pour", detail: "Continue pouring gently until you reach 225 grams of total water. Allow the coffee to draw down.", duration: "60–90 sec" },
    ],
  },
  {
    id: "french-press",
    name: "French Press",
    category: "IMMERSION",
    subtitle: "Rich, full-bodied & smooth",
    description: "An immersion brewing method that creates a full-bodied cup while preserving many of the coffee's natural oils.",
    ratio: 15,
    temperature: "92–96°C",
    time: "4–5 min",
    grind: "Coarse",
    image: "https://images.unsplash.com/photo-1517256673644-36ad11246d21?w=1400&q=90",
    steps: [
      { title: "Preheat the press", detail: "Rinse the French Press with hot water and discard the water.", duration: "30 sec" },
      { title: "Add coffee", detail: "Add your coarse-ground coffee into the empty French Press.", duration: "15 sec" },
      { title: "Pour water", detail: "Pour hot water over the coffee, making sure all grounds are saturated.", duration: "30 sec" },
      { title: "Steep", detail: "Place the lid on top without pressing. Let the coffee steep.", duration: "4 min" },
      { title: "Press and serve", detail: "Press the plunger slowly and serve immediately to avoid over-extraction.", duration: "30 sec" },
    ],
  },
  {
    id: "aeropress",
    name: "AeroPress",
    category: "PRESSURE",
    subtitle: "Balanced, versatile & playful",
    description: "A compact brewer that combines immersion and pressure to create a versatile coffee experience.",
    ratio: 15,
    temperature: "80–90°C",
    time: "1:30–2:30",
    grind: "Medium-fine",
    image: "https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=1400&q=90",
    steps: [
      { title: "Prepare AeroPress", detail: "Insert the paper filter into the cap, rinse it, and assemble your AeroPress.", duration: "30 sec" },
      { title: "Add coffee", detail: "Add your ground coffee into the chamber.", duration: "15 sec" },
      { title: "Add water", detail: "Pour hot water into the chamber and gently stir to saturate the grounds.", duration: "30 sec" },
      { title: "Steep", detail: "Insert the plunger slightly to create a seal. Let the coffee steep.", duration: "1 min" },
      { title: "Press", detail: "Press slowly and steadily until you hear the final hiss.", duration: "30 sec" },
    ],
  },
  {
    id: "espresso",
    name: "Espresso",
    category: "PRESSURE",
    subtitle: "Intense, concentrated & bold",
    description: "A concentrated coffee brewed by forcing hot water through finely ground coffee under pressure.",
    ratio: 2,
    temperature: "90–96°C",
    time: "25–30 sec",
    grind: "Fine",
    image: "https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=1400&q=90",
    steps: [
      { title: "Prepare the basket", detail: "Make sure your portafilter basket is clean and dry.", duration: "10 sec" },
      { title: "Dose your coffee", detail: "Dose the appropriate amount of finely ground coffee into the basket.", duration: "10 sec" },
      { title: "Distribute and tamp", detail: "Distribute the grounds evenly and tamp with a level surface.", duration: "15 sec" },
      { title: "Lock the portafilter", detail: "Insert and lock the portafilter into the espresso machine.", duration: "5 sec" },
      { title: "Extract", detail: "Start extraction and observe the espresso flow into your cup.", duration: "25–30 sec" },
    ],
  },
  {
    id: "moka",
    name: "Moka Pot",
    category: "STOVETOP",
    subtitle: "Strong, aromatic & comforting",
    description: "A classic stovetop coffee maker that uses steam pressure to brew a strong and aromatic cup.",
    ratio: 10,
    temperature: "Hot water",
    time: "4–6 min",
    grind: "Medium-fine",
    image: "https://images.unsplash.com/photo-1498804103079-a6351b050096?w=1400&q=90",
    steps: [
      { title: "Prepare the base", detail: "Fill the bottom chamber with hot water up to the safety valve.", duration: "30 sec" },
      { title: "Fill the basket", detail: "Add ground coffee into the filter basket. Level it without tamping.", duration: "20 sec" },
      { title: "Assemble", detail: "Place the basket into the base and carefully screw the upper chamber on.", duration: "20 sec" },
      { title: "Heat gently", detail: "Place on low to medium heat with the lid open so you can observe the flow.", duration: "3–5 min" },
      { title: "Finish brewing", detail: "Remove from heat when the coffee flow turns pale and begins to sputter.", duration: "30 sec" },
    ],
  },
  {
    id: "cold-brew",
    name: "Cold Brew",
    category: "COLD EXTRACTION",
    subtitle: "Sweet, mellow & refreshing",
    description: "Coffee extracted slowly with cold or room-temperature water for a mellow and refreshing result.",
    ratio: 8,
    temperature: "Cold / room temp",
    time: "12–18 hours",
    grind: "Coarse",
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=1400&q=90",
    steps: [
      { title: "Grind your coffee", detail: "Prepare a coarse grind to make filtration easier after steeping.", duration: "1 min" },
      { title: "Combine coffee and water", detail: "Add coffee and cold water into a clean jar. Stir gently until saturated.", duration: "2 min" },
      { title: "Steep", detail: "Cover the jar and place it in the refrigerator.", duration: "12–18 hours" },
      { title: "Filter", detail: "Strain through a fine mesh and then a paper filter if needed.", duration: "5 min" },
      { title: "Serve", detail: "Serve over ice. Dilute the concentrate with water or milk according to taste.", duration: "1 min" },
    ],
  },
];

export default function BrewingGuide() {
  const [selectedId, setSelectedId] = useState("v60");
  const [stepIndex, setStepIndex] = useState(0);
  const [coffee, setCoffee] = useState(15);
  const [ratio, setRatio] = useState(15);

  const selected = methods.find((method) => method.id === selectedId) ?? methods[0];
  const water = Math.round(coffee * ratio);
  const step = selected.steps[stepIndex];

  function selectMethod(id: string) {
    const method = methods.find((item) => item.id === id);
    if (!method) return;
    setSelectedId(id);
    setStepIndex(0);
    setRatio(method.ratio);
  }

  return (
    <main className="brewing-page">
      <header className="site-header">
        <div className="container nav-wrapper">
          <a href="/" className="brand">
            <span className="brand-icon"><Coffee size={21} strokeWidth={1.7} /></span>
            <span>BREW<span className="brand-light">TIME.</span><small>YOUR COFFEE COMPANION</small></span>
          </a>
          <nav className="desktop-nav">
            <a href="/">Home</a>
            <a href="/brewing-guide" aria-current="page">Brewing Guide</a>
            <a href="/coffee-map">Find Coffee</a>
          </nav>
          <AuthNavigation />
          <details className="mobile-menu">
            <summary aria-label="Toggle navigation menu"><Coffee size={22} /></summary>
            <nav className="mobile-nav">
              <a href="/">Home</a>
              <a href="/brewing-guide">Brewing Guide</a>
              <a href="/coffee-map">Find Coffee</a>
              <a href="/auth/login">Sign In</a>
            </nav>
          </details>
        </div>
      </header>

      <section className="brew-hero">
        <div className="brew-hero-image" style={{ backgroundImage: `url("${selected.image}")` }} />
        <div className="brew-hero-shade" />
        <div className="container brew-hero-content">
          <Reveal>
            <span className="brew-eyebrow">THE ART OF MAKING COFFEE · BREWING JOURNAL</span>
            <h1>Find your own<br /><em>way to brew.</em></h1>
            <p>Every brewing method tells a different story. Discover the process, understand the details, and create a cup that feels like yours.</p>
            <a href="#methods" className="brew-hero-link">EXPLORE THE METHODS <ArrowUpRight size={16} /></a>
          </Reveal>
          <span className="brew-hero-index">BREWING NOTES — 001 / 006</span>
        </div>
      </section>

      <section className="brew-intro container">
        <Reveal>
          <span className="brew-kicker">A WORLD IN EVERY CUP</span>
          <h2>Different tools.<br /><em>Different experiences.</em></h2>
          <p>From a delicate pour-over to a slow cold extraction, the way you brew shapes the taste, texture, and character of your coffee.</p>
        </Reveal>
      </section>

      <section className="brew-methods-section" id="methods">
        <div className="container">
          <div className="brew-section-heading">
            <div>
              <span className="brew-kicker">CHOOSE YOUR BREW</span>
              <h2>Explore the methods</h2>
            </div>
            <span className="brew-count">06 METHODS / ONE JOURNEY</span>
          </div>

          <div className="brew-method-grid">
            {methods.map((method, index) => (
              <motion.button
                type="button"
                key={method.id}
                className={`brew-method-card ${selectedId === method.id ? "is-selected" : ""}`}
                onClick={() => selectMethod(method.id)}
                whileHover={{ y: -5 }}
                whileTap={{ scale: 0.98 }}
              >
                <span className="brew-method-number">0{index + 1}</span>
                <span className="brew-method-name">{method.name}</span>
                <span className="brew-method-subtitle">{method.subtitle}</span>
                <span className="brew-method-category">{method.category}</span>
                <ArrowUpRight className="brew-method-arrow" size={19} />
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      <section className="brew-detail-section">
        <div className="container">
          <AnimatePresence mode="wait">
            <motion.div
              key={selected.id}
              className="brew-detail-layout"
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35 }}
            >
              <div className="brew-detail-image" style={{ backgroundImage: `url("${selected.image}")` }}>
                <span>METHOD STUDY / {selected.category}</span>
              </div>
              <div className="brew-detail-copy">
                <span className="brew-kicker">GET TO KNOW THE METHOD</span>
                <h2>{selected.name}<br /><em>{selected.subtitle}</em></h2>
                <p>{selected.description}</p>
                <div className="brew-spec-grid">
                  <div><Timer size={17} /><small>BREW TIME</small><strong>{selected.time}</strong></div>
                  <div><Thermometer size={17} /><small>TEMPERATURE</small><strong>{selected.temperature}</strong></div>
                  <div><Scale size={17} /><small>GRIND SIZE</small><strong>{selected.grind}</strong></div>
                  <div><Droplets size={17} /><small>STARTING RATIO</small><strong>1:{selected.ratio}</strong></div>
                </div>
                <span className="brew-note">These are starting recipes. Adjust to your beans, equipment, and taste.</span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      <section className="brew-steps-section">
        <div className="container">
          <div className="brew-section-heading">
            <div>
              <span className="brew-kicker">FROM BEAN TO CUP</span>
              <h2>The brewing ritual</h2>
            </div>
            <span className="brew-count">{selected.name.toUpperCase()} / STEP {stepIndex + 1} OF {selected.steps.length}</span>
          </div>

          <div className="brew-step-layout">
            <div className="brew-step-progress">
              {selected.steps.map((item, index) => (
                <button
                  type="button"
                  key={item.title}
                  className={`brew-step-tab ${index === stepIndex ? "active" : ""} ${index < stepIndex ? "completed" : ""}`}
                  onClick={() => setStepIndex(index)}
                >
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  {item.title}
                </button>
              ))}
            </div>

            <div className="brew-step-stage">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${selected.id}-${stepIndex}`}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -15 }}
                  transition={{ duration: 0.3 }}
                >
                  <span className="brew-kicker">STEP {String(stepIndex + 1).padStart(2, "0")}</span>
                  <h3>{step.title}</h3>
                  <p>{step.detail}</p>
                  <div className="brew-step-duration"><Timer size={17} /> ESTIMATED TIME: {step.duration}</div>
                </motion.div>
              </AnimatePresence>
              <div className="brew-step-controls">
                <button type="button" onClick={() => setStepIndex((current) => Math.max(0, current - 1))} disabled={stepIndex === 0}>
                  <ArrowLeft size={17} /> PREVIOUS
                </button>
                <button type="button" onClick={() => setStepIndex((current) => current === selected.steps.length - 1 ? 0 : current + 1)}>
                  {stepIndex === selected.steps.length - 1 ? "START AGAIN" : "NEXT STEP"} <ArrowRight size={17} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="brew-calculator-section">
        <div className="container brew-calculator-layout">
          <Reveal>
            <span className="brew-kicker">A LITTLE BREWING SCIENCE</span>
            <h2>Balance makes<br /><em>the perfect cup.</em></h2>
            <p>The coffee-to-water ratio is a simple starting point for controlling strength. Change the amount and ratio to calculate your recipe.</p>
            <div className="brew-ratio-note">A common starting point for filter coffee is around 1:15. Taste is personal, so feel free to experiment.</div>
          </Reveal>

          <div className="brew-calculator">
            <span className="brew-kicker">YOUR BREW RECIPE</span>
            <h3>Ratio calculator</h3>
            <label htmlFor="brew-coffee">COFFEE AMOUNT (GRAMS)</label>
            <div className="brew-input-wrap">
              <input id="brew-coffee" type="number" min="1" max="1000" value={coffee} onChange={(event) => setCoffee(Math.max(1, Math.min(1000, Number(event.target.value) || 1)))} />
              <span>GRAMS</span>
            </div>
            <label htmlFor="brew-ratio">WATER RATIO (1:X)</label>
            <div className="brew-input-wrap">
              <input id="brew-ratio" type="number" min="1" max="30" step="0.5" value={ratio} onChange={(event) => setRatio(Math.max(1, Math.min(30, Number(event.target.value) || 1)))} />
              <span>RATIO</span>
            </div>
            <div className="brew-result">
              <span>YOU WILL NEED</span>
              <strong>{water.toLocaleString("id-ID")} <small>ml water</small></strong>
              <p>{coffee}g coffee · 1:{ratio} ratio</p>
            </div>
            <button type="button" className="brew-reset" onClick={() => { setCoffee(15); setRatio(selected.ratio); }}>RESET RECIPE <ArrowUpRight size={16} /></button>
          </div>
        </div>
      </section>

      <section className="brew-closing">
        <div className="container">
          <span className="brew-kicker">TAKE YOUR TIME</span>
          <h2>Good coffee is a<br /><em>beautiful ritual.</em></h2>
          <a href="/">BACK TO BREW TIME <ArrowUpRight size={16} /></a>
        </div>
      </section>

      <footer className="brew-footer">
        <div className="container">
          <span>BREW<span className="brand-light">TIME.</span></span>
          <p>GOOD COFFEE. GOOD MOMENTS.</p>
          <a href="/">BACK TO HOME ↑</a>
        </div>
      </footer>
    </main>
  );
}