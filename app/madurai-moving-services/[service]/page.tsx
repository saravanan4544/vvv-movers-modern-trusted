import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CTA, Footer, Header } from "../../../components/site";

const services = {
  "house-shifting": { title:"House Shifting Services in Madurai", short:"house shifting", intro:"Plan a home move from Madurai with practical support for packing, loading, transport, unloading and placement at your new address.", properties:"independent houses, villas, family homes and rental properties", items:"furniture, appliances, kitchen items, clothing, books and fragile household goods" },
  "apartment-shifting": { title:"Apartment Shifting Services in Madurai", short:"apartment shifting", intro:"Apartment relocation needs good access planning. Share your flat size, floor number, lift availability, parking and destination details before moving day.", properties:"1 BHK, 2 BHK, 3 BHK and high-rise apartments", items:"beds, sofas, wardrobes, appliances, cartons and delicate home articles" },
  "office-relocation": { title:"Office Relocation Services in Madurai", short:"office shifting", intro:"Move your office with a plan that considers work timings, access, equipment and careful placement at the new workplace.", properties:"offices, corporate workspaces, clinics, educational institutes and small business premises", items:"desks, chairs, computers, monitors, files, workstations and office furniture" },
  "furniture-shifting": { title:"Furniture Shifting Services in Madurai", short:"furniture shifting", intro:"For a furniture move, share the item size, pickup and destination access, floor details and whether packing support is needed.", properties:"homes, apartments, hostels, rental rooms, offices and shops", items:"sofas, beds, wardrobes, dining tables, cupboards, chairs and appliances" },
  "warehouse-commercial-moving": { title:"Warehouse and Commercial Shifting in Madurai", short:"commercial shifting", intro:"Commercial relocation needs an organised inventory and access plan. Discuss your stock, racks, loading point, delivery space and preferred schedule.", properties:"warehouses, shops, showrooms, factories and commercial properties", items:"cartons, shelves, display units, stock, racks, business furniture and equipment" },
  "local-interstate-moving": { title:"Local and Interstate Movers from Madurai", short:"local and interstate moving", intro:"Whether you are moving within Madurai or to another state, start with your pickup locality, destination, move date and property type.", properties:"homes, apartments, offices, shops and commercial properties", items:"household goods, furniture, office equipment, commercial cartons and business articles" },
} as const;

type ServiceSlug = keyof typeof services;
const serviceAreas = ["Kochadai", "Anna Nagar", "KK Nagar", "Kalavasal", "Arappalayam", "Mattuthavani", "Othakadai", "Tallakulam", "Thiruparankundram", "Avaniyapuram", "Thirunagar", "Villapuram", "Simmakkal", "Goripalayam", "Sellur", "Koodal Nagar", "K. Pudur", "Vilangudi", "Melur", "Usilampatti", "Thirumangalam", "Alanganallur"];

export function generateStaticParams() { return Object.keys(services).map(service => ({service})); }

export async function generateMetadata({params}:{params:Promise<{service:string}>}):Promise<Metadata> {
  const {service} = await params;
  const data = services[service as ServiceSlug];
  return data ? {
    title:data.title,
    description:`VVV Packers and Movers discusses ${data.short} in Madurai, including Kochadai and nearby areas. Get a moving quote for packing, loading, transport and unloading.`,
    keywords:[`${data.short} Madurai`, `${data.short} Kochadai`, `Madurai ${data.short} services`, "packers and movers Madurai", "moving quote Madurai"],
    alternates:{canonical:`/madurai-moving-services/${service}`},
  } : {};
}

export default async function MaduraiServicePage({params}:{params:Promise<{service:string}>}) {
  const {service} = await params;
  const data = services[service as ServiceSlug];
  if (!data) notFound();
  const schema = {"@context":"https://schema.org","@type":"Service",name:data.title,description:data.intro,provider:{"@type":"MovingCompany",name:"VVV Packers and Movers",telephone:"+91-9092438897",address:{"@type":"PostalAddress",addressLocality:"Madurai",addressRegion:"Tamil Nadu",addressCountry:"IN"}},areaServed:"Madurai"};

  return <><Header/><main>
    <section className="page-hero image-banner"><div className="container"><div className="breadcrumbs"><Link href="/">Home</Link> / <Link href="/locations">Locations</Link> / {data.short}</div><div className="eyebrow">Madurai moving category</div><h1>{data.title}</h1><p>{data.intro}</p></div></section>
    <section><div className="container content-grid"><article className="article"><h2>Who this service is for</h2><p>VVV Packers and Movers discusses {data.short} requirements for {data.properties} in Madurai. We begin by understanding your pickup point, destination, preferred date and the items you want to move.</p><h2>What to share for a clearer moving discussion</h2><p>Tell us about {data.items}. For apartments and offices, include the floor, lift availability, parking and loading access. For long-distance moves, include the destination city and expected delivery timing.</p><h2>A practical moving process</h2><ol><li><b>Share your requirements:</b> pickup, destination, date, property type and moving list.</li><li><b>Plan packing and access:</b> discuss fragile items, furniture, cartons, lifts and vehicle access.</li><li><b>Move and unload:</b> arrange loading, transportation, unloading and placement at the destination.</li></ol><h2>Service areas in and around Madurai</h2><p>We discuss moving requirements from Kochadai and neighbourhoods across Madurai. Select an area below, or visit our <Link className="text-link" href="/locations">full city and state coverage directory</Link>.</p><div className="locations local-grid service-area-links">{serviceAreas.map(area => <Link className="location" href={`/contact?pickup=${encodeURIComponent(area)}&service=${encodeURIComponent(data.title)}`} key={area}>{area}</Link>)}</div><h2>Request a {data.short} quote</h2><p>Call <a className="text-link" href="tel:+919092438897">+91 90924 38897</a> or send your moving details through our <Link className="text-link" href={`/contact?service=${encodeURIComponent(data.title)}`}>quote form</Link>.</p></article><aside className="sidebar"><h3>Need {data.short}?</h3><p>Get a practical discussion for your Madurai move.</p><Link className="btn" href={`/contact?service=${encodeURIComponent(data.title)}`}>Request a quote</Link><a href="tel:+919092438897">☎ +91 90924 38897</a><Link href="/locations/kochadai">Kochadai coverage</Link><Link href="/locations">All locations</Link></aside></div></section>
    <CTA/>
  </main><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}}/><Footer/></>;
}
