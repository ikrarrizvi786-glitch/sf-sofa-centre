import React, { useState, useEffect } from 'react';
import { Menu, X, Shield } from 'lucide-react';
import { BUSINESS_INFO } from '../data/sofaData';
import { WhatsAppLogo, PhoneCallLogo } from './BrandIcons';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Services', href: '#services' },
    { name: 'Before & After', href: '#transformations' },
    { name: 'Why Choose Us', href: '#why-choose-us' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'Service Area', href: '#service-area' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-md border-b border-pink-100 py-3'
          : 'bg-white/85 backdrop-blur-xs py-4 border-b border-rose-50'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Brand Logo */}
          <a
            id="brand-logo-link"
            href="#home"
            className="flex flex-col group cursor-pointer focus:outline-none focus:ring-2 focus:ring-rose-400 rounded-sm"
          >
            <div className="flex items-center gap-2">
              <span className="font-serif text-2xl sm:text-3xl font-bold tracking-tight text-gray-900 group-hover:text-rose-600 transition-colors">
                SF Sofa Centre
              </span>
              <span className="inline-block w-2.5 h-2.5 rounded-full bg-amber-400 ring-2 ring-rose-400"></span>
            </div>
            <span className="text-[10px] sm:text-xs font-semibold tracking-widest uppercase text-rose-500 -mt-1">
              Sofa Restoration • Delhi & Noida
            </span>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-7" aria-label="Main Navigation">
            {navLinks.map((link) => (
              <a
                key={link.name}
                id={`nav-link-${link.name.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
                href={link.href}
                className="text-sm font-medium text-gray-700 hover:text-rose-600 transition-colors py-1 relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-amber-400 hover:after:w-full after:transition-all after:duration-300"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Header Action Buttons */}
          <div className="hidden sm:flex items-center gap-3">
            {/* Circular WhatsApp Button with Real Logo */}
            <a
              id="nav-whatsapp-btn"
              href={BUSINESS_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold text-white bg-[#25D366] hover:bg-[#20BD5A] transition-all duration-200 shadow-sm hover:shadow-md hover:scale-105 active:scale-95"
            >
              <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center text-white">
                <WhatsAppLogo className="w-3.5 h-3.5" />
              </div>
              <span>WhatsApp</span>
            </a>

            {/* Circular Call Button with Real Logo */}
            <a
              id="nav-call-btn"
              href={BUSINESS_INFO.callUrl}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold text-white bg-[#16A34A] hover:bg-[#15803D] transition-all duration-200 shadow-sm hover:shadow-md hover:scale-105 active:scale-95"
            >
              <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center text-white">
                <PhoneCallLogo className="w-3.5 h-3.5" />
              </div>
              <span>Call: 9313643395</span>
            </a>
          </div>

          {/* Mobile Hamburger Button */}
          <div className="flex sm:hidden items-center gap-2">
            <a
              id="mobile-nav-whatsapp-quick"
              href={BUSINESS_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp SF Sofa Centre"
              className="w-8 h-8 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-sm"
            >
              <WhatsAppLogo className="w-4 h-4" />
            </a>

            <a
              id="mobile-nav-call-quick"
              href={BUSINESS_INFO.callUrl}
              aria-label="Call SF Sofa Centre"
              className="w-8 h-8 rounded-full bg-[#16A34A] text-white flex items-center justify-center shadow-sm"
            >
              <PhoneCallLogo className="w-4 h-4" />
            </a>

            <button
              id="mobile-menu-toggle-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-gray-800 hover:bg-rose-50 focus:outline-none focus:ring-2 focus:ring-rose-400"
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6 text-rose-600" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden bg-white border-b border-rose-100 shadow-xl px-4 pt-3 pb-6 animate-fadeIn"
        >
          <div className="flex flex-col space-y-3 pt-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                id={`mobile-link-${link.name.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-medium text-gray-800 hover:text-rose-600 px-3 py-2 rounded-md hover:bg-rose-50 transition-colors"
              >
                {link.name}
              </a>
            ))}

            <div className="pt-4 border-t border-rose-100 flex flex-col gap-2.5">
              <a
                id="mobile-drawer-call-cta"
                href={BUSINESS_INFO.callUrl}
                className="w-full flex items-center justify-center gap-2.5 py-3 rounded-full bg-[#16A34A] text-white font-bold text-sm shadow-md"
              >
                <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center text-white">
                  <PhoneCallLogo className="w-3.5 h-3.5" />
                </div>
                <span>Call Now (9313643395)</span>
              </a>

              <a
                id="mobile-drawer-whatsapp-cta"
                href={BUSINESS_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2.5 py-3 rounded-full bg-[#25D366] text-white font-bold text-sm shadow-md"
              >
                <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center text-white">
                  <WhatsAppLogo className="w-4 h-4" />
                </div>
                <span>Chat on WhatsApp</span>
              </a>
            </div>

            <div className="text-center pt-2 text-xs text-gray-500">
              Serving Delhi & Noida • On-site Inspection Available
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
