// src/composants/presentation-section.tsx
import React from 'react';

export default function PresentationSection() {
  return (
    <section id="about" className="py-16 bg-white">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="flex justify-between items-start">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold mb-6">ABOUT US</h2>
            <p className="text-gray-800 text-lg mb-4">
              Tell website visitors who you are and why they should choose your business.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Because when a visitor first lands on your website, you're a stranger to them. They have to get to know you in order to want to read your blog posts, subscribe to your email newsletter, or buy what you're selling.
            </p>
          </div>
          <div>
            <button 
              className="bg-black text-white px-6 py-2 text-sm hover:bg-gray-800"
              onClick={() => {
                console.log("Find Out More clicked");
                // Option 1: Lien vers la page About
                window.location.href = "/about";
                // Option 2: Scroll vers une section
                // document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' });
                // Option 3: Ouvrir un lien externe
                // window.open("https://www.lovenature.com/about", "_blank");
              }}
            >
              Find Out More
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}