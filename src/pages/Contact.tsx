import { motion } from "framer-motion";
import { Phone, Mail, MapPin } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

const PHONE = "+91-9092438897";
const EMAIL = "vvvpackersandmovers@gmail.com";
const ADDRESS = "28 Krishna Garden, NMS Street, Angalaeswari Nagar, Kochadai, Madurai - 625016, Tamil Nadu";

const contactMethods = [
  {
    icon: Phone,
    label: "Phone",
    value: PHONE,
    href: `tel:${PHONE}`,
    desc: "Call us for immediate assistance",
  },
  {
    icon: Mail,
    label: "Email",
    value: EMAIL,
    href: `mailto:${EMAIL}`,
    desc: "Write to us anytime",
  },
  {
    icon: MapPin,
    label: "Address",
    value: ADDRESS,
    href: `https://maps.google.com/?q=${encodeURIComponent(ADDRESS)}`,
    desc: "Visit our office",
  },
];

const Contact = () => {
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
              Get In Touch
            </motion.p>
            <motion.h1
              className="font-heading font-black text-5xl md:text-7xl text-primary-foreground leading-[0.9] mb-6"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              Contact <span className="text-accent">Us</span>
            </motion.h1>
            <motion.p
              className="font-body text-xl text-primary-foreground/60 max-w-2xl leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Ready to move? Have questions? We're just a call, message, or visit away.
            </motion.p>
          </div>
        </section>

        {/* Contact Methods */}
        <section className="section-panel section-panel-light py-20 md:py-32">
          <div className="max-w-6xl mx-auto px-6 md:px-12">
            <div className="grid md:grid-cols-3 gap-px bg-border">
              {contactMethods.map((method, i) => (
                <motion.a
                  key={method.label}
                  href={method.href}
                  target={method.label === "Address" ? "_blank" : undefined}
                  rel={method.label === "Address" ? "noopener noreferrer" : undefined}
                  className="bg-background p-8 md:p-12 group hover:bg-secondary transition-colors"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                >
                  <method.icon className="w-8 h-8 text-accent mb-6" />
                  <h3 className="font-heading font-bold text-sm uppercase tracking-widest text-muted-foreground mb-3">
                    {method.label}
                  </h3>
                  <p className={`font-heading font-bold text-lg text-foreground mb-2 ${method.label === "Email" ? "whitespace-nowrap" : ""}`}>
                    {method.value}
                  </p>
                  <p className="font-body text-sm text-muted-foreground">{method.desc}</p>
                </motion.a>
              ))}
            </div>

            {/* WhatsApp CTA */}
            <motion.div
              className="mt-16 text-center"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <p className="font-body text-muted-foreground text-lg mb-6">
                Prefer instant messaging? Chat with us on WhatsApp for quick responses.
              </p>
              <a
                href="https://wa.me/919092438897"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-whatsapp text-whatsapp-foreground px-10 py-5 font-heading font-bold text-lg hover:opacity-90 transition-opacity inline-flex items-center gap-3"
              >
                <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Chat on WhatsApp
              </a>
            </motion.div>
          </div>
        </section>

        {/* Map embed */}
        <section className="section-panel">
          <iframe
            title="VVV Packers and Movers Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3930.5!2d78.08!3d9.93!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zOcKwNTUnNDguMCJOIDc4wrAwNCc0OC4wIkU!5e0!3m2!1sen!2sin!4v1234567890"
            width="100%"
            height="450"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="w-full"
          />
        </section>
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
};

export default Contact;
