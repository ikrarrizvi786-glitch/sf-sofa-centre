import React from 'react';
import { Phone, MessageCircle, ArrowRight, ShieldCheck, MapPin, Sparkles, CheckCircle2 } from 'lucide-react';
import { BUSINESS_INFO } from '../data/sofaData';

export const Hero: React.FC = () => {
  return (
    <section
      id="home"
      className="relative min-h-[90vh] lg:min-h-screen pt-28 pb-16 lg:pt-36 lg:pb-24 flex items-center bg-[#FAF8F5] overflow-hidden"
    >
      {/* Background Decorative Subtle Accents */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#EFE8DD] rounded-full blur-3xl opacity-50 -z-10 pointer-events-none translate-x-1/3 -translate-y-1/3" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#E8DFD1] rounded-full blur-3xl opacity-40 -z-10 pointer-events-none -translate-x-1/4 translate-y-1/4" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Hero Copy & Real CTAs */}
          <div className="lg:col-span-7 flex flex-col items-start text-left z-10">
            
            {/* Top Badge */}
            <div
              id="hero-badge"
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EDE7DC] border border-[#DDD3C2] text-[#6E5B36] text-xs font-semibold tracking-wide uppercase mb-6 shadow-2xs"
            >
              <MapPin className="w-3.5 h-3.5 text-[#C5A059]" />
              <span>Serving Delhi & Noida</span>
              <span className="w-1 h-1 rounded-full bg-[#C5A059]"></span>
              <span className="text-[#8C7A58] font-normal lowercase">Sofa Repair & Upholstery</span>
            </div>

            {/* Main Headline */}
            <h1
              id="hero-headline"
              className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#161618] leading-[1.12] mb-6"
            >
              Give Your Old Sofa a <br className="hidden sm:inline" />
              <span className="relative inline-block text-[#161618]">
                Premium New Life
                <span className="absolute bottom-1 left-0 w-full h-[6px] bg-[#C5A059]/30 rounded-full -z-10"></span>
              </span>
            </h1>

            {/* Subheadline */}
            <p
              id="hero-subheadline"
              className="text-lg sm:text-xl text-[#524B42] leading-relaxed max-w-2xl mb-8 font-normal"
            >
              Professional sofa fabric change, upholstery, frame repair and foam renewal services across Delhi &amp; Noida.
            </p>

            {/* Prominent CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto mb-10">
              {/* Call Now Button */}
              <a
                id="hero-call-now-btn"
                href={BUSINESS_INFO.callUrl}
                className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl text-base font-semibold text-white bg-[#1A1A1A] hover:bg-[#2A2A2E] active:scale-[0.98] transition-all duration-200 shadow-md hover:shadow-lg border border-[#2E2E32] group"
              >
                <div className="w-8 h-8 rounded-full bg-[#C5A059]/20 flex items-center justify-center group-hover:bg-[#C5A059] transition-colors">
                  <Phone className="w-4 h-4 text-[#E5C583] group-hover:text-black transition-colors" />
                </div>
                <div className="text-left">
                  <span className="block text-xs uppercase tracking-wider text-[#C5A059] font-medium leading-none">Instant Call</span>
                  <span className="text-base font-bold leading-tight">Call Now</span>
                </div>
              </a>

              {/* WhatsApp Us Button */}
              <a
                id="hero-whatsapp-btn"
                href={BUSINESS_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl text-base font-semibold text-white bg-[#25D366] hover:bg-[#20BD5A] active:scale-[0.98] transition-all duration-200 shadow-md hover:shadow-lg border border-[#1EAE53] group"
              >
                <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center group-hover:bg-white transition-colors">
                  <MessageCircle className="w-5 h-5 text-white group-hover:text-[#25D366] transition-colors" />
                </div>
                <div className="text-left">
                  <span className="block text-xs uppercase tracking-wider text-white/80 font-medium leading-none">Chat With Us</span>
                  <span className="text-base font-bold leading-tight">WhatsApp Us</span>
                </div>
              </a>
            </div>

            {/* Trust Micro-Badges */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-6 border-t border-[#E5DEC] w-full max-w-2xl">
              {[
                'Fabric Change',
                'Upholstery',
                'Frame Repair',
                'Foam Renewal',
              ].map((service, index) => (
                <div key={index} className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#C5A059] shrink-0" />
                  <span className="text-xs font-medium text-[#4A443B]">{service}</span>
                </div>
              ))}
            </div>

          </div>

          {/* Right Column: Premium Visual Showcase */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-lg lg:max-w-none">
              
              {/* Outer Elegant Shadow & Frame */}
              <div className="relative rounded-2xl overflow-hidden border border-[#E0D7C9] bg-[#EFEAE1] shadow-2xl p-2.5">
                <div className="relative rounded-xl overflow-hidden aspect-[4/3] sm:aspect-[4/3] w-full bg-[#DDD4C5]">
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
                  <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-md p-3.5 rounded-xl border border-white/60 shadow-lg flex items-center justify-between">
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#A4813E] block">
                        SF Sofa Centre
                      </span>
                      <p className="text-xs font-semibold text-[#1F1D1A]">
                        Bespoke Restoration &amp; Reupholstery
                      </p>
                    </div>
                    <div className="text-right pl-3 border-l border-[#E2DBD0]">
                      <span className="text-[10px] text-[#786F62] block">Service Coverage</span>
                      <span className="text-xs font-bold text-[#1A1A1A]">Delhi &amp; Noida</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Floating Craftsmanship Card */}
              <div className="hidden sm:flex absolute -top-5 -left-5 bg-[#1A1A1A] text-white p-3.5 rounded-xl border border-[#2E2E32] shadow-xl items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#C5A059]/20 flex items-center justify-center text-[#E5C583]">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-bold text-white">4 Specialized Services</div>
                  <div className="text-[11px] text-[#B0A79A]">Fabric • Foam • Frame • Upholstery</div>
                </div>
              </div>

              {/* Direct Contact Floating Badge */}
              <div className="hidden sm:flex absolute -bottom-5 -right-5 bg-white text-[#1A1A1A] p-3.5 rounded-xl border border-[#E0D7C9] shadow-xl items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#25D366]/15 flex items-center justify-center text-[#1B6F3E]">
                  <Phone className="w-5 h-5 text-[#25D366]" />
                </div>
                <div>
                  <div className="text-[11px] text-[#736B5E] font-medium">Direct Line</div>
                  <div className="text-xs font-bold text-[#1A1A1A]">9313643395</div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
