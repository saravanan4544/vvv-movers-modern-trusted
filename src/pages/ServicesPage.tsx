import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

const services = [
  {
    title: "Household Shifting",
    description: "Complete home relocation with careful packing of every item — from fragile glassware to heavy furniture. We ensure door-to-door service with trained movers.",
    features: ["Custom packing materials", "Furniture disassembly & reassembly", "GPS-tracked transport", "Unpacking at destination"],
  },
  {
    title: "Office Relocation",
    description: "Minimize downtime with our efficient corporate moving service. We handle IT equipment, furniture, documents, and sensitive materials with utmost care.",
    features: ["Weekend & after-hours moves", "IT equipment handling", "Labeling & inventory system", "Insurance coverage"],
  },
  {
    title: "Vehicle Transport",
    description: "Secure car and bike transportation across India using enclosed carriers with hydraulic loading and GPS tracking for real-time updates.",
    features: ["Enclosed carriers", "Hydraulic loading", "Real-time GPS tracking", "Zero-damage guarantee"],
  },
  {
    title: "Warehouse Storage",
    description: "Safe, climate-controlled storage facilities for short-term and long-term needs. Ideal during home renovations, travel, or between moves.",
    features: ["24/7 security surveillance", "Climate-controlled units", "Flexible rental periods", "Easy access anytime"],
  },
  {
    title: "Packing Services",
    description: "Industry-grade materials and expert techniques to protect your most delicate belongings. Multi-layer wrapping for fragile items.",
    features: ["Bubble wrap & corrugated sheets", "Custom crating for artwork", "Labeling & inventory", "Eco-friendly materials"],
  },
  {
    title: "Insurance Coverage",
    description: "Comprehensive transit insurance for complete peace of mind. Every item is covered against damage, theft, and loss during transit.",
    features: ["Full value coverage", "Easy claim process", "Third-party verified", "Covers all item types"],
  },
];

const ServiceDetailCard = ({ service, index }: { service: typeof services[0]; index: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const isEven = index % 2 === 0;

  return (
    <motion.div
      ref={ref}
      className={`py-16 md:py-24 ${isEven ? "section-panel-light" : "section-panel-dark"}`}
      initial={{ opacity: 0 }}
      animate={isInView ? { opacity: 1 } : {}}
      transition={{ duration: 0.6 }}
    >
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-2 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <span className={`font-heading font-black text-7xl md:text-9xl leading-none ${isEven ? "text-border" : "text-primary-foreground/10"}`}>
              {String(index + 1).padStart(2, "0")}
            </span>
            <h3 className={`font-heading font-black text-3xl md:text-4xl mt-4 mb-4 ${isEven ? "text-foreground" : "text-primary-foreground"}`}>
              {service.title}
            </h3>
            <p className={`font-body leading-relaxed text-lg ${isEven ? "text-muted-foreground" : "text-primary-foreground/60"}`}>
              {service.description}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            <h4 className={`font-heading font-bold text-sm uppercase tracking-widest mb-6 ${isEven ? "text-accent" : "text-accent"}`}>
              What's Included
            </h4>
            <ul className="space-y-4">
              {service.features.map((f) => (
                <li key={f} className="flex items-center gap-4">
                  <span className="w-2 h-2 bg-accent flex-shrink-0" />
                  <span className={`font-body ${isEven ? "text-foreground" : "text-primary-foreground/80"}`}>{f}</span>
                </li>
              ))}
            </ul>

            <a
              href="https://wa.me/919092438897"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-2 bg-whatsapp text-whatsapp-foreground px-6 py-3 font-heading font-bold text-sm hover:opacity-90 transition-opacity"
            >
              Enquire Now
            </a>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

const ServicesPage = () => {
  return (
    <>
      <Header />
      <main className="pt-20">
        {/* Hero */}
        <section className="section-panel section-panel-dark py-20 md:py-32">
          <div className="max-w-6xl mx-auto px-6 md:px-12">
            <motion.p
              className="font-body text-sm tracking-[0.3em] uppercase text-accent mb-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              What We Offer
            </motion.p>
            <motion.h1
              className="font-heading font-black text-5xl md:text-7xl text-primary-foreground leading-[0.9] mb-6"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              Our <span className="text-accent">Services</span>
            </motion.h1>
            <motion.p
              className="font-body text-xl text-primary-foreground/60 max-w-2xl leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              From your first box to your last piece of furniture, we handle every step of your move with precision and care.
            </motion.p>
          </div>
        </section>

        {/* Service Details */}
        {services.map((service, i) => (
          <ServiceDetailCard key={service.title} service={service} index={i} />
        ))}

        {/* CTA */}
        <section className="section-panel bg-accent py-20 md:py-28">
          <div className="max-w-4xl mx-auto px-6 md:px-12 text-center">
            <h2 className="font-heading font-black text-4xl md:text-6xl text-accent-foreground mb-6">
              Let's Plan Your Move
            </h2>
            <p className="font-body text-accent-foreground/70 text-lg mb-10 max-w-xl mx-auto">
              Tell us where you're moving and we'll handle the rest. Free quotes, no obligations.
            </p>
            <a
              href="https://wa.me/919092438897"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-foreground text-background px-8 py-4 font-heading font-bold text-base hover:opacity-90 transition-opacity inline-block"
            >
              Get Free Quote on WhatsApp
            </a>
          </div>
        </section>
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
};

export default ServicesPage;
