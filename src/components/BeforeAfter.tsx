import React, { useState } from 'react';
import { BEFORE_AFTER_TRANSFORMATIONS, BUSINESS_INFO } from '../data/sofaData';
import { ArrowLeftRight, Sparkles, MessageCircle, Phone, CheckCircle2, SplitSquareVertical } from 'lucide-react';

export const BeforeAfter: React.FC = () => {
  const [activeTransformationIndex, setActiveTransformationIndex] = useState(0);
  const [sliderPosition, setSliderPosition] = useState(50); // percentage 0 to 100
  const [viewMode, setViewMode] = useState<'slider' | 'sideBySide'>('slider');

  const currentItem = BEFORE_AFTER_TRANSFORMATIONS[activeTransformationIndex];

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSliderPosition(Number(e.target.value));
  };

  return (
    <section id="transformations" className="py-20 lg:py-28 bg-[#18181B] text-[#FAF8F5] relative overflow-hidden">
      {/* Background Subtle Luxury Patterns */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#C5A059]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-[#3F3F46]/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#27272A] border border-[#3F3F46] text-[#E5C583] text-xs font-semibold uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5 text-[#C5A059]" />
            <span>Before &amp; After Transformations</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight mb-4">
            Real Sofa Restorations
          </h2>
          <p className="text-base sm:text-lg text-[#A1A1AA] leading-relaxed">
            See the dramatic contrast between severely worn, stained, and damaged sofas before restoration, and their premium revived finish after our craftsmanship.
          </p>
        </div>

        {/* 3 Transformation Selector Tabs (EXACTLY 3) */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-8">
          {BEFORE_AFTER_TRANSFORMATIONS.map((item, index) => (
            <button
              key={item.id}
              id={`tab-transformation-${index + 1}`}
              onClick={() => {
                setActiveTransformationIndex(index);
                setSliderPosition(50);
              }}
              className={`w-full sm:w-auto px-5 py-3 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 flex items-center justify-center gap-2.5 border ${
                activeTransformationIndex === index
                  ? 'bg-[#C5A059] text-black border-[#C5A059] shadow-lg scale-100 sm:scale-105'
                  : 'bg-[#27272A] text-[#D4D4D8] border-[#3F3F46] hover:bg-[#323238] hover:text-white'
              }`}
            >
              <span className="w-5 h-5 rounded-full bg-black/20 flex items-center justify-center text-[11px] font-bold">
                0{index + 1}
              </span>
              <span>Transformation 0{index + 1}</span>
            </button>
          ))}
        </div>

        {/* View Mode Toggle (Slider vs Side-by-Side) */}
        <div className="flex items-center justify-center gap-2 mb-6">
          <button
            onClick={() => setViewMode('slider')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors flex items-center gap-1.5 ${
              viewMode === 'slider'
                ? 'bg-[#3F3F46] text-white'
                : 'text-[#A1A1AA] hover:text-white'
            }`}
          >
            <ArrowLeftRight className="w-3.5 h-3.5" />
            <span>Interactive Slider</span>
          </button>
          <span className="text-[#3F3F46]">•</span>
          <button
            onClick={() => setViewMode('sideBySide')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors flex items-center gap-1.5 ${
              viewMode === 'sideBySide'
                ? 'bg-[#3F3F46] text-white'
                : 'text-[#A1A1AA] hover:text-white'
            }`}
          >
            <SplitSquareVertical className="w-3.5 h-3.5" />
            <span>Side-by-Side</span>
          </button>
        </div>

        {/* Active Transformation Display Area */}
        <div className="bg-[#242428] rounded-3xl border border-[#333338] p-4 sm:p-8 shadow-2xl">
          
          {/* Header Info of Current Transformation */}
          <div className="flex flex-col md:flex-row md:items-center justify-between pb-6 mb-6 border-b border-[#333338] gap-4">
            <div>
              <div className="flex items-center gap-2.5 mb-1">
                <span className="text-xs font-bold uppercase tracking-wider text-[#C5A059]">
                  Transformation {currentItem.number} of 03
                </span>
                <span className="text-xs text-[#71717A]">•</span>
                <span className="text-xs text-[#D4D4D8] font-medium bg-[#323238] px-2.5 py-0.5 rounded-md">
                  {currentItem.serviceType}
                </span>
              </div>
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-white">
                {currentItem.title}
              </h3>
            </div>

            <div className="flex items-center gap-3">
              <a
                href={`https://wa.me/919313643395?text=Hello%20SF%20Sofa%20Centre,%20I%20saw%20Transformation%200${activeTransformationIndex + 1}%20and%20want%20a%20similar%20restoration.`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#25D366] text-white text-xs font-bold hover:bg-[#20BD5A] transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>Get Similar Restoration</span>
              </a>
            </div>
          </div>

          {/* Interactive Visual Comparison Container */}
          {viewMode === 'slider' ? (
            /* Interactive Drag Slider Mode */
            <div className="relative w-full aspect-[16/9] max-h-[540px] rounded-2xl overflow-hidden select-none border border-[#3F3F46] bg-black shadow-inner">
              
              {/* AFTER Image (Full background layer) */}
              <img
                src={currentItem.afterImage}
                alt={`${currentItem.title} - After Restoration by SF Sofa Centre`}
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover"
              />
              
              {/* After Label Badge */}
              <div className="absolute top-4 right-4 z-10 px-3 py-1.5 rounded-lg bg-black/70 backdrop-blur-md border border-[#C5A059]/50 text-[#E5C583] text-xs font-bold flex items-center gap-1.5 shadow-md">
                <Sparkles className="w-3.5 h-3.5 text-[#C5A059]" />
                <span>{currentItem.afterLabel}</span>
              </div>

              {/* BEFORE Image (Clipped layer based on slider percentage) */}
              <div
                className="absolute inset-0 overflow-hidden"
                style={{ width: `${sliderPosition}%` }}
              >
                <img
                  src={currentItem.beforeImage}
                  alt={`${currentItem.title} - Before Restoration`}
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover max-w-none"
                  style={{
                    // Prevent image squishing by matching parent width
                    width: '100%',
                    height: '100%',
                  }}
                />
                
                {/* Before Label Badge */}
                <div className="absolute top-4 left-4 z-10 px-3 py-1.5 rounded-lg bg-black/80 backdrop-blur-md border border-red-500/30 text-red-300 text-xs font-bold flex items-center gap-1.5 shadow-md">
                  <span>{currentItem.beforeLabel}</span>
                </div>
              </div>

              {/* Divider Line */}
              <div
                className="absolute top-0 bottom-0 w-1 bg-white shadow-[0_0_10px_rgba(255,255,255,0.7)] pointer-events-none z-20"
                style={{ left: `${sliderPosition}%` }}
              >
                {/* Center Handle */}
                <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-[#1A1A1A] border-2 border-white shadow-xl flex items-center justify-center text-white">
                  <ArrowLeftRight className="w-4 h-4 text-[#C5A059]" />
                </div>
              </div>

              {/* Invisible Range Input for Dragging */}
              <input
                id="before-after-range-input"
                type="range"
                min="0"
                max="100"
                value={sliderPosition}
                onChange={handleSliderChange}
                aria-label="Drag to compare before and after sofa restoration"
                className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-30"
              />

              {/* Helper prompt bottom */}
              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-10 px-3 py-1 rounded-full bg-black/60 backdrop-blur-xs text-[11px] text-[#D4D4D8] pointer-events-none">
                ↔ Drag slider left or right to compare
              </div>
            </div>
          ) : (
            /* Side-by-Side Mode */
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* BEFORE Card */}
              <div className="relative rounded-2xl overflow-hidden aspect-[4/3] border border-red-900/30 bg-black">
                <img
                  src={currentItem.beforeImage}
                  alt={`${currentItem.title} - Before`}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 left-3 px-3 py-1 rounded-md bg-red-950/80 border border-red-700/50 text-red-200 text-xs font-bold">
                  {currentItem.beforeLabel}
                </div>
              </div>

              {/* AFTER Card */}
              <div className="relative rounded-2xl overflow-hidden aspect-[4/3] border border-[#C5A059]/40 bg-black">
                <img
                  src={currentItem.afterImage}
                  alt={`${currentItem.title} - After`}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 right-3 px-3 py-1 rounded-md bg-black/80 border border-[#C5A059] text-[#E5C583] text-xs font-bold flex items-center gap-1.5">
                  <Sparkles className="w-3 h-3 text-[#C5A059]" />
                  <span>{currentItem.afterLabel}</span>
                </div>
              </div>
            </div>
          )}

          {/* Detailed Diagnosis & Restoration Summary */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8 pt-6 border-t border-[#333338]">
            <div className="p-4 rounded-xl bg-[#1C1C1E] border border-red-900/20">
              <span className="text-xs font-bold text-red-400 uppercase tracking-wider block mb-1">
                Initial Condition (Before)
              </span>
              <p className="text-sm text-[#A1A1AA] leading-relaxed">
                {currentItem.beforeDescription}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#1C1C1E] border border-[#C5A059]/30">
              <span className="text-xs font-bold text-[#E5C583] uppercase tracking-wider block mb-1 flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#C5A059]" />
                Completed Restoration (After)
              </span>
              <p className="text-sm text-[#E4E4E7] leading-relaxed">
                {currentItem.afterDescription}
              </p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
