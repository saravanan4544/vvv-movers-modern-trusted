import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Footer, Header } from "../../components/site";

export const metadata: Metadata = {
  title: "About VVV Packers and Movers",
  description: "Learn about VVV Packers and Movers, a Madurai relocation provider for house shifting, office moving and transport.",
  keywords: ["about VVV Packers and Movers", "Madurai moving company", "Kochadai packers and movers", "home relocation Madurai"],
  alternates: { canonical: "/about" },
  openGraph: { images: [{ url: "/vvv-office-banner.png", alt: "Office relocation support from VVV Packers and Movers" }] },
};

export default function About() {
  return <><Header/><main>
    <section className="page-hero image-banner office-banner"><div className="container">
      <div className="breadcrumbs"><Link href="/">Home</Link> / About us</div>
      <div className="eyebrow">About VVV</div>
      <h1>Moving with care from Madurai.</h1>
      <p>VVV Packers and Movers is a relocation service provider focused on helping homes and businesses arrange their move with confidence.</p>
    </div></section>
    <section><div className="container about-grid">
      <div className="about-image packing-image"><Image src="/home-moving.jpg" alt="Home moving boxes ready for relocation" fill sizes="(max-width: 860px) 100vw, 45vw"/></div>
      <div><div className="eyebrow">Our approach</div><h2>A straightforward, customer-focused moving experience.</h2>
        <p>We know that changing homes or workplaces takes time and attention. Our role is to handle the packing, movement and unloading work with a practical plan and clear communication.</p>
        <p>Based in Kochadai, Madurai, we support local house shifting, office relocation, commercial moving and transport requirements throughout Tamil Nadu and for interstate destinations.</p>
        <ul className="checklist"><li>Discuss your requirements before the move</li><li>Offer services for household and business relocations</li><li>Provide easy phone and WhatsApp contact</li></ul>
        <Link className="btn" href="/contact">Talk to our team</Link>
      </div>
    </div></section>
    <section className="services"><div className="container image-content-grid">
      <div><div className="eyebrow">Built around your move</div><h2>From Madurai neighbourhoods to interstate destinations.</h2>
        <p>Whether your move begins in Anna Nagar, KK Nagar, Kochadai, Mattuthavani or another Madurai locality, we help you start with a clear conversation about the services you need.</p>
        <p>Visit our <Link className="text-link" href="/services">moving services page</Link> for house shifting and office relocation details, or browse our <Link className="text-link" href="/locations">service locations</Link> for popular routes from Madurai.</p>
      </div>
      <figure className="feature-image"><Image src="/transport-van.jpg" alt="Moving van prepared for a Madurai relocation" fill sizes="(max-width: 860px) 100vw, 45vw"/><figcaption>Local, intercity and interstate relocation planning</figcaption></figure>
    </div></section>
  </main><Footer/></>;
}
