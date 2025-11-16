'use client';

import { useState, useEffect } from 'react';
import ClientOnly from './ClientOnly';

const Testimonials = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [hasMounted, setHasMounted] = useState(false);

  const testimonials = [
    {
      name: "Alex Johnson",
      role: "CEO, TechStart Inc.",
      content: "This platform has completely transformed how we operate. The insights we've gained have led to a 40% increase in productivity."
    },
    {
      name: "Sarah Williams",
      role: "Marketing Director, GrowthCo",
      content: "The analytics capabilities are unmatched. We've reduced our reporting time from days to minutes and made better decisions faster."
    },
    {
      name: "Michael Chen",
      role: "CTO, InnovateLab",
      content: "Implementation was seamless and the support team is exceptional. We've seen measurable ROI within the first month."
    },
    {
      name: "Emma Rodriguez",
      role: "Operations Manager, ScaleUp LLC",
      content: "The automation features alone have saved us over 20 hours per week. Highly recommended for any growing business."
    }
  ];

  useEffect(() => {
    setHasMounted(true);
  }, []);

  useEffect(() => {
    // Only start the interval after mounting
    if (!hasMounted || !isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, testimonials.length, hasMounted]);

  const goToSlide = (index) => {
    setCurrentSlide(index);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  // Don't render the slider until after mounting to prevent hydration issues
  if (!hasMounted) {
    return (
      <section id="testimonials" className="py-20">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Trusted by Industry Leaders</h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Join thousands of satisfied customers who have transformed their business
            </p>
          </div>
          <div className="max-w-4xl mx-auto">
            <div className="relative overflow-hidden rounded-2xl bg-card-gray border border-gray-800 p-6 md:p-12 h-64">
              <div className="flex items-center justify-center h-full">
                <div className="text-center">
                  <div className="inline-block mb-4">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} className="w-5 h-5 text-yellow-400 inline" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <div className="h-4 bg-gray-700 rounded w-64 mx-auto mb-4"></div>
                  <div className="h-4 bg-gray-700 rounded w-48 mx-auto"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="testimonials" className="py-20">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Trusted by Industry Leaders</h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Join thousands of satisfied customers who have transformed their business
          </p>
        </div>

        <ClientOnly>
          <div className="max-w-4xl mx-auto">
            {/* Testimonial Cards */}
            <div className="relative overflow-hidden rounded-2xl bg-card-gray border border-gray-800 p-6 md:p-12">
              <div className="overflow-hidden">
                <div 
                  className="flex transition-transform duration-500 ease-in-out"
                  style={{ transform: `translateX(-${currentSlide * 100}%)` }}
                >
                  {testimonials.map((testimonial, index) => (
                    <div 
                      key={index} 
                      className="min-w-full flex flex-col items-center gap-6 md:gap-8"
                    >
                      <div className="text-center max-w-2xl">
                        <div className="inline-block mb-6">
                          {[...Array(5)].map((_, i) => (
                            <svg key={i} className="w-5 h-5 text-yellow-400 inline" fill="currentColor" viewBox="0 0 20 20">
                              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                            </svg>
                          ))}
                        </div>
                        <p className="text-lg md:text-xl italic mb-6">&quot;{testimonial.content}&quot;</p>
                        <div>
                          <h4 className="text-lg font-bold">{testimonial.name}</h4>
                          <p className="text-primary-blue">{testimonial.role}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Navigation Arrows - Hidden on mobile */}
              <button 
                onClick={prevSlide}
                className="absolute left-4 top-1/2 -translate-y-1/2 bg-card-gray border border-gray-700 rounded-full p-2 hover:border-primary-blue transition-colors duration-300 hidden md:flex"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button 
                onClick={nextSlide}
                className="absolute right-4 top-1/2 -translate-y-1/2 bg-card-gray border border-gray-700 rounded-full p-2 hover:border-primary-blue transition-colors duration-300 hidden md:flex"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>

            {/* Slide Indicators */}
            <div className="flex justify-center mt-8 space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentSlide ? 'bg-primary-blue' : 'bg-gray-700'
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </ClientOnly>
      </div>
    </section>
  );
};

export default Testimonials;