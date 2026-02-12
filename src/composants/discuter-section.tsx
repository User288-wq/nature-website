import React from "react";

const DiscuterSection = () => {
  return (
    <section id="contact" className="border-t border-gray-200">
      <div className="container mx-auto px-4 max-w-4xl py-16">
        <div className="text-center mb-8">
          <span className="text-xs text-gray-400 uppercase tracking-widest">Customize</span>
        </div>
        <div className="flex justify-between items-start">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold mb-6">QUESTIONS?</h2>
            <p className="text-gray-600 leading-relaxed">
              Whether you're curious about features, a free trial, or even press, we're here to answer any questions.
            </p>
          </div>
          <div>
            <button 
              className="bg-yellow-400 text-black px-6 py-2 text-sm font-medium hover:bg-yellow-500"
              onClick={() => {
                // Action pour "Let's Talk Now"
                console.log("Let's Talk Now clicked");
                // Par exemple: ouvrir un formulaire de contact, rediriger, etc.
                window.location.href = "mailto:contact@lovenature.com";
                // Ou: window.open("https://calendly.com/...");
              }}
            >
              Let's Talk Now
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DiscuterSection;