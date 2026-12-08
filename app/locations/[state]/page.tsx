import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer, Header } from "../../../components/site";
import { stateDirectory, toLocationSlug } from "../../../lib/location-data";

type Props = { params: Promise<{state:string}> };
const moveCategories = [
  ['Apartment shifting', '1 BHK, 2 BHK, 3 BHK and high-rise apartment moves with lift and access planning.'],
  ['Independent house shifting', 'Packing and moving support for villas, individual homes and family household relocations.'],
  ['Office relocation', 'Workstations, computers, files, chairs and office furniture moved around your schedule.'],
  ['Shop and commercial shifting', 'Practical shifting help for retail shops, showrooms, small businesses and commercial goods.'],
  ['Warehouse and storage moves', 'Coordinated loading, transport and unloading for stock, cartons, racks and business equipment.'],
] as const;

export function generateStaticParams() { return stateDirectory.map(({slug}) => ({state:slug})); }

export async function generateMetadata({params}:Props):Promise<Metadata> {
  const {state} = await params;
  const data = stateDirectory.find(item => item.slug === state);
  return data ? {
    title:`Packers and Movers from Madurai to ${data.name}`,
    description:`House shifting, apartment relocation, office moving and commercial transport from Madurai to cities across ${data.name}.`,
    keywords:[`Madurai to ${data.name} packers and movers`, `${data.name} house shifting`, `${data.name} apartment movers`, `${data.name} office relocation`, `${data.name} commercial shifting`],
    alternates:{canonical:`/locations/${state}`},
  } : {};
}

export default async function StatePage({params}:Props) {
  const {state} = await params;
  const data = stateDirectory.find(item => item.slug === state);
  if (!data) notFound();

  return <><Header/><main>
    <section className="page-hero image-banner loading-banner"><div className="container">
      <div className="breadcrumbs"><Link href="/">Home</Link> / <Link href="/locations">Locations</Link> / {data.name}</div>
      <div className="eyebrow">State coverage</div>
      <h1>Packers and movers from Madurai to {data.name}.</h1>
      <p>{data.description} Tell us your property type, pickup area, destination city and moving date for a relevant relocation discussion.</p>
    </div></section>

    <section><div className="container">
      <div className="section-intro"><div className="eyebrow">Choose your moving category</div><h2>Moving services for homes, apartments and businesses.</h2>
        <p>Every move has different access, packing and handling requirements. Select a category below to start an enquiry for a Madurai to {data.name} relocation.</p>
      </div>
      <div className="category-grid">{moveCategories.map(([title,description]) => <Link className="category-card" href={`/contact?destination=${encodeURIComponent(data.name)}&service=${encodeURIComponent(title)}`} key={title}><h3>{title}</h3><p>{description}</p><span>Discuss this move →</span></Link>)}</div>
    </div></section>

    <section className="services"><div className="container">
      <div className="section-intro"><div className="eyebrow">City directory</div><h2>{data.name} cities we discuss for relocation.</h2>
        <p>Choose your destination city below. For a quote, share whether you are moving an apartment, independent house, office, shop, warehouse or other commercial property.</p>
      </div>
      <div className="city-directory">{data.cities.map(city => <Link className="city-directory-card" href={`/locations/${data.slug}/${toLocationSlug(city)}`} key={city}><span>Moving from Madurai to</span><b>{city}</b><small>Choose destination area →</small></Link>)}</div>
    </div></section>

    <section><div className="container content-callout"><div><h3>Apartment, property and commercial relocation planning.</h3>
      <p>For smoother shifting, share the floor number, lift availability, parking or loading access, approximate household size, furniture, fragile items and preferred delivery date. VVV Packers and Movers can then discuss packing, loading, transport, unloading and placement for your move from Madurai to {data.name}.</p>
    </div><Link className="btn" href={`/contact?destination=${encodeURIComponent(data.name)}`}>Get a {data.name} quote</Link></div></section>
  </main><Footer/></>;
}
