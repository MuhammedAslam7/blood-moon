'use client';

import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const destinations = [
  {
    id: 1,
    name: 'Kerala',
    image: '/images/9b1fabb9-f04a-4a0c-88f8-f39417a2359d.JPG',
    description: 'Experience the backwaters and beaches',
  },
  {
    id: 2,
    name: 'Bali',
    image: '/images/munnar.jpg',
    description: 'Discover tropical paradise',
  },
  {
    id: 3,
    name: 'Switzerland',
    image: '/images/alappey.jpg',
    description: 'Alpine mountains and scenic views',
  },
];

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % destinations.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % destinations.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + destinations.length) % destinations.length);
  };

  return (
    <section className="relative h-96 md:h-[600px] overflow-hidden bg-cover bg-center">
      {/* Image Slider */}
      {destinations.map((dest, index) => (
        <div
          key={dest.id}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentSlide ? 'opacity-100' : 'opacity-0'
          }`}
          style={{
            backgroundImage: `url(${dest.image})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          <div className="absolute inset-0 bg-black/40"></div>
        </div>
      ))}

      {/* Content */}
      <div className="relative h-full flex flex-col items-center justify-center text-white text-center px-4 z-10">
        <h1 className="text-4xl md:text-6xl font-bold mb-2">
          Your Journey, Our Expertise
        </h1>
        <p className="text-lg md:text-xl mb-8 text-gray-100">
          Kerala • India 
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4">

          {/* <button className="bg-transparent border border-white hover:bg-gray-500 hover:border-gray-500 text-white font-bold py-2 px-6 rounded-lg transition text-base">
            Explore Packages
          </button> */}
          {/* <button className="bg-white hover:bg-gray-100 text-blue-600 font-bold py-3 px-8 rounded-lg transition text-lg">
            Get a Quote
          </button> */}
        </div>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-white/30 hover:bg-white/50 text-white p-2 rounded-full transition"
      >
        <ChevronLeft size={28} />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-white/30 hover:bg-white/50 text-white p-2 rounded-full transition"
      >
        <ChevronRight size={28} />
      </button>

      {/* Dot Indicators */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex gap-2">
        {destinations.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-2 h-2 rounded-full transition ${
              index === currentSlide ? 'bg-white' : 'bg-white/50'
            }`}
          />
        ))}
      </div>
    </section>
  );
}