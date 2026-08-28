import React from 'react';
import { Star, MessageSquare, MapPin } from 'lucide-react';
import { REVIEWS } from '../data/sofaData';

export const Reviews: React.FC = () => {
  return (
    <section id="reviews" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-pink-100 text-rose-700 text-xs font-semibold uppercase tracking-wider mb-4 border border-pink-200">
            <MessageSquare className="w-3.5 h-3.5 text-amber-500" />
            <span>Customer Experiences</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 tracking-tight mb-4">
            What Our Customers Say
          </h2>
          <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
            Honest feedback from sofa owners in Delhi and Noida who restored their furniture with SF Sofa Centre.
          </p>
        </div>

        {/* EXACTLY 3 Review Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {REVIEWS.map((review) => (
            <div
              key={review.id}
              id={`review-card-${review.author.toLowerCase()}`}
              className="bg-white rounded-3xl p-7 sm:p-8 border-2 border-rose-100 shadow-sm hover:border-amber-400 hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Rating Stars */}
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>

                {/* Service Tag */}
                <span className="inline-block px-3 py-1 rounded-full bg-rose-50 border border-pink-200 text-xs font-bold text-rose-600 mb-4">
                  {review.serviceUsed}
                </span>

                {/* Review Text */}
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed italic">
                  "{review.comment}"
                </p>
              </div>

              {/* Author Info */}
              <div className="mt-8 pt-4 border-t border-rose-100 flex items-center justify-between">
                <div>
                  <h4 className="font-serif text-base font-bold text-gray-900">
                    {review.author}
                  </h4>
                  <span className="text-xs text-gray-500 flex items-center gap-1 mt-0.5">
                    <MapPin className="w-3 h-3 text-rose-500" />
                    {review.location}
                  </span>
                </div>
                <div className="w-9 h-9 rounded-full bg-pink-100 border border-pink-200 flex items-center justify-center font-serif font-bold text-xs text-rose-600">
                  {review.author[0]}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Note on genuine reviews */}
        <div className="mt-12 text-center text-xs text-gray-500">
          Serving residential and office spaces across Delhi &amp; Noida.
        </div>

      </div>
    </section>
  );
};
