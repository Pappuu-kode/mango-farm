import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import WhyChooseUs from "@/components/WhyChooseUs";
import OurStory from "@/components/OurStory";
import MangoCollection from "@/components/MangoCollection";
import VarietyComparison from "@/components/VarietyComparison";
import FarmGallery from "@/components/FarmGallery";
import HarvestProcess from "@/components/HarvestProcess";
import Reviews from "@/components/Reviews";
import CTABanner from "@/components/CTABanner";
import Pricing from "@/components/Pricing";
import DeliveryCoverage from "@/components/DeliveryCoverage";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import WhatsAppButton from "@/components/WhatsAppButton";

export default function Home() {
  return (
    <>
      <Navigation />
      <main>
        <Hero />
        <WhyChooseUs />
        <OurStory />
        <MangoCollection />
        <VarietyComparison />
        <FarmGallery />
        <HarvestProcess />
        <Reviews />
        <CTABanner />
        <Pricing />
        <DeliveryCoverage />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
      <WhatsAppButton />
    </>
  );
}
