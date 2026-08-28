import React from 'react';
import { Mail, MapPin } from 'lucide-react';
import { BUSINESS_INFO } from '../data/sofaData';
import { WhatsAppLogo, PhoneCallLogo } from './BrandIcons';

export const Footer: React.FC = () => {
  return (
    <footer id="footer" className="bg-gradient-to-b from-gray-950 to-gray-900 text-white py-14 border-t-2 border-rose-500/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Container */}
        <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-8 pb-10 border-b border-gray-800">
          
          {/* Brand & Tagline */}
          <div className="text-center md:text-left max-w-md">
            <div className="flex items-center justify-center md:justify-start gap-2 mb-2">
              <span className="font-serif text-2xl sm:text-3xl font-bold tracking-tight text-white">
                {BUSINESS_INFO.name}
              </span>
              <span className="inline-block w-2.5 h-2.5 rounded-full bg-amber-400"></span>
            </div>
            
            <p className="text-sm text-pink-200 font-normal mb-3">
              Premium Sofa Restoration &amp; Upholstery Services
            </p>
            
            <div className="inline-flex items-center gap-1.5 text-xs text-amber-300 font-bold bg-gray-900 px-3.5 py-1 rounded-full border border-amber-400/40">
              <MapPin className="w-3.5 h-3.5 text-rose-400" />
              <span>Delhi &amp; Noida</span>
            </div>
          </div>

          {/* Contact Details & Action Icons */}
          <div className="flex flex-col sm:flex-row items-center gap-6 sm:gap-10 text-center sm:text-left">
            
            {/* Phone */}
            <div>
              <span className="text-xs uppercase tracking-wider text-gray-400 font-bold block mb-1">
                Call Us
              </span>
              <a
                id="footer-call-link"
                href={BUSINESS_INFO.callUrl}
                className="text-base font-bold text-white hover:text-green-400 transition-colors flex items-center justify-center sm:justify-start gap-2.5 group"
              >
                <div className="w-8 h-8 rounded-full bg-[#16A34A] flex items-center justify-center text-white shadow-md group-hover:scale-110 transition-transform">
                  <PhoneCallLogo className="w-4 h-4" />
                </div>
                <span>{BUSINESS_INFO.phone}</span>
              </a>
            </div>

            {/* WhatsApp */}
            <div>
              <span className="text-xs uppercase tracking-wider text-gray-400 font-bold block mb-1">
                WhatsApp Us
              </span>
              <a
                id="footer-whatsapp-link"
                href={BUSINESS_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-base font-bold text-[#25D366] hover:underline flex items-center justify-center sm:justify-start gap-2.5 group"
              >
                <div className="w-8 h-8 rounded-full bg-[#25D366] flex items-center justify-center text-white shadow-md group-hover:scale-110 transition-transform">
                  <WhatsAppLogo className="w-4 h-4" />
                </div>
                <span>+91 9313643395</span>
              </a>
            </div>

            {/* Email */}
            <div>
              <span className="text-xs uppercase tracking-wider text-gray-400 font-bold block mb-1">
                Email
              </span>
              <a
                id="footer-email-link"
                href={BUSINESS_INFO.emailUrl}
                className="text-sm font-medium text-gray-300 hover:text-amber-300 transition-colors flex items-center justify-center sm:justify-start gap-2"
              >
                <div className="w-7 h-7 rounded-full bg-gray-800 flex items-center justify-center text-amber-400">
                  <Mail className="w-3.5 h-3.5" />
                </div>
                <span>{BUSINESS_INFO.email}</span>
              </a>
            </div>

          </div>

        </div>

        {/* Bottom Minimal Copyright */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-400 text-center">
          <p>© {new Date().getFullYear()} {BUSINESS_INFO.name}. All rights reserved.</p>
          <p className="text-pink-300/80">Sofa Repair • Upholstery • Frame Repair • Foam Renewal</p>
        </div>

      </div>
    </footer>
  );
};
