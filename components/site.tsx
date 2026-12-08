"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  cityAreas,
  stateDirectory,
  toLocationSlug,
} from "../lib/location-data";

const phone = "919092438897";
export function Header() {
  const [open, setOpen] = useState(false);
  const closeMenu = () => setOpen(false);

  return (
    <header>
      <nav className="navbar container">
        <Link className="brand" href="/">
          <img src="/vvv-packers-logo.jpeg" alt="VVV Packers and Movers logo" />
          <span>
            <b>VVV</b>
            <span>PACKERS &amp; MOVERS</span>
          </span>
        </Link>
        <div className={`navlinks ${open ? "open" : ""}`}>
          <Link href="/" onClick={closeMenu}>
            Home
          </Link>
          <Link href="/services" onClick={closeMenu}>
            Services
          </Link>
          <Link href="/packers-movers/madurai" onClick={closeMenu}>
            Madurai
          </Link>
          <Link
            className="desktop-locations"
            href="/locations"
            onClick={closeMenu}
          >
            Locations
          </Link>
          <div className="mobile-location-picker">
            <details>
              <summary>
                Locations <span>Choose state, city &amp; area</span>
              </summary>
              <div className="location-menu-states">
                {stateDirectory.map((state) => (
                  <details className="location-menu-state" key={state.slug}>
                    <summary>{state.name}</summary>
                    <div className="location-menu-cities">
                      {state.cities.map((city) =>
                        cityAreas[city]?.length ? (
                          <details className="location-menu-city" key={city}>
                            <summary>
                              {city}
                              <small>Choose area</small>
                            </summary>
                            <div className="location-menu-areas">
                              {cityAreas[city].map((area) => (
                                <Link
                                  href={`/locations/${state.slug}/${toLocationSlug(city)}/${toLocationSlug(area)}`}
                                  onClick={closeMenu}
                                  prefetch={false}
                                  key={area}
                                >
                                  {area}
                                </Link>
                              ))}
                            </div>
                          </details>
                        ) : (
                          <Link
                            href={`/locations/${state.slug}/${toLocationSlug(city)}`}
                            onClick={closeMenu}
                            prefetch={false}
                            key={city}
                          >
                            {city}
                            <small>Open city page</small>
                          </Link>
                        ),
                      )}
                    </div>
                  </details>
                ))}
              </div>
            </details>
          </div>
          <Link href="/about" onClick={closeMenu}>
            About Us
          </Link>
          <Link className="btn" href="/contact" onClick={closeMenu}>
            Get Free Quote
          </Link>
        </div>
        <button
          className="menu-toggle"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label="Toggle menu"
        >
          ☰
        </button>
      </nav>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <Link className="brand" href="/">
            <img src="/vvv-packers-logo.jpeg" alt="VVV Packers and Movers" />
            <span>
              <b>VVV</b>
              <span>PACKERS &amp; MOVERS</span>
            </span>
          </Link>
          <p style={{ marginTop: 15 }}>
            Professional packers and movers in Madurai for safe local, domestic
            and interstate relocations.
          </p>
        </div>
        <div>
          <h3>Services</h3>
          <ul>
            <li>
              <Link href="/services">House Shifting</Link>
            </li>
            <li>
              <Link href="/services">Office Relocation</Link>
            </li>
            <li>
              <Link href="/services">Packing &amp; Unpacking</Link>
            </li>
            <li>
              <Link href="/services">Commercial Moving</Link>
            </li>
          </ul>
        </div>
        <div>
          <h3>Popular Locations</h3>
          <ul>
            <li>
              <Link href="/packers-movers/madurai">Packers Movers Madurai</Link>
            </li>
            <li>
              <Link href="/packers-movers/chennai">Madurai to Chennai</Link>
            </li>
            <li>
              <Link href="/packers-movers/coimbatore">
                Madurai to Coimbatore
              </Link>
            </li>
            <li>
              <Link href="/packers-movers/bangalore">Madurai to Bangalore</Link>
            </li>
          </ul>
        </div>
        <div>
          <h3>Contact us</h3>
          <p>
            28 Krishna Garden, NMS Street, Angalaeswari Nagar, Kochadai, Madurai
            – 625016, Tamil Nadu
          </p>
          <p>
            <a href="tel:+919092438897">+91 90924 38897</a>
            <br />
            <a href="mailto:vvvpackersandmovers@gmail.com">
              vvvpackersandmovers@gmail.com
            </a>
          </p>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© 2027 VVV Packers and Movers. All rights reserved.</span>
        <span>
          <Link href="/contact">Contact Us</Link> ·{" "}
          <Link href="/sitemap.xml">Sitemap</Link>
        </span>
      </div>
      <a
        className="floating-review"
        href="https://g.page/r/CXs8nhfiBzA4EBM/review"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Write a Google review for VVV Packers and Movers"
      >
        ★
      </a>
      <a
        className="floating"
        href={`https://wa.me/${phone}`}
        aria-label="Chat on WhatsApp"
      >
        ◔
      </a>
    </footer>
  );
}

const reviewPrompts = [
  {
    service: "House shifting",
    title: "How was your home move?",
    text: "Share how our packing, loading and delivery support helped with your Madurai house shifting.",
  },
  {
    service: "Office relocation",
    title: "Did your business move go smoothly?",
    text: "Your feedback helps other offices choose a practical relocation partner and helps our team improve.",
  },
  {
    service: "Long-distance moving",
    title: "Tell us about your relocation",
    text: "Let future customers know about your packing, transport and delivery experience with VVV Packers and Movers.",
  },
];

