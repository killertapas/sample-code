import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const GameCarousel = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  
  const slides = [
    {
      title: "DELVE INTO THE DIFFERENT PHASES OF GAME DEVELOPMENT",
      cta: "EXPLORE NOW",
      bgImage: "game-dev-bg.jpg",
      color: "from-yellow-500 to-orange-500"
    },
    {
      title: "Learn anytime, anywhere with Udemy courses on Infosys Springboard",
      cta: "CLICK HERE TO LEARN",
      bgImage: "udemy-bg.jpg",
      color: "from-blue-500 to-purple-500"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative h-[300px] bg-slate-900 rounded-xl overflow-hidden mb-6">
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-500 ${
            currentSlide === index ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <div className={`absolute inset-0 bg-gradient-to-r ${slide.color} opacity-90`} />
          <div className="relative h-full flex items-center justify-between p-8">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-bold text-white mb-4">{slide.title}</h2>
              <button className="px-6 py-2 bg-white text-slate-900 rounded-lg font-semibold hover:bg-opacity-90">
                {slide.cta}
              </button>
            </div>
            <div className="hidden lg:block w-1/3">
              {/* Optional: Add slide-specific graphics here */}
            </div>
          </div>
        </div>
      ))}
      
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-2 h-2 rounded-full transition-colors ${
              currentSlide === index ? 'bg-white' : 'bg-white/50'
            }`}
          />
        ))}
      </div>

      <button 
        onClick={() => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)}
        className="absolute left-4 top-1/2 transform -translate-y-1/2 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20"
      >
        <ChevronLeft className="text-white" />
      </button>

      <button 
        onClick={() => setCurrentSlide((prev) => (prev + 1) % slides.length)}
        className="absolute right-4 top-1/2 transform -translate-y-1/2 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20"
      >
        <ChevronRight className="text-white" />
      </button>
    </div>
  );
};

export default GameCarousel;