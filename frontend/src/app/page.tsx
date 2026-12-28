
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Coffee,
  Compass,
  MapPin,
  Menu,
  Star,
} from "lucide-react";

import DailyQuote from "@/components/DailyQuote";
import CoffeeHistoryTimeline from "@/components/CoffeeHistoryTimeline";
import Reveal from "@/components/Reveal";
import AuthNavigation from "@/components/AuthNavigation";

const coffeeCategories = [
  {
    number: "01",
    title: "Coffee Origins",
    description: "Discover where exceptional coffee begins.",
    image:
      "https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=900&q=85",
  },
  {
    number: "02",
    title: "Bean Varieties",
    description: "Explore the character of every coffee bean.",
    image:
      "https://images.unsplash.com/photo-1559525839-b184a4d698c7?w=900&q=85",
  },
  {
    number: "03",
    title: "Flavor Notes",
    description: "Find the flavors that speak to you.",
    image:
      "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=900&q=85",
  },
];

const guides = [
  {
    number: "01",
    title: "Brewing Methods",
    description: "From French press to pour over, discover your brewing style.",
    href: "/brewing-guide",
  },
  {
    number: "02",
    title: "Coffee Time",
    description: "Find a mindful time to enjoy your daily coffee.",
    href: "/coffee-time",
  },
  {
    number: "03",
    title: "Understanding Caffeine",
    description: "Learn about caffeine and make informed coffee choices.",
  },
  {
    number: "04",
    title: "Coffee Basics",
    description: "A simple guide for anyone beginning their coffee journey.",
  },
];

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <div className="container nav-wrapper">
          <a href="#" className="brand">
            <span className="brand-icon">
              <Coffee size={21} strokeWidth={1.7} />
            </span>
            <span>
              BREW<span className="brand-light">TIME.</span>
              <small>YOUR COFFEE COMPANION</small>
            </span>
          </a>

          <nav className="desktop-nav">
            <a href="#explore">Explore</a>
            <a href="#guide">Coffee Guide</a>
            <a href="/coffee-time">Coffee Time</a>
            <a href="#discover">Find Coffee</a>
            <a href="#about">About</a>
          </nav>

          <AuthNavigation />

          <details className="mobile-menu">
            <summary aria-label="Toggle navigation menu">
              <Menu size={23} />
            </summary>

            <nav className="mobile-nav">
              <a href="#explore">Explore</a>
              <a href="#guide">Coffee Guide</a>
            <a href="/coffee-time">Coffee Time</a>
              <a href="#discover">Find Coffee</a>
              <a href="#about">About</a>
              <a href="/auth/login">Sign In</a>
              <a href="/auth/register">Create Account</a>
            </nav>
          </details>
        </div>
      </header>

      <section className="hero">
        <div className="hero-image" />
        <div className="hero-overlay" />

        <div className="container hero-content">
          <div className="hero-copy">
            <span className="hero-label">
              <span className="label-dot" />
              A LITTLE MORE THAN JUST COFFEE
            </span>

            <h1>
              Find your
              <br />
              perfect <em>brew.</em>
            </h1>

            <p>
              Discover coffee culture, explore brewing knowledge,
              and find your next favorite coffee spot.
            </p>

            <div className="hero-actions">
              <a href="#explore" className="primary-button">
                Explore coffee <ArrowUpRight size={17} />
              </a>
              <a href="#discover" className="text-button">
                Find a coffee shop <ArrowRight size={16} />
              </a>
            </div>
          </div>

          <div className="hero-bottom">
            <span>GOOD COFFEE. GOOD MOMENTS.</span>
            <a href="#quote">
              SCROLL TO EXPLORE <ArrowDown size={14} />
            </a>
          </div>
        </div>
      </section>

      <section className="quote-section" id="quote">
        <DailyQuote />
      </section>

      <CoffeeHistoryTimeline />

      <section className="section-padding explore-section" id="explore">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="eyebrow">THE WORLD OF COFFEE</span>
              <h2>
                There&apos;s more to
                <br />
                <em>every cup.</em>
              </h2>
            </div>
            <p>
              Get to know the stories, origins, and flavors
              behind the coffee you love.
            </p>
          </div>

          <div className="explore-grid">
            {coffeeCategories.map((item) => (
              <Reveal key={item.number} delay={Number(item.number) * 0.12}>
                <a href={item.number === "01" ? "/coffee-origins" : "/coffee-explorer"} className="explore-card">
                <div
                  className="explore-image"
                  style={{ backgroundImage: `url("${item.image}")` }}
                >
                  <span className="card-number">{item.number}</span>
                  <span className="card-arrow">
                    <ArrowUpRight size={19} />
                  </span>
                </div>

                <div className="explore-card-info">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="guide-section section-padding" id="guide">
        <div className="container guide-layout">
          <div className="guide-intro">
            <span className="eyebrow">LEARN SOMETHING NEW</span>
            <h2>
              Your guide to
              <br />
              better <em>coffee.</em>
            </h2>
            <p>
              Whether you&apos;re a curious beginner or a coffee
              enthusiast, there&apos;s always something new to learn.
            </p>
            <a href="#discover" className="dark-button">
              Start exploring <ArrowUpRight size={16} />
            </a>
          </div>

          <div className="guide-list">
            {guides.map((guide) => (
              <Reveal key={guide.number} delay={Number(guide.number) * 0.12}>
                <a href={guide.href ?? "#discover"} className="guide-item">
                <span className="guide-number">{guide.number}</span>
                <div>
                  <h3>{guide.title}</h3>
                  <p>{guide.description}</p>
                </div>
                <ArrowUpRight className="guide-arrow" size={20} />
              
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="discover-section section-padding" id="discover">
        <div className="container discover-layout">
          <div className="discover-image">
            <div className="image-caption">
              <MapPin size={15} />
              YOUR NEXT COFFEE DESTINATION
            </div>
          </div>

          <div className="discover-copy">
            <span className="eyebrow">GOOD PLACES, GOOD COFFEE</span>
            <h2>
              Your next
              <br />
              coffee spot
              <br />
              is <em>waiting.</em>
            </h2>
            <p>
              Discover coffee shops around you. Explore their
              locations, learn more about each place, and save
              your favorites.
            </p>

            <a href="/coffee-map" className="primary-button">
              <Compass size={17} />
              Explore coffee map
              <ArrowUpRight size={17} />
            </a>

            <div className="discover-note">
              <Star size={15} />
              FIND. EXPLORE. SAVE YOUR FAVORITES.
            </div>
          </div>
        </div>
      </section>

      <footer className="site-footer" id="about">
        <div className="container footer-top">
          <div className="footer-brand">
            <a href="#" className="brand footer-logo">
              <span className="brand-icon">
                <Coffee size={21} />
              </span>
              <span>
                BREW<span className="brand-light">TIME.</span>
                <small>YOUR COFFEE COMPANION</small>
              </span>
            </a>
            <p>
              A place to explore coffee, discover knowledge,
              and find your next favorite cafÃƒÆ’Ã‚Â©.
            </p>
          </div>

          <div className="footer-links">
            <span>EXPLORE</span>
            <a href="#explore">Coffee Explorer</a>
            <a href="#guide">Coffee Guide</a>
            <a href="/coffee-time">Coffee Time</a>
            <a href="#discover">Coffee Map</a>
          </div>

          <div className="footer-links">
            <span>BREW TIME</span>
            <a href="#quote">Daily Quote</a>
            <a href="#about">About Us</a>
          </div>
        </div>

        <div className="container footer-bottom">
          <span>Ãƒâ€šÃ‚Â© 2026 BREW TIME. ALL RIGHTS RESERVED.</span>
          <span>MADE WITH CARE & COFFEE.</span>
        </div>
      </footer>
    </main>
  );
}




