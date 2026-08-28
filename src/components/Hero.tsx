import React from 'react';
import { ShieldCheck, MapPin, Sparkles, CheckCircle2 } from 'lucide-react';
import { BUSINESS_INFO } from '../data/sofaData';
import { WhatsAppLogo, PhoneCallLogo } from './BrandIcons';

export const Hero: React.FC = () => {
  return (
    <section
      id="home"
      className="relative min-h-[90vh] lg:min-h-screen pt-28 pb-16 lg:pt-36 lg:pb-24 flex items-center bg-gradient-to-b from-rose-50/70 via-white to-amber-50/40 overflow-hidden"
    >
      {/* Background Decorative Subtle Accents */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-pink-200/40 rounded-full blur-3xl -z-10 pointer-events-none translate-x-1/3 -translate-y-1/3" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-amber-200/35 rounded-full blur-3xl -z-10 pointer-events-none -translate-x-1/4 translate-y-1/4" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Hero Copy & Real CTAs */}
          <div className="lg:col-span-7 flex flex-col items-start text-left z-10">
            
            {/* Top Badge */}
            <div
              id="hero-badge"
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-pink-100/80 border border-pink-200 text-rose-700 text-xs font-semibold tracking-wide uppercase mb-6 shadow-xs"
            >
              <MapPin className="w-3.5 h-3.5 text-amber-500" />
              <span>Serving Delhi & Noida</span>
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400"></span>
              <span className="text-rose-600 font-medium lowercase">Sofa Repair & Upholstery</span>
            </div>

            {/* Main Headline */}
            <h1
              id="hero-headline"
              className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-gray-900 leading-[1.12] mb-6"
            >
              Give Your Old Sofa a <br className="hidden sm:inline" />
              <span className="relative inline-block text-gray-900">
                <span className="bg-gradient-to-r from-rose-600 to-amber-500 bg-clip-text text-transparent">
                  Premium New Life
                </span>
                <span className="absolute bottom-1 left-0 w-full h-[6px] bg-amber-300/60 rounded-full -z-10"></span>
              </span>
            </h1>

            {/* Subheadline */}
            <p
              id="hero-subheadline"
              className="text-lg sm:text-xl text-gray-600 leading-relaxed max-w-2xl mb-8 font-normal"
            >
              Professional sofa fabric change, upholstery, frame repair and foam renewal services across Delhi &amp; Noida.
            </p>

            {/* Prominent Circular CTA Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 w-full sm:w-auto mb-10">
              {/* Call Now Circular Action Button (Dialer Green #16A34A) */}
              <a
                id="hero-call-now-btn"
                href={BUSINESS_INFO.callUrl}
                className="inline-flex items-center justify-center gap-3 px-6 py-3.5 rounded-full text-base font-semibold text-white bg-[#16A34A] hover:bg-[#15803D] active:scale-[0.98] transition-all duration-200 shadow-lg hover:shadow-[0_0_20px_rgba(22,163,74,0.4)] border border-[#15803D] group"
              >
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center text-white group-hover:scale-110 transition-transform shrink-0">
                  <PhoneCallLogo className="w-5 h-5" />
                </div>
                <div className="text-left pr-2">
                  <span className="block text-[11px] uppercase tracking-wider text-green-100 font-medium leading-none">Instant Call</span>
                  <span className="text-base font-bold leading-tight">Call: 9313643395</span>
                </div>
              </a>

              {/* WhatsApp Us Circular Action Button (Official WhatsApp Green #25D366) */}
              <a
                id="hero-whatsapp-btn"
                href={BUSINESS_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 px-6 py-3.5 rounded-full text-base font-semibold text-white bg-[#25D366] hover:bg-[#20BD5A] active:scale-[0.98] transition-all duration-200 shadow-lg hover:shadow-[0_0_20px_rgba(37,211,102,0.4)] border border-[#1EAE53] group"
              >
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center text-white group-hover:scale-110 transition-transform shrink-0">
                  <WhatsAppLogo className="w-6 h-6" />
                </div>
                <div className="text-left pr-2">
                  <span className="block text-[11px] uppercase tracking-wider text-green-100 font-medium leading-none">Quick Chat</span>
                  <span className="text-base font-bold leading-tight">WhatsApp Us</span>
                </div>
              </a>
            </div>

            {/* Trust Micro-Badges */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-6 border-t border-rose-100 w-full max-w-2xl">
              {[
                'Fabric Change',
                'Upholstery',
                'Frame Repair',
                'Foam Renewal',
              ].map((service, index) => (
                <div key={index} className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-500 shrink-0" />
                  <span className="text-xs font-semibold text-gray-700">{service}</span>
                </div>
              ))}
            </div>

          </div>

          {/* Right Column: Premium Visual Showcase */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-lg lg:max-w-none">
              
              {/* Outer Elegant Shadow & Frame */}
              <div className="relative rounded-3xl overflow-hidden border-2 border-rose-200 bg-white shadow-2xl p-2.5">
                <div className="relative rounded-2xl overflow-hidden aspect-[4/3] sm:aspect-[4/3] w-full bg-rose-50">
                  <img
                    id="hero-showcase-image"
                    src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1200&q=85"
                    alt="Masterfully restored bespoke luxury sofa with tailored upholstery in a modern living room"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
                  />
                  
                  {/* Subtle Image Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />

                  {/* On-Image Floating Card */}
                  <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md p-3.5 rounded-2xl border border-rose-100 shadow-lg flex items-center justify-between">
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-rose-600 block">
                        SF Sofa Centre
                      </span>
                      <p className="text-xs font-semibold text-gray-900">
                        Bespoke Restoration &amp; Reupholstery
                      </p>
                    </div>
                    <div className="text-right pl-3 border-l border-rose-100">
                      <span className="text-[10px] text-gray-500 block">Service Coverage</span>
                      <span className="text-xs font-bold text-amber-600">Delhi &amp; Noida</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Craftsmanship Card */}
              <div className="hidden sm:flex absolute -top-5 -left-5 bg-white text-gray-900 p-3.5 rounded-2xl border-2 border-amber-300 shadow-xl items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center text-amber-600">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-bold text-gray-900">4 Specialized Services</div>
                  <div className="text-[11px] text-rose-500 font-medium">Fabric • Foam • Frame • Upholstery</div>
                </div>
              </div>

              {/* Direct Contact Floating Badge */}
              <div className="hidden sm:flex absolute -bottom-5 -right-5 bg-white text-gray-900 p-3.5 rounded-2xl border-2 border-rose-200 shadow-xl items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#16A34A] flex items-center justify-center text-white shadow-sm">
                  <PhoneCallLogo className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[11px] text-gray-500 font-medium">Direct Line</div>
                  <div className="text-xs font-bold text-gray-900">9313643395</div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
