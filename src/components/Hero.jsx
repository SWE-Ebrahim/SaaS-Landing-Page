'use client';

import { useState } from 'react';

// Seeded random number generator for consistent server/client rendering
const seededRandom = (seed) => {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
};

// Format number to fixed precision to avoid hydration issues
const formatPercent = (value) => {
  return `${(value * 100).toFixed(6)}%`;
};

const formatPixels = (value) => {
  return `${value.toFixed(6)}px`;
};

const formatOpacity = (value) => {
  return value.toFixed(6);
};

// Pre-generate star data to avoid hydration issues
const generateStars = () => {
  const stars = [];
  for (let i = 0; i < 100; i++) {
    const seed = i * 123.456; // Use index-based seed
    stars.push({
      id: i,
      top: formatPercent(seededRandom(seed)),
      left: formatPercent(seededRandom(seed + 1)),
      width: formatPixels(seededRandom(seed + 2) * 3),
      height: formatPixels(seededRandom(seed + 3) * 3),
      opacity: formatOpacity(seededRandom(seed + 4) * 0.8 + 0.2)
    });
  }
  return stars;
};

// Pre-generate particle data to avoid hydration issues
const generateParticles = () => {
  const particles = [];
  for (let i = 0; i < 20; i++) {
    const seed = i * 789.012; // Use index-based seed
    particles.push({
      id: i,
      top: formatPercent(seededRandom(seed)),
      left: formatPercent(seededRandom(seed + 1)),
      width: formatPixels(seededRandom(seed + 2) * 100 + 20),
      height: formatPixels(seededRandom(seed + 3) * 100 + 20),
      floatClass: `float-animation-${Math.floor(seededRandom(seed + 4) * 3) + 1}`
    });
  }
  return particles;
};

// Generate static data
const staticStars = generateStars();
const staticParticles = generateParticles();

const Hero = () => {
  const [stars] = useState(staticStars);
  const [particles] = useState(staticParticles);

  return (
    <section id="home" className="min-h-screen flex items-center pt-16 pb-20 overflow-hidden relative bg-gradient-to-b from-gray-900 to-black">
      {/* Animated space background */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Stars */}
        <div className="absolute inset-0">
          {stars.map((star) => (
            <div
              key={star.id}
              className="absolute bg-white rounded-full animate-pulse"
              style={{
                top: star.top,
                left: star.left,
                width: star.width,
                height: star.height,
                opacity: star.opacity
              }}
            />
          ))}
        </div>
        
        {/* Floating particles */}
        <div className="absolute inset-0">
          {particles.map((particle) => (
            <div
              key={particle.id}
              className={`absolute rounded-full bg-blue-500/20 ${particle.floatClass}`}
              style={{
                top: particle.top,
                left: particle.left,
                width: particle.width,
                height: particle.height
              }}
            />
          ))}
        </div>
        
        {/* Glowing orbs */}
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/3 right-1/4 w-72 h-72 bg-green-500/10 rounded-full blur-3xl animate-pulse delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl animate-pulse delay-4000"></div>
      </div>
      
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="flex flex-col items-center text-center">
          <div className="mb-6 animate-fade-in">
            <span className="inline-block px-4 py-2 bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-full text-blue-400 text-sm font-medium">
              🚀 Launching Soon
            </span>
          </div>
          
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight text-white animate-slide-in">
            Navigate Your Business Through
            <span className="block bg-gradient-to-r from-blue-400 to-green-400 bg-clip-text text-transparent">
              Digital Space
            </span>
          </h1>
          
          <p className="text-lg md:text-xl text-gray-300 mb-4 max-w-2xl mx-auto animate-fade-in" style={{ animationDelay: '300ms' }}>
            Advanced AI-powered analytics platform designed for modern enterprises
          </p>
          
          <p className="text-base md:text-lg text-gray-400 mb-10 max-w-3xl mx-auto animate-fade-in" style={{ animationDelay: '500ms' }}>
            Transform data into actionable insights, automate workflows, and accelerate growth with our cutting-edge SaaS platform. Join thousands of companies revolutionizing their operations.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in" style={{ animationDelay: '700ms' }}>
            <button className="bg-gradient-to-r from-blue-500 to-green-500 text-white px-8 py-4 rounded-full font-medium hover:opacity-90 transition-all duration-300 hover:-translate-y-1 shadow-lg hover:shadow-blue-500/30 text-lg">
              Start Free Trial
            </button>
            <button className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 text-gray-200 px-8 py-4 rounded-full font-medium hover:border-blue-500 transition-all duration-300 text-lg">
              Watch Demo
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;