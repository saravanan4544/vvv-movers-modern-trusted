import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section className="section-panel min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
      {/* Background typography decoration */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none opacity-[0.03]">
        <span className="font-heading font-black text-[20vw] leading-none tracking-tighter text-foreground">
          VVV
        </span>
      </div>

      <div className="relative z-10 w-full max-w-6xl mx-auto px-6 md:px-12 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left: Text */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="font-body text-sm tracking-[0.3em] uppercase text-muted-foreground mb-4">
                Trusted Since Day One
              </p>
              <h1 className="font-heading font-black text-5xl md:text-7xl lg:text-8xl leading-[0.9] tracking-tight mb-6">
                We Move
                <br />
                Your <span className="text-gold">World</span>
              </h1>
            </motion.div>

            <motion.p
              className="font-body text-lg md:text-xl text-muted-foreground max-w-md mb-10 leading-relaxed"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            >
              Professional packing, safe transportation, and timely delivery — across India.
            </motion.p>

            <motion.div
              className="flex flex-wrap gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              <a
                href="https://wa.me/919092438897"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-whatsapp text-whatsapp-foreground px-8 py-4 font-heading font-bold text-base hover:opacity-90 transition-opacity inline-flex items-center gap-2"
              >
                Get Free Quote
              </a>
              <a
                href="tel:+91-9092438897"
                className="border-2 border-foreground text-foreground px-8 py-4 font-heading font-bold text-base hover:bg-foreground hover:text-background transition-colors inline-flex items-center gap-2"
              >
                Call Now
              </a>
            </motion.div>
          </div>

          {/* Right: Stats */}
          <motion.div
            className="grid grid-cols-2 gap-6"
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            {[
              { number: "10K+", label: "Moves Completed" },
              { number: "15+", label: "Years Experience" },
              { number: "50+", label: "Cities Covered" },
              { number: "100%", label: "Customer Trust" },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                className="border border-border p-6 md:p-8"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="font-heading font-black text-3xl md:text-4xl text-gold mb-1">
                  {stat.number}
                </div>
                <div className="font-body text-sm text-muted-foreground uppercase tracking-wider">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
