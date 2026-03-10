import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import aboutImg from "@/assets/about-warehouse.jpg";
import logo from "@/assets/vvv-logo.jpeg";

const milestones = [
  { year: "2009", text: "VVV Packers and Movers founded in Madurai with a vision to redefine relocation." },
  { year: "2013", text: "Expanded operations to cover all major cities in Tamil Nadu." },
  { year: "2017", text: "Crossed 5,000 successful relocations. Launched vehicle transport service." },
  { year: "2021", text: "Pan-India network established with warehousing facilities." },
  { year: "2024", text: "10,000+ happy customers and counting." },
];

const values = [
  { title: "Safety First", desc: "Every item is packed with industry-grade materials and handled by trained professionals." },
  { title: "Transparency", desc: "No hidden charges. Clear quotes before we begin, no surprises at the end." },
  { title: "On-Time Promise", desc: "We respect your schedule. Timely pickup and delivery, every single time." },
  { title: "Customer Care", desc: "24/7 support. Your dedicated move coordinator keeps you informed at every step." },
];

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <>
      <Header />
      <main className="pt-20">
        {/* Hero banner */}
        <section className="section-panel section-panel-dark py-20 md:py-32">
          <div className="max-w-6xl mx-auto px-6 md:px-12">
            <motion.p
              className="font-body text-sm tracking-[0.3em] uppercase text-accent mb-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
            >
              Our Story
            </motion.p>
            <motion.h1
              className="font-heading font-black text-5xl md:text-7xl text-primary-foreground leading-[0.9] mb-6"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              About <span className="text-accent">VVV</span>
            </motion.h1>
            <motion.p
              className="font-body text-xl text-primary-foreground/60 max-w-2xl leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              From a small team in Madurai to one of India's most trusted packers and movers — we've built our reputation on care, commitment, and consistency.
            </motion.p>
          </div>
        </section>

        {/* Image + Text */}
        <section className="section-panel section-panel-light py-20 md:py-32" ref={ref}>
          <div className="max-w-6xl mx-auto px-6 md:px-12 grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              className="overflow-hidden"
              initial={{ opacity: 0, x: -40 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8 }}
            >
              <img src={aboutImg} alt="Our warehouse facility" className="w-full h-[400px] object-cover" />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <h2 className="font-heading font-black text-3xl md:text-5xl mb-6 leading-tight">
                We treat your belongings as <span className="text-gold">our own</span>
              </h2>
              <p className="font-body text-muted-foreground leading-relaxed mb-6">
                VVV Packers and Movers was founded with one simple belief: every household item has a story, and it deserves to arrive safely. We combine modern logistics with old-fashioned care.
              </p>
              <p className="font-body text-muted-foreground leading-relaxed">
                Based in Madurai, Tamil Nadu, we serve customers across India with a full range of relocation services — from packing and transportation to storage and insurance. Our team of 100+ trained professionals ensures every move is seamless.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Values */}
        <section className="section-panel section-panel-dark py-20 md:py-32">
          <div className="max-w-6xl mx-auto px-6 md:px-12">
            <motion.h2
              className="font-heading font-black text-4xl md:text-6xl text-primary-foreground mb-16"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              Our Values
            </motion.h2>
            <div className="grid sm:grid-cols-2 gap-px bg-primary-foreground/10">
              {values.map((v, i) => (
                <motion.div
                  key={v.title}
                  className="bg-primary p-8 md:p-12"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                >
                  <h3 className="font-heading font-bold text-xl text-accent mb-3">{v.title}</h3>
                  <p className="font-body text-primary-foreground/50 leading-relaxed">{v.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Timeline */}
        <section className="section-panel section-panel-light py-20 md:py-32">
          <div className="max-w-4xl mx-auto px-6 md:px-12">
            <motion.h2
              className="font-heading font-black text-4xl md:text-6xl mb-16"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              Our Journey
            </motion.h2>
            <div className="space-y-0">
              {milestones.map((m, i) => (
                <motion.div
                  key={m.year}
                  className="flex gap-8 border-b border-border py-8"
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                >
                  <span className="font-heading font-black text-3xl md:text-4xl text-accent flex-shrink-0 w-24">
                    {m.year}
                  </span>
                  <p className="font-body text-muted-foreground leading-relaxed pt-2">{m.text}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="section-panel bg-accent py-20 md:py-28">
          <div className="max-w-4xl mx-auto px-6 md:px-12 text-center">
            <h2 className="font-heading font-black text-4xl md:text-6xl text-accent-foreground mb-6">
              Ready to Move?
            </h2>
            <p className="font-body text-accent-foreground/70 text-lg mb-10 max-w-xl mx-auto">
              Get a free, no-obligation quote today. We'll handle everything from packing to delivery.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="https://wa.me/919092438897"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-foreground text-background px-8 py-4 font-heading font-bold text-base hover:opacity-90 transition-opacity"
              >
                Get Free Quote
              </a>
              <a
                href="tel:+91-9092438897"
                className="border-2 border-foreground text-foreground px-8 py-4 font-heading font-bold text-base hover:bg-foreground hover:text-background transition-colors"
              >
                Call +91-9092438897
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
};

export default About;
