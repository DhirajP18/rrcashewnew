'use client';

import ImageSlider from '@/components/ImageSlider';
import Link from 'next/link';

export default function Home() {
  return (
    <div>
      {/* Hero Slider */}
      <ImageSlider />

      {/* Welcome Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="animate-slide-up">
              <span className="text-accent font-semibold text-lg">Welcome to RR Cashew Industries</span>
              <h2 className="text-4xl md:text-5xl font-bold text-dark mt-4 mb-6">
                Premium Quality Cashews from the Heart of Kolhapur
              </h2>
              <p className="text-gray-600 text-lg mb-6 leading-relaxed">
                Established in 2020, RR Cashew Industries has become a trusted name in premium cashew processing and distribution. Located in Manganur, Tal. Kagal, Dist. Kolhapur, we specialize in providing export-quality cashews that meet international standards.
              </p>
              <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                Our state-of-the-art processing facility ensures that every cashew kernel maintains its natural taste, freshness, and nutritional value. From careful selection to precise processing, we maintain excellence at every step.
              </p>
              <Link 
                href="/about"
                className="inline-block bg-gradient-to-r from-primary to-secondary text-white px-8 py-4 rounded-full font-semibold hover:shadow-xl transform hover:scale-105 transition-all duration-300"
              >
                Learn More About Us
              </Link>
            </div>
            <div className="relative animate-slide-left">
              <div className="bg-gradient-to-br from-primary to-accent p-8 rounded-3xl shadow-2xl transform hover:scale-105 transition-all duration-500">
                <div className="bg-white p-6 rounded-2xl">
                  <div className="grid grid-cols-2 gap-6 text-center">
                    <div className="p-4">
                      <div className="text-4xl font-bold text-primary mb-2">500+</div>
                      <div className="text-gray-600">Tons Processed</div>
                    </div>
                    <div className="p-4">
                      <div className="text-4xl font-bold text-secondary mb-2">100%</div>
                      <div className="text-gray-600">Quality Assured</div>
                    </div>
                    <div className="p-4">
                      <div className="text-4xl font-bold text-accent mb-2">15+</div>
                      <div className="text-gray-600">Export Countries</div>
                    </div>
                    <div className="p-4">
                      <div className="text-4xl font-bold text-primary mb-2">ISO</div>
                      <div className="text-gray-600">Certified</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold text-dark mb-4">Why Choose Us</h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              We are committed to delivering excellence through quality products and exceptional service
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="bg-gradient-to-br from-primary/5 to-secondary/5 p-8 rounded-2xl hover-lift animate-slide-up">
              <div className="bg-gradient-to-br from-primary to-secondary p-4 rounded-full w-16 h-16 flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-dark mb-4">Premium Quality</h3>
              <p className="text-gray-600 leading-relaxed">
                Every cashew kernel is carefully selected and processed to ensure superior quality, taste, and freshness that exceeds industry standards.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-gradient-to-br from-secondary/5 to-accent/5 p-8 rounded-2xl hover-lift animate-slide-up" style={{ animationDelay: '0.1s' }}>
              <div className="bg-gradient-to-br from-secondary to-accent p-4 rounded-full w-16 h-16 flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-dark mb-4">Advanced Processing</h3>
              <p className="text-gray-600 leading-relaxed">
                Our modern facility uses cutting-edge technology and follows strict hygiene protocols to deliver perfectly processed cashews every time.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-gradient-to-br from-accent/5 to-primary/5 p-8 rounded-2xl hover-lift animate-slide-up" style={{ animationDelay: '0.2s' }}>
              <div className="bg-gradient-to-br from-accent to-primary p-4 rounded-full w-16 h-16 flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-dark mb-4">Timely Delivery</h3>
              <p className="text-gray-600 leading-relaxed">
                We understand the importance of punctuality. Our efficient supply chain ensures your orders arrive fresh and on schedule.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Products Preview */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold text-dark mb-4">Our Premium Products</h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Discover our range of premium cashew varieties, each processed to perfection
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {/* Product Category 1 */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover-lift animate-slide-up">
              <div className="h-48 bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                <svg className="w-24 h-24 text-white opacity-80" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                </svg>
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold text-dark mb-3">Whole Cashews</h3>
                <p className="text-gray-600 mb-4">
                  Premium whole cashew kernels - W180, W240, W320 grades available. Perfect for snacking and premium applications.
                </p>
                <Link href="/products" className="text-primary hover:text-secondary font-semibold flex items-center">
                  View Products 
                  <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            </div>

            {/* Product Category 2 */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover-lift animate-slide-up" style={{ animationDelay: '0.1s' }}>
              <div className="h-48 bg-gradient-to-br from-secondary to-accent flex items-center justify-center">
                <svg className="w-24 h-24 text-white opacity-80" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14 10l-2 1m0 0l-2-1m2 1v2.5M20 7l-2 1m2-1l-2-1m2 1v2.5M14 4l-2-1-2 1M4 7l2-1M4 7l2 1M4 7v2.5M12 21l-2-1m2 1l2-1m-2 1v-2.5M6 18l-2-1v-2.5M18 18l2-1v-2.5" />
                </svg>
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold text-dark mb-3">Split Cashews</h3>
                <p className="text-gray-600 mb-4">
                  High-quality split cashews ideal for cooking, baking, and food manufacturing. Consistent size and quality.
                </p>
                <Link href="/products" className="text-primary hover:text-secondary font-semibold flex items-center">
                  View Products 
                  <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            </div>

            {/* Product Category 3 */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover-lift animate-slide-up" style={{ animationDelay: '0.2s' }}>
              <div className="h-48 bg-gradient-to-br from-accent to-primary flex items-center justify-center">
                <svg className="w-24 h-24 text-white opacity-80" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
                </svg>
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold text-dark mb-3">Broken Cashews</h3>
                <p className="text-gray-600 mb-4">
                  Cost-effective broken cashews perfect for processing and industrial applications. Same great taste and nutrition.
                </p>
                <Link href="/products" className="text-primary hover:text-secondary font-semibold flex items-center">
                  View Products 
                  <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>

          <div className="text-center">
            <Link 
              href="/products"
              className="inline-block bg-gradient-to-r from-primary to-secondary text-white px-10 py-4 rounded-full font-bold text-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
            >
              View All Products
            </Link>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-to-br from-primary via-secondary to-accent text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
            backgroundSize: '40px 40px'
          }}></div>
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center animate-slide-up">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-shadow">
              Ready to Experience Premium Quality?
            </h2>
            <p className="text-xl mb-8 text-gray-100">
              Contact us today for bulk orders, wholesale inquiries, or to learn more about our products and services.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                href="/contact"
                className="bg-white text-primary px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transform hover:scale-105 transition-all duration-300 shadow-lg"
              >
                Contact Us Now
              </Link>
              <a 
                href="tel:+919876543210"
                className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white hover:text-primary transform hover:scale-105 transition-all duration-300"
              >
                Call: +91 98765 43210
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
