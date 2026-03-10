import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const process = [
  { step: "01", title: "Enquiry", desc: "Reach out via WhatsApp or call. We understand your needs." },
  { step: "02", title: "Survey & Quote", desc: "We assess, plan, and provide a transparent cost estimate." },
  { step: "03", title: "Packing", desc: "Expert packing with premium materials. Every item catalogued." },
  { step: "04", title: "Delivery", desc: "Safe transit, real-time updates, and careful unpacking at destination." },
];

const Process = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="section-panel section-panel-dark py-20 md:py-32" ref={ref}>
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <motion.p
          className="font-body text-sm tracking-[0.3em] uppercase text-accent mb-4"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
        >
          How It Works
        </motion.p>
        <motion.h2
          className="font-heading font-black text-4xl md:text-6xl text-primary-foreground mb-20"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          The Process
        </motion.h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-primary-foreground/10">
          {process.map((p, i) => (
            <motion.div
              key={p.step}
              className="bg-primary p-8 md:p-10 flex flex-col"
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.15 }}
            >
              <span className="font-heading font-black text-5xl text-accent mb-6">{p.step}</span>
              <h3 className="font-heading font-bold text-xl text-primary-foreground mb-3">{p.title}</h3>
              <p className="font-body text-sm text-primary-foreground/50 leading-relaxed">{p.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;
