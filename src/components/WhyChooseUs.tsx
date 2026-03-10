import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const reasons = [
  "Experienced & Trained Team",
  "On-Time Delivery Guarantee",
  "Affordable & Transparent Pricing",
  "Safe Packing with Premium Materials",
  "Door-to-Door Service Across India",
  "24/7 Customer Support",
];

const WhyChooseUs = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="section-panel section-panel-light py-20 md:py-32" ref={ref}>
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-2 gap-16 items-start">
          <div>
            <motion.p
              className="font-body text-sm tracking-[0.3em] uppercase text-muted-foreground mb-4"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
            >
              Why VVV
            </motion.p>
            <motion.h2
              className="font-heading font-black text-4xl md:text-6xl leading-[0.95] mb-6"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7 }}
            >
              Built on
              <br />
              <span className="text-gold">Trust</span>
            </motion.h2>
            <motion.p
              className="font-body text-muted-foreground text-lg leading-relaxed max-w-md"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              Every move is a story. We make sure yours has a happy ending — with care, precision, and respect for your belongings.
            </motion.p>
          </div>

          <div className="space-y-0">
            {reasons.map((reason, i) => (
              <motion.div
                key={reason}
                className="border-b border-border py-5 flex items-center gap-4 group"
                initial={{ opacity: 0, x: 40 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + i * 0.08 }}
              >
                <span className="w-2 h-2 bg-accent flex-shrink-0 group-hover:scale-150 transition-transform duration-300" />
                <span className="font-heading font-bold text-lg">{reason}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
