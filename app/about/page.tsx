'use client';

import Link from 'next/link';

export default function About() {
  return (
    <div className="mt-20">
      {/* Page Header */}
      <section className="bg-gradient-to-br from-primary via-secondary to-accent text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center animate-fade-in">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-shadow">About Us</h1>
            <p className="text-xl text-gray-100">
              Learn about our journey, values, and commitment to excellence in cashew processing
            </p>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="animate-slide-up">
              <span className="text-accent font-semibold text-lg">Our Story</span>
              <h2 className="text-4xl font-bold text-dark mt-4 mb-6">
                Building Trust Since 2020
              </h2>
              <p className="text-gray-600 text-lg mb-4 leading-relaxed">
                RR Cashew Industries was founded with a vision to bring premium quality cashews from the fertile lands of Kolhapur to markets across the globe. What started as a small processing unit has grown into a trusted name in the cashew industry.
              </p>
              <p className="text-gray-600 text-lg mb-4 leading-relaxed">
                Located in Manganur, Tal. Kagal, Dist. Kolhapur, Maharashtra, our facility is strategically positioned in one of India's prime cashew-growing regions. This allows us to source the finest raw cashews and process them with minimal transit time, ensuring maximum freshness.
              </p>
              <p className="text-gray-600 text-lg leading-relaxed">
                Today, we proudly serve customers across India and international markets, maintaining our commitment to quality, authenticity, and customer satisfaction at every step.
              </p>
            </div>
            <div className="bg-gradient-to-br from-primary/10 to-secondary/10 p-8 rounded-3xl animate-slide-left">
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="bg-gradient-to-br from-primary to-secondary p-3 rounded-full flex-shrink-0">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-dark mb-2">ISO Certified</h3>
                    <p className="text-gray-600">Maintaining international quality standards in every batch</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="bg-gradient-to-br from-secondary to-accent p-3 rounded-full flex-shrink-0">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-dark mb-2">Global Reach</h3>
                    <p className="text-gray-600">Exporting to 15+ countries with consistent quality</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="bg-gradient-to-br from-accent to-primary p-3 rounded-full flex-shrink-0">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-dark mb-2">Expert Team</h3>
                    <p className="text-gray-600">Skilled professionals with years of industry experience</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold text-dark mb-4">Our Core Values</h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-lg hover-lift animate-slide-up text-center">
              <div className="bg-gradient-to-br from-primary to-secondary p-4 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6">
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-dark mb-3">Quality First</h3>
              <p className="text-gray-600">
                We never compromise on quality. Every cashew is carefully selected and processed to perfection.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg hover-lift animate-slide-up text-center" style={{ animationDelay: '0.1s' }}>
              <div className="bg-gradient-to-br from-secondary to-accent p-4 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6">
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-dark mb-3">Customer Focus</h3>
              <p className="text-gray-600">
                Your satisfaction is our priority. We build lasting relationships through excellent service.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg hover-lift animate-slide-up text-center" style={{ animationDelay: '0.2s' }}>
              <div className="bg-gradient-to-br from-accent to-primary p-4 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6">
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-dark mb-3">Innovation</h3>
              <p className="text-gray-600">
                We continuously improve our processes with modern technology and best practices.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg hover-lift animate-slide-up text-center" style={{ animationDelay: '0.3s' }}>
              <div className="bg-gradient-to-br from-primary to-secondary p-4 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6">
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-dark mb-3">Integrity</h3>
              <p className="text-gray-600">
                Honesty and transparency in all our dealings build trust with our partners.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Processing Excellence */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold text-dark mb-4">Our Processing Excellence</h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              From selection to packaging, we maintain the highest standards
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center animate-slide-up">
              <div className="bg-gradient-to-br from-primary/10 to-secondary/10 p-12 rounded-3xl mb-6">
                <div className="bg-gradient-to-br from-primary to-secondary p-6 rounded-full w-24 h-24 flex items-center justify-center mx-auto">
                  <span className="text-5xl font-bold text-white">1</span>
                </div>
              </div>
              <h3 className="text-2xl font-bold text-dark mb-3">Sourcing</h3>
              <p className="text-gray-600">
                We source premium raw cashews from trusted suppliers, ensuring only the finest nuts enter our facility.
              </p>
            </div>

            <div className="text-center animate-slide-up" style={{ animationDelay: '0.1s' }}>
              <div className="bg-gradient-to-br from-secondary/10 to-accent/10 p-12 rounded-3xl mb-6">
                <div className="bg-gradient-to-br from-secondary to-accent p-6 rounded-full w-24 h-24 flex items-center justify-center mx-auto">
                  <span className="text-5xl font-bold text-white">2</span>
                </div>
              </div>
              <h3 className="text-2xl font-bold text-dark mb-3">Processing</h3>
              <p className="text-gray-600">
                Our state-of-the-art facility processes cashews with precision, maintaining hygiene and quality standards.
              </p>
            </div>

            <div className="text-center animate-slide-up" style={{ animationDelay: '0.2s' }}>
              <div className="bg-gradient-to-br from-accent/10 to-primary/10 p-12 rounded-3xl mb-6">
                <div className="bg-gradient-to-br from-accent to-primary p-6 rounded-full w-24 h-24 flex items-center justify-center mx-auto">
                  <span className="text-5xl font-bold text-white">3</span>
                </div>
              </div>
              <h3 className="text-2xl font-bold text-dark mb-3">Quality Control</h3>
              <p className="text-gray-600">
                Every batch undergoes rigorous quality checks before packaging and dispatch to ensure perfection.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-to-br from-primary via-secondary to-accent text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center animate-slide-up">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-shadow">
              Partner with Excellence
            </h2>
            <p className="text-xl mb-8 text-gray-100">
              Join hands with RR Cashew Industries for premium quality cashews and exceptional service
            </p>
            <Link 
              href="/contact"
              className="inline-block bg-white text-primary px-10 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transform hover:scale-105 transition-all duration-300 shadow-lg"
            >
              Get In Touch
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
