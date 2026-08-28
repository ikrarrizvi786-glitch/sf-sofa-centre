import React, { useState, useEffect } from 'react';
import { Phone, MessageCircle, X } from 'lucide-react';
import { BUSINESS_INFO } from '../data/sofaData';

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
        className="sm:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#161618]/95 backdrop-blur-md border-t border-[#2F2F36] p-2.5 shadow-2xl safe-area-bottom"
      >
        <div className="grid grid-cols-2 gap-2.5 max-w-md mx-auto">
          {/* Call Now Button */}
          <a
            id="mobile-sticky-call-btn"
            href={BUSINESS_INFO.callUrl}
            className="flex items-center justify-center gap-2 py-3 px-3 rounded-xl bg-[#27272A] active:bg-[#3F3F46] text-white text-xs font-bold transition-all border border-[#3F3F46] shadow-sm"
          >
            <div className="w-5 h-5 rounded-full bg-[#C5A059] flex items-center justify-center text-black shrink-0">
              <Phone className="w-3 h-3" />
            </div>
            <span>Call Now</span>
          </a>

          {/* WhatsApp Us Button */}
          <a
            id="mobile-sticky-whatsapp-btn"
            href={BUSINESS_INFO.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 py-3 px-3 rounded-xl bg-[#25D366] active:bg-[#20BD5A] text-white text-xs font-bold transition-all shadow-md"
          >
            <MessageCircle className="w-4 h-4 shrink-0" />
            <span>WhatsApp Us</span>
          </a>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 2. DESKTOP FLOATING ACTION BUTTONS (LOWER RIGHT SIDE)                    */}
      {/* ========================================================================= */}
      <div
        id="desktop-floating-contact"
        className={`hidden sm:flex flex-col items-end gap-3 fixed bottom-6 right-6 z-40 transition-all duration-300 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
        }`}
      >
        {/* Floating WhatsApp Button with Tooltip */}
        <a
          id="desktop-floating-whatsapp"
          href={BUSINESS_INFO.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center gap-3 p-3.5 bg-[#25D366] hover:bg-[#20BD5A] text-white rounded-full shadow-xl hover:shadow-2xl transition-all duration-200 hover:scale-105 active:scale-95"
          aria-label="Chat on WhatsApp"
        >
          <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-xs transition-all duration-300 ease-in-out text-xs font-bold pl-1">
            WhatsApp Us
          </span>
          <MessageCircle className="w-6 h-6" />
        </a>

        {/* Floating Call Button with Tooltip */}
        <a
          id="desktop-floating-call"
          href={BUSINESS_INFO.callUrl}
          className="group flex items-center gap-3 p-3.5 bg-[#1A1A1A] hover:bg-[#2A2A2E] text-white rounded-full shadow-xl hover:shadow-2xl transition-all duration-200 border border-[#333338] hover:scale-105 active:scale-95"
          aria-label="Call SF Sofa Centre"
        >
          <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-xs transition-all duration-300 ease-in-out text-xs font-bold text-[#E5C583] pl-1">
            Call: 9313643395
          </span>
          <div className="w-6 h-6 rounded-full bg-[#C5A059] flex items-center justify-center text-black">
            <Phone className="w-3.5 h-3.5" />
          </div>
        </a>
      </div>
    </>
  );
};
