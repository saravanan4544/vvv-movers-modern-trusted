import { motion } from "framer-motion";

const Marquee = () => {
  const items = [
    "Household Shifting",
    "Office Relocation",
    "Vehicle Transport",
    "Packing Services",
    "Storage Solutions",
    "Pan-India Network",
  ];

  return (
    <section className="section-panel bg-accent py-5 overflow-hidden">
      <div className="flex animate-marquee whitespace-nowrap">
        {[...items, ...items].map((item, i) => (
          <span
            key={i}
            className="font-heading font-black text-xl md:text-2xl text-accent-foreground mx-8 md:mx-16 inline-block"
          >
            {item}
            <span className="mx-8 md:mx-16 text-accent-foreground/30">✦</span>
          </span>
        ))}
      </div>
    </section>
  );
};

export default Marquee;
