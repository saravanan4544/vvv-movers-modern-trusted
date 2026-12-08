import type { Metadata } from "next";
import Link from "next/link";
import { Footer, Header, LocationGrid } from "../../components/site";
import { routeSlugs, stateDirectory } from "../../lib/location-data";

export const metadata: Metadata = {
  title:"Packers and Movers Service Areas",
  description:"VVV Packers and Movers serves Madurai, Tamil Nadu and major destinations across South India and India for apartment, home, office and commercial shifting.",
  keywords:["packers movers Madurai locations","Madurai to Chennai movers","Madurai to Coimbatore movers","Madurai to Kerala movers","Tamil Nadu moving services","interstate movers Madurai","apartment shifting Madurai","office shifting Madurai","commercial shifting Madurai","Kochadai packers and movers","warehouse shifting Madurai","shop shifting Madurai","factory shifting Madurai","furniture shifting Madurai","room shifting Madurai","goods transport Madurai"],
  alternates:{canonical:"/locations"},
};

const localAreas = ['Anna Nagar','KK Nagar','Kochadai','Kalavasal','Arappalayam','Mattuthavani','Othakadai','Tallakulam','Thiruparankundram','Avaniyapuram','Thirunagar','Villapuram','Simmakkal','Goripalayam','Sellur','Bibikulam','Koodal Nagar','K. Pudur','Iyer Bungalow','Vilangudi','Jaihindpuram','Andalpuram','Bypass Road','Ellis Nagar','Madakulam','Ponmeni','Alagappan Nagar','Samayanallur','Melur','Usilampatti','Thirumangalam','Alanganallur'];
const propertyTypes = [
  ['Apartment & flat shifting','1 BHK, 2 BHK, 3 BHK and apartment relocation with lift, floor and loading-access planning.'],
  ['House & villa shifting','Independent houses, villas, family household goods, furniture, appliances and fragile packing.'],
  ['Office & corporate moving','Office furniture, computers, files, workstations and equipment moved to a planned schedule.'],
  ['Shop & showroom shifting','Retail stock, displays, counters and shop furniture for commercial relocation.'],
  ['Warehouse & business goods','Cartons, storage racks, stock and other commercial goods for business moves.'],
  ['Factory & industrial shifting','Machinery-related goods, equipment, racks and industrial material moved with route and access planning.'],
  ['Room & furniture shifting','Single-room moves, PG accommodation, furniture shifting and small-load local transport.'],
  ['Local & interstate relocation','Moves within Madurai, across Tamil Nadu, to Kerala, Karnataka and other Indian destinations.'],
] as const;
const tamilNaduCities = stateDirectory[0].cities;

