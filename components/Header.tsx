'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 w-full bg-white shadow-md z-50 animate-fade-in">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3 group">
            <div className="bg-gradient-to-br from-primary to-secondary p-3 rounded-full transform group-hover:scale-110 transition-transform duration-300">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
              </svg>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gradient">RR Cashew Industries</h1>
              <p className="text-xs text-gray-600">Premium Quality Since 2020</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            <Link href="/" className="text-gray-700 hover:text-primary font-medium transition-colors duration-300 relative group">
              Home
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300"></span>
            </Link>
            <Link href="/about" className="text-gray-700 hover:text-primary font-medium transition-colors duration-300 relative group">
              About Us
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300"></span>
            </Link>
            <Link href="/products" className="text-gray-700 hover:text-primary font-medium transition-colors duration-300 relative group">
              Products
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300"></span>
            </Link>
            <Link href="/contact" className="text-gray-700 hover:text-primary font-medium transition-colors duration-300 relative group">
              Contact
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300"></span>
            </Link>
          </nav>

          {/* Call to Action Button */}
          <a 
            href="tel:+919876543210" 
            className="hidden md:block bg-gradient-to-r from-primary to-secondary text-white px-6 py-3 rounded-full font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-300"
          >
            Call Now
          </a>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-gray-700 focus:outline-none"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <nav className="md:hidden pb-4 animate-slide-up">
            <Link href="/" className="block py-2 text-gray-700 hover:text-primary hover:bg-gray-50 px-4 rounded transition-colors duration-300">
              Home
            </Link>
            <Link href="/about" className="block py-2 text-gray-700 hover:text-primary hover:bg-gray-50 px-4 rounded transition-colors duration-300">
              About Us
            </Link>
            <Link href="/products" className="block py-2 text-gray-700 hover:text-primary hover:bg-gray-50 px-4 rounded transition-colors duration-300">
              Products
            </Link>
            <Link href="/contact" className="block py-2 text-gray-700 hover:text-primary hover:bg-gray-50 px-4 rounded transition-colors duration-300">
              Contact
            </Link>
            <a 
              href="tel:+919876543210" 
              className="block mt-2 bg-gradient-to-r from-primary to-secondary text-white px-4 py-2 rounded-full font-semibold text-center"
            >
              Call Now
            </a>
          </nav>
        )}
      </div>
    </header>
  );
}
