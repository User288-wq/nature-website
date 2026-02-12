// src/composants/footer-section.tsx
import React from 'react';

export default function FooterSection() {  // ✅ Majuscule 'S'
  return (
    <footer className="py-12 bg-white border-t border-gray-200">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="flex justify-center space-x-8 mb-6 text-sm">
          <a href="#home" className="text-gray-600 hover:text-black">Home</a>      {/*  #home */}
          <a href="#about" className="text-gray-600 hover:text-black">About</a>    {/*  #about */}
          <a href="#services" className="text-gray-600 hover:text-black">Services</a> {/*  #services */}
          <a href="#contact" className="text-gray-600 hover:text-black">Contact</a> {/*  #contact */}
        </div>
        <div className="flex justify-center items-center gap-2">
          <img src="/logo-green.svg" alt="Love Nature" className="h-6" />
          <span className="text-sm text-gray-400">by Tyler Moore</span>
        </div>
      </div>
    </footer>
  );
}