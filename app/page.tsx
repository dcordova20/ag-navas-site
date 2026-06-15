import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Team from "@/components/Team";
import Gallery from "@/components/Gallery";
import Reviews from "@/components/Reviews";
import WhyChooseUs from "@/components/WhyChooseUs";
import Hours from "@/components/Hours";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import StickyMobileCTA from "@/components/StickyMobileCTA";
import DemoOverlay from "@/components/DemoOverlay";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />

        <div className="section-divider" />
        <Services />

        <div className="section-divider" />
        <Team />

        <div className="section-divider" />
        <Gallery />

        <Reviews />

        <div className="section-divider" />
        <WhyChooseUs />

        <Hours />

        <div className="section-divider" />
        <FAQ />

        <Contact />
      </main>
      <Footer />

      {/* ---- Sales Demo Features ---- */}
      {/* Remove <StickyMobileCTA /> and <DemoOverlay /> for the production site */}
      <StickyMobileCTA />
      <DemoOverlay />
    </>
  );
}
