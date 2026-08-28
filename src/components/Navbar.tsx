import React, { useState, useEffect } from 'react';
import { Phone, MessageCircle, Menu, X, ArrowRight, Shield } from 'lucide-react';
import { BUSINESS_INFO } from '../data/sofaData';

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
          ? 'bg-[#FAF8F5]/95 backdrop-blur-md shadow-sm border-b border-[#E8E2D8] py-3'
          : 'bg-[#FAF8F5]/80 backdrop-blur-xs py-4 border-b border-[#EAE4DB]/60'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Brand Logo */}
          <a
            id="brand-logo-link"
            href="#home"
            className="flex flex-col group cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#C5A059] rounded-sm"
          >
            <div className="flex items-center gap-2">
              <span className="font-serif text-2xl sm:text-3xl font-bold tracking-tight text-[#1A1A1A] group-hover:text-[#A4813E] transition-colors">
                SF Sofa Centre
              </span>
              <span className="inline-block w-2 h-2 rounded-full bg-[#C5A059]"></span>
            </div>
            <span className="text-[10px] sm:text-xs font-semibold tracking-widest uppercase text-[#8C8275] -mt-1">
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
                className="text-sm font-medium text-[#4A453E] hover:text-[#18181B] transition-colors py-1 relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-[#C5A059] hover:after:w-full after:transition-all after:duration-300"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Header Action Buttons */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              id="nav-whatsapp-btn"
              href={BUSINESS_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-semibold text-[#1B6F3E] bg-[#25D366]/10 hover:bg-[#25D366]/20 border border-[#25D366]/30 transition-all duration-200"
            >
              <MessageCircle className="w-3.5 h-3.5 text-[#25D366]" />
              <span>WhatsApp</span>
            </a>

            <a
              id="nav-call-btn"
              href={BUSINESS_INFO.callUrl}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold text-white bg-[#1A1A1A] hover:bg-[#A4813E] transition-all duration-200 shadow-xs"
            >
              <Phone className="w-3.5 h-3.5 text-[#C5A059]" />
              <span>Call Now</span>
            </a>
          </div>

          {/* Mobile Hamburger Button */}
          <div className="flex sm:hidden items-center gap-2">
            <a
              id="mobile-nav-call-quick"
              href={BUSINESS_INFO.callUrl}
              aria-label="Call SF Sofa Centre"
              className="p-2 rounded-full bg-[#1A1A1A] text-[#FAF8F5] focus:outline-none"
            >
              <Phone className="w-4 h-4 text-[#C5A059]" />
            </a>

            <button
              id="mobile-menu-toggle-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-[#262422] hover:bg-[#EFEAE2] focus:outline-none focus:ring-2 focus:ring-[#C5A059]"
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden bg-[#FAF8F5] border-b border-[#E8E2D8] shadow-xl px-4 pt-3 pb-6 animate-fadeIn"
        >
          <div className="flex flex-col space-y-3 pt-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                id={`mobile-link-${link.name.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-medium text-[#2E2A25] hover:text-[#A4813E] px-3 py-2 rounded-md hover:bg-[#F3EFEA] transition-colors"
              >
                {link.name}
              </a>
            ))}

            <div className="pt-4 border-t border-[#EAE4DB] flex flex-col gap-2.5">
              <a
                id="mobile-drawer-call-cta"
                href={BUSINESS_INFO.callUrl}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-[#1A1A1A] text-white font-semibold text-sm shadow-sm"
              >
                <Phone className="w-4 h-4 text-[#C5A059]" />
                <span>Call Now (9313643395)</span>
              </a>

              <a
                id="mobile-drawer-whatsapp-cta"
                href={BUSINESS_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-[#25D366] text-white font-semibold text-sm shadow-sm"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Us</span>
              </a>
            </div>

            <div className="text-center pt-2 text-xs text-[#7A7368]">
              Serving Delhi & Noida • On-site Inspection Available
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
