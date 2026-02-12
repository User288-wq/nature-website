// src/composants/testimonial-section.tsx
import React from 'react';

export default function TestimonialSection() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center max-w-3xl mx-auto">
          
          {/* TEXTE du témoignage en PREMIER */}
          <p className="text-xl md:text-2xl text-gray-800 italic leading-relaxed">
            "Original and with an innate understanding of their customer's needs, the team at Love Nature are always a pleasure to work with."
          </p>
          
          {/* NOM Jane Miller */}
          <p className="mt-6 text-gray-600 font-medium">
            Jane Miller
          </p>
          
          {/* Photo en BAS - photo1.jpg */}
          <img 
            src="/gife.png" 
            alt="Jane Miller"
            className="w-20 h-20 mx-auto mt-6 rounded-full object-cover"
          />
          
        </div>
      </div>
    </section>
  );
}