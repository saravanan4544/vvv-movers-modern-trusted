import type { Metadata } from "next";
import Script from "next/script";
import "../styles.css";
import { seoKeywords } from "../lib/seo-keywords";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.vvvpackersandmovers.com"),
  title: { default: "VVV Packers and Movers Madurai", template: "%s | VVV Packers and Movers" },
  description: "Reliable house shifting, apartment relocation, office moving, packing, loading and transport from Madurai across Tamil Nadu and India.",
  keywords: seoKeywords,
  applicationName: "VVV Packers and Movers",
  category: "Moving company",
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
  openGraph: { type: "website", locale: "en_IN", url: "/", siteName: "VVV Packers and Movers", title: "VVV Packers and Movers | House & Office Shifting in Madurai", description: "Safe, professional packing and moving services from Madurai across Tamil Nadu and India.", images: [{ url: "/vvv-packing-banner.png", width: 1792, height: 1024, alt: "VVV Packers and Movers professional packing service" }] },
  twitter: { card: "summary_large_image", title: "VVV Packers and Movers Madurai", description: "House shifting, apartment relocation, office moving and transport services.", images: ["/vvv-packing-banner.png"] },
  // Keep a PNG as the primary icon: several third-party property dashboards do
  // not read ICO files reliably and otherwise show their generic globe.
  icons: {
    icon: [
      { url: "/favicon.png", type: "image/png", sizes: "192x192" },
      { url: "/favicon.ico", type: "image/x-icon", sizes: "any" },
    ],
    shortcut: "/favicon.ico",
    apple: [{ url: "/favicon.png", type: "image/png", sizes: "192x192" }],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const businessSchema = {
    "@context": "https://schema.org", "@type": "MovingCompany", name: "VVV Packers and Movers",
    description: "Packers and movers in Madurai for house shifting, apartment relocation, office moving, commercial shifting, packing, loading, transport and interstate moves.",
    image: "https://www.vvvpackersandmovers.com/vvv-packing-banner.png", logo: "https://www.vvvpackersandmovers.com/vvv-packers-logo.jpeg", url: "https://www.vvvpackersandmovers.com", telephone: "+91-9092438897", email: "vvvpackersandmovers@gmail.com",
    address: { "@type": "PostalAddress", streetAddress: "28 Krishna Garden, NMS Street, Angalaeswari Nagar, Kochadai", addressLocality: "Madurai", addressRegion: "Tamil Nadu", postalCode: "625016", addressCountry: "IN" },
    areaServed: ["Kochadai", "Madurai", "Tamil Nadu", "India"], priceRange: "₹₹", sameAs: ["https://wa.me/919092438897"],
    hasOfferCatalog: { "@type": "OfferCatalog", name: "Moving and relocation services", itemListElement: [
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "House and apartment shifting" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Office and company relocation" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Packing, loading and unloading" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Warehouse and commercial shifting" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Local and interstate moving" } }
    ] }
  };
  return <html lang="en"><body><Script src="https://www.googletagmanager.com/gtag/js?id=G-ELVBFFMYKS" strategy="afterInteractive"/><Script id="google-analytics" strategy="afterInteractive">{`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', 'G-ELVBFFMYKS');`}</Script><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(businessSchema) }}/>{children}<a className="floating-contact" href="tel:+919092438897" aria-label="Call VVV Packers and Movers">☎</a></body></html>;
}
