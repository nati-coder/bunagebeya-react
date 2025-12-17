import React from "react";
import Header from "./components/Header";
import HeroBanner from "./components/HeroBanner";
import CoffeeShowcase from "./components/CoffeeShowcase";
import CulturalSection from "./components/CulturalSection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";

function App() {
  return (
    <div>
      <Header />
      <HeroBanner />
      <CoffeeShowcase />
      <CulturalSection />
      <ContactSection />
      <Footer />
    </div>
  );
}

export default App;
