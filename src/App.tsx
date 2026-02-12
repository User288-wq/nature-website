// src/App.tsx
import React from 'react';
import HeroSection from './composants/hero-section'; 
import ServiceSection from './composants/service-section';
import TestimonialSection from './composants/testimonial-section';
import PresentationSection from './composants/presentation-section';
import DiscuterSection from './composants/discuter-section';
import FooterSection from './composants/footer-section';

function App() {
  return (
    <div>
      <HeroSection />      {/* ✅ Navigation déjà à l'intérieur */}
      <ServiceSection />
      <TestimonialSection />
      <PresentationSection />
      <DiscuterSection />
      <FooterSection />
    </div>
  );
}

export default App;