function ReviewCarousel({ mapsUrl }: { mapsUrl: string }) {
  const [activeReview, setActiveReview] = useState(0);
  useEffect(() => {
    const rotation = window.setInterval(
      () => setActiveReview((current) => (current + 1) % reviewPrompts.length),
      6000,
    );
    return () => window.clearInterval(rotation);
  }, []);
  const review = reviewPrompts[activeReview];
  return (
    <div className="review-slider" aria-label="Customer review links">
      <article className="review-slide" key={review.title}>
        <span className="review-service">{review.service}</span>
        <h3>{review.title}</h3>
        <p>{review.text}</p>
        <a
          className="text-link"
          href={mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          Share feedback on Google Maps -&gt;
        </a>
      </article>
      <div className="review-slider-controls">
        <button
          type="button"
          onClick={() =>
            setActiveReview(
              (current) =>
                (current - 1 + reviewPrompts.length) % reviewPrompts.length,
            )
          }
          aria-label="Previous review"
        >
          ←
        </button>
        <div className="review-dots">
          {reviewPrompts.map((item, index) => (
            <button
              type="button"
              key={item.service}
              className={index === activeReview ? "active" : ""}
              onClick={() => setActiveReview(index)}
              aria-label={`Show ${item.service} review prompt`}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={() =>
            setActiveReview((current) => (current + 1) % reviewPrompts.length)
          }
          aria-label="Next review"
        >
          →
        </button>
      </div>
    </div>
  );
}

export function CTA() {
  const mapsUrl =
    "https://www.google.com/maps/search/?api=1&query=VVV%20Packers%20and%20Movers%2C%2028%20Krishna%20Garden%2C%20Kochadai%2C%20Madurai%20625016";
  return (
    <>
      <section className="search-links-section">
        <div className="container">
          <div className="section-intro">
            <div className="eyebrow">Popular moving searches</div>
            <h2>Packers and movers in Madurai for every type of move.</h2>
            <p>Searching for packers and movers in Madurai, the best packers and mover in Madurai, packers and movers in Kochadai, or house shifting support? Explore the service most relevant to your move and request a free quote when you are ready.</p>
          </div>
          <div className="search-links-grid">
            <Link href="/best-packers-movers-madurai"><strong>Best packers and mover in Madurai</strong><span>Plan your household, apartment or office relocation.</span></Link>
            <Link href="/locations/tamil-nadu/madurai"><strong>Packers and movers near me</strong><span>Explore Madurai locations and nearby moving support.</span></Link>
            <Link href="/madurai-moving-services/house-shifting"><strong>House shifting in Madurai</strong><span>Discuss packing, loading, transport and unloading.</span></Link>
            <Link href="/services"><strong>Packer and mover near me</strong><span>View local, intercity and commercial moving services.</span></Link>
            <Link href="/best-packers-movers-madurai"><strong>Packer and mover in Madurai</strong><span>Find practical household and office relocation support.</span></Link>
            <Link href="/locations/tamil-nadu/madurai/kochadai"><strong>Packers and mover in Kochadai</strong><span>Explore moving support from Kochadai, Madurai.</span></Link>
            <Link href="/locations/tamil-nadu/madurai/kochadai"><strong>Best packers in Kochadai</strong><span>View local household, apartment and office moving support.</span></Link>
          </div>
        </div>
      </section>
      <section className="reviews-section">
        <div className="container reviews-layout">
          <div className="reviews-copy">
            <div className="eyebrow">Google Maps reviews</div>
            <h2>Customer feedback matters after every move.</h2>
            <p>
              Read verified feedback on our Google Maps listing or share your
              own experience after a house shifting, apartment relocation,
              office move or transport service.
            </p>
            <a
              className="btn review-map-button"
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              View Google Maps reviews
            </a>
          </div>
          <ReviewCarousel mapsUrl={mapsUrl} />
        </div>
      </section>
      <section className="cta">
        <div className="container">
          <div>
            <h2>Ready to plan your move?</h2>
            <p>
              Call VVV Packers and Movers for a free discussion about your
              relocation.
            </p>
          </div>
          <Link className="btn" href="/contact">
            Request Free Quote
          </Link>
        </div>
      </section>
    </>
  );
}

const locations = [
  ["Madurai", "madurai"],
  ["Chennai", "chennai"],
  ["Coimbatore", "coimbatore"],
  ["Tiruchirappalli", "trichy"],
  ["Tirunelveli", "tirunelveli"],
  ["Theni & Dindigul", "dindigul"],
  ["Bengaluru", "bangalore"],
  ["Kerala", "kerala"],
  ["Hyderabad", "hyderabad"],
  ["Mumbai", "mumbai"],
  ["Pune", "pune"],
  ["Delhi NCR", "delhi"],
];
export function LocationGrid({ dark = false }: { dark?: boolean }) {
  return (
    <div className={`locations ${dark ? "locations-dark" : ""}`}>
      {locations.map(([name, slug]) => (
        <Link className="location" key={name} href={`/packers-movers/${slug}`}>
          {name}
        </Link>
      ))}
    </div>
  );
}
