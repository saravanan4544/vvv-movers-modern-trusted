import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Services from "@/components/Services";
import WhyChooseUs from "@/components/WhyChooseUs";
import Process from "@/components/Process";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

const Index = () => {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Marquee />
        <Services />
        <WhyChooseUs />
        <Process />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
};

export default Index;
