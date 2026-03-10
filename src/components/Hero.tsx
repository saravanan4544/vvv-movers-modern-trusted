import { motion } from "framer-motion";
import heroImg from "@/assets/hero-movers.jpg";

const Hero = () => {
  return (
    <section className="section-panel min-h-screen flex items-end relative overflow-hidden pt-20">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img src={heroImg} alt="Professional movers at work" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-foreground/60" />
      </div>

      {/* Background typography decoration */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none opacity-[0.05]">
        <span className="font-heading font-black text-[25vw] leading-none tracking-tighter text-background">
          VVV
        </span>
      </div>

      <div className="relative z-10 w-full max-w-6xl mx-auto px-6 md:px-12 py-20 md:py-28">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="font-body text-sm tracking-[0.3em] uppercase text-accent mb-4">
              Madurai's Most Trusted Movers
            </p>
            <h1 className="font-heading font-black text-5xl md:text-7xl lg:text-8xl leading-[0.9] tracking-tight mb-6 text-background">
              We Move
              <br />
              Your <span className="text-accent">World</span>
            </h1>
          </motion.div>

          <motion.p
            className="font-body text-lg md:text-xl text-background/70 max-w-lg mb-10 leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            Professional packing, safe transportation, and timely delivery — from Madurai to anywhere across India.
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
              className="bg-whatsapp text-whatsapp-foreground px-8 py-4 font-heading font-bold text-base hover:opacity-90 transition-opacity inline-flex items-center gap-3"
            >
              <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Get Free Quote
            </a>
            <a
              href="tel:+91-9092438897"
              className="border-2 border-background text-background px-8 py-4 font-heading font-bold text-base hover:bg-background hover:text-foreground transition-colors inline-flex items-center gap-2"
            >
              Call Now
            </a>
          </motion.div>
        </div>

        {/* Stats bar */}
        <motion.div
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-px bg-background/10"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          {[
            { number: "10K+", label: "Moves Completed" },
            { number: "15+", label: "Years Experience" },
            { number: "50+", label: "Cities Covered" },
            { number: "100%", label: "Customer Trust" },
          ].map((stat) => (
            <div key={stat.label} className="bg-foreground/40 backdrop-blur-sm p-6 md:p-8 text-center">
              <div className="font-heading font-black text-3xl md:text-4xl text-accent mb-1">
                {stat.number}
              </div>
              <div className="font-body text-xs text-background/60 uppercase tracking-wider">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
