'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import ClientOnly from './ClientOnly';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hasMounted, setHasMounted] = useState(false);

  useEffect(() => {
    setHasMounted(true);
    
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Features', href: '#features' },
    { name: 'Pricing', href: '#pricing' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'Contact', href: '#contact' },
  ];

  // Close mobile menu when resizing to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Handle smooth scrolling for anchor links
  const handleAnchorClick = (e, href) => {
    e.preventDefault();
    const targetId = href.replace('#', '');
    const targetElement = document.getElementById(targetId);
    
    if (targetElement) {
      window.scrollTo({
        top: targetElement.offsetTop - 80, // Adjust for navbar height
        behavior: 'smooth'
      });
      
      // Close mobile menu if open
      if (isMenuOpen) {
        setIsMenuOpen(false);
      }
    }
  };

  return (
    <header className={`fixed w-full z-50 transition-all duration-300 ease-in-out ${hasMounted && scrolled ? 'bg-primary-dark/90 backdrop-blur-md py-2' : 'py-4'}`}>
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="#home" className="text-2xl font-bold bg-gradient-to-r from-primary-blue to-primary-green bg-clip-text text-transparent transition-all duration-300 hover:opacity-80">
            Nexus
          </Link>

          {/* Desktop Navigation */}
          <ClientOnly>
            <nav className="hidden md:flex items-center space-x-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleAnchorClick(e, link.href)}
                  className="text-text-light hover:text-primary-blue transition-all duration-300 relative group cursor-pointer"
                >
                  {link.name}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary-blue transition-all duration-300 group-hover:w-full"></span>
                </a>
              ))}
              <button className="bg-gradient-to-r from-primary-blue to-primary-green text-white px-6 py-2 rounded-full hover:opacity-90 transition-all duration-300 transform hover:-translate-y-0.5 shadow-lg hover:shadow-primary-blue/30">
                Get Started
              </button>
            </nav>
          </ClientOnly>

          {/* Mobile Menu Button */}
          <ClientOnly>
            <button 
              className="md:hidden text-text-light focus:outline-none transition-all duration-300"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
              aria-expanded={isMenuOpen}
            >
              <svg className="w-6 h-6 transition-all duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </ClientOnly>
        </div>

        {/* Mobile Menu */}
        <ClientOnly>
          {hasMounted && isMenuOpen && (
            <div className="md:hidden mt-4 py-4 border-t border-gray-800 bg-card-gray rounded-lg shadow-xl absolute left-4 right-4 top-full transition-all duration-300 ease-in-out transform origin-top animate-fadeIn">
              <div className="flex flex-col space-y-2 px-4 py-2">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => handleAnchorClick(e, link.href)}
                    className="text-text-light hover:text-primary-blue transition-all duration-300 py-3 px-4 rounded-lg hover:bg-gray-800 cursor-pointer"
                  >
                    {link.name}
                  </a>
                ))}
                <button className="bg-gradient-to-r from-primary-blue to-primary-green text-white px-6 py-3 rounded-full hover:opacity-90 transition-all duration-300 mt-2 w-full">
                  Get Started
                </button>
              </div>
            </div>
          )}
        </ClientOnly>
      </div>
    </header>
  );
};

export default Navbar;