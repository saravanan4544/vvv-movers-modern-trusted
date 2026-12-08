import type { Metadata } from "next";
import Link from "next/link";
import { CTA, Footer, Header } from "../../../components/site";

export const metadata: Metadata = {
  title:"Packers and Movers in Kochadai | Best Packers in Kochadai",
  description:"Looking for packers and movers in Kochadai or the best packers in Kochadai? VVV Packers and Movers provides house shifting, apartment relocation, office moving, packing, loading and local transport support in Kochadai, Madurai.",
  keywords:["Packers and movers in Kochadai", "Best packers in Kochadai", "Kochadai packers and movers", "Packers and mover in Kochadai", "Kochadai house shifting", "Kochadai apartment shifting", "Kochadai office shifting", "Kochadai furniture shifting", "Kochadai local transport"],
  alternates:{canonical:"/locations/kochadai"},
};

const services = [
  ["Apartment and flat shifting","Relocation discussions for 1 BHK, 2 BHK and 3 BHK apartments, including floor, lift, parking and loading-access details."],
  ["House and villa relocation","Packing and movement planning for household furniture, appliances, kitchen items, fragile articles and family belongings."],
  ["Office and company shifting","Practical coordination for workstations, files, computers, chairs, furniture and other office equipment."],
  ["Shops, warehouses and commercial goods","Support discussions for stock, cartons, shelves, displays, business goods and commercial relocation requirements."],
] as const;

export default function KochadaiPage() {
  return <><Header/><main>
    <section className="page-hero image-banner loading-banner"><div className="container"><div className="breadcrumbs"><Link href="/">Home</Link> / <Link href="/locations">Locations</Link> / Kochadai</div><div className="eyebrow">Local Madurai coverage</div><h1>Packers and movers in Kochadai for every type of move.</h1><p>If you are searching for packers and movers in Kochadai, the best packers in Kochadai, or a packers and mover in Kochadai, VVV Packers and Movers discusses local relocation services for homes, apartments, offices, shops, warehouses and long-distance destinations.</p></div></section>
    <section><div className="container"><div className="section-intro"><div className="eyebrow">Kochadai moving services</div><h2>Plan the move around your property and access.</h2><p>Share your pickup street, floor, lift availability, parking access, destination and preferred move date. This helps us discuss suitable packing, loading, transportation and unloading support.</p></div><div className="category-grid">{services.map(([title,text]) => <article className="category-card" key={title}><h3>{title}</h3><p>{text}</p><Link className="text-link" href={`/contact?pickup=Kochadai&service=${encodeURIComponent(title)}`}>Request a Kochadai quote →</Link></article>)}</div></div></section>
    <section className="services"><div className="container content-callout"><div><h3>Moving from Kochadai to another Madurai area or city?</h3><p>We discuss moves from Kochadai to Anna Nagar, KK Nagar, Mattuthavani, Kalavasal, Othakadai, Thirunagar and other Madurai areas, as well as Tamil Nadu, Kerala, Karnataka and interstate destinations. Visit our location directory to choose your route.</p></div><Link className="btn" href="/locations">Browse destinations</Link></div></section>
    <CTA/>
  </main><Footer/></>;
}
