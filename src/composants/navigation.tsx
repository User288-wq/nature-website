import React from 'react';

export default function Navigation() {
  return (
    <div className="absolute top-0 left-0 right-0 z-10 bg-transparent">
      <div className="container mx-auto px-4 py-6 max-w-6xl">
        <div className="flex justify-between items-center text-white">
          <div className="flex space-x-8">
            <a href="#" className="hover:text-gray-300">Home</a>
            <a href="#" className="hover:text-gray-300">About</a>
            <a href="#" className="hover:text-gray-300">Services</a>
            <a href="#" className="hover:text-gray-300">Contact</a>
          </div>
          <div className="hover:text-gray-300">
            202-555-0188
          </div>
        </div>
      </div>
    </div>
  );
}