import type { Metadata } from "next";
import Link from "next/link";
import QuoteForm from "../../components/quote-form";
import { Footer, Header } from "../../components/site";

export const metadata: Metadata = {
  title: "Contact VVV Packers and Movers Madurai",
  description: "Contact VVV Packers and Movers in Madurai for a free house shifting, office relocation or transport quote.",
  keywords: ["packers movers Madurai contact number", "moving quote Madurai", "house shifting quote Madurai"],
  alternates: { canonical: "/contact" },
  openGraph: { images: [{ url: "/vvv-loading-banner.png", alt: "Professional loading service by VVV Packers and Movers" }] },
};

export default function Contact() {
  return <><Header/><main>
    <section className="page-hero image-banner loading-banner"><div className="container">
      <div className="breadcrumbs"><Link href="/">Home</Link> / Contact</div>
      <div className="eyebrow">Free moving quote</div>
      <h1>Let’s get your move started.</h1>
      <p>Tell us your pickup location, destination and moving needs. We will receive your request directly on WhatsApp.</p>
    </div></section>
    <section><div className="container contact-grid">
      <div className="contact-list"><div className="eyebrow" style={{color:'#ffb15c'}}>Get in touch</div><h2>VVV Packers and Movers</h2>
        <p>For house shifting, office relocation, local transport and interstate moving from Madurai.</p>
        <a href="tel:+919092438897">☎ +91 90924 38897</a>
        <a href="mailto:vvvpackersandmovers@gmail.com">✉ vvvpackersandmovers@gmail.com</a>
        <a href="https://wa.me/919092438897">◔ Chat on WhatsApp</a>
        <p style={{paddingTop:16}}><b>Address</b><br/>28 Krishna Garden, NMS Street,<br/>Angalaeswari Nagar, Kochadai,<br/>Madurai – 625016, Tamil Nadu</p>
      </div>
      <QuoteForm/>
    </div></section>
  </main><Footer/></>;
}
