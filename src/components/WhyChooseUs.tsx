import React from 'react';
import { Award, MapPin, CheckCircle2, ShieldCheck, Sparkles } from 'lucide-react';
import { WHY_CHOOSE_US, BUSINESS_INFO } from '../data/sofaData';

export const WhyChooseUs: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Award':
        return <Award className="w-6 h-6 text-rose-500" />;
      case 'MapPin':
        return <MapPin className="w-6 h-6 text-rose-500" />;
      case 'CheckCircle2':
        return <CheckCircle2 className="w-6 h-6 text-rose-500" />;
      case 'ShieldCheck':
        return <ShieldCheck className="w-6 h-6 text-rose-500" />;
      default:
        return <CheckCircle2 className="w-6 h-6 text-rose-500" />;
    }
  };

  return (
    <section id="why-choose-us" className="py-20 lg:py-28 bg-gradient-to-b from-rose-50/40 via-white to-amber-50/30 border-t border-b border-rose-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-pink-100 border border-pink-200 text-rose-700 text-xs font-semibold uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            <span>Why SF Sofa Centre</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 tracking-tight mb-4">
            Committed to Restoration Quality
          </h2>
          <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
            Our specialized focus ensures each piece of furniture receives expert attention, dependable materials, and meticulous finishing.
          </p>
        </div>

        {/* 4 Trust Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {WHY_CHOOSE_US.map((item, index) => (
            <div
              key={item.id}
              id={`why-choose-card-${item.id}`}
              className="bg-white rounded-3xl p-7 border-2 border-rose-100 shadow-sm hover:border-amber-400 hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="w-12 h-12 rounded-2xl bg-rose-50 border border-pink-100 flex items-center justify-center mb-5">
                  {getIcon(item.iconName)}
                </div>
                <h3 className="font-serif text-lg font-bold text-gray-900 mb-3">
                  {item.title}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-rose-100 flex items-center justify-between text-xs text-gray-500 font-semibold">
                <span className="text-rose-500">Pillar 0{index + 1}</span>
                <span className="w-2 h-2 rounded-full bg-amber-400"></span>
              </div>
            </div>
          ))}
        </div>

        {/* Action Banner */}
        <div className="mt-12 p-8 sm:p-10 rounded-3xl bg-gradient-to-r from-gray-900 via-rose-950 to-gray-900 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl border-2 border-amber-400/40">
          <div>
            <span className="text-xs uppercase tracking-widest text-amber-300 font-bold block mb-1">
              Direct Service in Delhi &amp; Noida
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold">
              Ready to renew your sofa's fabric or foam?
            </h3>
            <p className="text-sm text-rose-100 mt-1">
              Connect directly with SF Sofa Centre on phone or WhatsApp for quick assistance.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0 w-full sm:w-auto">
            <a
              href={BUSINESS_INFO.callUrl}
              className="w-full sm:w-auto text-center px-6 py-3.5 rounded-full bg-[#16A34A] hover:bg-[#15803D] text-white text-xs sm:text-sm font-bold transition-all shadow-md hover:scale-105"
            >
              Call 9313643395
            </a>
            <a
              href={BUSINESS_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto text-center px-6 py-3.5 rounded-full bg-[#25D366] hover:bg-[#20BD5A] text-white text-xs sm:text-sm font-bold transition-all shadow-md hover:scale-105"
            >
              WhatsApp Us
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};
