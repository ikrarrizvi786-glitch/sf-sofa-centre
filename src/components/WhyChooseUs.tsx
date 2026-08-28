import React from 'react';
import { Award, MapPin, CheckCircle2, ShieldCheck, Sparkles } from 'lucide-react';
import { WHY_CHOOSE_US, BUSINESS_INFO } from '../data/sofaData';

export const WhyChooseUs: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Award':
        return <Award className="w-6 h-6 text-[#A4813E]" />;
      case 'MapPin':
        return <MapPin className="w-6 h-6 text-[#A4813E]" />;
      case 'CheckCircle2':
        return <CheckCircle2 className="w-6 h-6 text-[#A4813E]" />;
      case 'ShieldCheck':
        return <ShieldCheck className="w-6 h-6 text-[#A4813E]" />;
      default:
        return <CheckCircle2 className="w-6 h-6 text-[#A4813E]" />;
    }
  };

  return (
    <section id="why-choose-us" className="py-20 lg:py-28 bg-[#F5EFEB] border-t border-b border-[#E6DDD0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EAE2D5] border border-[#DDD3C2] text-[#7A643B] text-xs font-semibold uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5 text-[#C5A059]" />
            <span>Why SF Sofa Centre</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#18181B] tracking-tight mb-4">
            Committed to Restoration Quality
          </h2>
          <p className="text-base sm:text-lg text-[#554E44] leading-relaxed">
            Our specialized focus ensures each piece of furniture receives expert attention, dependable materials, and meticulous finishing.
          </p>
        </div>

        {/* 4 Trust Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {WHY_CHOOSE_US.map((item, index) => (
            <div
              key={item.id}
              id={`why-choose-card-${item.id}`}
              className="bg-white rounded-2xl p-7 border border-[#E2D8C9] shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="w-12 h-12 rounded-xl bg-[#FAF8F5] border border-[#EAE3D5] flex items-center justify-center mb-5">
                  {getIcon(item.iconName)}
                </div>
                <h3 className="font-serif text-lg font-bold text-[#1A1A1A] mb-3">
                  {item.title}
                </h3>
                <p className="text-sm text-[#5C554B] leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#F0EBE2] flex items-center justify-between text-xs text-[#8A8275]">
                <span>Pillar 0{index + 1}</span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#C5A059]"></span>
              </div>
            </div>
          ))}
        </div>

        {/* Action Banner */}
        <div className="mt-12 p-8 rounded-3xl bg-[#1A1A1A] text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl border border-[#2E2E32]">
          <div>
            <span className="text-xs uppercase tracking-widest text-[#C5A059] font-semibold block mb-1">
              Direct Service in Delhi &amp; Noida
            </span>
            <h3 className="font-serif text-2xl font-bold">
              Ready to renew your sofa's fabric or foam?
            </h3>
            <p className="text-sm text-[#BDB5A8] mt-1">
              Connect directly with SF Sofa Centre on phone or WhatsApp for quick assistance.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0 w-full sm:w-auto">
            <a
              href={BUSINESS_INFO.callUrl}
              className="w-full sm:w-auto text-center px-6 py-3 rounded-xl bg-[#FAF8F5] hover:bg-white text-[#1A1A1A] text-xs sm:text-sm font-bold transition-colors shadow-sm"
            >
              Call 9313643395
            </a>
            <a
              href={BUSINESS_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto text-center px-6 py-3 rounded-xl bg-[#25D366] hover:bg-[#20BD5A] text-white text-xs sm:text-sm font-bold transition-colors shadow-sm"
            >
              WhatsApp Us
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};
