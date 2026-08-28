import React, { useState } from 'react';
import { BEFORE_AFTER_TRANSFORMATIONS, BUSINESS_INFO } from '../data/sofaData';
import { ArrowLeftRight, Sparkles, CheckCircle2, SplitSquareVertical, AlertTriangle, Layers } from 'lucide-react';
import { WhatsAppLogo } from './BrandIcons';
import { SofaReferenceCard } from './SofaReferenceCard';
import { RealisticTransformationVisualizer } from './RealisticTransformationVisualizer';

export const BeforeAfter: React.FC = () => {
  const [activeTransformationIndex, setActiveTransformationIndex] = useState(0);
  const [sliderPosition, setSliderPosition] = useState(50); // percentage 0 to 100
  const [viewMode, setViewMode] = useState<'photoCard' | 'slider' | 'sideBySide'>('photoCard');

  const currentItem = BEFORE_AFTER_TRANSFORMATIONS[activeTransformationIndex];

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSliderPosition(Number(e.target.value));
  };

  return (
    <section id="transformations" className="py-20 lg:py-28 bg-gradient-to-b from-gray-900 via-rose-950/30 to-gray-950 text-white relative overflow-hidden">
      {/* Background Subtle Luxury Patterns */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-pink-500/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-amber-400/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-pink-950/80 border border-pink-500/40 text-pink-300 text-xs font-semibold uppercase tracking-wider mb-4 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>Before &amp; After Transformations</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight mb-4">
            Real Sofa Restorations
          </h2>
          <p className="text-base sm:text-lg text-gray-300 leading-relaxed">
            See the dramatic contrast between severely worn, dirty, torn, and damaged sofas before restoration, and their premium revived finish after our craftsmanship.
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
              className={`w-full sm:w-auto px-5 py-3 rounded-2xl text-xs sm:text-sm font-bold transition-all duration-200 flex items-center justify-center gap-2.5 border ${
                activeTransformationIndex === index
                  ? 'bg-amber-400 text-gray-950 border-amber-300 shadow-[0_0_20px_rgba(251,191,36,0.4)] scale-100 sm:scale-105'
                  : 'bg-gray-800/90 text-gray-300 border-gray-700 hover:bg-gray-700 hover:text-white'
              }`}
            >
              <span className="w-5 h-5 rounded-full bg-black/25 flex items-center justify-center text-[11px] font-bold">
                0{index + 1}
              </span>
              <span>Transformation 0{index + 1}</span>
            </button>
          ))}
        </div>

        {/* View Mode Toggle (Reference Photo Card vs Slider vs Side-by-Side) */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-6">
          <button
            id="btn-view-photo-card"
            onClick={() => setViewMode('photoCard')}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 border ${
              viewMode === 'photoCard'
                ? 'bg-rose-600 text-white border-rose-500 shadow-md scale-105'
                : 'bg-gray-800 text-gray-300 border-gray-700 hover:text-white hover:bg-gray-700'
            }`}
          >
            <Layers className="w-4 h-4 text-amber-300" />
            <span>Reference Photo (Top / Bottom)</span>
          </button>

          <button
            id="btn-view-slider"
            onClick={() => setViewMode('slider')}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 border ${
              viewMode === 'slider'
                ? 'bg-rose-600 text-white border-rose-500 shadow-md scale-105'
                : 'bg-gray-800 text-gray-300 border-gray-700 hover:text-white hover:bg-gray-700'
            }`}
          >
            <ArrowLeftRight className="w-4 h-4 text-amber-300" />
            <span>Interactive Slider</span>
          </button>

          <button
            id="btn-view-side-by-side"
            onClick={() => setViewMode('sideBySide')}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 border ${
              viewMode === 'sideBySide'
                ? 'bg-rose-600 text-white border-rose-500 shadow-md scale-105'
                : 'bg-gray-800 text-gray-300 border-gray-700 hover:text-white hover:bg-gray-700'
            }`}
          >
            <SplitSquareVertical className="w-4 h-4 text-amber-300" />
            <span>Side-by-Side</span>
          </button>
        </div>

        {/* Active Transformation Display Area */}
        <div className="bg-gray-800/90 rounded-3xl border-2 border-rose-500/30 p-4 sm:p-8 shadow-2xl backdrop-blur-md">
          
          {/* Header Info of Current Transformation */}
          <div className="flex flex-col md:flex-row md:items-center justify-between pb-6 mb-6 border-b border-gray-700 gap-4">
            <div>
              <div className="flex items-center gap-2.5 mb-1">
                <span className="text-xs font-bold uppercase tracking-wider text-amber-400">
                  Transformation {currentItem.number} of 03
                </span>
                <span className="text-xs text-gray-400">•</span>
                <span className="text-xs text-rose-200 font-semibold bg-rose-950/80 border border-rose-800/60 px-2.5 py-0.5 rounded-md">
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
                className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-[#25D366] text-white text-xs font-bold hover:bg-[#20BD5A] transition-all shadow-md hover:shadow-lg hover:scale-105 active:scale-95"
              >
                <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center text-white">
                  <WhatsAppLogo className="w-3.5 h-3.5" />
                </div>
                <span>Get Similar Restoration</span>
              </a>
            </div>
          </div>

          {/* Interactive Visual Comparison Container */}
          {viewMode === 'photoCard' ? (
            /* Reference Photo Top/Bottom Stacked Card (Directly like User's Images) */
            <SofaReferenceCard item={currentItem} index={activeTransformationIndex} />
          ) : viewMode === 'slider' ? (
            /* Interactive Drag Slider Mode */
            <div className="relative w-full aspect-[16/9] max-h-[540px] rounded-2xl overflow-hidden select-none border-2 border-amber-400/50 bg-black shadow-inner">
              
              {/* Realistic Visualizer in Split Mode */}
              <RealisticTransformationVisualizer
                index={activeTransformationIndex}
                viewType="split"
                splitPosition={sliderPosition}
              />

              {/* After Label Badge */}
              <div className="absolute top-4 right-4 z-20 px-3.5 py-2 rounded-full bg-black/80 backdrop-blur-md border border-amber-400 text-amber-300 text-xs font-bold flex items-center gap-2 shadow-lg">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                <span>{currentItem.afterLabel}</span>
              </div>

              {/* Before Label Badge */}
              <div className="absolute top-4 left-4 z-20 px-3.5 py-2 rounded-full bg-red-950/90 backdrop-blur-md border border-red-500/60 text-red-200 text-xs font-bold flex items-center gap-1.5 shadow-lg">
                <AlertTriangle className="w-3.5 h-3.5 text-red-400 shrink-0" />
                <span>{currentItem.beforeLabel}</span>
              </div>

              {/* Divider Line */}
              <div
                className="absolute top-0 bottom-0 w-1 bg-white shadow-[0_0_10px_rgba(255,255,255,0.7)] pointer-events-none z-20"
                style={{ left: `${sliderPosition}%` }}
              >
                {/* Center Handle */}
                <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-gray-900 border-2 border-amber-300 shadow-xl flex items-center justify-center text-white">
                  <ArrowLeftRight className="w-4 h-4 text-amber-400" />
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
              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 px-3 py-1 rounded-full bg-black/60 backdrop-blur-xs text-[11px] text-gray-300 pointer-events-none">
                ↔ Drag slider left or right to compare
              </div>
            </div>
          ) : (
            /* Side-by-Side Mode */
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* BEFORE Card */}
              <div className="relative rounded-2xl overflow-hidden aspect-[4/3] border-2 border-red-900/50 bg-black shadow-lg">
                <RealisticTransformationVisualizer index={activeTransformationIndex} viewType="top" />
                <div className="absolute top-3 left-3 z-20 px-3.5 py-1.5 rounded-full bg-red-950/90 border border-red-700/60 text-red-200 text-xs font-bold flex items-center gap-1.5 shadow-md">
                  <AlertTriangle className="w-3.5 h-3.5 text-red-400" />
                  <span>{currentItem.beforeLabel}</span>
                </div>
              </div>

              {/* AFTER Card */}
              <div className="relative rounded-2xl overflow-hidden aspect-[4/3] border-2 border-amber-400/60 bg-black shadow-lg">
                <RealisticTransformationVisualizer index={activeTransformationIndex} viewType="bottom" />
                <div className="absolute top-3 right-3 z-20 px-3.5 py-1.5 rounded-full bg-black/80 border border-amber-400 text-amber-300 text-xs font-bold flex items-center gap-1.5 shadow-md">
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                  <span>{currentItem.afterLabel}</span>
                </div>
              </div>
            </div>
          )}

          {/* Detailed Diagnosis & Restoration Summary */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8 pt-6 border-t border-gray-700">
            <div className="p-4 rounded-2xl bg-gray-900/80 border border-red-900/40">
              <span className="text-xs font-bold text-red-400 uppercase tracking-wider block mb-1 flex items-center gap-1.5">
                <AlertTriangle className="w-3.5 h-3.5 text-red-400" />
                Initial Damaged State (Before)
              </span>
              <p className="text-sm text-gray-300 leading-relaxed">
                {currentItem.beforeDescription}
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-gray-900/80 border border-amber-400/40">
              <span className="text-xs font-bold text-amber-300 uppercase tracking-wider block mb-1 flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-amber-400" />
                Completed Restoration (After)
              </span>
              <p className="text-sm text-gray-100 leading-relaxed">
                {currentItem.afterDescription}
              </p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
