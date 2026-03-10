import logo from "@/assets/vvv-logo.jpeg";

const PHONE = "+91-9092438897";

const Footer = () => {
  return (
    <footer className="section-panel bg-foreground text-background py-16 md:py-20">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-3 gap-12 mb-16">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <img src={logo} alt="VVV" className="h-14 w-14 object-contain" />
              <span className="font-heading font-black text-xl">VVV Packers & Movers</span>
            </div>
            <p className="font-body text-background/50 leading-relaxed">
              Your trusted partner for safe and reliable relocation services across India.
            </p>
          </div>

          <div>
            <h4 className="font-heading font-bold text-sm uppercase tracking-widest mb-6 text-accent">Services</h4>
            <ul className="space-y-3 font-body text-background/60">
              <li>Household Shifting</li>
              <li>Office Relocation</li>
              <li>Vehicle Transport</li>
              <li>Packing Services</li>
              <li>Warehouse Storage</li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-bold text-sm uppercase tracking-widest mb-6 text-accent">Contact</h4>
            <ul className="space-y-3 font-body text-background/60">
              <li>
                <a href={`tel:${PHONE}`} className="hover:text-background transition-colors">{PHONE}</a>
              </li>
              <li>
                <a href="https://wa.me/919092438897" target="_blank" rel="noopener noreferrer" className="hover:text-background transition-colors">
                  WhatsApp Us
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-background/10 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="font-body text-sm text-background/30">
            © {new Date().getFullYear()} VVV Packers and Movers. All rights reserved.
          </p>
          <p className="font-body text-sm text-background/30">
            Professional Moving Services Across India
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
