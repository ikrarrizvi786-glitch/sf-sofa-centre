import React from 'react';
import { Sparkles, Scissors, Hammer, Feather, ShieldCheck, MapPin, ArrowRight } from 'lucide-react';
import { BUSINESS_INFO } from '../data/sofaData';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-20 lg:py-28 bg-[#F5EFEB] border-t border-b border-[#E6DDD0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E8DEC] border border-[#D8CEBE] text-[#7A643B] text-xs font-semibold uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5 text-[#C5A059]" />
            <span>About SF Sofa Centre</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#18181B] tracking-tight mb-6">
            Craftsmanship That Brings Sofas Back to Life
          </h2>
          <p className="text-base sm:text-lg text-[#554E44] leading-relaxed">
            At SF Sofa Centre, we believe a quality sofa frame and design deserve careful restoration rather than disposal. We specialize in revitalizing sofas through professional fabric replacement, precision upholstery, structural frame repair, and high-resilience foam renewal across Delhi and Noida.
          </p>
        </div>

        {/* 2-Column Content & Imagery Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Left Grid: Focus Pillars */}
          <div className="lg:col-span-6 space-y-6">
            <div className="bg-white/80 backdrop-blur-xs p-6 sm:p-7 rounded-2xl border border-[#E2D8C9] shadow-sm hover:shadow-md transition-shadow">
              <h3 className="font-serif text-xl font-bold text-[#1A1A1A] mb-3 flex items-center gap-3">
                <span className="w-8 h-8 rounded-lg bg-[#FAF8F5] border border-[#DDD3C2] text-[#A4813E] flex items-center justify-center text-sm font-semibold">
                  01
                </span>
                Comprehensive Sofa Restoration
              </h3>
              <p className="text-sm text-[#5C554B] leading-relaxed">
                Every sofa entrusted to SF Sofa Centre undergoes a thorough assessment. Whether the outer fabric is torn, the seating has lost its firmness, or the wooden foundation creaks, our craftsmanship addresses both aesthetic finish and core durability.
              </p>
            </div>

            <div className="bg-white/80 backdrop-blur-xs p-6 sm:p-7 rounded-2xl border border-[#E2D8C9] shadow-sm hover:shadow-md transition-shadow">
              <h3 className="font-serif text-xl font-bold text-[#1A1A1A] mb-3 flex items-center gap-3">
                <span className="w-8 h-8 rounded-lg bg-[#FAF8F5] border border-[#DDD3C2] text-[#A4813E] flex items-center justify-center text-sm font-semibold">
                  02
                </span>
                Material Precision &amp; Tailored Finish
              </h3>
              <p className="text-sm text-[#5C554B] leading-relaxed">
                From durable velvets and textured linens to high-density 40+ grade foam cushions and reinforced timber joinery, we select materials intended for everyday longevity, seating comfort, and tailored visual harmony.
              </p>
            </div>

            <div className="bg-white/80 backdrop-blur-xs p-6 sm:p-7 rounded-2xl border border-[#E2D8C9] shadow-sm hover:shadow-md transition-shadow">
              <h3 className="font-serif text-xl font-bold text-[#1A1A1A] mb-3 flex items-center gap-3">
                <span className="w-8 h-8 rounded-lg bg-[#FAF8F5] border border-[#DDD3C2] text-[#A4813E] flex items-center justify-center text-sm font-semibold">
                  03
                </span>
                Convenient Service in Delhi &amp; Noida
              </h3>
              <p className="text-sm text-[#5C554B] leading-relaxed">
                We provide accessible assistance across residential societies and commercial locations in Delhi and Noida, offering doorstep fabric consultation and reliable pickup and delivery.
              </p>
            </div>
          </div>

          {/* Right Grid: Craftsmanship Imagery with Details */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-2xl overflow-hidden border border-[#DED4C4] shadow-xl bg-[#E8E0D2] p-2">
              <div className="relative rounded-xl overflow-hidden aspect-[4/3] bg-[#E3D9C9]">
                <img
                  src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1000&q=80"
                  alt="Upholstery craftsmanship and fine sofa fabric finishing by SF Sofa Centre"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent pointer-events-none" />
                
                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <span className="text-xs uppercase tracking-widest text-[#E5C583] font-semibold block mb-1">
                    SF Sofa Centre Expertise
                  </span>
                  <h4 className="font-serif text-2xl font-bold mb-2">
                    Fabric Change • Upholstery • Frame Repair • Foam Renewal
                  </h4>
                  <p className="text-xs text-[#DDD7CC] leading-normal line-clamp-2">
                    Dedicated sofa restoration designed to preserve your furniture's shape, elevate comfort, and upgrade your living space.
                  </p>
                </div>
              </div>
            </div>

            {/* Quick Contact Box Below Image */}
            <div className="mt-4 p-4 rounded-xl bg-[#1A1A1A] text-white flex flex-col sm:flex-row items-center justify-between gap-4 border border-[#2E2E32]">
              <div>
                <span className="text-xs text-[#C5A059] font-medium block">Ready to discuss your sofa?</span>
                <span className="text-sm font-bold text-white">Direct consultation in Delhi &amp; Noida</span>
              </div>
              <div className="flex items-center gap-3 w-full sm:w-auto">
                <a
                  href={BUSINESS_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto text-center px-4 py-2 rounded-lg bg-[#25D366] hover:bg-[#20BD5A] text-white text-xs font-bold transition-colors"
                >
                  WhatsApp Us
                </a>
                <a
                  href={BUSINESS_INFO.callUrl}
                  className="w-full sm:w-auto text-center px-4 py-2 rounded-lg bg-[#333338] hover:bg-[#44444E] text-white text-xs font-bold transition-colors"
                >
                  Call 9313643395
                </a>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
