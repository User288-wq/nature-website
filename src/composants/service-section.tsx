// src/composants/service-section.tsx
import React from 'react';

export default function ServiceSection() {
  return (
    <section id="services" className="py-16 bg-white">  {/* ✅ id="services" ICI */}
      <div className="container mx-auto px-4 max-w-4xl">
        <h2 className="text-3xl font-bold mb-12">Our Services</h2>
        
        <div className="space-y-10">
          {/* Service 1 - Web Design */}
          <div>
            <h3 className="text-xl font-semibold mb-3">Web Design</h3>
            <p className="text-gray-600 leading-relaxed">
              Focus on how you can help and benefit your user. Use simple words so that you don't confuse people.
            </p>
          </div>
          
          <hr className="border-gray-200" />
          
          {/* Service 2 - Graphic Design */}
          <div>
            <h3 className="text-xl font-semibold mb-3">Graphic Design</h3>
            <p className="text-gray-600 leading-relaxed">
              Focus on how you can help and benefit your user. Use simple words so that you <span className="font-medium">don't</span> confuse people.
            </p>
          </div>
          
          <hr className="border-gray-200" />
          
          {/* Service 3 - Content Creation */}
          <div>
            <h3 className="text-xl font-semibold mb-3">Content Creation</h3>
            <p className="text-gray-600 leading-relaxed">
              Focus on how you can help and benefit your user. Use simple words so that you <span className="font-medium">won't</span> confuse people.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}