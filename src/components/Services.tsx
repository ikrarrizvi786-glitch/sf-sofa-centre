import React from 'react';
import { Sparkles, Scissors, Hammer, Feather, ArrowUpRight, Phone, MessageCircle, Check } from 'lucide-react';
import { SERVICES, BUSINESS_INFO } from '../data/sofaData';

export const Services: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Sparkles':
        return <Sparkles className="w-6 h-6 text-rose-500" />;
      case 'Scissors':
        return <Scissors className="w-6 h-6 text-rose-500" />;
      case 'Hammer':
        return <Hammer className="w-6 h-6 text-rose-500" />;
      case 'Feather':
        return <Feather className="w-6 h-6 text-rose-500" />;
      default:
        return <Sparkles className="w-6 h-6 text-rose-500" />;
    }
  };

  return (
    <section id="services" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 pb-6 border-b border-rose-100">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-pink-100 text-rose-700 text-xs font-semibold uppercase tracking-wider mb-3 border border-pink-200">
              <span>Our Services</span>
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400"></span>
              <span>4 Core Specializations</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 tracking-tight">
              Specialized Sofa Services
            </h2>
            <p className="text-base sm:text-lg text-gray-600 mt-3">
              We focus exclusively on four specialized services to bring your furniture back to peak aesthetics and comfort.
            </p>
          </div>

          <div className="mt-6 md:mt-0">
            <a
              href={BUSINESS_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#25D366] hover:bg-[#20BD5A] text-white text-xs sm:text-sm font-bold transition-all shadow-md hover:scale-105"
            >
              <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center text-white">
                <MessageCircle className="w-3.5 h-3.5" />
              </div>
              <span>Get Service Quote</span>
            </a>
          </div>
        </div>

        {/* EXACTLY 4 Service Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-8">
          {SERVICES.map((service) => (
            <div
              key={service.id}
              id={`service-card-${service.id}`}
              className="group relative bg-white rounded-3xl border-2 border-rose-100 p-6 sm:p-8 hover:border-amber-400 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between overflow-hidden"
            >
              {/* Card Top Row: Number & Icon */}
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-rose-50 border border-pink-100 flex items-center justify-center group-hover:bg-amber-50 group-hover:border-amber-300 transition-colors">
                    {getIcon(service.icon)}
                  </div>
                  <span className="font-serif text-3xl sm:text-4xl font-bold text-rose-200 group-hover:text-amber-500 transition-colors">
                    {service.number}
                  </span>
                </div>

                {/* Service Title */}
                <h3 className="font-serif text-2xl font-bold text-gray-900 mb-2 group-hover:text-rose-600 transition-colors">
                  {service.title}
                </h3>
                
                <span className="text-xs uppercase tracking-wider text-rose-500 font-semibold block mb-4">
                  {service.tagline}
                </span>

                {/* Official Description */}
                <p className="text-sm sm:text-base text-gray-600 leading-relaxed mb-6">
                  {service.description}
                </p>

                {/* Service Feature Bullets */}
                <ul className="space-y-2.5 mb-8 pt-4 border-t border-rose-100">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-gray-700">
                      <div className="w-4 h-4 rounded-full bg-amber-100 flex items-center justify-center shrink-0 mt-0.5 text-amber-700">
                        <Check className="w-3 h-3" />
                      </div>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Service Action Button */}
              <div className="pt-4 border-t border-rose-100 flex items-center justify-between">
                <span className="text-xs text-gray-500 font-medium">
                  Delhi &amp; Noida Service
                </span>
                
                <a
                  href={`https://wa.me/919313643395?text=Hello%20SF%20Sofa%20Centre,%20I%20am%20interested%20in%20your%20${encodeURIComponent(service.title)}%20service%20in%20Delhi/Noida.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-rose-600 group-hover:text-amber-600 transition-colors"
                >
                  <span>Inquire for {service.title}</span>
                  <ArrowUpRight className="w-4 h-4 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>
              </div>

              {/* Subtle bottom line accent on hover */}
              <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-transparent group-hover:bg-amber-400 transition-colors duration-300" />
            </div>
          ))}
        </div>

        {/* Clarification banner confirming strict 4-services expertise */}
        <div className="mt-12 p-6 rounded-2xl bg-amber-50/80 border-2 border-amber-200 text-center max-w-3xl mx-auto">
          <p className="text-xs sm:text-sm text-gray-700">
            <strong className="text-rose-700">Dedicated Focus:</strong> SF Sofa Centre concentrates exclusively on <span className="text-gray-900 font-semibold">Fabric Change</span>, <span className="text-gray-900 font-semibold">Upholstery</span>, <span className="text-gray-900 font-semibold">Frame Repair</span>, and <span className="text-gray-900 font-semibold">Foam Renewal</span> to ensure master craftsmanship and long-lasting furniture comfort.
          </p>
        </div>

      </div>
    </section>
  );
};
