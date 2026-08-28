import React, { useState, useEffect } from 'react';
import { BUSINESS_INFO } from '../data/sofaData';
import { WhatsAppLogo, PhoneCallLogo } from './BrandIcons';

export const StickyContact: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show floating buttons after scrolling 150px
      if (window.scrollY > 150) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* ========================================================================= */}
      {/* 1. MOBILE FIXED BOTTOM CONTACT BAR (VISIBLE ONLY ON SMALL SCREENS)       */}
      {/* ========================================================================= */}
      <div
        id="mobile-sticky-bottom-bar"
        className="sm:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t-2 border-rose-200 p-2.5 shadow-2xl safe-area-bottom"
      >
        <div className="grid grid-cols-2 gap-3 max-w-md mx-auto">
          {/* Call Now Circular Action Button */}
          <a
            id="mobile-sticky-call-btn"
            href={BUSINESS_INFO.callUrl}
            className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-full bg-[#16A34A] active:bg-[#15803D] text-white text-xs font-bold transition-all shadow-md active:scale-95"
          >
            <div className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center text-white shrink-0">
              <PhoneCallLogo className="w-4 h-4" />
            </div>
            <span>Call Now</span>
          </a>

          {/* WhatsApp Us Circular Action Button */}
          <a
            id="mobile-sticky-whatsapp-btn"
            href={BUSINESS_INFO.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-full bg-[#25D366] active:bg-[#20BD5A] text-white text-xs font-bold transition-all shadow-md active:scale-95"
          >
            <div className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center text-white shrink-0">
              <WhatsAppLogo className="w-4 h-4" />
            </div>
            <span>WhatsApp</span>
          </a>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 2. DESKTOP FLOATING CIRCULAR ACTION BUTTONS (LOWER RIGHT SIDE)           */}
      {/* ========================================================================= */}
      <div
        id="desktop-floating-contact"
        className={`hidden sm:flex flex-col items-end gap-3.5 fixed bottom-6 right-6 z-40 transition-all duration-300 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
        }`}
      >
        {/* Floating Circular WhatsApp Button (Real WhatsApp Green #25D366) */}
        <div className="relative group flex items-center">
          {/* Hover Floating Label Tag */}
          <span className="absolute right-16 pointer-events-none opacity-0 group-hover:opacity-100 transition-all duration-200 bg-[#141416] text-white text-xs font-bold px-3 py-1.5 rounded-lg whitespace-nowrap shadow-xl border border-[#2F2F36] translate-x-2 group-hover:translate-x-0">
            Chat on WhatsApp
          </span>
          <a
            id="desktop-floating-whatsapp"
            href={BUSINESS_INFO.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="relative w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#20BD5A] text-white shadow-2xl hover:shadow-[0_0_20px_rgba(37,211,102,0.6)] transition-all duration-200 hover:scale-110 active:scale-95 flex items-center justify-center border-2 border-white/30"
            aria-label="Chat on WhatsApp"
          >
            <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-25 pointer-events-none" />
            <WhatsAppLogo className="w-7 h-7 relative z-10 text-white" />
          </a>
        </div>

        {/* Floating Circular Call Button (Dialer Green #16A34A) */}
        <div className="relative group flex items-center">
          {/* Hover Floating Label Tag */}
          <span className="absolute right-16 pointer-events-none opacity-0 group-hover:opacity-100 transition-all duration-200 bg-[#141416] text-white text-xs font-bold px-3 py-1.5 rounded-lg whitespace-nowrap shadow-xl border border-[#2F2F36] translate-x-2 group-hover:translate-x-0">
            Call: 9313643395
          </span>
          <a
            id="desktop-floating-call"
            href={BUSINESS_INFO.callUrl}
            className="relative w-14 h-14 rounded-full bg-[#16A34A] hover:bg-[#15803D] text-white shadow-2xl hover:shadow-[0_0_20px_rgba(22,163,74,0.6)] transition-all duration-200 hover:scale-110 active:scale-95 flex items-center justify-center border-2 border-white/30"
            aria-label="Call SF Sofa Centre"
          >
            <span className="absolute inset-0 rounded-full bg-[#16A34A] animate-ping opacity-20 pointer-events-none" />
            <PhoneCallLogo className="w-6 h-6 relative z-10 text-white" />
          </a>
        </div>
      </div>
    </>
  );
};
