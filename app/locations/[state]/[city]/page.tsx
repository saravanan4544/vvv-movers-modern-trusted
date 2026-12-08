import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CTA, Footer, Header } from "../../../../components/site";
import { cityAreas, stateDirectory, toLocationSlug } from "../../../../lib/location-data";

type Props = { params: Promise<{state:string; city:string}> };
function getCityData(stateSlug:string, citySlug:string) {
  const state = stateDirectory.find(item => item.slug === stateSlug);
  const city = state?.cities.find(item => toLocationSlug(item) === citySlug);
  return state && city ? {state, city} : undefined;
}

export function generateStaticParams() {
  return stateDirectory.flatMap(state => state.cities.filter(city => cityAreas[city]).map(city => ({state:state.slug, city:toLocationSlug(city)})));
}

export async function generateMetadata({params}:Props):Promise<Metadata> {
  const {state:stateSlug, city:citySlug} = await params;
  const data = getCityData(stateSlug, citySlug);
  return data ? {
    title:`Packers and Movers from Madurai to ${data.city}`,
    description:`Plan a Madurai to ${data.city} relocation with packing, loading, transport and unloading support. Browse local ${data.city} areas and request a moving quote.`,
    keywords:[`Madurai to ${data.city} packers and movers`, `${data.city} house shifting`, `${data.city} apartment shifting`, `${data.city} office relocation`, `${data.city} movers`],
    alternates:{canonical:`/locations/${stateSlug}/${citySlug}`},
  } : {};
}

export default async function CityLocationPage({params}:Props) {
  const {state:stateSlug, city:citySlug} = await params;
  const data = getCityData(stateSlug, citySlug);
  if (!data) notFound();
  const areas = cityAreas[data.city] || [];

  return <><Header/><main>
    <section className="page-hero image-banner"><div className="container"><div className="breadcrumbs"><Link href="/">Home</Link> / <Link href="/locations">Locations</Link> / <Link href={`/locations/${data.state.slug}`}>{data.state.name}</Link> / {data.city}</div><div className="eyebrow">City location guide</div><h1>Madurai to {data.city} packers and movers.</h1><p>Select your {data.city} area below to continue with a quotation for house shifting, apartment relocation, office moving, furniture shifting or commercial transport.</p></div></section>
    <section><div className="container"><div className="section-intro"><div className="eyebrow">Choose your {data.city} area</div><h2>Where in {data.city} are you moving to?</h2><p>{areas.length ? `Select an area in ${data.city} to open its local moving page. From there, you can request a quotation with your destination area already selected.` : `Choose ${data.city} as your destination, then enter the exact neighbourhood, apartment, office or property name in the quotation form.`}</p></div>{areas.length ? <div className="city-directory area-directory">{areas.map(area => <Link className="city-directory-card" href={`/locations/${data.state.slug}/${toLocationSlug(data.city)}/${toLocationSlug(area)}`} key={area}><span>Moving to {data.city}</span><b>{area}</b><small>Open area moving page →</small></Link>)}</div> : <div className="content-callout"><div><h3>Request a quote for your {data.city} locality.</h3><p>Share your exact apartment, street, office or commercial property area in {data.city}, along with your pickup location and move date.</p></div><Link className="btn" href={`/contact?state=${encodeURIComponent(data.state.name)}&destination=${encodeURIComponent(data.city)}`}>Continue to quotation</Link></div>}</div></section>
    <section className="services"><div className="container content-callout"><div><h3>Planning a move to {data.city}?</h3><p>For a clearer quote, include your property type, floor, lift availability, parking or loading access, estimated items and any fragile furniture or equipment. This helps plan packing, loading, transport and unloading for a Madurai to {data.city} move.</p></div><Link className="btn" href={`/contact?state=${encodeURIComponent(data.state.name)}&destination=${encodeURIComponent(data.city)}`}>Get {data.city} quote</Link></div></section>
    <CTA/>
  </main><Footer/></>;
}
