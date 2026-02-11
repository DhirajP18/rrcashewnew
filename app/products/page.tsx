'use client';

import Link from 'next/link';
import Image from 'next/image';

const products = {
  wholes: [
    { name: 'W150', description: 'Premium jumbo whole cashews, 150 kernels per kg', image: '/images/cashew-premium.jpg' },
    { name: 'W180', description: 'Large whole cashews, 180 kernels per kg', image: '/images/cashew-raw.jpg' },
    { name: 'W240', description: 'Standard whole cashews, 240 kernels per kg', image: '/images/cashew-salted.jpg' },
    { name: 'W320', description: 'Medium whole cashews, 320 kernels per kg', image: '/images/w320.jpg' },
    { name: 'W450', description: 'Small whole cashews, 450 kernels per kg', image: '/images/w450.jpg' },
  ],
  splits: [
    { name: 'Splits', description: 'High-quality split cashew kernels', image: '/images/splits.jpg' },
    { name: 'Butts', description: 'Premium cashew butts for cooking', image: '/images/butts.jpg' },
    { name: 'LWP', description: 'Large white pieces for processing', image: '/images/lwp.jpg' },
  ],
  broken: [
    { name: 'Pieces', description: 'Broken cashew pieces, various sizes', image: '/images/pieces.jpg' },
    { name: 'BB', description: 'Baby bits for industrial use', image: '/images/bb.jpg' },
    { name: 'Powder', description: 'Fine cashew powder for food industry', image: '/images/powder.jpg' },
  ],
};

export default function Products() {
  return (
    <div className="mt-20">

      {/* Page Header */}
      <section className="bg-gradient-to-br from-primary via-secondary to-accent text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Our Products</h1>
          <p className="text-xl text-gray-100 max-w-3xl mx-auto">
            Discover our premium range of cashew products, carefully processed to meet international standards
          </p>
        </div>
      </section>

      {/* Intro */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 text-center max-w-4xl">
          <h2 className="text-4xl font-bold text-dark mb-6">Premium Quality Cashews</h2>
          <p className="text-gray-600 text-lg">
            At RR Cashew Industries, we offer a comprehensive range of cashew products suitable for various applications — from premium snacking to food manufacturing.
          </p>
        </div>
      </section>

      {/* Whole Cashews */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold mb-10 text-dark">Whole Cashews</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.wholes.map((product, index) => (
              <div key={index} className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition">

                <div className="relative h-56 w-full">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover"
                  />
                </div>

                <div className="p-6">
                  <h3 className="text-2xl font-bold text-dark mb-2">
                    {product.name} Cashews
                  </h3>
                  <p className="text-gray-600">{product.description}</p>
                </div>

              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Split Cashews */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold mb-10 text-dark">Split & Cut Cashews</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.splits.map((product, index) => (
              <div key={index} className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition">

                <div className="relative h-56 w-full">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover"
                  />
                </div>

                <div className="p-6">
                  <h3 className="text-2xl font-bold text-dark mb-2">{product.name}</h3>
                  <p className="text-gray-600">{product.description}</p>
                </div>

              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Broken Cashews */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold mb-10 text-dark">Broken & Pieces</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.broken.map((product, index) => (
              <div key={index} className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition">

                <div className="relative h-56 w-full">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover"
                  />
                </div>

                <div className="p-6">
                  <h3 className="text-2xl font-bold text-dark mb-2">{product.name}</h3>
                  <p className="text-gray-600">{product.description}</p>
                </div>

              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-primary via-secondary to-accent text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Interested in Our Products?
          </h2>
          <p className="text-xl mb-8">
            Contact us for pricing, bulk orders, and custom requirements.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="bg-white text-primary px-10 py-4 rounded-full font-bold hover:scale-105 transition"
            >
              Request Quote
            </Link>

            <a
              href="tel:+919876543210"
              className="border-2 border-white px-10 py-4 rounded-full font-bold hover:bg-white hover:text-primary transition"
            >
              Call Us Now
            </a>
          </div>
        </div>
      </section>

    </div>
  );
}
