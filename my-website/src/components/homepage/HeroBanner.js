import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const HeroBanner = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const slides = [
    {
      title: "Learn anytime, anywhere with Udemy courses on Infosys Springboard",
      subtitle: "Gain in-demand skills and achieve your goals with a flexible learning experience.",
      cta: "CLICK HERE TO LEARN!"
    },
    // Add more slides here
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative bg-gradient-to-r from-gray-200 to-gray-100 rounded-lg overflow-hidden mb-6">
      <div className="p-6 md:p-8 flex flex-col md:flex-row items-center justify-between">
        <div className="flex-1 space-y-4">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-2xl md:text-3xl font-semibold text-gray-800"
          >
            {slides[currentSlide].title}
          </motion.h2>
          <p className="text-gray-600 md:max-w-xl">
            {slides[currentSlide].subtitle}
          </p>
          <button className="px-6 py-2 bg-purple-600 text-white rounded-lg shadow-lg hover:bg-purple-700 transform hover:scale-105 transition-all">
            {slides[currentSlide].cta}
          </button>
        </div>
        <div className="hidden md:block">
          <img 
            src="/udemy-logo.png" 
            alt="Udemy" 
            className="h-12 object-contain"
          />
        </div>
      </div>
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
        {slides.map((_, idx) => (
          <button
            key={idx}
            className={`w-2 h-2 rounded-full ${
              idx === currentSlide ? 'bg-gray-800' : 'bg-gray-400'
            }`}
            onClick={() => setCurrentSlide(idx)}
          />
        ))}
      </div>
    </div>
  );
};

export default HeroBanner;