import Header from "./components/layout/Header";
import HeroSection from "./components/sections/HeroSection";
import FeaturesSection from "./components/sections/FeatureSection";
import AboutSection from "./components/sections/AboutSection";
import TestimonialsSection from "./components/sections/TestimonialsSection";
import Contact from "./components/sections/Contacts";
import ContactSection from "./components/sections/ContactSection";
import Footer from "./components/layout/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <HeroSection />
      <FeaturesSection />
      <AboutSection />
      <TestimonialsSection />
      <Contact/>
      <Footer />
    </>
  );
}