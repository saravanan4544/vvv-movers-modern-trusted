"use client";

import Link from "next/link";
import { useState } from "react";
import { cityAreas, stateDirectory, toLocationSlug } from "../lib/location-data";

const phone = "919092438897";
export function Header() {
  const [open, setOpen] = useState(false);
  const closeMenu = () => setOpen(false);

  return <header>
    <div className="topbar"><div className="container"><div className="info"><a href="tel:+919092438897">☎ +91 90924 38897</a><a href="mailto:vvvpackersandmovers@gmail.com">✉ vvvpackersandmovers@gmail.com</a></div><span className="address">Madurai, Tamil Nadu</span></div></div>
    <nav className="navbar container">
      <Link className="brand" href="/"><img src="/vvv-packers-logo.jpeg" alt="VVV Packers and Movers logo"/><span><b>VVV</b><span>PACKERS &amp; MOVERS</span></span></Link>
      <div className={`navlinks ${open ? "open" : ""}`}>
        <Link href="/" onClick={closeMenu}>Home</Link><Link href="/services" onClick={closeMenu}>Services</Link><Link href="/packers-movers/madurai" onClick={closeMenu}>Madurai</Link>
        <Link className="desktop-locations" href="/locations" onClick={closeMenu}>Locations</Link>
        <div className="mobile-location-picker"><details><summary>Locations <span>Choose state, city &amp; area</span></summary><div className="location-menu-states">
          {stateDirectory.map(state => <details className="location-menu-state" key={state.slug}><summary>{state.name}</summary><div className="location-menu-cities">
            {state.cities.map(city => cityAreas[city]?.length ? <details className="location-menu-city" key={city}><summary>{city}<small>Choose area</small></summary><div className="location-menu-areas">{cityAreas[city].map(area => <Link href={`/locations/${state.slug}/${toLocationSlug(city)}/${toLocationSlug(area)}`} onClick={closeMenu} prefetch={false} key={area}>{area}</Link>)}</div></details> : <Link href={`/locations/${state.slug}/${toLocationSlug(city)}`} onClick={closeMenu} prefetch={false} key={city}>{city}<small>Open city page</small></Link>)}
          </div></details>)}
        </div></details></div>
        <Link href="/about" onClick={closeMenu}>About Us</Link><Link className="btn" href="/contact" onClick={closeMenu}>Get Free Quote</Link>
      </div>
      <button className="menu-toggle" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle menu">☰</button>
    </nav>
  </header>;
}

export function Footer() {
  return <footer className="footer"><div className="container footer-grid"><div><Link className="brand" href="/"><img src="/vvv-packers-logo.jpeg" alt="VVV Packers and Movers"/><span><b>VVV</b><span>PACKERS &amp; MOVERS</span></span></Link><p style={{marginTop:15}}>Professional packers and movers in Madurai for safe local, domestic and interstate relocations.</p></div><div><h3>Services</h3><ul><li><Link href="/services">House Shifting</Link></li><li><Link href="/services">Office Relocation</Link></li><li><Link href="/services">Packing &amp; Unpacking</Link></li><li><Link href="/services">Commercial Moving</Link></li></ul></div><div><h3>Popular Locations</h3><ul><li><Link href="/packers-movers/madurai">Packers Movers Madurai</Link></li><li><Link href="/packers-movers/chennai">Madurai to Chennai</Link></li><li><Link href="/packers-movers/coimbatore">Madurai to Coimbatore</Link></li><li><Link href="/packers-movers/bangalore">Madurai to Bangalore</Link></li></ul></div><div><h3>Contact us</h3><p>28 Krishna Garden, NMS Street, Angalaeswari Nagar, Kochadai, Madurai – 625016, Tamil Nadu</p><p><a href="tel:+919092438897">+91 90924 38897</a><br/><a href="mailto:vvvpackersandmovers@gmail.com">vvvpackersandmovers@gmail.com</a></p></div></div><div className="container footer-bottom"><span>© 2026 VVV Packers and Movers. All rights reserved.</span><span><Link href="/contact">Contact Us</Link> · <Link href="/sitemap.xml">Sitemap</Link></span></div><a className="floating" href={`https://wa.me/${phone}`} aria-label="Chat on WhatsApp">◔</a></footer>;
}

export function CTA() {
  const mapsUrl = "https://www.google.com/maps/search/?api=1&query=VVV%20Packers%20and%20Movers%2C%2028%20Krishna%20Garden%2C%20Kochadai%2C%20Madurai%20625016";
  return <><section className="reviews-section"><div className="container reviews-layout"><div><div className="eyebrow">Google Maps reviews</div><h2>Your feedback helps us improve every move.</h2><p>Have you moved with VVV Packers and Movers? Visit our Google Maps listing to read customer feedback, find our Madurai location, or share your experience after your house shifting, apartment relocation, office move or transport service.</p></div><div className="review-actions"><a className="btn" href={mapsUrl} target="_blank" rel="noopener noreferrer">View on Google Maps</a><a className="text-link" href={mapsUrl} target="_blank" rel="noopener noreferrer">Write a Google review →</a></div></div></section><section className="cta"><div className="container"><div><h2>Ready to plan your move?</h2><p>Call VVV Packers and Movers for a free discussion about your relocation.</p></div><Link className="btn" href="/contact">Request Free Quote</Link></div></section></>;
}

const locations = [["Madurai","madurai"],["Chennai","chennai"],["Coimbatore","coimbatore"],["Tiruchirappalli","trichy"],["Tirunelveli","tirunelveli"],["Theni & Dindigul","dindigul"],["Bengaluru","bangalore"],["Kerala","kerala"],["Hyderabad","hyderabad"],["Mumbai","mumbai"],["Pune","pune"],["Delhi NCR","delhi"]];
export function LocationGrid({dark=false}:{dark?:boolean}) { return <div className={`locations ${dark ? "locations-dark" : ""}`}>{locations.map(([name,slug]) => <Link className="location" key={name} href={`/packers-movers/${slug}`}>{name}</Link>)}</div>; }
