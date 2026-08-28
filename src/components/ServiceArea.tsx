import React from 'react';
import { MapPin, Navigation, Phone, MessageCircle, CheckCircle2 } from 'lucide-react';
import { SERVICE_LOCATIONS, BUSINESS_INFO } from '../data/sofaData';

export const ServiceArea: React.FC = () => {
  return (
    <section id="service-area" className="py-20 lg:py-28 bg-[#F5EFEB] border-t border-b border-[#E6DDD0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EAE2D5] border border-[#DDD3C2] text-[#7A643B] text-xs font-semibold uppercase tracking-wider mb-4">
            <MapPin className="w-3.5 h-3.5 text-[#C5A059]" />
            <span>Service Coverage</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#18181B] tracking-tight mb-4">
            Serving Delhi &amp; Noida
          </h2>
          <p className="text-base sm:text-lg text-[#554E44] leading-relaxed">
            SF Sofa Centre provides sofa fabric replacement, upholstery, frame repair, and foam renewal directly to your doorstep in Delhi &amp; Noida.
          </p>
        </div>

        {/* 2 Location Cards Grid (ONLY Delhi & Noida) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {SERVICE_LOCATIONS.map((loc, idx) => (
            <div
              key={loc.city}
              id={`service-area-card-${loc.city.toLowerCase()}`}
              className="bg-white rounded-3xl p-8 border border-[#E2D8C9] shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-[#FAF8F5] border border-[#EAE3D5] flex items-center justify-center text-[#A4813E]">
                      <MapPin className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-serif text-2xl font-bold text-[#1A1A1A]">
                        {loc.city}
                      </h3>
                      <span className="text-xs uppercase tracking-wider text-[#A4813E] font-semibold">
                        {loc.tagline}
                      </span>
                    </div>
                  </div>
                  <span className="text-xs font-bold px-2.5 py-1 rounded-md bg-[#FAF8F5] border border-[#E8DEC] text-[#6E6455]">
                    Region 0{idx + 1}
                  </span>
                </div>

                <p className="text-sm text-[#595247] leading-relaxed mb-6">
                  {loc.description}
                </p>

                <div className="mb-6">
                  <span className="text-xs font-bold text-[#1A1A1A] uppercase tracking-wider block mb-2.5">
                    Key Areas Covered:
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {loc.highlights.map((highlight, hIdx) => (
                      <span
                        key={hIdx}
                        className="text-xs px-2.5 py-1 rounded-lg bg-[#F5EFEB] text-[#4A443B] font-medium border border-[#E8E0D2]"
                      >
                        {highlight}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-[#F0EBE2] flex items-center justify-between">
                <a
                  href={`https://wa.me/919313643395?text=Hello%20SF%20Sofa%20Centre,%20I%20need%20sofa%20repair/upholstery%20service%20in%20${loc.city}.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#1B6F3E] hover:text-[#25D366] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Book in {loc.city}</span>
                </a>

                <a
                  href={BUSINESS_INFO.callUrl}
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#1A1A1A] hover:text-[#A4813E] transition-colors"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Call 9313643395</span>
                </a>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
