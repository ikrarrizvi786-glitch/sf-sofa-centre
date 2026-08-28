import React from 'react';
import { Sparkles, PhoneCall } from 'lucide-react';
import { WhatsAppLogo, PhoneCallLogo } from './BrandIcons';
import { BUSINESS_INFO } from '../data/sofaData';

interface RealisticTransformationVisualizerProps {
  index: number; // 0 = Floral to Blue Chesterfield, 1 = Black Ripped to Camel Tan, 2 = Sunken Stained to Emerald Velvet
  viewType?: 'top' | 'bottom' | 'full' | 'split';
  splitPosition?: number; // 0 to 100 for slider
}

export const RealisticTransformationVisualizer: React.FC<RealisticTransformationVisualizerProps> = ({
  index,
  viewType = 'full',
  splitPosition = 50,
}) => {
  // -------------------------------------------------------------------------------------
  // SCENE 01: VINTAGE FLORAL (Torn Armrest + Hanging Burlap) -> SLATE BLUE TUFTED CHESTERFIELD
  // (Exact replica of user's 2nd picture)
  // -------------------------------------------------------------------------------------
  const renderTransformation01 = (stage: 'before' | 'after') => {
    if (stage === 'before') {
      return (
        <div className="relative w-full h-full bg-gradient-to-b from-[#2E2822] via-[#3D352E] to-[#1E1915] flex items-center justify-center overflow-hidden">
          {/* Outdoor Workshop Yard Backdrop */}
          <div className="absolute inset-0 bg-[radial-gradient(#4a3e35_1px,transparent_1px)] [background-size:16px_16px] opacity-30" />
          <div className="absolute -top-10 -left-10 w-48 h-48 bg-amber-900/20 rounded-full blur-2xl" />
          
          {/* Workshop Ground Floor */}
          <div className="absolute bottom-0 inset-x-0 h-1/4 bg-[#181411] border-t border-[#332A24]" />
          
          {/* High-Fidelity SVG of the Damaged Floral Sofa */}
          <svg viewBox="0 0 800 500" className="w-full h-full max-h-[380px] drop-shadow-2xl z-10">
            <defs>
              {/* Floral Pattern Texture */}
              <pattern id="floralPattern" width="60" height="60" patternUnits="userSpaceOnUse">
                <rect width="60" height="60" fill="#E8DEC8" />
                <path d="M15 15 C 20 10, 25 15, 20 20 C 15 25, 10 20, 15 15 Z" fill="#8FA382" opacity="0.6" />
                <path d="M40 40 C 45 35, 50 40, 45 45 C 40 50, 35 45, 40 40 Z" fill="#D49A89" opacity="0.65" />
                <path d="M45 15 C 50 10, 55 15, 50 20 C 45 25, 40 20, 45 15 Z" fill="#A88B79" opacity="0.6" />
                <circle cx="30" cy="30" r="4" fill="#C28B75" opacity="0.5" />
                <path d="M10 40 Q 20 35 25 45" stroke="#7A8B73" strokeWidth="1.5" fill="none" opacity="0.5" />
              </pattern>
              
              {/* Gradients for lighting */}
              <radialGradient id="sofaShadow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#000" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#000" stopOpacity="0" />
              </radialGradient>
              <linearGradient id="foamTear" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#D4A359" />
                <stop offset="50%" stopColor="#E2B774" />
                <stop offset="100%" stopColor="#B8863B" />
              </linearGradient>
            </defs>

            {/* Shadow under sofa */}
            <ellipse cx="400" cy="460" rx="350" ry="25" fill="url(#sofaShadow)" opacity="0.8" />

            {/* Sofa Turned Wood Legs */}
            <g fill="#4A2F18" stroke="#2B1A0D" strokeWidth="2">
              <path d="M 160 410 L 175 465 L 155 465 L 145 410 Z" />
              <circle cx="165" cy="468" r="4" fill="#8C7355" />
              <path d="M 640 410 L 655 465 L 635 465 L 625 410 Z" />
              <circle cx="645" cy="468" r="4" fill="#8C7355" />
            </g>

            {/* Curved Backrest Structure */}
            <path
              d="M 120 220 C 140 100, 320 80, 400 95 C 480 80, 660 100, 680 220 C 690 280, 680 320, 660 350 L 140 350 C 120 320, 110 280, 120 220 Z"
              fill="url(#floralPattern)"
              stroke="#B5A48B"
              strokeWidth="3"
            />
            {/* Backrest shading & dirt stains */}
            <path
              d="M 130 200 C 150 120, 320 100, 400 115 C 480 100, 650 120, 670 200 C 620 280, 180 280, 130 200 Z"
              fill="#594A38"
              opacity="0.25"
            />

            {/* Left Armrest (Intact but Worn) */}
            <ellipse cx="140" cy="270" rx="65" ry="85" fill="url(#floralPattern)" stroke="#B5A48B" strokeWidth="2" />
            <path d="M 90 260 C 90 220, 150 200, 180 240 C 160 300, 120 340, 90 320 Z" fill="#3D3226" opacity="0.2" />

            {/* Main Seat Cushion (Faded & Sagging) */}
            <path
              d="M 160 310 C 260 325, 540 325, 640 310 C 650 350, 640 380, 630 395 C 530 405, 270 405, 170 395 C 155 375, 150 340, 160 310 Z"
              fill="url(#floralPattern)"
              stroke="#B5A48B"
              strokeWidth="2"
            />
            <path d="M 220 330 Q 400 360 580 330 Q 400 380 220 330" fill="#6B5945" opacity="0.35" />

            {/* ------------------------------------------------------------- */}
            {/* DAMAGED LOWER FASCIA / TORN SKIRT EXPOSING RAW BURLAP & FRAME */}
            {/* ------------------------------------------------------------- */}
            {/* Raw Exposed Brown Burlap Underlay */}
            <rect x="170" y="380" width="460" height="40" fill="#8C6E4A" stroke="#5E452B" strokeWidth="2" />
            <line x1="170" y1="390" x2="630" y2="390" stroke="#4A341E" strokeWidth="2" strokeDasharray="6,4" />
            <line x1="170" y1="405" x2="630" y2="405" stroke="#4A341E" strokeWidth="2" strokeDasharray="8,5" />
            
            {/* Shredded hanging fabric strips at the bottom */}
            <path
              d="M 160 380 L 190 425 L 210 390 L 260 435 L 290 385 L 340 430 L 370 385 L 420 440 L 460 385 L 510 435 L 540 390 L 590 430 L 630 380 Z"
              fill="#E0D2BC"
              stroke="#8C775D"
              strokeWidth="1.5"
            />

            {/* ------------------------------------------------------------- */}
            {/* SEVERELY TORN RIGHT ARMREST (SHREDDED WITH COTTON & WOOD)     */}
            {/* ------------------------------------------------------------- */}
            {/* Base floral arm */}
            <ellipse cx="660" cy="270" rx="65" ry="85" fill="url(#floralPattern)" stroke="#B5A48B" strokeWidth="2" />
            
            {/* Exposed Wooden Arm Frame */}
            <rect x="655" y="240" width="30" height="70" rx="5" fill="#5C3B1E" stroke="#3D2411" strokeWidth="2" transform="rotate(15 670 275)" />
            
            {/* Exposed Brown Burlap Base */}
            <path d="M 640 230 Q 710 240 705 310 Q 640 320 635 250 Z" fill="#9E7D59" stroke="#634B30" strokeWidth="2" />
            
            {/* Exposed Yellow Foam Sponge */}
            <path d="M 645 240 C 670 230, 710 250, 700 290 C 680 320, 640 300, 645 240 Z" fill="url(#foamTear)" stroke="#A87428" strokeWidth="1.5" />
            
            {/* Bursting White Cotton Batting & Shreds */}
            <path d="M 635 245 C 625 230, 645 210, 660 220 C 680 205, 710 215, 705 235 C 725 240, 730 270, 715 285 C 730 305, 710 330, 690 320 C 670 335, 650 325, 655 305 C 630 300, 625 270, 635 245 Z" fill="#F8F6F0" stroke="#D1CDC2" strokeWidth="1.5" opacity="0.95" />
            
            {/* Hanging Frayed Threads */}
            <g stroke="#E8E2D5" strokeWidth="1.5" fill="none">
              <path d="M 630 260 Q 615 280 620 310" />
              <path d="M 650 315 Q 645 340 655 355" />
              <path d="M 710 290 Q 725 320 720 345" />
              <path d="M 690 315 Q 685 350 695 365" />
            </g>
          </svg>

          {/* User's exact white pill badge "Before" in the center */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
            <div className="px-6 py-2 rounded-2xl bg-white text-gray-900 font-serif font-bold text-base sm:text-lg tracking-wide shadow-2xl border-2 border-gray-200 flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse" />
              <span>Before (Phata Armrest &amp; Purana Fabric)</span>
            </div>
          </div>

          {/* Bottom Left Watermark */}
          <div className="absolute bottom-3 left-4 z-20 text-[11px] font-bold text-amber-200/90 bg-black/60 px-3 py-1 rounded-full backdrop-blur-xs">
            ⚠️ Shredded Foam &amp; Broken Skirt
          </div>
        </div>
      );
    }

    // STAGE === 'AFTER': ROYAL SLATE BLUE CHESTERFIELD IN GARDEN PATIO
    return (
      <div className="relative w-full h-full bg-gradient-to-b from-[#3D5266] via-[#2A3B4D] to-[#1C2836] flex items-center justify-center overflow-hidden">
        {/* Garden Patio Background */}
        <div className="absolute inset-0 bg-[radial-gradient(#53708A_1px,transparent_1px)] [background-size:20px_20px] opacity-30" />
        <div className="absolute -top-12 -right-12 w-64 h-64 bg-cyan-400/15 rounded-full blur-3xl" />
        
        {/* Tiled Stone Patio Floor */}
        <div className="absolute bottom-0 inset-x-0 h-1/4 bg-[#23201C] border-t-2 border-[#544C43]">
          <div className="w-full h-full opacity-30 bg-[linear-gradient(to_right,#807365_1px,transparent_1px),linear-gradient(to_bottom,#807365_1px,transparent_1px)] bg-[size:40px_40px]" />
        </div>

        {/* High-Fidelity SVG of the Restored Slate Blue Chesterfield */}
        <svg viewBox="0 0 800 500" className="w-full h-full max-h-[380px] drop-shadow-2xl z-10">
          <defs>
            {/* Slate Blue Fabric Gradient */}
            <linearGradient id="blueFabric" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#5A7996" />
              <stop offset="50%" stopColor="#415D79" />
              <stop offset="100%" stopColor="#2E445B" />
            </linearGradient>
            
            <linearGradient id="blueCushion" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#688BA9" />
              <stop offset="60%" stopColor="#4A6987" />
              <stop offset="100%" stopColor="#31475D" />
            </linearGradient>

            <linearGradient id="buttonShade" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#243444" />
              <stop offset="100%" stopColor="#17222C" />
            </linearGradient>

            <radialGradient id="tuftDiamond" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#7599BA" />
              <stop offset="70%" stopColor="#415E7B" />
              <stop offset="100%" stopColor="#233547" />
            </radialGradient>
          </defs>

          {/* Shadow Under Sofa */}
          <ellipse cx="400" cy="460" rx="350" ry="22" fill="#000000" opacity="0.75" />

          {/* Turned Wood Feet with Brass Caster Wheels */}
          <g fill="#3D2411" stroke="#211206" strokeWidth="2">
            <path d="M 160 410 L 172 460 L 155 460 L 148 410 Z" />
            <circle cx="163" cy="465" r="5" fill="#D4AF37" stroke="#997D24" strokeWidth="1.5" />
            <path d="M 640 410 L 652 460 L 635 460 L 628 410 Z" />
            <circle cx="643" cy="465" r="5" fill="#D4AF37" stroke="#997D24" strokeWidth="1.5" />
          </g>

          {/* Backrest Curved Silhouette */}
          <path
            d="M 120 220 C 140 100, 320 80, 400 95 C 480 80, 660 100, 680 220 C 690 280, 680 320, 660 350 L 140 350 C 120 320, 110 280, 120 220 Z"
            fill="url(#blueFabric)"
            stroke="#6B8EA8"
            strokeWidth="3"
          />

          {/* Deep Diamond Button Tufting Array on Backrest */}
          {/* Tuft Diamond Highlights & Creases */}
          <g stroke="#1F2F3F" strokeWidth="2.5" opacity="0.8">
            {/* Row 1 Tufting Lines */}
            <path d="M 220 160 L 280 210 L 340 160 L 400 210 L 460 160 L 520 210 L 580 160" fill="none" />
            <path d="M 280 210 L 340 260 L 400 210 L 460 260 L 520 210 L 580 260" fill="none" />
            <path d="M 220 260 L 280 210 L 340 260 L 400 210 L 460 260 L 520 210 L 580 260" fill="none" />
            <path d="M 280 110 L 340 160 L 400 110 L 460 160 L 520 110" fill="none" />
          </g>

          {/* Diamond Buttons */}
          {[
            { cx: 280, cy: 110 }, { cx: 340, cy: 160 }, { cx: 400, cy: 110 }, { cx: 460, cy: 160 }, { cx: 520, cy: 110 },
            { cx: 220, cy: 160 }, { cx: 280, cy: 210 }, { cx: 340, cy: 260 }, { cx: 400, cy: 210 }, { cx: 460, cy: 260 }, { cx: 520, cy: 210 }, { cx: 580, cy: 160 },
            { cx: 220, cy: 260 }, { cx: 280, cy: 310 }, { cx: 340, cy: 310 }, { cx: 400, cy: 310 }, { cx: 460, cy: 310 }, { cx: 520, cy: 310 }, { cx: 580, cy: 260 },
          ].map((btn, idx) => (
            <g key={idx}>
              <ellipse cx={btn.cx} cy={btn.cy + 1} rx="8" ry="8" fill="#15212B" />
              <ellipse cx={btn.cx} cy={btn.cy} rx="7" ry="7" fill="url(#buttonShade)" stroke="#4F6D8A" strokeWidth="1.5" />
              <circle cx={btn.cx - 2} cy={btn.cy - 2} r="2" fill="#88AECF" />
            </g>
          ))}

          {/* Rolled Scrolled Left Armrest */}
          <g>
            <ellipse cx="140" cy="270" rx="65" ry="85" fill="url(#blueFabric)" stroke="#6A8CA8" strokeWidth="2.5" />
            <path d="M 140 190 C 95 190, 85 240, 85 280 C 85 330, 115 350, 155 350" fill="none" stroke="#253545" strokeWidth="4" />
            <circle cx="130" cy="240" r="6" fill="url(#buttonShade)" stroke="#4F6D8A" strokeWidth="1.5" />
            <circle cx="130" cy="290" r="6" fill="url(#buttonShade)" stroke="#4F6D8A" strokeWidth="1.5" />
          </g>

          {/* Rolled Scrolled Right Armrest (Fully Restored!) */}
          <g>
            <ellipse cx="660" cy="270" rx="65" ry="85" fill="url(#blueFabric)" stroke="#6A8CA8" strokeWidth="2.5" />
            <path d="M 660 190 C 705 190, 715 240, 715 280 C 715 330, 685 350, 645 350" fill="none" stroke="#253545" strokeWidth="4" />
            <circle cx="670" cy="240" r="6" fill="url(#buttonShade)" stroke="#4F6D8A" strokeWidth="1.5" />
            <circle cx="670" cy="290" r="6" fill="url(#buttonShade)" stroke="#4F6D8A" strokeWidth="1.5" />
          </g>

          {/* Pristine Single-Bench Seat Cushion with Piping */}
          <path
            d="M 150 315 C 260 330, 540 330, 650 315 C 665 355, 650 395, 635 410 C 530 420, 270 420, 165 410 C 150 395, 135 355, 150 315 Z"
            fill="url(#blueCushion)"
            stroke="#7BA1BE"
            strokeWidth="3"
          />
          {/* Cushion Highlight Sheen */}
          <path d="M 180 335 C 280 345, 520 345, 620 335" stroke="#9ABED9" strokeWidth="3" fill="none" opacity="0.6" />
          
          {/* Clean Lower Trim with Brass Stud Nails */}
          <rect x="165" y="405" width="470" height="20" rx="4" fill="#293D52" stroke="#1D2B3A" strokeWidth="2" />
          {[190, 240, 290, 340, 390, 440, 490, 540, 590].map((nx, i) => (
            <circle key={i} cx={nx} cy="415" r="3.5" fill="#D4AF37" stroke="#8C7324" strokeWidth="1" />
          ))}
        </svg>

        {/* User's exact teal pill badge "After" at the bottom center */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20">
          <div className="px-6 py-2 rounded-2xl bg-[#0D9488] text-white font-serif font-bold text-base sm:text-lg tracking-wide shadow-2xl border-2 border-emerald-300 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-300" />
            <span>After (Slate Blue Button-Tufted Chesterfield)</span>
          </div>
        </div>

        {/* Top Right Restored Badge */}
        <div className="absolute top-4 right-4 z-20 bg-emerald-950/90 border border-emerald-400/50 px-3.5 py-1.5 rounded-full text-xs font-bold text-emerald-300 shadow-md">
          ✨ 100% Handcrafted Tufting Finish
        </div>
      </div>
    );
  };

  // -------------------------------------------------------------------------------------
  // SCENE 02: BLACK TORN REXINE (Bursting Foam) -> BRAND NEW CAMEL TAN LEATHERETTE
  // (Exact replica of user's 1st picture)
  // -------------------------------------------------------------------------------------
  const renderTransformation02 = (stage: 'before' | 'after') => {
    if (stage === 'before') {
      return (
        <div className="relative w-full h-full bg-gradient-to-b from-[#242426] via-[#1A1A1C] to-[#101012] flex items-center justify-center overflow-hidden">
          {/* Dusty Yard Background */}
          <div className="absolute inset-0 bg-[radial-gradient(#3a3a40_1px,transparent_1px)] [background-size:16px_16px] opacity-30" />
          
          {/* Ground surface */}
          <div className="absolute bottom-0 inset-x-0 h-1/4 bg-[#141416] border-t border-[#2B2B30]" />

          {/* High-Fidelity SVG of the Damaged Black Rexine Sofa */}
          <svg viewBox="0 0 800 500" className="w-full h-full max-h-[380px] drop-shadow-2xl z-10">
            <defs>
              <linearGradient id="blackLeather" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#2D3033" />
                <stop offset="60%" stopColor="#1E2022" />
                <stop offset="100%" stopColor="#101112" />
              </linearGradient>
              
              <radialGradient id="spongeFoam" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#F5CB73" />
                <stop offset="50%" stopColor="#E0AE4C" />
                <stop offset="100%" stopColor="#B37E24" />
              </radialGradient>
            </defs>

            {/* Shadow under sofa */}
            <ellipse cx="400" cy="465" rx="360" ry="24" fill="#000" opacity="0.85" />

            {/* Sofa Body Base */}
            <path
              d="M 100 240 C 110 120, 260 90, 400 95 C 540 90, 690 120, 700 240 C 710 320, 690 400, 660 425 C 540 435, 260 435, 140 425 C 110 400, 90 320, 100 240 Z"
              fill="url(#blackLeather)"
              stroke="#404347"
              strokeWidth="2"
            />

            {/* Backrest Cushions with Severe Wear & Scratches */}
            <g>
              {/* Left Back Flute */}
              <path d="M 160 140 C 200 130, 280 135, 290 280 C 200 285, 150 260, 160 140 Z" fill="#242629" stroke="#111213" strokeWidth="2" />
              {/* Center Back Flute with long tears */}
              <path d="M 300 120 C 350 110, 450 110, 500 120 C 490 280, 310 280, 300 120 Z" fill="#1C1E20" stroke="#111213" strokeWidth="2" />
              {/* Right Back Flute */}
              <path d="M 510 135 C 600 130, 640 140, 640 280 C 550 285, 500 280, 510 135 Z" fill="#242629" stroke="#111213" strokeWidth="2" />

              {/* Vertical Rip Scratches on Backrest */}
              <path d="M 350 140 L 345 200 M 355 160 L 350 230 M 440 145 L 445 215" stroke="#E5D8B8" strokeWidth="2.5" strokeDasharray="12,4" />
              <path d="M 230 170 L 225 240 M 570 165 L 575 235" stroke="#E5D8B8" strokeWidth="2" strokeDasharray="8,5" />
            </g>

            {/* Left Puffy Armrest (Cracked & peeling) */}
            <ellipse cx="140" cy="270" rx="75" ry="70" fill="url(#blackLeather)" stroke="#4A4E54" strokeWidth="2" />
            <path d="M 100 250 Q 140 260 120 290" stroke="#E5D8B8" strokeWidth="2" strokeDasharray="6,3" />

            {/* Right Puffy Armrest (Torn top showing foam) */}
            <ellipse cx="660" cy="270" rx="75" ry="70" fill="url(#blackLeather)" stroke="#4A4E54" strokeWidth="2" />
            <path d="M 640 240 C 660 230, 690 235, 685 260 C 665 270, 635 265, 640 240 Z" fill="url(#spongeFoam)" stroke="#B37E24" strokeWidth="1.5" />
            <path d="M 630 235 C 625 220, 650 215, 665 225 C 685 215, 700 230, 690 245 Z" fill="#F5F2EB" />

            {/* ------------------------------------------------------------- */}
            {/* GIANT TORN SEAT CUSHION WITH EXPOSED YELLOW FOAM & COTTON     */}
            {/* ------------------------------------------------------------- */}
            {/* Dark Cushion Shell */}
            <path
              d="M 170 280 C 300 295, 500 295, 630 280 C 645 340, 630 380, 610 395 C 490 405, 310 405, 190 395 C 170 380, 155 340, 170 280 Z"
              fill="#1A1C1E"
              stroke="#33373B"
              strokeWidth="2"
            />

            {/* MASSIVE EXPOSED YELLOW FOAM CRATER */}
            <path
              d="M 210 295 C 280 285, 370 290, 450 285 C 530 290, 580 310, 560 350 C 540 380, 440 390, 360 385 C 280 390, 200 370, 210 320 Z"
              fill="url(#spongeFoam)"
              stroke="#A87428"
              strokeWidth="3"
            />
            {/* Texture marks on foam */}
            <circle cx="280" cy="330" r="12" fill="#C79636" opacity="0.6" />
            <circle cx="340" cy="350" r="16" fill="#C79636" opacity="0.6" />
            <circle cx="430" cy="325" r="14" fill="#C79636" opacity="0.6" />
            <circle cx="490" cy="345" r="10" fill="#C79636" opacity="0.6" />

            {/* Large White Shredded Cotton Batting Spilling Out */}
            <path
              d="M 240 330 C 220 310, 240 290, 265 305 C 285 285, 320 295, 315 320 C 335 315, 350 340, 330 355 C 310 370, 260 360, 240 330 Z"
              fill="#FFFFFF"
              stroke="#D6D1C5"
              strokeWidth="2"
            />
            <path
              d="M 460 310 C 445 295, 470 275, 490 285 C 515 275, 545 290, 535 315 C 560 320, 565 350, 540 365 C 510 380, 465 365, 460 310 Z"
              fill="#FFFFFF"
              stroke="#D6D1C5"
              strokeWidth="2"
            />

            {/* Frayed Ripped Leather Edges */}
            <path
              d="M 200 290 L 230 320 L 215 340 L 250 360 L 220 375 L 270 385"
              stroke="#33373B"
              strokeWidth="3"
              fill="none"
            />
            <path
              d="M 600 290 L 570 320 L 585 340 L 550 360 L 580 375 L 530 385"
              stroke="#33373B"
              strokeWidth="3"
              fill="none"
            />
            
            {/* Hanging String Strands */}
            <path d="M 330 360 Q 320 410 335 440" stroke="#F5EFE6" strokeWidth="2" fill="none" />
            <path d="M 470 370 Q 485 415 475 445" stroke="#F5EFE6" strokeWidth="2" fill="none" />
            <path d="M 520 360 Q 535 400 530 430" stroke="#F5EFE6" strokeWidth="1.5" fill="none" />
          </svg>

          {/* User's exact white bold block "BEFORE" text at bottom right */}
          <div className="absolute bottom-4 right-6 z-20">
            <span className="font-sans font-black text-2xl sm:text-3xl text-white tracking-widest drop-shadow-[0_4px_8px_rgba(0,0,0,0.9)] uppercase">
              BEFORE
            </span>
          </div>

          {/* Bottom Left Camera Tag like the user's photo */}
          <div className="absolute bottom-4 left-6 z-20 text-[11px] font-medium text-gray-400">
            vivo X60 · ZEISS
          </div>
        </div>
      );
    }

    // STAGE === 'AFTER': BRAND NEW CAMEL TAN / BEIGE LEATHERETTE SOFA
    return (
      <div className="relative w-full h-full bg-gradient-to-b from-[#4A3B2C] via-[#33271C] to-[#1F1710] flex items-center justify-center overflow-hidden">
        {/* Workshop Clean Lighting Background */}
        <div className="absolute inset-0 bg-[radial-gradient(#E8C58D_1px,transparent_1px)] [background-size:20px_20px] opacity-15" />
        <div className="absolute -top-12 -left-12 w-64 h-64 bg-amber-400/20 rounded-full blur-3xl" />
        
        {/* Clean Workshop Cement Floor */}
        <div className="absolute bottom-0 inset-x-0 h-1/4 bg-[#1C1713] border-t-2 border-[#4A3B2C]" />

        {/* High-Fidelity SVG of the Restored Camel Tan Leather Sofa */}
        <svg viewBox="0 0 800 500" className="w-full h-full max-h-[380px] drop-shadow-2xl z-10">
          <defs>
            <linearGradient id="camelTanLeather" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#E5BE8A" />
              <stop offset="40%" stopColor="#D4A76A" />
              <stop offset="80%" stopColor="#B88A4E" />
              <stop offset="100%" stopColor="#966D38" />
            </linearGradient>

            <linearGradient id="cushionTan" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#F2D3A7" />
              <stop offset="50%" stopColor="#E2B77D" />
              <stop offset="100%" stopColor="#BC8F54" />
            </linearGradient>
          </defs>

          {/* Shadow under sofa */}
          <ellipse cx="400" cy="465" rx="360" ry="24" fill="#000" opacity="0.8" />

          {/* Main Sofa Body Shell */}
          <path
            d="M 100 240 C 110 120, 260 90, 400 95 C 540 90, 690 120, 700 240 C 710 320, 690 410, 660 435 C 540 445, 260 445, 140 435 C 110 410, 90 320, 100 240 Z"
            fill="url(#camelTanLeather)"
            stroke="#F5DBB5"
            strokeWidth="2"
          />

          {/* 4-Panel Vertical Fluted Contoured Backrest */}
          <g>
            {/* Panel 1 */}
            <path d="M 150 140 C 190 125, 250 125, 260 280 C 190 285, 140 260, 150 140 Z" fill="url(#camelTanLeather)" stroke="#966D38" strokeWidth="2.5" />
            <path d="M 200 135 C 220 180, 220 240, 205 280" stroke="#FCE7CB" strokeWidth="2" fill="none" opacity="0.7" />
            
            {/* Panel 2 */}
            <path d="M 270 115 C 330 105, 390 105, 395 280 C 330 285, 275 285, 270 115 Z" fill="url(#camelTanLeather)" stroke="#966D38" strokeWidth="2.5" />
            <path d="M 330 115 C 345 160, 345 230, 335 280" stroke="#FCE7CB" strokeWidth="2.5" fill="none" opacity="0.7" />

            {/* Panel 3 */}
            <path d="M 405 105 C 465 105, 525 115, 530 280 C 475 285, 410 285, 405 105 Z" fill="url(#camelTanLeather)" stroke="#966D38" strokeWidth="2.5" />
            <path d="M 465 115 C 455 160, 455 230, 465 280" stroke="#FCE7CB" strokeWidth="2.5" fill="none" opacity="0.7" />

            {/* Panel 4 */}
            <path d="M 540 125 C 600 125, 650 140, 650 280 C 600 285, 545 280, 540 125 Z" fill="url(#camelTanLeather)" stroke="#966D38" strokeWidth="2.5" />
            <path d="M 600 135 C 580 180, 580 240, 595 280" stroke="#FCE7CB" strokeWidth="2" fill="none" opacity="0.7" />
          </g>

          {/* Left Puffy Armrest (Brand New, Soft & Rounded) */}
          <g>
            <ellipse cx="140" cy="270" rx="75" ry="70" fill="url(#camelTanLeather)" stroke="#966D38" strokeWidth="2.5" />
            <path d="M 120 220 C 85 240, 85 300, 120 320" stroke="#FCE7CB" strokeWidth="2.5" fill="none" opacity="0.8" />
          </g>

          {/* Right Puffy Armrest (Brand New, Soft & Rounded) */}
          <g>
            <ellipse cx="660" cy="270" rx="75" ry="70" fill="url(#camelTanLeather)" stroke="#966D38" strokeWidth="2.5" />
            <path d="M 680 220 C 715 240, 715 300, 680 320" stroke="#FCE7CB" strokeWidth="2.5" fill="none" opacity="0.8" />
          </g>

          {/* Flawless Plump Seat Cushion */}
          <path
            d="M 160 280 C 290 295, 510 295, 640 280 C 655 350, 640 405, 615 420 C 490 430, 310 430, 185 420 C 160 405, 145 350, 160 280 Z"
            fill="url(#cushionTan)"
            stroke="#966D38"
            strokeWidth="3"
          />
          {/* Top Sheen Highlight on Seat */}
          <path d="M 190 305 C 310 320, 490 320, 610 305" stroke="#FFF0DB" strokeWidth="3.5" fill="none" opacity="0.7" />
          
          {/* Lower Wrapped Front Fascia */}
          <path
            d="M 175 410 C 290 422, 510 422, 625 410 C 630 430, 620 445, 605 450 C 490 458, 310 458, 195 450 C 180 445, 170 430, 175 410 Z"
            fill="#B88A4E"
            stroke="#7A5524"
            strokeWidth="2"
          />
        </svg>

        {/* User's exact white bold block "AFTER" text at bottom right */}
        <div className="absolute bottom-4 right-6 z-20">
          <span className="font-sans font-black text-2xl sm:text-3xl text-white tracking-widest drop-shadow-[0_4px_8px_rgba(0,0,0,0.9)] uppercase">
            AFTER
          </span>
        </div>

        {/* Top Left Craft Badge */}
        <div className="absolute top-4 left-6 z-20 bg-amber-400 text-gray-950 px-3.5 py-1.5 rounded-full text-xs font-bold shadow-lg flex items-center gap-1.5 border border-amber-300">
          <Sparkles className="w-3.5 h-3.5 text-gray-950" />
          <span>Brand New Camel Tan Leatherette</span>
        </div>
      </div>
    );
  };

  // -------------------------------------------------------------------------------------
  // SCENE 03: SUNKEN STAINED & BROKEN SPRINGS -> ROYAL EMERALD VELVET
  // -------------------------------------------------------------------------------------
  const renderTransformation03 = (stage: 'before' | 'after') => {
    if (stage === 'before') {
      return (
        <div className="relative w-full h-full bg-gradient-to-b from-[#2B231D] via-[#211B16] to-[#14100D] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(#4a382b_1px,transparent_1px)] [background-size:16px_16px] opacity-30" />
          <div className="absolute bottom-0 inset-x-0 h-1/4 bg-[#14100D] border-t border-[#291F17]" />

          <svg viewBox="0 0 800 500" className="w-full h-full max-h-[380px] drop-shadow-2xl z-10">
            {/* Sagging sofa with dark oil & tea stains */}
            <ellipse cx="400" cy="460" rx="350" ry="22" fill="#000" opacity="0.8" />
            
            {/* Worn frame */}
            <path d="M 120 180 C 130 110, 270 90, 400 95 C 530 90, 670 110, 680 180 L 670 380 L 130 380 Z" fill="#5E5343" stroke="#3D3528" strokeWidth="2" />
            
            {/* Deep Sunken Seat (Sagging Downward in middle) */}
            <path d="M 150 280 C 260 380, 540 380, 650 280 L 640 400 C 520 440, 280 440, 160 400 Z" fill="#473E31" stroke="#2B241A" strokeWidth="2.5" />
            
            {/* Large Stains */}
            <ellipse cx="320" cy="330" rx="45" ry="30" fill="#2E2418" opacity="0.8" />
            <ellipse cx="480" cy="340" rx="55" ry="35" fill="#261E13" opacity="0.85" />
            <ellipse cx="400" cy="230" rx="35" ry="25" fill="#3B2F21" opacity="0.7" />

            {/* Loose springs pushing through */}
            <path d="M 330 370 Q 340 410 330 430 M 470 380 Q 480 415 470 435" stroke="#8C8270" strokeWidth="3" fill="none" />
          </svg>

          <div className="absolute bottom-4 right-6 z-20">
            <span className="font-sans font-black text-2xl sm:text-3xl text-white tracking-widest drop-shadow-[0_4px_8px_rgba(0,0,0,0.9)] uppercase">
              BEFORE
            </span>
          </div>
          <div className="absolute top-4 left-6 z-20 bg-red-950/80 border border-red-500/40 text-red-300 px-3.5 py-1.5 rounded-full text-xs font-bold">
            ⚠️ Sunken Sagging Base &amp; Stained Fabric
          </div>
        </div>
      );
    }

    // STAGE === 'AFTER': ROYAL EMERALD VELVET
    return (
      <div className="relative w-full h-full bg-gradient-to-b from-[#0A3324] via-[#062419] to-[#03140E] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(#10B981_1px,transparent_1px)] [background-size:20px_20px] opacity-15" />
        <div className="absolute -top-12 -right-12 w-64 h-64 bg-emerald-400/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 inset-x-0 h-1/4 bg-[#03140E] border-t-2 border-[#0D4F38]" />

        <svg viewBox="0 0 800 500" className="w-full h-full max-h-[380px] drop-shadow-2xl z-10">
          <defs>
            <linearGradient id="emeraldVelvet" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#10B981" />
              <stop offset="40%" stopColor="#059669" />
              <stop offset="80%" stopColor="#047857" />
              <stop offset="100%" stopColor="#064E3B" />
            </linearGradient>
          </defs>

          <ellipse cx="400" cy="465" rx="360" ry="22" fill="#000" opacity="0.8" />
          
          {/* Gold Legs */}
          <g fill="#F59E0B" stroke="#B45309" strokeWidth="2">
            <path d="M 160 410 L 175 465 L 155 465 L 145 410 Z" />
            <path d="M 640 410 L 655 465 L 635 465 L 625 410 Z" />
          </g>

          {/* Plush Emerald Velvet Backrest */}
          <path d="M 120 180 C 130 110, 270 90, 400 95 C 530 90, 670 110, 680 180 L 665 350 L 135 350 Z" fill="url(#emeraldVelvet)" stroke="#34D399" strokeWidth="2.5" />
          
          {/* Vertical Channel Stitches */}
          <g stroke="#022C22" strokeWidth="2.5">
            <line x1="230" y1="125" x2="230" y2="340" />
            <line x1="315" y1="110" x2="315" y2="340" />
            <line x1="400" y1="105" x2="400" y2="340" />
            <line x1="485" y1="110" x2="485" y2="340" />
            <line x1="570" y1="125" x2="570" y2="340" />
          </g>

          {/* 40D Rebound Firm Velvet Cushions */}
          <path d="M 145 310 C 260 325, 540 325, 655 310 C 665 370, 650 415, 630 425 C 520 435, 280 435, 170 425 C 150 415, 135 370, 145 310 Z" fill="url(#emeraldVelvet)" stroke="#6EE7B7" strokeWidth="3" />
          <path d="M 175 330 C 280 345, 520 345, 625 330" stroke="#A7F3D0" strokeWidth="3" fill="none" opacity="0.7" />
        </svg>

        <div className="absolute bottom-4 right-6 z-20">
          <span className="font-sans font-black text-2xl sm:text-3xl text-white tracking-widest drop-shadow-[0_4px_8px_rgba(0,0,0,0.9)] uppercase">
            AFTER
          </span>
        </div>
        <div className="absolute top-4 left-6 z-20 bg-amber-400 text-gray-950 px-3.5 py-1.5 rounded-full text-xs font-bold shadow-lg flex items-center gap-1.5 border border-amber-300">
          <Sparkles className="w-3.5 h-3.5 text-gray-950" />
          <span>Royal Emerald Velvet &amp; Gold Accents</span>
        </div>
      </div>
    );
  };

  // Helper selector
  const renderContent = (stage: 'before' | 'after') => {
    if (index === 0) return renderTransformation01(stage); // Floral -> Blue Chesterfield
    if (index === 1) return renderTransformation02(stage); // Black Ripped -> Camel Tan
    return renderTransformation03(stage); // Sunken Stained -> Emerald Velvet
  };

  // -------------------------------------------------------------------------------------
  // VIEW MODE: REFERENCE PHOTO CARD (TOP / BOTTOM STACKED) WITH CENTER HOTLINE BANNER
  // (Exact visual experience requested by user)
  // -------------------------------------------------------------------------------------
  if (viewType === 'full') {
    return (
      <div className="w-full flex flex-col rounded-3xl overflow-hidden shadow-2xl border-4 border-amber-400/40 bg-gray-950">
        
        {/* TOP SECTION: BEFORE PHOTO */}
        <div className="relative w-full aspect-[16/10] sm:aspect-[16/9]">
          {renderContent('before')}
        </div>

        {/* CENTER BANNER: SF SOFA CENTRE DIRECT HOTLINE (Like the Refurn.in banner in user's image) */}
        <div className="bg-gradient-to-r from-amber-300 via-amber-200 to-pink-200 text-gray-950 py-3 px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-3 border-y-4 border-amber-400 shadow-xl z-30">
          <div className="text-center sm:text-left">
            <h4 className="font-serif font-bold text-sm sm:text-base text-gray-950 tracking-wide">
              SF Sofa Centre — Delhi &amp; Noida Expert Upholstery
            </h4>
            <p className="text-[11px] sm:text-xs text-gray-800 font-semibold">
              Fabric Change • Foam Renewal • Frame Repair • Chesterfield Tufting
            </p>
          </div>
          <div className="flex items-center gap-2.5">
            <a
              href={BUSINESS_INFO.callUrl}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#16A34A] text-white text-xs font-bold hover:bg-[#15803D] transition-transform hover:scale-105 shadow-md"
            >
              <PhoneCallLogo className="w-3.5 h-3.5" />
              <span>Call: 9313643395</span>
            </a>
            <a
              href={`https://wa.me/919313643395?text=Hello%20SF%20Sofa%20Centre,%20I%20want%20my%20sofa%20restored%20like%20Transformation%200${index + 1}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#25D366] text-white text-xs font-bold hover:bg-[#20BD5A] transition-transform hover:scale-105 shadow-md"
            >
              <WhatsAppLogo className="w-3.5 h-3.5" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>

        {/* BOTTOM SECTION: AFTER PHOTO */}
        <div className="relative w-full aspect-[16/10] sm:aspect-[16/9]">
          {renderContent('after')}
        </div>

      </div>
    );
  }

  // -------------------------------------------------------------------------------------
  // VIEW MODE: SINGLE 'top' or 'bottom'
  // -------------------------------------------------------------------------------------
  if (viewType === 'top') {
    return <div className="w-full h-full">{renderContent('before')}</div>;
  }
  if (viewType === 'bottom') {
    return <div className="w-full h-full">{renderContent('after')}</div>;
  }

  // -------------------------------------------------------------------------------------
  // VIEW MODE: SLIDER SPLIT
  // -------------------------------------------------------------------------------------
  return (
    <div className="relative w-full h-full select-none overflow-hidden rounded-2xl">
      {/* Background (AFTER) */}
      <div className="absolute inset-0 w-full h-full">
        {renderContent('after')}
      </div>

      {/* Foreground (BEFORE) clipped */}
      <div
        className="absolute inset-0 h-full overflow-hidden"
        style={{ width: `${splitPosition}%` }}
      >
        <div className="absolute inset-0 w-[100cqi] h-full" style={{ width: '100%' }}>
          {renderContent('before')}
        </div>
      </div>
    </div>
  );
};
