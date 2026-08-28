import { ServiceItem, TransformationItem, ReviewItem, WhyChooseItem } from '../types';

export const BUSINESS_INFO = {
  name: 'SF Sofa Centre',
  phone: '9313643395',
  displayPhone: '+91 93136 43395',
  email: 'sfsofacentre@gmail.com',
  serviceAreas: 'Delhi & Noida',
  headline: 'Give Your Old Sofa a Premium New Life',
  subheadline: 'Professional sofa fabric change, upholstery, frame repair and foam renewal services across Delhi & Noida.',
  whatsappUrl: 'https://wa.me/919313643395?text=Hello%20SF%20Sofa%20Centre,%20I%20would%20like%20to%20inquire%20about%20your%20sofa%20repair%20and%20upholstery%20services.',
  callUrl: 'tel:9313643395',
  emailUrl: 'mailto:sfsofacentre@gmail.com',
};

export const SERVICES: ServiceItem[] = [
  {
    id: 'fabric-change',
    number: '01',
    title: 'Fabric Change',
    tagline: 'Fresh Aesthetic & Premium Textures',
    description: 'Professional replacement of old, worn or damaged sofa fabric with a fresh and premium finish.',
    features: [
      'Premium velvet, chenille, linen & jacquard fabrics',
      'Stain-resistant & pet-friendly material options',
      'Precision pattern matching & neat edge piping',
    ],
    icon: 'Sparkles',
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'upholstery',
    number: '02',
    title: 'Upholstery',
    tagline: 'Masterful Tailoring & Craftsmanship',
    description: 'Restore the appearance and comfort of sofas with professional upholstery work.',
    features: [
      'Bespoke hand-tufted & buttoned detailing',
      'Complete strip-down and meticulous re-padding',
      'Flawless structural alignment and tensioning',
    ],
    icon: 'Scissors',
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'frame-repair',
    number: '03',
    title: 'Frame Repair',
    tagline: 'Structural Strength & Longevity',
    description: 'Repair damaged or weakened sofa frames and restore structural strength.',
    features: [
      'Reinforcement of hardwood timber & joints',
      'Spring tie-up and webbing replacement',
      'Elimination of creaks, wobbles and sagging bases',
    ],
    icon: 'Hammer',
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'foam-renewal',
    number: '04',
    title: 'Foam Renewal',
    tagline: 'Ergonomic Support & Resilient Plumpness',
    description: 'Replace old, compressed or uncomfortable foam to improve sofa comfort and support.',
    features: [
      'High-density 40+ density comfort foam layers',
      'Contoured ergonomic lumbar & seat support',
      'Restoration of original loft and soft rebound',
    ],
    icon: 'Feather',
    image: 'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&w=800&q=80',
  },
];

export const BEFORE_AFTER_TRANSFORMATIONS: TransformationItem[] = [
  {
    id: 'transformation-01',
    number: '01',
    title: 'Severely Worn Fabric to Luxury Velvet',
    beforeLabel: 'Before: Damaged & Faded',
    afterLabel: 'After: Restored Luxury Velvet',
    beforeDescription: 'Severely worn, torn fabric with frayed armrests, faded color, and surface abrasions.',
    afterDescription: 'Beautifully restored with rich emerald velvet upholstery, crisp welted borders, and pristine finish.',
    serviceType: 'Fabric Change & Upholstery',
    beforeImage: 'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&w=900&q=80',
    afterImage: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'transformation-02',
    number: '02',
    title: 'Dirty & Faded Sofa to Contemporary Linen',
    beforeLabel: 'Before: Stained & Discolored',
    afterLabel: 'After: Elegant Tailored Upholstery',
    beforeDescription: 'Dirty, stained, discolored fabric with compromised structure and dull, aged look.',
    afterDescription: 'Fresh, elegant professionally upholstered finish with breathable textured woven linen and pristine lines.',
    serviceType: 'Complete Upholstery & Cleaning',
    beforeImage: 'https://images.unsplash.com/photo-1567016432779-094069958ea5?auto=format&fit=crop&w=900&q=80',
    afterImage: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'transformation-03',
    number: '03',
    title: 'Sagging Compressed Base to High-Density Rebound',
    beforeLabel: 'Before: Sagging & Sunken Base',
    afterLabel: 'After: High-Density Foam Renewal',
    beforeDescription: 'Old, sagging cushions with severely flattened foam, sunken seating, and weak bottom support.',
    afterDescription: 'Restored, comfortable premium-looking sofa with 40D high-resilience foam and renewed ergonomic support.',
    serviceType: 'Frame Repair & Foam Renewal',
    beforeImage: 'https://images.unsplash.com/photo-1540574163026-643ea20ade25?auto=format&fit=crop&w=900&q=80',
    afterImage: 'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&w=900&q=80',
  },
];

export const WHY_CHOOSE_US: WhyChooseItem[] = [
  {
    id: 'focused',
    title: 'Focused on Sofa Restoration',
    description: 'Specialized exclusively in sofa repair, fabric change, upholstery craftsmanship, and foam revival.',
    iconName: 'Award',
  },
  {
    id: 'service-areas',
    title: 'Serving Delhi & Noida',
    description: 'Dedicated on-site inspection and swift pick-up and delivery services across Delhi and Noida.',
    iconName: 'MapPin',
  },
  {
    id: 'upholstery-craft',
    title: 'Professional Upholstery Work',
    description: 'Meticulous pattern alignment, precision stitching, and premium hand-tailored finishes on every piece.',
    iconName: 'CheckCircle2',
  },
  {
    id: 'comfort-finish',
    title: 'Attention to Finish & Comfort',
    description: 'Carefully balancing aesthetic elegance with ergonomic seating support and high-density foam renewal.',
    iconName: 'ShieldCheck',
  },
];

export const REVIEWS: ReviewItem[] = [
  {
    id: 'review-1',
    author: 'Rahul',
    location: 'Delhi',
    serviceUsed: 'Fabric Change & Foam Renewal',
    rating: 5,
    comment: 'Got the fabric changed and new high-density foam added to our 5-seater sofa. The finish is neat and the seating is very comfortable now. Great workmanship.',
    date: 'Recent Customer',
  },
  {
    id: 'review-2',
    author: 'Neha',
    location: 'Noida',
    serviceUsed: 'Upholstery & Frame Repair',
    rating: 5,
    comment: 'SF Sofa Centre repaired our wooden sofa frame that was sagging and reupholstered it in beige velvet. The sofa looks brand new and feels very sturdy.',
    date: 'Recent Customer',
  },
  {
    id: 'review-3',
    author: 'Amit',
    location: 'Delhi',
    serviceUsed: 'Sofa Upholstery & Cushion Renewal',
    rating: 5,
    comment: 'Prompt response on WhatsApp and clean execution on our L-shape sofa. Fabric stitching and cushion firmness are top notch.',
    date: 'Recent Customer',
  },
];

export const SERVICE_LOCATIONS = [
  {
    city: 'Delhi',
    tagline: 'Capital Region Coverage',
    description: 'Serving all major sectors & neighborhoods across South, Central, East, West & North Delhi.',
    highlights: ['South Delhi', 'East Delhi', 'West Delhi', 'North Delhi', 'Central Delhi'],
  },
  {
    city: 'Noida',
    tagline: 'NCR Hub Coverage',
    description: 'Serving all residential and commercial sectors across Noida & Greater Noida expressway corridors.',
    highlights: ['Sector 18 to 137', 'Noida Expressway', 'Central Noida', 'Sector 50 / 62 / 76 / 78', 'Greater Noida Link'],
  },
];
