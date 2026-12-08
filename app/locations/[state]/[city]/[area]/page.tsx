import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CTA, Footer, Header } from "../../../../../components/site";
import { cityAreas, stateDirectory, toLocationSlug } from "../../../../../lib/location-data";

type Props = { params: Promise<{state:string; city:string; area:string}> };
function getAreaData(stateSlug:string, citySlug:string, areaSlug:string) {
  const state = stateDirectory.find(item => item.slug === stateSlug);
  const city = state?.cities.find(item => toLocationSlug(item) === citySlug);
  const area = city ? cityAreas[city]?.find(item => toLocationSlug(item) === areaSlug) : undefined;
  return state && city && area ? {state, city, area} : undefined;
}

export function generateStaticParams() {
  return stateDirectory.flatMap(state => state.cities.flatMap(city => (cityAreas[city] || []).map(area => ({state:state.slug, city:toLocationSlug(city), area:toLocationSlug(area)}))));
}

export async function generateMetadata({params}:Props):Promise<Metadata> {
  const {state:stateSlug, city:citySlug, area:areaSlug} = await params;
  const data = getAreaData(stateSlug, citySlug, areaSlug);
  return data ? {
    title:`Packers and Movers in ${data.area}, ${data.city}`,
    description:`Plan house shifting, apartment relocation, office moving or commercial transport for ${data.area}, ${data.city} with VVV Packers and Movers from Madurai.`,
    keywords:[`${data.area} packers and movers`, `${data.area} house shifting`, `${data.area} apartment shifting`, `${data.city} movers`, `Madurai to ${data.city} relocation`],
    alternates:{canonical:`/locations/${stateSlug}/${citySlug}/${areaSlug}`},
  } : {};
}

export default async function AreaLocationPage({params}:Props) {
  const {state:stateSlug, city:citySlug, area:areaSlug} = await params;
  const data = getAreaData(stateSlug, citySlug, areaSlug);
  if (!data) notFound();
  const quotationHref = `/contact?state=${encodeURIComponent(data.state.name)}&destination=${encodeURIComponent(`${data.area}, ${data.city}`)}`;

  return <><Header/><main>
    <section className="page-hero image-banner"><div className="container"><div className="breadcrumbs"><Link href="/">Home</Link> / <Link href="/locations">Locations</Link> / <Link href={`/locations/${data.state.slug}`}>{data.state.name}</Link> / <Link href={`/locations/${data.state.slug}/${toLocationSlug(data.city)}`}>{data.city}</Link> / {data.area}</div><div className="eyebrow">Area relocation service</div><h1>Packers and movers for {data.area}, {data.city}.</h1><p>Choose a practical moving discussion for house shifting, apartment relocation, office moving, furniture shifting, packing, loading, transport and unloading to {data.area}.</p></div></section>
    <section><div className="container content-grid"><article className="article"><h2>Moving to {data.area}, {data.city}</h2><p>VVV Packers and Movers helps customers plan relocations from Madurai to {data.area}. Tell us your pickup location, preferred move date, property type and the goods you need to move so we can discuss a suitable quotation.</p><h2>Property details that help plan your move</h2><p>For apartments, share the floor, lift availability, parking and loading access. For independent homes, offices, shops and commercial properties, include furniture, cartons, appliances, workstations, stock or any fragile items that need specific packing attention.</p><h2>Request a quotation for {data.area}</h2><p>Your selected destination is already prepared for the quotation form. Add your pickup address, moving date, service requirement and contact details to send your request on WhatsApp.</p><Link className="btn" href={quotationHref}>Request quotation for {data.area}</Link></article><aside className="sidebar"><h3>{data.area} move</h3><p>Destination selected: {data.area}, {data.city}.</p><Link className="btn" href={quotationHref}>Get free quote</Link><a href="tel:+919092438897">☎ +91 90924 38897</a><Link href={`/locations/${data.state.slug}/${toLocationSlug(data.city)}`}>Choose another {data.city} area</Link></aside></div></section>
    <CTA/>
  </main><Footer/></>;
}
