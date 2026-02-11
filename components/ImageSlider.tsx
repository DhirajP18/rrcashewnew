'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

const slides = [
  {
    title: 'Premium Quality Cashews',
    subtitle: 'Direct from Our Factory',
    description: 'Experience the finest cashews from Kolhapur, processed with care and precision',
    buttonText: 'Explore Products',
    buttonLink: '/products',
    image:
      'https://images.unsplash.com/photo-1615485925873-7ecbbe90a866?w=1600&auto=format&fit=crop&q=80',
  },
  {
    title: 'Export Quality Standards',
    subtitle: 'Trusted Worldwide',
    description: 'ISO certified processing facility ensuring international quality standards',
    buttonText: 'About Us',
    buttonLink: '/about',
    image:
      'https://images.unsplash.com/photo-1686721635283-70e6344183e1?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fGNhc2hld3xlbnwwfHwwfHx8MA%3D%3D',
  },
  {
    title: 'Fresh & Natural',
    subtitle: 'Farm to Factory',
    description: 'Carefully selected raw cashews processed to perfection for maximum freshness',
    buttonText: 'Contact Us',
    buttonLink: '/contact',
    image:
      'https://images.unsplash.com/photo-1619371221316-7dd09990bb17?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fGNhc2hld3xlbnwwfHwwfHx8MA%3D%3D',
  },

   {
    title: 'Fresh & Natural',
    subtitle: 'Farm to Factory',
    description: 'Carefully selected raw cashews processed to perfection for maximum freshness',
    buttonText: 'Contact Us',
    buttonLink: '/contact',
    image:
      'https://images.unsplash.com/photo-1686721635333-d71af2f1084b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzZ8fGNhc2hld3xlbnwwfHwwfHx8MA%3D%3D',
  },
];


export default function ImageSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <div className="relative h-[600px] overflow-hidden mt-20">
      {/* Slides */}
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentSlide ? 'opacity-100' : 'opacity-0'
          }`}
        >
          {/* Background with gradient overlay */}
          {/* Background Image */}
<div
  className="absolute inset-0 bg-cover bg-center transition-transform duration-[6000ms] scale-105"
  style={{
    backgroundImage: `url(${slide.image})`,
  }}
></div>

{/* Gradient Overlay */}
<div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/60"></div>

          
          {/* Animated background pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute inset-0" style={{
              backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
              backgroundSize: '50px 50px',
              animation: 'drift 20s linear infinite'
            }}></div>
          </div>

          {/* Content */}
          <div className="relative container mx-auto px-4 h-full flex items-center">
            <div className="max-w-2xl text-white animate-slide-up">
              <p className="text-accent text-xl mb-2 font-semibold">{slide.subtitle}</p>
              <h2 className="text-5xl md:text-6xl font-bold mb-6 text-shadow">
                {slide.title}
              </h2>
              <p className="text-xl mb-8 text-gray-100">
                {slide.description}
              </p>
              <Link
                href={slide.buttonLink}
                className="inline-block bg-white text-primary px-8 py-4 rounded-full font-bold text-lg hover:bg-accent hover:text-white transform hover:scale-105 transition-all duration-300 shadow-lg"
              >
                {slide.buttonText}
              </Link>
            </div>
          </div>
        </div>
      ))}

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 text-white p-3 rounded-full transition-all duration-300 backdrop-blur-sm"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 text-white p-3 rounded-full transition-all duration-300 backdrop-blur-sm"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>

      {/* Dots */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex space-x-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`h-3 rounded-full transition-all duration-300 ${
              index === currentSlide ? 'bg-white w-12' : 'bg-white/50 w-3 hover:bg-white/75'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
