import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import CollectionSection from "@/components/sections/CollectionSection";
import ProductGrid from "@/components/product/ProductGrid";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import Craftsmanship from "@/components/sections/Craftsmanship";
import AboutSection from "@/components/sections/AboutSection";
import LuxuryCTA from "@/components/sections/LuxuryCTA";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <CollectionSection />
      <ProductGrid />
      <WhyChooseUs />
      <Craftsmanship />
      <AboutSection />
      <LuxuryCTA />
      <Footer />
    </>
  );
}
