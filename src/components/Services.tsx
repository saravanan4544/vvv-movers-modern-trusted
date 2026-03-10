import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const services = [
  {
    title: "Household Shifting",
    description: "Complete home relocation with careful packing, safe loading, and timely delivery to your new address.",
  },
  {
    title: "Office Relocation",
    description: "Minimize downtime with our efficient corporate moving service. We handle IT equipment, furniture, and documents.",
  },
  {
    title: "Vehicle Transport",
    description: "Secure car and bike transportation across India using enclosed carriers and GPS tracking.",
  },
  {
    title: "Warehouse Storage",
    description: "Safe, climate-controlled storage facilities for short-term and long-term needs.",
  },
  {
    title: "Packing Services",
    description: "Industry-grade materials and expert techniques to protect your most delicate belongings.",
  },
  {
    title: "Insurance Coverage",
    description: "Comprehensive transit insurance for complete peace of mind during your move.",
  },
];

const ServiceCard = ({ service, index }: { service: typeof services[0]; index: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      className="border-b border-primary-foreground/20 py-10 md:py-14 group"
      initial={{ opacity: 0, x: -40 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-12">
        <span className="font-heading font-black text-6xl md:text-8xl text-primary-foreground/10 group-hover:text-accent transition-colors duration-500 leading-none">
          {String(index + 1).padStart(2, "0")}
        </span>
        <div className="flex-1">
          <h3 className="font-heading font-black text-2xl md:text-3xl text-primary-foreground mb-2">
            {service.title}
          </h3>
          <p className="font-body text-primary-foreground/60 max-w-lg leading-relaxed">
            {service.description}
          </p>
        </div>
      </div>
    </motion.div>
  );
};

const Services = () => {
  return (
    <section className="section-panel section-panel-dark py-20 md:py-32">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <motion.p
          className="font-body text-sm tracking-[0.3em] uppercase text-accent mb-4"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          What We Do
        </motion.p>
        <motion.h2
          className="font-heading font-black text-4xl md:text-6xl text-primary-foreground mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          Our Services
        </motion.h2>

        <div>
          {services.map((service, i) => (
            <ServiceCard key={service.title} service={service} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
