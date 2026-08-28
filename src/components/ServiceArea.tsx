import React from 'react';
import { MapPin, Navigation, Phone, MessageCircle, CheckCircle2 } from 'lucide-react';
import { SERVICE_LOCATIONS, BUSINESS_INFO } from '../data/sofaData';

export const ServiceArea: React.FC = () => {
  return (
    <section id="service-area" className="py-20 lg:py-28 bg-gradient-to-b from-white via-rose-50/30 to-amber-50/20 border-t border-b border-rose-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-pink-100 border border-pink-200 text-rose-700 text-xs font-semibold uppercase tracking-wider mb-4">
            <MapPin className="w-3.5 h-3.5 text-amber-500" />
            <span>Service Coverage</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 tracking-tight mb-4">
            Serving Delhi &amp; Noida
          </h2>
          <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
            SF Sofa Centre provides sofa fabric replacement, upholstery, frame repair, and foam renewal directly to your doorstep in Delhi &amp; Noida.
          </p>
        </div>

        {/* 2 Location Cards Grid (ONLY Delhi & Noida) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {SERVICE_LOCATIONS.map((loc, idx) => (
            <div
              key={loc.city}
              id={`service-area-card-${loc.city.toLowerCase()}`}
              className="bg-white rounded-3xl p-8 border-2 border-rose-100 shadow-sm hover:border-amber-400 hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-rose-50 border border-pink-200 flex items-center justify-center text-rose-600">
                      <MapPin className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-serif text-2xl font-bold text-gray-900">
                        {loc.city}
                      </h3>
                      <span className="text-xs uppercase tracking-wider text-rose-600 font-bold">
                        {loc.tagline}
                      </span>
                    </div>
                  </div>
                  <span className="text-xs font-bold px-3 py-1 rounded-full bg-amber-100 border border-amber-300 text-amber-900">
                    Region 0{idx + 1}
                  </span>
                </div>

                <p className="text-sm text-gray-600 leading-relaxed mb-6">
                  {loc.description}
                </p>

                <div className="mb-6">
                  <span className="text-xs font-bold text-gray-900 uppercase tracking-wider block mb-2.5">
                    Key Areas Covered:
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {loc.highlights.map((highlight, hIdx) => (
                      <span
                        key={hIdx}
                        className="text-xs px-3 py-1 rounded-full bg-rose-50 text-rose-800 font-semibold border border-pink-200"
                      >
                        {highlight}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-rose-100 flex items-center justify-between">
                <a
                  href={`https://wa.me/919313643395?text=Hello%20SF%20Sofa%20Centre,%20I%20need%20sofa%20repair/upholstery%20service%20in%20${loc.city}.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#16A34A] hover:text-[#25D366] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Book in {loc.city}</span>
                </a>

                <a
                  href={BUSINESS_INFO.callUrl}
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-gray-900 hover:text-rose-600 transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-rose-500" />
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
