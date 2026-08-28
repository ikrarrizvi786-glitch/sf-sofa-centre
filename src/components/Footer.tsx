import React from 'react';
import { Phone, MessageCircle, Mail, MapPin } from 'lucide-react';
import { BUSINESS_INFO } from '../data/sofaData';

export const Footer: React.FC = () => {
  return (
    <footer id="footer" className="bg-[#141416] text-[#FAF8F5] py-14 border-t border-[#26262B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Container */}
        <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-8 pb-10 border-b border-[#24242A]">
          
          {/* Brand & Tagline */}
          <div className="text-center md:text-left max-w-md">
            <div className="flex items-center justify-center md:justify-start gap-2 mb-2">
              <span className="font-serif text-2xl sm:text-3xl font-bold tracking-tight text-white">
                {BUSINESS_INFO.name}
              </span>
              <span className="inline-block w-2 h-2 rounded-full bg-[#C5A059]"></span>
            </div>
            
            <p className="text-sm text-[#A1A1AA] font-normal mb-3">
              Premium Sofa Restoration &amp; Upholstery Services
            </p>
            
            <div className="inline-flex items-center gap-1.5 text-xs text-[#E5C583] font-medium bg-[#1F1F24] px-3 py-1 rounded-full border border-[#2E2E36]">
              <MapPin className="w-3.5 h-3.5 text-[#C5A059]" />
              <span>Delhi &amp; Noida</span>
            </div>
          </div>

          {/* Contact Details & Action Icons */}
          <div className="flex flex-col sm:flex-row items-center gap-6 sm:gap-10 text-center sm:text-left">
            
            {/* Phone */}
            <div>
              <span className="text-xs uppercase tracking-wider text-[#71717A] block mb-1">
                Call Us
              </span>
              <a
                id="footer-call-link"
                href={BUSINESS_INFO.callUrl}
                className="text-base font-bold text-white hover:text-[#C5A059] transition-colors flex items-center justify-center sm:justify-start gap-2"
              >
                <div className="w-7 h-7 rounded-full bg-[#24242A] flex items-center justify-center text-[#C5A059]">
                  <Phone className="w-3.5 h-3.5" />
                </div>
                <span>{BUSINESS_INFO.phone}</span>
              </a>
            </div>

            {/* WhatsApp */}
            <div>
              <span className="text-xs uppercase tracking-wider text-[#71717A] block mb-1">
                WhatsApp Us
              </span>
              <a
                id="footer-whatsapp-link"
                href={BUSINESS_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-base font-bold text-[#25D366] hover:underline flex items-center justify-center sm:justify-start gap-2"
              >
                <div className="w-7 h-7 rounded-full bg-[#25D366]/20 flex items-center justify-center text-[#25D366]">
                  <MessageCircle className="w-3.5 h-3.5" />
                </div>
                <span>+91 9313643395</span>
              </a>
            </div>

            {/* Email */}
            <div>
              <span className="text-xs uppercase tracking-wider text-[#71717A] block mb-1">
                Email
              </span>
              <a
                id="footer-email-link"
                href={BUSINESS_INFO.emailUrl}
                className="text-sm font-medium text-[#D4D4D8] hover:text-[#C5A059] transition-colors flex items-center justify-center sm:justify-start gap-2"
              >
                <div className="w-7 h-7 rounded-full bg-[#24242A] flex items-center justify-center text-[#C5A059]">
                  <Mail className="w-3.5 h-3.5" />
                </div>
                <span>{BUSINESS_INFO.email}</span>
              </a>
            </div>

          </div>

        </div>

        {/* Bottom Minimal Copyright */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#71717A] text-center">
          <p>© {new Date().getFullYear()} {BUSINESS_INFO.name}. All rights reserved.</p>
          <p className="text-[#A1A1AA]">Sofa Repair • Upholstery • Frame Repair • Foam Renewal</p>
        </div>

      </div>
    </footer>
  );
};