export default function Locations() {
  return <><Header/><main>
    <section className="page-hero image-banner loading-banner"><div className="container">
      <div className="breadcrumbs"><Link href="/">Home</Link> / Locations</div>
      <div className="eyebrow">Service areas</div>
      <h1>Moving from Madurai to cities across India.</h1>
      <p>We discuss local shifting in Madurai, relocation across Tamil Nadu and long-distance moves to major South Indian and Indian destinations for homes, apartments, offices and businesses.</p>
    </div></section>

    <section><div className="container">
      <div className="section-intro"><div className="eyebrow">Choose your category</div><h2>What type of property are you moving?</h2>
        <p>Tell us the property type and the items you plan to move. This helps us discuss the right packing, loading, transport and unloading support for your relocation.</p>
      </div>
      <div className="category-grid">{propertyTypes.map(([title,description]) => <Link className="category-card" href={`/contact?service=${encodeURIComponent(title)}`} key={title}><h3>{title}</h3><p>{description}</p><span>Request a quote →</span></Link>)}</div>
    </div></section>

    <section className="services"><div className="container">
      <div className="section-intro"><div className="eyebrow">Madurai neighbourhoods</div><h2>Local packers and movers near you in Madurai.</h2>
        <p>Choose your Madurai pickup locality for house shifting, apartment moving, office relocation, furniture shifting, loading and unloading discussions.</p>
      </div>
      <div className="locations local-grid">{localAreas.map(area => <Link className="location" href={area === 'Kochadai' ? '/locations/kochadai' : `/contact?pickup=${encodeURIComponent(area)}`} key={area}>{area}</Link>)}</div>
    </div></section>

    <section><div className="container content-callout"><div><h3>Kochadai packers and movers for every property type.</h3>
      <p>From Kochadai, VVV Packers and Movers discusses apartment shifting, independent home relocation, room shifting, furniture moving, office relocation, shop shifting, warehouse goods and local transport. Share your pickup street, floor or lift details, parking access, destination and moving date to plan your Madurai move.</p>
    </div><Link className="btn" href="/contact?pickup=Kochadai">Get a Kochadai quote</Link></div></section>

    <section className="services"><div className="container">
      <div className="section-intro"><div className="eyebrow">Tamil Nadu city directory</div><h2>Major Tamil Nadu destinations from Madurai.</h2>
        <p>Choose a Tamil Nadu city for house shifting, apartment relocation, office moving, shop shifting, warehouse transport or commercial relocation. We will discuss the route and property requirements for your move.</p>
      </div>
      <div className="city-directory">{tamilNaduCities.map(city => {const slug = routeSlugs[city]; const href = slug ? `/packers-movers/${slug}` : `/contact?destination=${encodeURIComponent(city)}`; return <Link className="city-directory-card" href={href} key={city}><span>Madurai to</span><b>{city}</b><small>{slug ? 'View route details →' : 'Request a city quote →'}</small></Link>;})}</div>
    </div></section>

    <section><div className="container">
      <div className="section-intro"><div className="eyebrow">Moving guides for Madurai</div><h2>Choose a service category for detailed moving information.</h2>
        <p>These guides answer common questions about property access, packing requirements, item types and moving preparation for Madurai customers.</p>
      </div>
      <div className="category-grid">{[
        ['House shifting','/madurai-moving-services/house-shifting'], ['Apartment shifting','/madurai-moving-services/apartment-shifting'], ['Office relocation','/madurai-moving-services/office-relocation'], ['Furniture shifting','/madurai-moving-services/furniture-shifting'], ['Warehouse & commercial shifting','/madurai-moving-services/warehouse-commercial-moving'], ['Local & interstate moving','/madurai-moving-services/local-interstate-moving']
      ].map(([title,href]) => <Link className="category-card" href={href} key={href}><h3>{title}</h3><p>Read practical Madurai moving guidance and request a service-specific quote.</p><span>Open moving guide →</span></Link>)}</div>
    </div></section>

    <section><div className="container">
      <div className="section-intro"><div className="eyebrow">State and city coverage</div><h2>Explore cities in Tamil Nadu, Kerala and beyond.</h2>
        <p>Open a state page to see its city directory and move categories. For example, the Kerala directory includes Kochi, Thiruvananthapuram, Palakkad, Kozhikode, Thrissur, Kottayam, Alappuzha and more.</p>
      </div>
      <div className="category-grid">{stateDirectory.map(state => <Link className="category-card" href={`/locations/${state.slug}`} key={state.slug}><h3>Moving to {state.name}</h3><p>{state.cities.slice(0,5).join(', ')} and more cities. View property categories and the complete destination directory.</p><span>Explore {state.name} cities →</span></Link>)}</div>
    </div></section>

    <section className="city-section"><div className="container"><div className="section-intro"><div className="eyebrow" style={{color:'#ffb15c'}}>Popular routes</div><h2>Frequently requested moving routes from Madurai.</h2>
      <p>For these popular destinations, you can read a dedicated route page before contacting us.</p>
    </div><LocationGrid dark/><p style={{marginTop:25}}><Link className="btn outline light" href="/contact">Discuss another destination</Link></p></div></section>

    <section><div className="container content-callout"><div><h3>Help us plan your property move.</h3>
      <p>For apartments, share the floor, lift availability, parking and access details. For houses and villas, tell us the approximate room count and furniture. For offices, shops and warehouses, share your inventory, work schedule and delivery location. This information helps VVV Packers and Movers discuss a practical moving plan.</p>
    </div><Link className="btn" href="/contact">Get a free moving quote</Link></div></section>
  </main><Footer/></>;
}
