// src/composants/hero-section.tsx
import React from 'react';

export default function HeroSection() {
  // Fonction pour scroller en douceur
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div id="home" className="relative">
      {/* Image de fond */}
      <img 
        src="/photo.jpg" 
        alt="Nature"
        className="w-full h-[600px] object-cover"
      />
      
      {/* Navigation SUR l'image */}
      <div className="absolute top-0 left-0 right-0">
        <div className="container mx-auto px-4 py-6 max-w-6xl">
          <div className="flex justify-between items-center text-white">
            {/* Logo à gauche */}
            <img src="/logo-white.svg" alt="Love Nature" className="h-8" />
            
            {/* Liens centrés - AVEC onClick */}
            <div className="flex space-x-8">
              <button 
                onClick={() => scrollToSection('home')}
                className="hover:text-gray-300 bg-transparent border-none cursor-pointer"
              >
                Home
              </button>
              <button 
                onClick={() => scrollToSection('about')}
                className="hover:text-gray-300 bg-transparent border-none cursor-pointer"
              >
                About
              </button>
              <button 
                onClick={() => scrollToSection('services')}
                className="hover:text-gray-300 bg-transparent border-none cursor-pointer"
              >
                Services
              </button>
              <button 
                onClick={() => scrollToSection('contact')}
                className="hover:text-gray-300 bg-transparent border-none cursor-pointer"
              >
                Contact
              </button>
            </div>
            
            {/* Téléphone à droite */}
            <div className="hover:text-gray-300">202-555-0188</div>
          </div>
        </div>
      </div>
      
      {/* Suite du code... */}
      
    </div>
  );
}