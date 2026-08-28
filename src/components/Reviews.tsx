import React from 'react';
import { Star, MessageSquare, MapPin } from 'lucide-react';
import { REVIEWS } from '../data/sofaData';

export const Reviews: React.FC = () => {
  return (
    <section id="reviews" className="py-20 lg:py-28 bg-[#FAF8F5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EFE8DD] text-[#7A643B] text-xs font-semibold uppercase tracking-wider mb-4">
            <MessageSquare className="w-3.5 h-3.5 text-[#C5A059]" />
            <span>Customer Experiences</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#18181B] tracking-tight mb-4">
            What Our Customers Say
          </h2>
          <p className="text-base sm:text-lg text-[#554E44] leading-relaxed">
            Honest feedback from sofa owners in Delhi and Noida who restored their furniture with SF Sofa Centre.
          </p>
        </div>

        {/* EXACTLY 3 Review Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {REVIEWS.map((review) => (
            <div
              key={review.id}
              id={`review-card-${review.author.toLowerCase()}`}
              className="bg-white rounded-2xl p-7 sm:p-8 border border-[#E5DEC] shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Rating Stars */}
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#C5A059] text-[#C5A059]" />
                  ))}
                </div>

                {/* Service Tag */}
                <span className="inline-block px-2.5 py-1 rounded-md bg-[#FAF8F5] border border-[#EAE3D5] text-[11px] font-semibold text-[#87785F] mb-4">
                  {review.serviceUsed}
                </span>

                {/* Review Text */}
                <p className="text-sm sm:text-base text-[#4A443B] leading-relaxed italic">
                  "{review.comment}"
                </p>
              </div>

              {/* Author Info */}
              <div className="mt-8 pt-4 border-t border-[#F0EBE2] flex items-center justify-between">
                <div>
                  <h4 className="font-serif text-base font-bold text-[#1A1A1A]">
                    {review.author}
                  </h4>
                  <span className="text-xs text-[#8A8275] flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-[#C5A059]" />
                    {review.location}
                  </span>
                </div>
                <div className="w-8 h-8 rounded-full bg-[#FAF8F5] border border-[#DDD3C2] flex items-center justify-center font-serif font-bold text-xs text-[#A4813E]">
                  {review.author[0]}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Note on genuine reviews */}
        <div className="mt-12 text-center text-xs text-[#8A8275]">
          Serving residential and office spaces across Delhi &amp; Noida.
        </div>

      </div>
    </section>
  );
};
